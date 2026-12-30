import type { Phrase } from "../shared/types.js";

export interface RawSegment {
  start: number;
  duration: number;
  text: string;
}

export interface YouTubeTranscriptResult {
  videoId: string;
  title: string;
  channel: string;
  phrases: Phrase[];
}

const ANDROID_USER_AGENT = "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip";
const WEB_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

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

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function cleanCaptionText(raw: string): string {
  return decodeHtmlEntities(raw)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\([^)]*(?:music|applause|laughter|cheering)[^)]*\)/gi, "")
    .replace(/♪+/g, "")
    .replace(/^[-–—\s]+/, "")
    .trim();
}

interface CaptionTrack {
  baseUrl: string;
  languageCode: string;
  kind?: string;
}

interface PlayerData {
  title: string;
  channel: string;
  tracks: CaptionTrack[];
}

function selectEnglishTrack(tracks: CaptionTrack[]): CaptionTrack | null {
  if (!tracks || tracks.length === 0) return null;

  const manualEn = tracks.find(
    (t) => /^en(-[A-Za-z]+)?$/i.test(t.languageCode) && t.kind !== "asr"
  );
  if (manualEn) return manualEn;

  const autoEn = tracks.find((t) => /^en(-[A-Za-z]+)?$/i.test(t.languageCode));
  if (autoEn) return autoEn;

  return null;
}

function extractInitialPlayerResponse(html: string): PlayerData | null {
  const marker = "ytInitialPlayerResponse = ";
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) return null;

  const jsonStart = startIdx + marker.length;
  let depth = 0;
  let inString = false;
  let escaped = false;
  let jsonEnd = -1;

  for (let i = jsonStart; i < html.length; i++) {
    const ch = html[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\" && inString) {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString) {
      if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) {
          jsonEnd = i + 1;
          break;
        }
      }
    }
  }

  if (jsonEnd === -1) return null;

  try {
    const parsed = JSON.parse(html.slice(jsonStart, jsonEnd)) as {
      videoDetails?: { title?: string; author?: string };
      captions?: {
        playerCaptionsTracklistRenderer?: {
          captionTracks?: CaptionTrack[];
        };
      };
    };

    return {
      title: parsed.videoDetails?.title ?? "YouTube Video",
      channel: parsed.videoDetails?.author ?? "YouTube",
      tracks: parsed.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [],
    };
  } catch {
    return null;
  }
}

