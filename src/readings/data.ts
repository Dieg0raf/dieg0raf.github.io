// Everything on the /readings bookshelf, newest first. The first one is open when the page loads.
// To add one, put it at the top. Its size and colour on the shelf are worked out for you.
export type Read = {
  title: string;
  by: string;
  short?: string; // shorter author name for a book's spine
  year: number; // when it was published
  kind: "book" | "article";
  finished: string | null; // "2026-12", or null while still reading
  note?: string; // what stuck
  href?: string;
};

export const reads: Read[] = [
  {
    title: "Effective context engineering for AI agents",
    by: "Anthropic",
    year: 2025,
    kind: "article",
    finished: "2026-12",
    note: "A model works best when it sees only what it needs. Think of a desk: the more paper on it, the easier it is to miss the page that matters.",
    href: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
  },
];
