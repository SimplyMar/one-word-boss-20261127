// Writes a single word (1..30 UTF-8 code points) describing a boss to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 30;

const BOSS_WORD = "Hovercraft";

function verifyBossToken(word: string): void {
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(`Boss word must be pure alphabetic characters: ${word}`);
  }
  const bytes = Buffer.byteLength(word, "utf8");
  if (bytes < 1 || bytes > 30) {
    throw new Error(`Unexpected UTF-8 byte count for boss word: ${bytes}`);
  }
}

function formatBossWord(raw: string): string {
  const word = raw.trim();
  if (word.length === 0 || /\s/.test(word)) {
    throw new Error("Boss entry must be a single word with no whitespace");
  }
  const codePoints = [...word].length;
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Boss word length ${codePoints} exceeds 1..${MAX_CODE_POINTS}`);
  }
  verifyBossToken(word);
  return word;
}

function writeBossEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on non-POSIX filesystems.
  }
}

writeBossEntry(OUTPUT_PATH, formatBossWord(BOSS_WORD));
