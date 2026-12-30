export interface PhraseExplanation {
  summaryPt: string;
  grammarNotes: string[];
  expressions: Array<{
    term: string;
    meaningPt: string;
    example?: string;
  }>;
  pronunciationTip?: string;
}

export interface Phrase {
  id: number;
  start: number;
  end: number;
  text: string;
  translationPt?: string;
  explanation?: PhraseExplanation;
}

export type DifficultyLevel = "Iniciante" | "Intermediário" | "Avançado";

export interface LessonData {
  videoId: string;
  title: string;
  channel?: string;
  category?: string;
  level?: DifficultyLevel;
  levelDescription?: string;
  source: "curated" | "youtube" | "manual";
  aiEnhanced: boolean;
  phrases: Phrase[];
}

export interface CuratedLessonSummary {
  videoId: string;
  title: string;
  channel: string;
  category: string;
  level: DifficultyLevel;
  levelDescription: string;
  durationLabel: string;
  description: string;
  phraseCount: number;
}
