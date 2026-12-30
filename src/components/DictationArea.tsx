import type { RefObject } from "react";
import { CheckCircle2, Keyboard, Lightbulb, Sparkles } from "lucide-react";
import type { DictationToken } from "../utils/dictation";
import { countWords } from "../utils/dictation";

interface DictationAreaProps {
  text: string;
  tokens: DictationToken[];
  cursor: number;
  hintedIndices: Set<number>;
  hintStage: 0 | 1 | 2;
  hintClueText: string | null;
  errorTick: number;
  isComplete: boolean;
  accuracy: number;
  mobileInputRef: RefObject<HTMLInputElement>;
  isInputFocused: boolean;
  onInputFocusChange: (focused: boolean) => void;
  onMobileInput: (rawText: string) => void;
  onFocusTyping: () => void;
  onNextPhrase: () => void;
  hasNext: boolean;
}

export function DictationArea({
  text,
  tokens,
  cursor,
  hintedIndices,
  hintStage,
  hintClueText,
  errorTick,
  isComplete,
  accuracy,
  mobileInputRef,
  isInputFocused,
  onInputFocusChange,
  onMobileInput,
  onFocusTyping,
  onNextPhrase,
  hasNext,
}: DictationAreaProps) {
  const totalWords = countWords(text);
  const totalLetters = tokens.filter((t) => t.isTypeable).length;
  const typedLetters = tokens.slice(0, cursor).filter((t) => t.isTypeable).length;

  // Group tokens into words so lines wrap cleanly between words, never mid-word
  const wordGroups: DictationToken[][] = [];
  let currentGroup: DictationToken[] = [];
  for (const token of tokens) {
    if (token.char === " ") {
      if (currentGroup.length > 0) {
        wordGroups.push(currentGroup);
        currentGroup = [];
      }
      wordGroups.push([token]);
    } else {
      currentGroup.push(token);
    }
  }
  if (currentGroup.length > 0) {
    wordGroups.push(currentGroup);
  }

  return (
    <div
      className={`dictation-card ${isComplete ? "is-complete" : ""} ${isInputFocused ? "is-focused" : ""}`}
      onClick={onFocusTyping}
      role="region"
      aria-label="Área de ditado interativo"
    >
      {/* Input real (invisível, 16px para evitar zoom no iOS) que ativa o teclado virtual no celular */}
      <input
        ref={mobileInputRef}
        type="text"
        className="mobile-typing-input"
        inputMode="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint={hasNext ? "next" : "done"}
        aria-label="Digite o que ouvir no áudio"
        onFocus={() => onInputFocusChange(true)}
        onBlur={() => onInputFocusChange(false)}
        onChange={(e) => {
          const val = e.target.value;
          if (val) {
            onMobileInput(val);
            e.target.value = "";
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && isComplete && hasNext) {
            e.preventDefault();
            onNextPhrase();
          }
        }}
      />

      <div className="dictation-meta">
        <span>
          {totalWords} {totalWords === 1 ? "palavra" : "palavras"} • {typedLetters}/{totalLetters}{" "}
          letras
        </span>
        <span>Precisão: {accuracy}%</span>
      </div>

      <div className="dictation-text" key={isComplete ? "done" : "typing"}>
        {wordGroups.map((group, gIdx) => {
          if (group.length === 1 && group[0].char === " ") {
            return (
              <span key={`sp-${gIdx}`} className="char-space">
                {" "}
              </span>
            );
          }

          return (
            <span key={`w-${gIdx}`} className="word-chunk">
              {group.map((token) => {
                const isDone = token.index < cursor;
                const isCurrent = !isComplete && token.index === cursor;
                const isHinted = hintedIndices.has(token.index);

                if (!token.isTypeable) {
                  return (
                    <span
                      key={token.index}
                      className={`char char-punct ${isDone ? "is-revealed" : ""}`}
                    >
                      {token.char}
                    </span>
                  );
                }

                if (isDone) {
                  return (
                    <span
                      key={token.index}
                      className={`char ${isHinted ? "char-hinted" : "char-correct"}`}
                    >
                      {token.char}
                    </span>
                  );
                }

                if (isCurrent) {
                  return (
                    <span
                      key={`${token.index}-${errorTick}`}
                      className={`char char-cursor ${errorTick > 0 ? "char-error-shake" : ""}`}
                    >
                      •
                    </span>
                  );
                }

                return (
                  <span key={token.index} className="char char-masked">
                    •
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>

      {!isComplete && hintClueText && (
        <div className="hint-banner" role="status" aria-live="polite">
          <Lightbulb size={16} className="hint-banner-icon" />
          <div className="hint-banner-body">
            <strong>
              {hintStage === 1
                ? "Dica 1/3 — Pista da palavra:"
                : "Dica 2/3 — 1ª letra revelada:"}
            </strong>{" "}
            <span>{hintClueText}</span>
            <span className="hint-next-step">
              {hintStage === 1
                ? " (Toque em Dica ou pressione Alt + H novamente para revelar a 1ª letra)"
                : " (Toque em Dica ou pressione Alt + H mais uma vez para revelar a palavra inteira)"}
            </span>
          </div>
        </div>
      )}

      {isComplete ? (
        <div className="complete-bar">
          <span className="complete-badge">
            <CheckCircle2 size={17} />
            Frase concluída!
          </span>
          {hasNext ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                onNextPhrase();
              }}
            >
              Próxima frase (Enter)
            </button>
          ) : (
            <span className="complete-final">
              <Sparkles size={16} /> Você completou todas as frases deste vídeo!
            </span>
          )}
        </div>
      ) : (
        <div className="typing-footer">
          <div className="typing-prompt">
            <Lightbulb size={14} />
            <span>
              Toque aqui ou digite diretamente no teclado — pontuação e maiúsculas são ajustadas
              automaticamente.
            </span>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm mobile-kbd-btn"
            onClick={(e) => {
              e.stopPropagation();
              onFocusTyping();
            }}
          >
            <Keyboard size={15} />
            {isInputFocused ? "Teclado ativo" : "Abrir teclado"}
          </button>
        </div>
      )}
    </div>
  );
}
