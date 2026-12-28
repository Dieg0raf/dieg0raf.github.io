import { useLayoutEffect, useRef } from "react";
import type { Read } from "./data";
import { colour, hash, isBook, spineSize } from "./spine";

const HEIGHT = 252; // same as .cover in readings.css

// Colours for the drawn patterns: a background, then three for the shapes
const PALETTES = [
  ["#2e3d49", "#e8590c", "#e6c79c", "#7f9a90"],
  ["#e8590c", "#1d1d1b", "#f4e3c8", "#84401f"],
  ["#e6c79c", "#84401f", "#e8590c", "#2e3d49"],
  ["#4d5a55", "#e6c79c", "#e8590c", "#dcdcd5"],
  ["#84401f", "#e6c79c", "#f0a070", "#1d1d1b"],
];
const COLUMNS = 6, ROWS = 4;
const SHAPES = ["M0 0H1A1 1 0 0 1 0 1Z", "M1 0V1A1 1 0 0 1 0 0Z", "M1 1H0A1 1 0 0 1 1 0Z", "M0 1V0A1 1 0 0 1 1 1Z", "M0 0H1L0 1Z", "M.5 .12A.38 .38 0 1 0 .5 .88A.38 .38 0 1 0 .5 .12Z"];

// For an article with no picture. It is worked out from the title, so each one is different but never changes.
function Pattern({ title }: { title: string }) {
  const [background, ...shapes] = PALETTES[hash(title) % PALETTES.length];
  return (
    <svg viewBox={`0 0 ${COLUMNS} ${ROWS}`} preserveAspectRatio="xMidYMid slice" style={{ background }}>
      {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
        const n = hash(`${i} ${title} ${i * 7}`) >>> 3;
        return <path key={i} d={SHAPES[n % SHAPES.length]} fill={shapes[(n >>> 6) % shapes.length]} transform={`translate(${i % COLUMNS} ${Math.floor(i / COLUMNS)})`} />;
      })}
    </svg>
  );
}

function Front({ r }: { r: Read }) {
  if (isBook(r) && r.art) return <img className="cover-full" src={r.art} alt="" />;
  return (
    <div className="magazine">
      <p>{r.by}</p>
      {r.art ? <img src={r.art} alt="" /> : <Pattern title={r.title} />}
      <b>{r.title}</b>
    </div>
  );
}

// Lifts the clicked spine off the shelf, brings it down here and turns it until you see the front.
// `spine` is null when the page first loads: the cover is then simply there.
export default function Cover({ r, spine, roomy }: { r: Read; spine: HTMLElement | null; roomy: boolean }) {
  const book = useRef<HTMLDivElement>(null);
  const size = spineSize(r, roomy);
  const resting = `translate(0px, 0px) scale(1) perspective(1200px) rotateY(${isBook(r) ? 16 : 7}deg)`;

  useLayoutEffect(() => {
    const el = book.current!;
    if (!spine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = spine.getBoundingClientRect();
    const to = el.parentElement!.getBoundingClientRect();
    const x = from.right - to.left;
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    const onShelf = (lift: number) => `translate(${x}px, ${y - lift}px) scale(${from.height / to.height}) perspective(1200px) rotateY(90deg)`;
    const timing = { duration: 850, easing: "ease-out" };
    const moves = [
      el.animate([{ transform: onShelf(0) }, { transform: onShelf(34), offset: 0.2, easing: "cubic-bezier(0.5, 0, 0.2, 1)" }, { transform: resting }], timing),
      el.querySelector(".spine-text")!.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], timing),
    ];
    return () => moves.forEach((m) => m.cancel());
  }, [spine, resting]);

  const look = isBook(r) ? colour(r) : { background: "#fff", color: "#3a3a38" };
  return (
    <div className="cover" aria-hidden="true">
      <div className="cover-book" ref={book} style={{ transform: resting }}>
        <div className="cover-front">
          <Front r={r} />
        </div>
        <div className="cover-side" style={{ ...look, width: (size.w * HEIGHT) / size.h }}>
          <span className="spine-text">
            <span className="spine-title">{size.title}</span>
            {isBook(r) && <span className="spine-by">{r.short ?? r.by}</span>}
          </span>
        </div>
      </div>
    </div>
  );
}
