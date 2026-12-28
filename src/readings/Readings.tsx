import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Stars from "../Stars";
import { reads, type Read } from "./data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const when = (d: string | null) => (d ? `${MONTHS[+d.slice(5) - 1]} ${d.slice(0, 4)}` : "Reading now");
const isBook = (r: Read) => r.kind === "book";

// ---- How a spine looks. Size comes from the title, so it never changes between visits ----
const GAP = 3;
const COLOURS = [["#1d1d1b", "#fff"], ["#c99a63", "#2b1b06"], ["#dcdcd5", "#1d1d1b"], ["#4d5a55", "#fff"], ["#e8590c", "#160700"], ["#2e3d49", "#fff"], ["#b3b2a6", "#1d1d1b"], ["#84401f", "#fff"]];
const TOUCH = window.matchMedia("(pointer: coarse)").matches;
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// Counted from the oldest book, so adding a new one never recolours the others
const books = reads.filter(isBook).reverse();
function colour(r: Read) {
  const i = books.indexOf(r);
  const [background, color] = COLOURS[(i + Math.floor(i / COLOURS.length) * 3) % COLOURS.length];
  return { background, color };
}

// `roomy` is for phones and tablets: wide enough to tap with a thumb, with bigger text on the articles
function spineSize(r: Read, roomy: boolean) {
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

// Fill each shelf from left to right, then start the next one. If only a little would spill over, slim everything
// by up to 10% to avoid it. Then even the shelves out, so the last one is never left with a single book.
function toRows(items: Read[], width: number) {
  const roomy = TOUCH || width < 480;
  const widths = items.map((r) => spineSize(r, roomy).w);
  const fill = (limit: number, slim: number) => {
    const rows: Read[][] = [[]];
    let used = 0;
    items.forEach((r, i) => {
      const w = widths[i] * slim;
      if (used + w > limit && used > 0) {
        rows.push([]);
        used = 0;
      }
      rows[rows.length - 1].push(r);
      used += w + GAP;
    });
    return rows;
  };
  const normal = fill(width, 1);
  const slim = fill(width, 0.9).length < normal.length ? 0.9 : 1;
  const count = slim === 1 ? normal.length : fill(width, slim).length;
  let limit = width;
  while (limit > 60 && fill(limit - 6, slim).length === count) limit -= 6;
  return { rows: fill(limit, slim), slim, roomy };
}

function useShelfWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(612);
  useLayoutEffect(() => {
    const el = ref.current!;
    const read = () => setWidth(el.clientWidth - 20);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function Details({ r }: { r: Read }) {
  return (
    <div className="open-read" aria-live="polite">
      <div>
        <p className="open-title">{r.href ? <a href={r.href}>{r.title}</a> : r.title}</p>
        {r.note && <p className="note">{r.note}</p>}
      </div>
      <dl>
        <dt>By</dt>
        <dd>
          {r.by}, {r.year}
        </dd>
        <dt>{r.finished ? "Finished" : "Status"}</dt>
        <dd>{when(r.finished)}</dd>
      </dl>
    </div>
  );
}

export default function Readings() {
  const [open, setOpen] = useState(reads[0]);
  const [ref, width] = useShelfWidth();
  const { rows, slim, roomy } = toRows(reads, width);
  const lastRow = rows[rows.length - 1].reduce((sum, r) => sum + spineSize(r, roomy).w * slim + GAP, 0);

  // The details open under the shelf you clicked. Keep the clicked spine still while the page moves around it.
  const clicked = useRef<{ el: HTMLElement; top: number } | null>(null);
  const pick = (r: Read) => (e: MouseEvent<HTMLElement>) => {
    clicked.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    setOpen(r);
  };
  useLayoutEffect(() => {
    const c = clicked.current;
    if (c) window.scrollBy(0, c.el.getBoundingClientRect().top - c.top);
    clicked.current = null;
  }, [open]);

  return (
    <main>
      <Stars />
      <header>
        <h1>Readings</h1>
        <p className="title">
          <a href="/">Diego Rafael</a>
        </p>
        <p className="intro">Books and articles that changed how I build things. Pick one to see what stuck.</p>
      </header>

      <div ref={ref} className={roomy ? "roomy" : undefined}>
        {rows.map((row, n) => (
          <div key={n} className="bay">
            <div className="case">
              <div className="shelf">
                {row.map((r) => {
                  const s = spineSize(r, roomy);
                  const size = { "--w": s.w * slim, "--h": `${s.h}px` } as CSSProperties;
                  return (
                    <button key={r.title} className={isBook(r) ? "spine" : "spine thin"} aria-pressed={open === r} onClick={pick(r)} style={isBook(r) ? { ...size, ...colour(r) } : size}>
                      <span className="spine-text">
                        <span className="spine-title">{s.title}</span>
                        {isBook(r) && <span className="spine-by">{r.short ?? r.by}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              {n === rows.length - 1 && width - lastRow > 110 && <span className="carton" aria-hidden="true" />}
            </div>
            {row.includes(open) && <Details r={open} />}
          </div>
        ))}
      </div>
    </main>
  );
}