async function fetchPlayerData(videoId: string): Promise<PlayerData | null> {
  const watchRes = await fetch(`https://www.youtube.com/watch?v=${videoId}&hl=en`, {
    headers: {
      "Accept-Language": "en-US,en;q=0.9",
      "User-Agent": WEB_USER_AGENT,
    },
  });

  if (!watchRes.ok) return null;
  const html = await watchRes.text();
  const keyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/);

  if (keyMatch?.[1]) {
    try {
      const innertubeRes = await fetch(
        `https://www.youtube.com/youtubei/v1/player?key=${keyMatch[1]}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": ANDROID_USER_AGENT,
          },
          body: JSON.stringify({
            context: {
              client: {
                clientName: "ANDROID",
                clientVersion: "20.10.38",
                hl: "en",
                gl: "US",
              },
            },
            videoId,
          }),
        }
      );

      if (innertubeRes.ok) {
        const data = (await innertubeRes.json()) as {
          videoDetails?: { title?: string; author?: string };
          captions?: {
            playerCaptionsTracklistRenderer?: {
              captionTracks?: CaptionTrack[];
            };
          };
        };
        const tracks = data.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [];
        if (tracks.length > 0) {
          return {
            title: data.videoDetails?.title ?? `YouTube Video (${videoId})`,
            channel: data.videoDetails?.author ?? "YouTube",
            tracks,
          };
        }
      }
    } catch {
      // Fallback to watch page response below
    }
  }

  return extractInitialPlayerResponse(html);
}

function parseTimedTextBody(body: string): RawSegment[] {
  const trimmed = body.trim();
  if (!trimmed) return [];

  // Format 1: json3
  if (trimmed.startsWith("{")) {
    try {
      const data = JSON.parse(trimmed) as {
        events?: Array<{
          tStartMs?: number;
          dDurationMs?: number;
          segs?: Array<{ utf8?: string }>;
        }>;
      };
      const segments: RawSegment[] = [];
      for (const ev of data.events ?? []) {
        if (!ev.segs || typeof ev.tStartMs !== "number") continue;
        const combined = cleanCaptionText(ev.segs.map((s) => s.utf8 ?? "").join(""));
        if (!combined) continue;
        segments.push({
          start: ev.tStartMs / 1000,
          duration: (ev.dDurationMs ?? 2500) / 1000,
          text: combined,
        });
      }
      if (segments.length > 0) return segments;
    } catch {
      // Continue to XML parsers
    }
  }

  // Format 2: timedtext format="3" (<p t="ms" d="ms"><s t="offset">...</s></p>)
  // Splits at sentence punctuation or noticeable pauses using word-level timestamps
  if (trimmed.includes("<p ")) {
    const segments: RawSegment[] = [];
    const pRegex = /<p\b[^>]*\bt="(\d+)"[^>]*>([\s\S]*?)<\/p>/g;
    let match: RegExpExecArray | null;

    while ((match = pRegex.exec(trimmed)) !== null) {
      const fullTag = match[0];
      const pStartMs = parseInt(match[1], 10);
      const durMatch = fullTag.match(/\bd="(\d+)"/);
      const pDurMs = durMatch ? parseInt(durMatch[1], 10) : 2500;
      const inner = match[2];

      const sRegex = /<s\b([^>]*)>([\s\S]*?)<\/s>/g;
      const wordItems: Array<{ startSec: number; text: string }> = [];
      let sm: RegExpExecArray | null;
      while ((sm = sRegex.exec(inner)) !== null) {
        const offMatch = sm[1].match(/\bt="(\d+)"/);
        const offsetMs = offMatch ? parseInt(offMatch[1], 10) : 0;
        const wordText = cleanCaptionText(sm[2]);
        if (!wordText) continue;
        wordItems.push({
          startSec: (pStartMs + offsetMs) / 1000,
          text: wordText,
        });
      }

      if (wordItems.length === 0) {
        const cleaned = cleanCaptionText(inner);
        if (cleaned && !Number.isNaN(pStartMs)) {
          segments.push({
            start: pStartMs / 1000,
            duration: Math.max(0.5, pDurMs / 1000),
            text: cleaned,
          });
        }
        continue;
      }

      let chunkStart = wordItems[0].startSec;
      let chunkWords: string[] = [];
      let prevWordSec = wordItems[0].startSec;

      for (let i = 0; i < wordItems.length; i++) {
        const item = wordItems[i];
        const gapFromPrev = item.startSec - prevWordSec;

        if (chunkWords.length > 0 && gapFromPrev >= 0.85) {
          segments.push({
            start: chunkStart,
            duration: Math.max(0.4, item.startSec - chunkStart - 0.08),
            text: chunkWords.join(" "),
          });
          chunkStart = item.startSec;
          chunkWords = [];
        }

        chunkWords.push(item.text);
        prevWordSec = item.startSec;

        if (/[.!?]["']?$/.test(item.text)) {
          const nextStartSec =
            i + 1 < wordItems.length ? wordItems[i + 1].startSec : (pStartMs + pDurMs) / 1000;
          segments.push({
            start: chunkStart,
            duration: Math.max(0.4, nextStartSec - chunkStart - 0.06),
            text: chunkWords.join(" "),
          });
          chunkWords = [];
          if (i + 1 < wordItems.length) {
            chunkStart = wordItems[i + 1].startSec;
          }
        }
      }

      if (chunkWords.length > 0) {
        const endSec = (pStartMs + pDurMs) / 1000;
        segments.push({
          start: chunkStart,
          duration: Math.max(0.4, endSec - chunkStart),
          text: chunkWords.join(" "),
        });
      }
    }

    if (segments.length > 0) return segments;
  }

  // Format 3: classic XML (<text start="sec" dur="sec">...</text>)
  const segments: RawSegment[] = [];
  const textRegex = /<text\s+start="([^"]+)"(?:\s+dur="([^"]+)")?[^>]*>([\s\S]*?)<\/text>/g;
  let match: RegExpExecArray | null;

  while ((match = textRegex.exec(trimmed)) !== null) {
    const start = parseFloat(match[1]);
    const duration = match[2] ? parseFloat(match[2]) : 2.5;
    const cleaned = cleanCaptionText(match[3]);
    if (!cleaned || Number.isNaN(start)) continue;
    segments.push({ start, duration, text: cleaned });
  }

  return segments;
}

async function fetchSegmentsFromTrack(baseUrl: string): Promise<RawSegment[]> {
  const res = await fetch(baseUrl, {
    headers: { "User-Agent": ANDROID_USER_AGENT },
  });
  if (!res.ok) {
    throw new Error("Não foi possível baixar o arquivo de legendas do YouTube.");
  }
  const body = await res.text();
  return parseTimedTextBody(body);
}

export function mergeSegmentsToPhrases(segments: RawSegment[]): Phrase[] {
  const phrases: Phrase[] = [];
  let bufferText = "";
  let bufferStart = 0;
  let bufferEnd = 0;

  // Clamp display durations that overlap the next segment (common in YouTube srv3 captions)
  const normalized = segments.map((seg, idx) => {
    const rawEnd = seg.start + Math.max(0.4, seg.duration);
    const nextStart = idx + 1 < segments.length ? segments[idx + 1].start : rawEnd;
    const effectiveEnd =
      nextStart > seg.start + 0.25 ? Math.min(rawEnd, nextStart + 0.15) : rawEnd;
    return {
      start: seg.start,
      end: Math.max(seg.start + 0.4, effectiveEnd),
      text: seg.text,
    };
  });

  const flush = () => {
    const text = bufferText.replace(/\s+/g, " ").trim();
    if (!text || !/[a-zA-Z]/.test(text)) {
      bufferText = "";
      return;
    }
    phrases.push({
      id: phrases.length,
      start: Number(Math.max(0, bufferStart).toFixed(2)),
      end: Number(Math.max(bufferStart + 0.8, bufferEnd).toFixed(2)),
      text,
    });
    bufferText = "";
  };

  for (const seg of normalized) {
    if (!bufferText) {
      bufferText = seg.text;
      bufferStart = seg.start;
      bufferEnd = seg.end;
    } else {
      const gap = seg.start - bufferEnd;
      const candidate = `${bufferText} ${seg.text}`;
      const wordCount = candidate.split(/\s+/).length;
      const endsSentence = /[.!?]["']?$/.test(bufferText);

      if (endsSentence || gap > 1.2 || wordCount > 14 || seg.end - bufferStart > 7.5) {
        flush();
        bufferText = seg.text;
        bufferStart = seg.start;
        bufferEnd = seg.end;
      } else {
        bufferText = candidate;
        bufferEnd = seg.end;
      }
    }
  }
  flush();

  return phrases;
}

export async function fetchYouTubeTranscript(videoId: string): Promise<YouTubeTranscriptResult> {
  const playerData = await fetchPlayerData(videoId);

  if (!playerData) {
    throw new Error(
      "Não foi possível acessar os dados deste vídeo no YouTube. Tente outro vídeo ou use a opção de colar legenda (.srt)."
    );
  }

  const track = selectEnglishTrack(playerData.tracks);
  if (!track) {
    throw new Error(
      "Este vídeo não possui legendas em inglês disponíveis no YouTube. Você pode escolher uma cena da Biblioteca Curada ou colar uma legenda .srt."
    );
  }

  const segments = await fetchSegmentsFromTrack(track.baseUrl);
  const phrases = mergeSegmentsToPhrases(segments);

  if (phrases.length === 0) {
    throw new Error("A legenda deste vídeo veio vazia. Tente outro vídeo ou cole um arquivo .srt.");
  }

  return {
    videoId,
    title: playerData.title,
    channel: playerData.channel,
    phrases,
  };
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
    const segments: RawSegment[] = [];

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
      const text = cleanCaptionText(lines.slice(timeLineIdx + 1).join(" "));
      if (!text) continue;

      segments.push({ start, duration: Math.max(0.8, end - start), text });
    }
    return mergeSegmentsToPhrases(segments);
  }

  const lines = trimmed
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => cleanCaptionText(l))
    .filter((l) => /[a-zA-Z]/.test(l));

  return lines.map((text, idx) => ({
    id: idx,
    start: idx * 5,
    end: (idx + 1) * 5,
    text,
  }));
}
