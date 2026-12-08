import type { StrategyDocument } from "@/types";

export interface DataRoomAnswer {
  found: boolean;
  answer: string;
  sourceName?: string;
  sourceDate?: string;
  quote?: string;
}

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/[^a-z0-9\s%-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP.has(t));
}

const STOP = new Set([
  "the",
  "and",
  "for",
  "are",
  "what",
  "how",
  "does",
  "this",
  "that",
  "with",
  "from",
  "about",
  "into",
  "have",
  "has",
  "was",
  "were",
  "can",
  "you",
  "any",
  "our",
  "please",
]);

/** Answer ONLY from approved document text (no external knowledge). */
export function askDataRoom(
  question: string,
  documents: StrategyDocument[]
): DataRoomAnswer {
  const tokens = tokenize(question);
  if (tokens.length === 0 || documents.length === 0) {
    return { found: false, answer: "Not found in approved documents." };
  }

  let best: {
    doc: StrategyDocument;
    paragraph: string;
    score: number;
  } | null = null;

  for (const doc of documents) {
    const paragraphs = doc.text
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    for (const paragraph of paragraphs) {
      const lower = paragraph.toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (lower.includes(token)) score += 1;
      }
      if (score > 0 && (!best || score > best.score)) {
        best = { doc, paragraph, score };
      }
    }
  }

  if (!best || best.score === 0) {
    return { found: false, answer: "Not found in approved documents." };
  }

  const quote =
    best.paragraph.length > 320
      ? `${best.paragraph.slice(0, 317)}…`
      : best.paragraph;

  return {
    found: true,
    answer: `Matching passage from “${best.doc.name}” (${best.doc.lastUpdated}).`,
    sourceName: best.doc.name,
    sourceDate: best.doc.lastUpdated,
    quote,
  };
}
