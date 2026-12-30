import type { Phrase } from "./types.js";

export function extractVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const parts = url.pathname.split("/").filter(Boolean);
      if ((parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") && parts[1]) {
        return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    const match = trimmed.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  }

  return null;
}

export function cleanSubtitleText(raw: string): string {
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\([^)]*(?:music|applause|laughter|cheering)[^)]*\)/gi, "")
    .replace(/♪+/g, "")
    .replace(/^[-–—\s]+/, "")
    .trim();
}

function parseSrtTimestamp(ts: string): number {
  const normalized = ts.trim().replace(",", ".");
  const parts = normalized.split(":").map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

export function parseManualSubtitles(raw: string): Phrase[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];

  const timeRegex =
    /(\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3})\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3})/;

  if (timeRegex.test(trimmed)) {
    const blocks = trimmed.replace(/\r\n/g, "\n").split(/\n{2,}/);
    const phrases: Phrase[] = [];

    for (const block of blocks) {
      const lines = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const timeLineIdx = lines.findIndex((l) => timeRegex.test(l));
      if (timeLineIdx === -1) continue;

      const match = lines[timeLineIdx].match(timeRegex);
      if (!match) continue;

      const start = parseSrtTimestamp(match[1]);
      const end = parseSrtTimestamp(match[2]);
      const text = cleanSubtitleText(lines.slice(timeLineIdx + 1).join(" "));
      if (!text || !/[a-zA-Z]/.test(text)) continue;

      phrases.push({
        id: phrases.length,
        start: Number(Math.max(0, start).toFixed(2)),
        end: Number(Math.max(start + 0.5, end).toFixed(2)),
        text,
      });
    }
    return phrases;
  }

  const lines = trimmed
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => cleanSubtitleText(l))
    .filter((l) => /[a-zA-Z]/.test(l));

  return lines.map((text, idx) => ({
    id: idx,
    start: idx * 5,
    end: (idx + 1) * 5,
    text,
  }));
}
