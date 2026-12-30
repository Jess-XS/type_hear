import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Gauge,
  Headphones,
  HelpCircle,
  List,
  Loader2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Wand2,
  Youtube,
} from "lucide-react";
import type { CuratedLessonSummary, LessonData, PhraseExplanation } from "../shared/types";
import { getCuratedLesson, listCuratedLessons } from "../shared/curated";
import { extractVideoId, parseManualSubtitles } from "../shared/subtitles";
import { YouTubePlayer, type YouTubePlayerHandle } from "./components/YouTubePlayer";
import { DictationArea } from "./components/DictationArea";
import { ExplanationCard } from "./components/ExplanationCard";
import {
  findHintEndIndex,
  findNextTypeableIndex,
  formatSeconds,
  getCurrentWordRange,
  tokenizePhrase,
} from "./utils/dictation";
import { getWordClue } from "./utils/wordHints";

interface RecentEntry {
  videoId: string;
  title: string;
  phraseIndex: number;
  totalPhrases: number;
  updatedAt: number;
}

const THEME_KEY = "typehear_theme";
const RECENT_KEY = "typehear_recent";
const SPEEDS = [0.75, 0.85, 1, 1.15];

function loadRecents(): RecentEntry[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as RecentEntry[]) : [];
  } catch {
    return [];
  }
}

