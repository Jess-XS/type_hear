export interface DictationToken {
  index: number;
  char: string;
  isTypeable: boolean;
}

export function isTypeableChar(ch: string): boolean {
  return /[a-zA-Z0-9]/.test(ch);
}

export function tokenizePhrase(text: string): DictationToken[] {
  return Array.from(text).map((char, index) => ({
    index,
    char,
    isTypeable: isTypeableChar(char),
  }));
}

export function findNextTypeableIndex(tokens: DictationToken[], fromIndex: number): number {
  for (let i = fromIndex; i < tokens.length; i++) {
    if (tokens[i].isTypeable) return i;
  }
  return tokens.length;
}

/**
 * Reveals the rest of the current word (up to the next space or punctuation boundary).
 */
export function findHintEndIndex(tokens: DictationToken[], currentCursor: number): number {
  if (currentCursor >= tokens.length) return tokens.length;

  let i = currentCursor;
  // Advance across the current word's typeable characters (and internal apostrophes/hyphens)
  while (i < tokens.length) {
    const ch = tokens[i].char;
    if (ch === " ") break;
    if (!tokens[i].isTypeable && ch !== "'" && ch !== "’" && ch !== "-") break;
    i++;
  }
  return findNextTypeableIndex(tokens, i);
}

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => /[a-zA-Z0-9]/.test(w)).length;
}

export function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
