import { reads, type Read } from "./data";

export const isBook = (r: Read) => r.kind === "book";

// How a spine looks. Size comes from the title, so it never changes between visits
const COLOURS = [["#1d1d1b", "#fff"], ["#c99a63", "#2b1b06"], ["#dcdcd5", "#1d1d1b"], ["#4d5a55", "#fff"], ["#e8590c", "#160700"], ["#2e3d49", "#fff"], ["#b3b2a6", "#1d1d1b"], ["#84401f", "#fff"]];
export const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// Counted from the oldest book, so adding a new one never recolours the others
const books = reads.filter(isBook).reverse();
export function colour(r: Read) {
  const i = books.indexOf(r);
  const [background, color] = COLOURS[(i + Math.floor(i / COLOURS.length) * 3) % COLOURS.length];
  return { background, color };
}

// `roomy` is for phones and tablets: wide enough to tap with a thumb, with bigger text on the articles
export function spineSize(r: Read, roomy: boolean) {
  const h = hash(r.title);
  const book = isBook(r);
  const letter = book ? 7.9 : roomy ? 7.4 : 6.8;
  const by = book ? (r.short ?? r.by).length * 6.7 + 12 : 0;
  let title = r.title;
  let w = book ? 30 + (h % 5) * 5 : 25;
  let need = title.length * letter + 30 + by;
  // Long title: put it on two lines and make the spine thicker
  if (need > 326) {
    const mid = title.length / 2;
    const spaces = [...title].flatMap((c, i) => (c === " " ? [i] : []));
    const cut = spaces.sort((x, y) => Math.abs(x - mid) - Math.abs(y - mid))[0];
    title = title.slice(0, cut) + "\n" + title.slice(cut + 1);
    need = Math.max(cut, title.length - cut) * letter + 30 + by;
    w = Math.max(w, book ? 46 : roomy ? 42 : 36);
  }
  if (roomy) w = Math.max(w, 34);
  return { title, w, h: Math.min(326, Math.max(need, (book ? 236 : 222) + ((h >> 4) % 6) * 14)) };
}
