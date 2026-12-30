export interface DictationToken {
  index: number;
  char: string;
  isTypeable: boolean;
}

export interface WordRange {
  start: number;
  end: number;
  word: string;
  letterCount: number;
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

function isWordBoundaryChar(token: DictationToken): boolean {
  if (token.isTypeable) return false;
  return token.char !== "'" && token.char !== "’" && token.char !== "-";
}

/**
 * Returns the full word range containing `cursor` (using token indices [start, end)).
 */
export function getCurrentWordRange(tokens: DictationToken[], cursor: number): WordRange | null {
  if (cursor >= tokens.length) return null;

  let start = cursor;
  while (start > 0 && !isWordBoundaryChar(tokens[start - 1])) {
    start--;
  }

  let end = cursor;
  while (end < tokens.length && !isWordBoundaryChar(tokens[end])) {
    end++;
  }

  const slice = tokens.slice(start, end);
  const word = slice.map((t) => t.char).join("");
  const letterCount = slice.filter((t) => t.isTypeable).length;

  return { start, end, word, letterCount };
}

/**
 * Reveals the rest of the current word (up to the next word boundary).
 */
export function findHintEndIndex(tokens: DictationToken[], currentCursor: number): number {
  if (currentCursor >= tokens.length) return tokens.length;
  const range = getCurrentWordRange(tokens, currentCursor);
  if (!range) return tokens.length;
  return findNextTypeableIndex(tokens, range.end);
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
