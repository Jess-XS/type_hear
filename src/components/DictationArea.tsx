import { CheckCircle2, Lightbulb, Sparkles } from "lucide-react";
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
      className={`dictation-card ${isComplete ? "is-complete" : ""}`}
      onClick={onFocusTyping}
      role="region"
      aria-label="Área de ditado interativo"
    >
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
                ? " (Pressione Alt + H novamente para revelar a 1ª letra)"
                : " (Pressione Alt + H mais uma vez para revelar a palavra inteira)"}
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
            <button type="button" className="btn btn-primary btn-sm" onClick={onNextPhrase}>
              Próxima frase (Enter)
            </button>
          ) : (
            <span className="complete-final">
              <Sparkles size={16} /> Você completou todas as frases deste vídeo!
            </span>
          )}
        </div>
      ) : (
        <div className="typing-prompt">
          <Lightbulb size={14} />
          <span>
            Digite diretamente no teclado o que você ouvir — pontuação e maiúsculas são ajustadas
            automaticamente.
          </span>
        </div>
      )}
    </div>
  );
}
