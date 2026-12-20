import { KNOWLEDGE_BASE, type KnowledgeDoc } from "@/data/knowledge-base";

export interface RetrievedSource {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  score: number;
}

const STOPWORDS = new Set([
  "der",
  "die",
  "das",
  "und",
  "oder",
  "ein",
  "eine",
  "einer",
  "eines",
  "einem",
  "einen",
  "ist",
  "sind",
  "war",
  "wird",
  "werden",
  "hat",
  "haben",
  "mit",
  "von",
  "für",
  "auf",
  "aus",
  "bei",
  "zu",
  "im",
  "in",
  "an",
  "am",
  "als",
  "auch",
  "wie",
  "was",
  "wer",
  "wo",
  "wann",
  "warum",
  "wir",
  "ihr",
  "euch",
  "uns",
  "sie",
  "ich",
  "du",
  "mein",
  "meine",
  "ihre",
  "sich",
  "nicht",
  "noch",
  "nur",
  "aber",
  "kann",
  "können",
  "gibt",
  "über",
  "nach",
  "dem",
  "den",
  "des",
  "es",
  "so",
  "da",
  "ob",
  "mal",
  "bitte",
  "genau",
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s-]/g, " ");
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

export function retrieveRelevantDocs(
  query: string,
  topK = 3
): { docs: KnowledgeDoc[]; sources: RetrievedSource[] } {
  const queryTokens = tokenize(query);
  const normalizedQuery = normalize(query);

  const scored = KNOWLEDGE_BASE.map((doc) => {
    const normalizedTitle = normalize(doc.title);
    const normalizedCategory = normalize(doc.category);
    const normalizedContent = normalize(doc.content);
    const normalizedKeywords = doc.keywords.map(normalize);

    let score = 0;

    for (const kw of normalizedKeywords) {
      if (kw.length >= 2 && normalizedQuery.includes(kw)) {
        score += 6;
      }
    }

    for (const token of queryTokens) {
      if (normalizedTitle.includes(token)) score += 4;
      if (normalizedCategory.includes(token)) score += 2.5;
      if (normalizedKeywords.some((kw) => kw.includes(token) || token.includes(kw))) {
        score += 3.5;
      }
      const matches = normalizedContent.split(token).length - 1;
      if (matches > 0) {
        score += Math.min(matches, 4) * 1.25;
      }
    }

    return { doc, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const matched = scored.filter((item) => item.score > 0).slice(0, topK);
  const selected =
    matched.length > 0
      ? matched
      : scored.slice(0, 2).map((item) => ({ ...item, score: 1 }));

  const docs = selected.map((item) => item.doc);
  const sources: RetrievedSource[] = selected.map(({ doc, score }) => ({
    id: doc.id,
    title: doc.title,
    category: doc.category,
    excerpt:
      doc.content.length > 165
        ? `${doc.content.slice(0, 165).trim()}…`
        : doc.content,
    score: Math.round(score * 10) / 10,
  }));

  return { docs, sources };
}

export function buildGroundedFallbackAnswer(
  query: string,
  docs: KnowledgeDoc[]
): string {
  if (docs.length === 0) {
    return "Dazu finde ich in unserer aktuellen Beispiel-Wissensbasis leider keine direkte Information. Schreib Linus & Jasper gerne kurz über das Kontaktformular – sie melden sich persönlich bei dir.";
  }

  const primary = docs[0];
  const paragraphs = primary.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const summary = paragraphs.slice(0, 2).join("\n\n");
  return `${summary}\n\n(Hinweis: Direkt aus dem Dokument „${primary.title}“ beantwortet. Für individuelle Fragen zu deinem Betrieb vereinbare gerne ein kurzes Erstgespräch mit Linus & Jasper.)`;
}
