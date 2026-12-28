import contextEngineering from "./covers/context-engineering.jpg";
import philosophyOfSoftwareDesign from "./covers/philosophy-of-software-design.jpg";

// Everything on the /readings bookshelf, newest first. The first one is open when the page loads.
// To add one, put it at the top. Its size and colour on the shelf are worked out for you.
export type Read = {
  title: string;
  by: string;
  short?: string; // shorter author name for a book's spine
  year: number; // when it was published
  kind: "book" | "article";
  finished: string | null; // "2026-12-27", or null while still reading
  note?: string; // what stuck
  href?: string;
  art?: string; // an article's own picture, or a book's real cover. Without one, a pattern is drawn from the title.
};

export const reads: Read[] = [
  {
    title: "A Philosophy of Software Design",
    by: "John Ousterhout",
    short: "Ousterhout",
    year: 2018,
    kind: "book",
    finished: null,
    href: "https://web.stanford.edu/~ouster/cgi-bin/aposd.php",
    art: philosophyOfSoftwareDesign,
  },
  {
    title: "Architecture Decision Record",
    by: "Martin Fowler",
    year: 2026,
    kind: "article",
    finished: "2026-12-27",
    note: "Leaving a trace when you touch existing architecture helps you know why decisions were made along the way, and helps you get feedback from your team. Keep it short, and if it grows, link to another file. If a decision changes, supersede it with a new one instead of editing it directly.",
    href: "https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html",
  },
  {
    title: "Effective context engineering for AI agents",
    by: "Anthropic",
    year: 2025,
    kind: "article",
    finished: "2026-12-27",
    note: "A model works best when it sees only what it needs. Think of a desk: the more paper on it, the easier it is to miss the page that matters.",
    href: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
    art: contextEngineering,
  },
];