function saveRecent(entry: RecentEntry): RecentEntry[] {
  const existing = loadRecents().filter((r) => r.videoId !== entry.videoId);
  const updated = [entry, ...existing].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  return updated;
}

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" ? "light" : "dark";
  });

  const [aiEnabled, setAiEnabled] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(true);
  const [curated, setCurated] = useState<CuratedLessonSummary[]>(() => listCuratedLessons());
  const [levelFilter, setLevelFilter] = useState<"Todos" | "Iniciante" | "Intermediário">("Todos");
  const [recents, setRecents] = useState<RecentEntry[]>(loadRecents);

  // Home inputs
  const [urlInput, setUrlInput] = useState("");
  const [useAiOnLoad, setUseAiOnLoad] = useState(true);
  const [showManualBox, setShowManualBox] = useState(false);
  const [manualTitle, setManualTitle] = useState("");
  const [manualSubtitles, setManualSubtitles] = useState("");
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Active lesson state
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [hintedIndices, setHintedIndices] = useState<Set<number>>(new Set());
  const [errorTick, setErrorTick] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());

  // Player & study UI controls
  const playerRef = useRef<YouTubePlayerHandle | null>(null);
  const mobileInputRef = useRef<HTMLInputElement | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPause, setAutoPause] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showPhraseDrawer, setShowPhraseDrawer] = useState(false);

  // AI Explanation & Enhance state
  const [activeExplanation, setActiveExplanation] = useState<PhraseExplanation | null>(null);
  const [loadingExplain, setLoadingExplain] = useState(false);
  const [loadingEnhance, setLoadingEnhance] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // 3-stage progressive hint state for the current word (0: none, 1: clue shown, 2: 1st letter shown)
  const [hintWordStart, setHintWordStart] = useState<number | null>(null);
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [hintClueText, setHintClueText] = useState<string | null>(null);
  const [loadingHint, setLoadingHint] = useState(false);

  // Apply theme attribute
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Load server health + curated library on mount (with static fallback for GitHub Pages)
  useEffect(() => {
    fetch("/api/health")
      .then((r) => {
        if (!r.ok) throw new Error("offline");
        return r.json();
      })
      .then((data: { aiEnabled?: boolean }) => {
        setBackendAvailable(true);
        setAiEnabled(Boolean(data.aiEnabled));
      })
      .catch(() => {
        setBackendAvailable(false);
        setAiEnabled(false);
      });

    fetch("/api/curated")
      .then((r) => {
        if (!r.ok) throw new Error("offline");
        return r.json();
      })
      .then((data: { items?: CuratedLessonSummary[] }) => {
        if (data.items && data.items.length > 0) {
          setCurated(data.items);
        }
      })
      .catch(() => {
        setCurated(listCuratedLessons());
      });
  }, []);

  const currentPhrase = lesson ? lesson.phrases[phraseIndex] ?? null : null;
  const tokens = useMemo(
    () => (currentPhrase ? tokenizePhrase(currentPhrase.text) : []),
    [currentPhrase]
  );
  const isComplete = tokens.length > 0 && cursor >= tokens.length;
  const currentWordRange = useMemo(
    () => (tokens.length > 0 && !isComplete ? getCurrentWordRange(tokens, cursor) : null),
    [tokens, cursor, isComplete]
  );

  const filteredCurated = useMemo(() => {
    if (levelFilter === "Todos") return curated;
    return curated.filter((item) => item.level === levelFilter);
  }, [curated, levelFilter]);

  const focusMobileTyping = useCallback(() => {
    mobileInputRef.current?.focus({ preventScroll: true });
  }, []);

  // Process typed characters from either desktop keydown or mobile virtual keyboard input
  const processTypedText = useCallback(
    (rawText: string) => {
      if (!currentPhrase || tokens.length === 0) return;

      const chars = Array.from(rawText).filter((ch) => /[a-zA-Z0-9]/.test(ch));
      if (chars.length === 0) return;

      let localCursor = cursor;
      let addedTotal = 0;
      let addedCorrect = 0;
      let hadError = false;

      for (const ch of chars) {
        if (localCursor >= tokens.length) break;
        const expected = tokens[localCursor];
        if (!expected) break;

        addedTotal++;
        if (ch.toLowerCase() === expected.char.toLowerCase()) {
          addedCorrect++;
          localCursor = findNextTypeableIndex(tokens, localCursor + 1);
        } else {
          hadError = true;
        }
      }

      if (addedTotal > 0) setTotalKeystrokes((n) => n + addedTotal);
      if (addedCorrect > 0) setCorrectKeystrokes((n) => n + addedCorrect);
      if (hadError) setErrorTick((n) => n + 1);
      if (localCursor !== cursor) {
        setCursor(localCursor);
        if (localCursor >= tokens.length) {
          setCompletedIds((prev) => new Set(prev).add(currentPhrase.id));
        }
      }
    },
    [currentPhrase, tokens, cursor]
  );

  // Reset progressive hint stage whenever the learner advances to a different word
  useEffect(() => {
    const activeStart = currentWordRange ? currentWordRange.start : null;
    if (activeStart !== hintWordStart) {
      setHintWordStart(activeStart);
      setHintStage(0);
      setHintClueText(null);
      setLoadingHint(false);
    }
  }, [currentWordRange, hintWordStart]);

  const accuracy = useMemo(() => {
    if (totalKeystrokes === 0) return 100;
    return Math.round((correctKeystrokes / totalKeystrokes) * 100);
  }, [totalKeystrokes, correctKeystrokes]);

  const resetPhraseTyping = useCallback((phraseText: string) => {
    const nextTokens = tokenizePhrase(phraseText);
    setCursor(findNextTypeableIndex(nextTokens, 0));
    setHintedIndices(new Set());
    setErrorTick(0);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setShowTranslation(false);
    setActiveExplanation(null);
    setAiError(null);
    setHintWordStart(null);
    setHintStage(0);
    setHintClueText(null);
    setLoadingHint(false);
  }, []);

  const goToPhrase = useCallback(
    (index: number, autoPlay = true) => {
      if (!lesson) return;
      const clamped = Math.max(0, Math.min(lesson.phrases.length - 1, index));
      const target = lesson.phrases[clamped];
      setPhraseIndex(clamped);
      resetPhraseTyping(target.text);
      setRecents(
        saveRecent({
          videoId: lesson.videoId,
          title: lesson.title,
          phraseIndex: clamped,
          totalPhrases: lesson.phrases.length,
          updatedAt: Date.now(),
        })
      );
      if (autoPlay) {
        playerRef.current?.playSegment(target.start, target.end);
      }
    },
    [lesson, resetPhraseTyping]
  );

  const openLesson = useCallback(
    (data: LessonData, startIndex = 0) => {
      const safeIndex = Math.max(0, Math.min(data.phrases.length - 1, startIndex));
      setLesson(data);
      setPhraseIndex(safeIndex);
      setCompletedIds(new Set());
      setShowPhraseDrawer(false);
      resetPhraseTyping(data.phrases[safeIndex].text);
      setRecents(
        saveRecent({
          videoId: data.videoId,
          title: data.title,
          phraseIndex: safeIndex,
          totalPhrases: data.phrases.length,
          updatedAt: Date.now(),
        })
      );
    },
    [resetPhraseTyping]
  );

  const handleOpenCurated = async (videoId: string, startIndex = 0) => {
    setLoadingLesson(true);
    setLoadError(null);
    try {
      if (backendAvailable) {
        const res = await fetch(`/api/curated/${videoId}`);
        if (res.ok) {
          const data = (await res.json()) as LessonData;
          openLesson(data, startIndex);
          return;
        }
      }
      const local = getCuratedLesson(videoId);
      if (!local) throw new Error("Cena curada não encontrada.");
      openLesson(local, startIndex);
    } catch (err) {
      const local = getCuratedLesson(videoId);
      if (local) {
        openLesson(local, startIndex);
      } else {
        setLoadError(err instanceof Error ? err.message : "Erro ao carregar lição.");
      }
    } finally {
      setLoadingLesson(false);
    }
  };

  const handleLoadUrl = async (targetUrl = urlInput, startIndex = 0) => {
    if (!targetUrl.trim()) {
      setLoadError("Cole um link de vídeo do YouTube para começar.");
      return;
    }

    const parsedId = extractVideoId(targetUrl);
    if (parsedId) {
      const localCurated = getCuratedLesson(parsedId);
      if (localCurated) {
        openLesson(localCurated, startIndex);
        return;
      }
    }

    if (!backendAvailable) {
      setLoadError(
        'Na versão estática online, escolha uma cena da Biblioteca Curada ou clique em "Colar .srt ou texto" para praticar com qualquer vídeo do YouTube.'
      );
      setShowManualBox(true);
      return;
    }

    setLoadingLesson(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/transcript", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl.trim(), useAi: useAiOnLoad && aiEnabled }),
      });
      const data = (await res.json()) as LessonData & { error?: string };
      if (!res.ok) throw new Error(data.error || "Não foi possível carregar este vídeo.");
      openLesson(data, startIndex);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally {
      setLoadingLesson(false);
    }
  };

  const handleLoadManual = async () => {
    if (!urlInput.trim() || !manualSubtitles.trim()) {
      setLoadError("Informe o link do YouTube e cole o texto ou legenda (.srt).");
      return;
    }

    const videoId = extractVideoId(urlInput);
    if (!videoId) {
      setLoadError("Link do YouTube inválido.");
      return;
    }

    if (!backendAvailable) {
      const phrases = parseManualSubtitles(manualSubtitles);
      if (phrases.length === 0) {
        setLoadError("Não foi possível extrair frases válidas do texto informado.");
        return;
      }
      openLesson(
        {
          videoId,
          title: manualTitle.trim() || `Vídeo personalizado (${videoId})`,
          source: "manual",
          aiEnhanced: false,
          phrases,
        },
        0
      );
      return;
    }

    setLoadingLesson(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: urlInput.trim(),
          title: manualTitle.trim(),
          subtitles: manualSubtitles,
          useAi: useAiOnLoad && aiEnabled,
        }),
      });
      const data = (await res.json()) as LessonData & { error?: string };
      if (!res.ok) throw new Error(data.error || "Erro ao processar legenda manual.");
      openLesson(data, 0);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally {
      setLoadingLesson(false);
    }
  };

  const handleRepeatPhrase = useCallback(() => {
    if (!currentPhrase) return;
    playerRef.current?.playSegment(currentPhrase.start, currentPhrase.end);
  }, [currentPhrase]);

  const handleHint = useCallback(async () => {
    if (!currentPhrase || cursor >= tokens.length || loadingHint) return;
    const range = getCurrentWordRange(tokens, cursor);
    if (!range) return;

    const effectiveStage: 0 | 1 | 2 = hintWordStart === range.start ? hintStage : 0;

    // Nível 1: mostra definição/pista da palavra (sem revelar letras)
    if (effectiveStage === 0) {
      setLoadingHint(true);
      setHintWordStart(range.start);
      try {
        const clue = await getWordClue(range.word, range.letterCount);
        setHintClueText(clue);
        setHintStage(1);
      } finally {
        setLoadingHint(false);
      }
      return;
    }

    // Nível 2: revela apenas a próxima letra (1ª letra faltando)
    if (effectiveStage === 1) {
      const nextCursor = findNextTypeableIndex(tokens, cursor + 1);
      setHintedIndices((prev) => new Set(prev).add(cursor));
      setCursor(nextCursor);
      if (nextCursor >= tokens.length) {
        setCompletedIds((prev) => new Set(prev).add(currentPhrase.id));
        setHintStage(0);
        setHintClueText(null);
      } else if (nextCursor >= range.end) {
        // Era uma palavra de 1 letra só — avança limpo para a próxima palavra
        setHintStage(0);
        setHintClueText(null);
      } else {
        setHintStage(2);
      }
      return;
    }

    // Nível 3: revela o restante da palavra inteira
    const nextWordIdx = findHintEndIndex(tokens, cursor);
    setHintedIndices((prev) => {
      const copy = new Set(prev);
      for (let i = cursor; i < nextWordIdx; i++) {
        if (tokens[i]?.isTypeable) copy.add(i);
      }
      return copy;
    });
    setCursor(nextWordIdx);
    setHintStage(0);
    setHintClueText(null);
    if (nextWordIdx >= tokens.length) {
      setCompletedIds((prev) => new Set(prev).add(currentPhrase.id));
    }
  }, [currentPhrase, cursor, tokens, loadingHint, hintWordStart, hintStage]);

  const handleExplainPhrase = async () => {
    if (!lesson || !currentPhrase) return;
    if (activeExplanation) {
      setActiveExplanation(null);
      return;
    }
    if (currentPhrase.explanation) {
      setActiveExplanation(currentPhrase.explanation);
      return;
    }

    setLoadingExplain(true);
    setAiError(null);
    try {
      const prevText = lesson.phrases[phraseIndex - 1]?.text;
      const nextText = lesson.phrases[phraseIndex + 1]?.text;
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoId: lesson.videoId,
          phraseId: currentPhrase.id,
          text: currentPhrase.text,
          prevText,
          nextText,
        }),
      });
      const data = (await res.json()) as { explanation?: PhraseExplanation; error?: string };
      if (!res.ok || !data.explanation) {
        throw new Error(data.error || "Não foi possível gerar explicação.");
      }

      setActiveExplanation(data.explanation);
      setLesson((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          phrases: prev.phrases.map((p) =>
            p.id === currentPhrase.id ? { ...p, explanation: data.explanation } : p
          ),
        };
      });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Erro ao chamar Gemini IA.");
    } finally {
      setLoadingExplain(false);
    }
  };

  const handleEnhanceWithAi = async () => {
    if (!lesson) return;
    setLoadingEnhance(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId: lesson.videoId, phrases: lesson.phrases }),
      });
      const data = (await res.json()) as { phrases?: LessonData["phrases"]; error?: string };
      if (!res.ok || !data.phrases) {
        throw new Error(data.error || "Erro ao otimizar legendas com IA.");
      }
      const updated: LessonData = { ...lesson, aiEnhanced: true, phrases: data.phrases };
      setLesson(updated);
      resetPhraseTyping(updated.phrases[phraseIndex].text);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Erro ao otimizar com Gemini.");
    } finally {
      setLoadingEnhance(false);
    }
  };

  // Global keyboard handler for dictation & study shortcuts
  useEffect(() => {
    if (!lesson || !currentPhrase) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isMobileTypingField = target === mobileInputRef.current;

      if (
        target &&
        !isMobileTypingField &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      // Repeat current phrase: Tab or Alt+R (browser-safe, never reloads page)
      if (event.key === "Tab" || (event.altKey && event.key.toLowerCase() === "r")) {
        event.preventDefault();
        handleRepeatPhrase();
        return;
      }

      // Pause / Resume: Escape or Alt+Space
      if (event.key === "Escape" || (event.altKey && event.code === "Space")) {
        event.preventDefault();
        playerRef.current?.togglePlay();
        return;
      }

      // Progressive Hint (3 stages): Alt+H or F2 (browser-safe, never opens History)
      if ((event.altKey && event.key.toLowerCase() === "h") || event.key === "F2") {
        event.preventDefault();
        void handleHint();
        return;
      }

      // Toggle translation: Alt+T or F4 (browser-safe, never opens a new browser tab)
      if ((event.altKey && event.key.toLowerCase() === "t") || event.key === "F4") {
        event.preventDefault();
        setShowTranslation((prev) => !prev);
        return;
      }

      // Navigate phrases: Alt+ArrowRight / Alt+ArrowLeft
      if (event.altKey && event.key === "ArrowRight") {
        event.preventDefault();
        if (phraseIndex + 1 < lesson.phrases.length) goToPhrase(phraseIndex + 1, true);
        return;
      }
      if (event.altKey && event.key === "ArrowLeft") {
        event.preventDefault();
        if (phraseIndex > 0) goToPhrase(phraseIndex - 1, true);
        return;
      }

      // Enter advances when phrase is complete
      if (event.key === "Enter" && isComplete) {
        event.preventDefault();
        if (phraseIndex + 1 < lesson.phrases.length) {
          goToPhrase(phraseIndex + 1, true);
        }
        return;
      }

      // If the hidden mobile input is focused, let its onChange handle character input (prevents double-typing)
      if (isMobileTypingField) return;

      // Ignore other modifier shortcuts
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      // Single character typing on desktop when no input is focused
      if (event.key.length === 1 && /[a-zA-Z0-9]/.test(event.key) && !isComplete) {
        event.preventDefault();
        processTypedText(event.key);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    lesson,
    currentPhrase,
    isComplete,
    phraseIndex,
    handleRepeatPhrase,
    handleHint,
    goToPhrase,
    processTypedText,
  ]);

  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(playbackRate);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setPlaybackRate(next);
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="nav-left">
          <button
            type="button"
            className="brand"
            onClick={() => {
              playerRef.current?.pause();
              setLesson(null);
            }}
          >
            <Headphones size={21} />
            <span>TypeHear</span>
          </button>

          {lesson && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                playerRef.current?.pause();
                setLesson(null);
              }}
            >
              <ArrowLeft size={15} />
              Biblioteca
            </button>
          )}
        </div>

        <div className="nav-right">
          <span className={`ai-pill ${aiEnabled ? "is-on" : ""}`}>
            <Sparkles size={13} />
            {aiEnabled ? "Gemini IA ativa" : "Modo gratuito (sem chave IA)"}
          </span>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label="Alternar tema claro e escuro"
            title={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {!lesson ? (
        <main className="home-main">
          <section className="hero">
            <h1>Ouça em inglês. Digite em tempo real.</h1>
            <p>
              Escolha uma cena pronta (custo zero) ou cole qualquer vídeo do YouTube com legendas
              para praticar <em>listening</em> com ditado sincronizado e apoio de IA.
            </p>

            <form
              className="url-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleLoadUrl();
              }}
            >
              <div className="url-input-wrap">
                <Youtube size={18} className="url-icon" />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Cole um link do YouTube (ex: https://www.youtube.com/watch?v=...)"
                  aria-label="Link do vídeo do YouTube"
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loadingLesson}>
                {loadingLesson ? (
                  <>
                    <Loader2 size={16} className="spin" /> Carregando...
                  </>
                ) : (
                  "Começar"
                )}
              </button>
            </form>

            <div className="form-options">
              {aiEnabled && (
                <label className="checkbox-inline">
                  <input
                    type="checkbox"
                    checked={useAiOnLoad}
                    onChange={(e) => setUseAiOnLoad(e.target.checked)}
                  />
                  <span>Corrigir pontuação e gerar tradução PT-BR com Gemini (salvo em cache)</span>
                </label>
              )}

              <button
                type="button"
                className="link-btn"
                onClick={() => setShowManualBox((v) => !v)}
              >
                <FileText size={14} />
                {showManualBox ? "Ocultar legenda manual" : "Vídeo sem legenda? Colar .srt ou texto"}
              </button>
            </div>

            {showManualBox && (
              <div className="manual-box">
                <input
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="Título opcional (ex: Friends S05E16)"
                />
                <textarea
                  rows={5}
                  value={manualSubtitles}
                  onChange={(e) => setManualSubtitles(e.target.value)}
                  placeholder="Cole aqui uma legenda .srt / .vtt ou uma frase em inglês por linha..."
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleLoadManual}
                  disabled={loadingLesson}
                >
                  Carregar com legenda colada
                </button>
              </div>
            )}

            {loadError && <div className="error-banner">{loadError}</div>}
          </section>

          <section className="section-block">
            <div className="section-header">
              <div>
                <h2>Biblioteca Curada</h2>
                <span className="section-badge">Pronto para praticar no PC ou celular • 0 custo de API</span>
              </div>

              <div className="level-filter" role="tablist" aria-label="Filtrar por nível">
                {(["Todos", "Iniciante", "Intermediário"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    role="tab"
                    aria-selected={levelFilter === lvl}
                    className={`filter-pill ${levelFilter === lvl ? "is-active" : ""}`}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="curated-grid">
              {filteredCurated.map((item) => (
                <article key={item.videoId} className="curated-card">
                  <div className="curated-thumb-wrap">
                    <img
                      src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
                      alt={item.title}
                      className="curated-thumb"
                    />
                    <span className="duration-tag">{item.durationLabel}</span>
                  </div>

                  <div className="curated-body">
                    <div className="curated-tags">
                      <span className="tag">{item.category}</span>
                      <span
                        className={`tag ${item.level === "Iniciante" ? "tag-easy" : "tag-level"}`}
                      >
                        {item.level}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="level-desc-box">{item.levelDescription}</div>
                    <div className="curated-footer">
                      <span>{item.phraseCount} frases sincronizadas</span>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleOpenCurated(item.videoId)}
                        disabled={loadingLesson}
                      >
                        <Play size={14} /> Praticar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {recents.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2>Continuar de onde parou</h2>
              </div>
              <div className="recents-list">
                {recents.map((item) => (
                  <button
                    key={item.videoId}
                    type="button"
                    className="recent-item"
                    onClick={() => handleLoadUrl(item.videoId, item.phraseIndex)}
                    disabled={loadingLesson}
                  >
                    <span className="recent-title">{item.title}</span>
                    <span className="recent-progress">
                      Frase {item.phraseIndex + 1} / {item.totalPhrases}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </main>
      ) : (
        <main className="study-main">
          <div className="lesson-header">
            <div>
              <h1 className="lesson-title">{lesson.title}</h1>
              <p className="lesson-sub">
                {lesson.channel || "YouTube"} • Frase {phraseIndex + 1} de {lesson.phrases.length}{" "}
                {currentPhrase
                  ? `(${formatSeconds(currentPhrase.start)} – ${formatSeconds(currentPhrase.end)})`
                  : ""}
              </p>
              {lesson.levelDescription && (
                <p className="lesson-level-note">{lesson.levelDescription}</p>
              )}
            </div>

            <div className="lesson-header-actions">
              {!lesson.aiEnhanced && aiEnabled && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleEnhanceWithAi}
                  disabled={loadingEnhance}
                >
                  {loadingEnhance ? (
                    <Loader2 size={14} className="spin" />
                  ) : (
                    <Wand2 size={14} />
                  )}
                  Pontuar e Traduzir com IA
                </button>
              )}

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowPhraseDrawer((v) => !v)}
              >
                <List size={15} />
                Frases ({completedIds.size}/{lesson.phrases.length})
              </button>
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.round(((phraseIndex + 1) / lesson.phrases.length) * 100)}%`,
              }}
            />
          </div>

          {currentPhrase && (
            <>
              <YouTubePlayer
                ref={playerRef}
                videoId={lesson.videoId}
                segmentStart={currentPhrase.start}
                segmentEnd={currentPhrase.end}
                autoPause={autoPause}
                playbackRate={playbackRate}
                onPlayingChange={setIsPlaying}
              />

              <div className="controls-bar">
                <div className="controls-group">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => goToPhrase(phraseIndex - 1, true)}
                    disabled={phraseIndex === 0}
                    title="Frase anterior (Alt + ←)"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => playerRef.current?.togglePlay()}
                    title="Pausar / Continuar (Esc ou Alt + Espaço)"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                    {isPlaying ? "Pausar" : "Ouvir"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleRepeatPhrase}
                    title="Repetir frase (Tab ou Alt + R)"
                  >
                    <RotateCcw size={15} />
                    Repetir
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => goToPhrase(phraseIndex + 1, true)}
                    disabled={phraseIndex + 1 >= lesson.phrases.length}
                    title="Próxima frase (Alt + →)"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="controls-group">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => void handleHint()}
                    disabled={isComplete || loadingHint}
                    title="Dica progressiva em 3 níveis (Alt + H ou F2)"
                  >
                    {loadingHint ? <Loader2 size={15} className="spin" /> : <HelpCircle size={15} />}
                    {hintStage === 0
                      ? "Dica (1/3)"
                      : hintStage === 1
                        ? "Dica: Letra (2/3)"
                        : "Dica: Palavra (3/3)"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={cycleSpeed}
                    title="Velocidade do áudio"
                  >
                    <Gauge size={15} />
                    {playbackRate}×
                  </button>

                  <label className="autopause-toggle" title="Pausa automaticamente no final de cada frase">
                    <input
                      type="checkbox"
                      checked={autoPause}
                      onChange={(e) => setAutoPause(e.target.checked)}
                    />
                    <span>Auto-pausa</span>
                  </label>
                </div>
              </div>

              <DictationArea
                text={currentPhrase.text}
                tokens={tokens}
                cursor={cursor}
                hintedIndices={hintedIndices}
                hintStage={hintStage}
                hintClueText={hintClueText}
                errorTick={errorTick}
                isComplete={isComplete}
                accuracy={accuracy}
                mobileInputRef={mobileInputRef}
                isInputFocused={isInputFocused}
                onInputFocusChange={setIsInputFocused}
                onMobileInput={processTypedText}
                onFocusTyping={focusMobileTyping}
                onNextPhrase={() => goToPhrase(phraseIndex + 1, true)}
                hasNext={phraseIndex + 1 < lesson.phrases.length}
              />

              <div className="support-bar">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowTranslation((v) => !v)}
                >
                  {showTranslation ? <EyeOff size={15} /> : <Eye size={15} />}
                  {showTranslation ? "Ocultar tradução" : "Mostrar tradução (PT-BR)"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleExplainPhrase}
                  disabled={loadingExplain}
                >
                  {loadingExplain ? (
                    <Loader2 size={15} className="spin" />
                  ) : (
                    <Sparkles size={15} />
                  )}
                  {activeExplanation ? "Ocultar explicação" : "Explicar frase"}
                </button>
              </div>

              {showTranslation && (
                <div className="translation-box">
                  {currentPhrase.translationPt ? (
                    <p>{currentPhrase.translationPt}</p>
                  ) : (
                    <p className="translation-empty">
                      Tradução ainda não gerada para este vídeo.{" "}
                      {aiEnabled
                        ? 'Clique em "Pontuar e Traduzir com IA" no topo para gerar com Gemini.'
                        : "Adicione sua GEMINI_API_KEY no arquivo .env para ativar traduções automáticas em qualquer vídeo do YouTube."}
                    </p>
                  )}
                </div>
              )}

              {aiError && <div className="error-banner">{aiError}</div>}

              {activeExplanation && (
                <ExplanationCard
                  explanation={activeExplanation}
                  onClose={() => setActiveExplanation(null)}
                />
              )}

              <div className="shortcuts-bar">
                <span>
                  <kbd>Tab</kbd> / <kbd>Alt</kbd>+<kbd>R</kbd> Repetir
                </span>
                <span>
                  <kbd>Esc</kbd> Pausar/Ouvir
                </span>
                <span>
                  <kbd>Alt</kbd>+<kbd>H</kbd> Dica (1/3→3/3)
                </span>
                <span>
                  <kbd>Alt</kbd>+<kbd>T</kbd> Tradução
                </span>
                <span>
                  <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> Trocar frase
                </span>
              </div>

              {showPhraseDrawer && (
                <section className="drawer-card">
                  <h3>Todas as frases do vídeo</h3>
                  <div className="drawer-list">
                    {lesson.phrases.map((p, idx) => {
                      const done = completedIds.has(p.id);
                      const active = idx === phraseIndex;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          className={`drawer-item ${active ? "is-active" : ""} ${done ? "is-done" : ""}`}
                          onClick={() => goToPhrase(idx, true)}
                        >
                          <span className="drawer-time">
                            #{idx + 1} • {formatSeconds(p.start)}
                          </span>
                          <span className="drawer-preview">
                            {done || active ? p.text : p.text.replace(/[a-zA-Z0-9]/g, "•")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      )}
    </div>
  );
}
