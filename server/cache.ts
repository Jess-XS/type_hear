import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { LessonData } from "../shared/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.join(__dirname, "cache");

function ensureCacheDir(): void {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }
}

function getCachePath(videoId: string): string | null {
  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;
  return path.join(CACHE_DIR, `${videoId}.json`);
}

export function readCachedLesson(videoId: string): LessonData | null {
  const filePath = getCachePath(videoId);
  if (!filePath || !fs.existsSync(filePath)) return null;

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as LessonData;
  } catch {
    return null;
  }
}

export function writeCachedLesson(lesson: LessonData): void {
  const filePath = getCachePath(lesson.videoId);
  if (!filePath) return;

  ensureCacheDir();
  fs.writeFileSync(filePath, JSON.stringify(lesson, null, 2), "utf-8");
}
