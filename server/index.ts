import "dotenv/config";
import express from "express";
import cors from "cors";
import { getCuratedLesson, listCuratedLessons } from "./curated.js";
import { extractVideoId, fetchYouTubeTranscript, parseManualSubtitles } from "./youtube.js";
import { readCachedLesson, writeCachedLesson } from "./cache.js";
import { enhancePhrasesWithGemini, explainPhraseWithGemini, isAiEnabled } from "./ai.js";
import type { LessonData, Phrase } from "../shared/types.js";

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiEnabled: isAiEnabled(),
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  });
});

app.get("/api/curated", (_req, res) => {
  res.json({
    items: listCuratedLessons(),
  });
});

app.get("/api/curated/:videoId", (req, res) => {
  const lesson = getCuratedLesson(req.params.videoId);
  if (!lesson) {
    res.status(404).json({ error: "Lição curada não encontrada." });
    return;
  }
  res.json(lesson);
});

app.post("/api/transcript", async (req, res) => {
  try {
    const { url, useAi = false, forceRefresh = false } = req.body as {
      url?: string;
      useAi?: boolean;
      forceRefresh?: boolean;
    };

    if (!url || typeof url !== "string") {
      res.status(400).json({ error: "Informe uma URL ou ID de vídeo do YouTube." });
      return;
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      res.status(400).json({
        error: "Link do YouTube inválido. Cole um link como https://www.youtube.com/watch?v=...",
      });
      return;
    }

    // 1. Se existe na biblioteca curada (e não pediu atualização forçada), entrega instantaneamente com custo 0
    if (!forceRefresh) {
      const curated = getCuratedLesson(videoId);
      if (curated) {
        res.json(curated);
        return;
      }

      // 2. Verifica cache local em disco
      const cached = readCachedLesson(videoId);
      if (cached) {
        if (useAi && !cached.aiEnhanced && isAiEnabled()) {
          const enhancedPhrases = await enhancePhrasesWithGemini(cached.phrases);
          const updated: LessonData = {
            ...cached,
            aiEnhanced: true,
            phrases: enhancedPhrases,
          };
          writeCachedLesson(updated);
          res.json(updated);
          return;
        }
        res.json(cached);
        return;
      }
    }

    // 3. Extrai legendas reais do YouTube
    const yt = await fetchYouTubeTranscript(videoId);
    let phrases = yt.phrases;
    let aiEnhanced = false;

    if (useAi && isAiEnabled()) {
      phrases = await enhancePhrasesWithGemini(phrases);
      aiEnhanced = true;
    }

    const lesson: LessonData = {
      videoId: yt.videoId,
      title: yt.title,
      channel: yt.channel,
      source: "youtube",
      aiEnhanced,
      phrases,
    };

    writeCachedLesson(lesson);
    res.json(lesson);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao processar legenda do YouTube.";
    res.status(500).json({ error: message });
  }
});

app.post("/api/manual", async (req, res) => {
  try {
    const { url, title, subtitles, useAi = false } = req.body as {
      url?: string;
      title?: string;
      subtitles?: string;
      useAi?: boolean;
    };

    const videoId = url ? extractVideoId(url) : null;
    if (!videoId) {
      res.status(400).json({ error: "Informe um link válido do YouTube." });
      return;
    }

    if (!subtitles || !subtitles.trim()) {
      res.status(400).json({ error: "Cole o texto ou legenda (.srt/.vtt) em inglês." });
      return;
    }

    let phrases = parseManualSubtitles(subtitles);
    if (phrases.length === 0) {
      res.status(400).json({ error: "Não foi possível extrair frases válidas do texto informado." });
      return;
    }

    let aiEnhanced = false;
    if (useAi && isAiEnabled()) {
      phrases = await enhancePhrasesWithGemini(phrases);
      aiEnhanced = true;
    }

    const lesson: LessonData = {
      videoId,
      title: title?.trim() || `Vídeo personalizado (${videoId})`,
      source: "manual",
      aiEnhanced,
      phrases,
    };

    writeCachedLesson(lesson);
    res.json(lesson);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao processar legenda manual.";
    res.status(500).json({ error: message });
  }
});

app.post("/api/ai/enhance", async (req, res) => {
  try {
    if (!isAiEnabled()) {
      res.status(400).json({
        error:
          "GEMINI_API_KEY não configurada no arquivo .env. Crie uma chave gratuita no Google AI Studio para ativar pontuação e tradução com IA.",
      });
      return;
    }

    const { videoId, phrases } = req.body as { videoId?: string; phrases?: Phrase[] };
    if (!Array.isArray(phrases) || phrases.length === 0) {
      res.status(400).json({ error: "Lista de frases inválida." });
      return;
    }

    const enhanced = await enhancePhrasesWithGemini(phrases);
    if (videoId) {
      const cached = readCachedLesson(videoId);
      if (cached) {
        writeCachedLesson({ ...cached, aiEnhanced: true, phrases: enhanced });
      }
    }

    res.json({ phrases: enhanced, aiEnhanced: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao melhorar legendas com Gemini.";
    res.status(500).json({ error: message });
  }
});

app.post("/api/ai/explain", async (req, res) => {
  try {
    const { videoId, phraseId, text, prevText, nextText } = req.body as {
      videoId?: string;
      phraseId?: number;
      text?: string;
      prevText?: string;
      nextText?: string;
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Frase não informada." });
      return;
    }

    // 1. Verifica se já existe explicação pronta na biblioteca curada ou no cache local
    if (videoId && typeof phraseId === "number") {
      const curated = getCuratedLesson(videoId);
      const curatedMatch = curated?.phrases.find((p) => p.id === phraseId)?.explanation;
      if (curatedMatch) {
        res.json({ explanation: curatedMatch, cached: true });
        return;
      }

      const cached = readCachedLesson(videoId);
      const cachedMatch = cached?.phrases.find((p) => p.id === phraseId)?.explanation;
      if (cachedMatch) {
        res.json({ explanation: cachedMatch, cached: true });
        return;
      }
    }

    // 2. Gera com Gemini e salva no cache local
    const explanation = await explainPhraseWithGemini(text, prevText, nextText);

    if (videoId && typeof phraseId === "number") {
      const cached = readCachedLesson(videoId);
      if (cached) {
        const updatedPhrases = cached.phrases.map((p) =>
          p.id === phraseId ? { ...p, explanation } : p
        );
        writeCachedLesson({ ...cached, phrases: updatedPhrases });
      }
    }

    res.json({ explanation, cached: false });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao explicar frase com Gemini.";
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`[TypeHear API] Rodando em http://localhost:${PORT} (Gemini IA: ${isAiEnabled() ? "ATIVA" : "opcional/sem chave"})`);
});
