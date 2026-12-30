import { BookOpen, Sparkles, Volume2, X } from "lucide-react";
import type { PhraseExplanation } from "../../shared/types";

interface ExplanationCardProps {
  explanation: PhraseExplanation;
  onClose: () => void;
}

export function ExplanationCard({ explanation, onClose }: ExplanationCardProps) {
  return (
    <div className="explanation-card">
      <div className="explanation-header">
        <span className="explanation-title">
          <Sparkles size={16} />
          Explicação da Frase
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Fechar explicação"
        >
          <X size={16} />
        </button>
      </div>

      <p className="explanation-summary">{explanation.summaryPt}</p>

      {explanation.expressions.length > 0 && (
        <div className="explanation-section">
          <h4>
            <BookOpen size={14} /> Expressões e Phrasal Verbs
          </h4>
          <ul>
            {explanation.expressions.map((exp, idx) => (
              <li key={idx}>
                <strong>{exp.term}</strong> — {exp.meaningPt}
                {exp.example && <span className="explanation-example">Ex.: &ldquo;{exp.example}&rdquo;</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {explanation.grammarNotes.length > 0 && (
        <div className="explanation-section">
          <h4>Pontos de Gramática</h4>
          <ul>
            {explanation.grammarNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {explanation.pronunciationTip && (
        <div className="explanation-tip">
          <Volume2 size={15} />
          <span>
            <strong>Dica de Listening:</strong> {explanation.pronunciationTip}
          </span>
        </div>
      )}
    </div>
  );
}
