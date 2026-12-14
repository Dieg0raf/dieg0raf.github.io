// "Decode" transition for the EDI ⇄ human toggle: every character starts scrambled
// on screen and settles to its real value, top first, over DURATION ms.
// It only rewrites text nodes in place (monospace font, so nothing shifts) and
// puts the real text back at the end, so React's DOM stays in sync.

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789*~>";
const DURATION = 450;

export function decode(root: HTMLElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const nodes: { node: Text; text: string }[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.nodeValue?.trim()) continue;
    // Only what's on screen; off-screen text would just stretch the sweep where nobody sees it.
    const box = node.parentElement?.getBoundingClientRect();
    if (box && box.bottom > 0 && box.top < window.innerHeight) nodes.push({ node, text: node.nodeValue });
  }
  const total = nodes.reduce((sum, n) => sum + n.text.length, 0);
  const restore = () => nodes.forEach(({ node, text }) => (node.nodeValue = text));

  let frame = 0;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / DURATION);
    if (p === 1) return restore();
    // A character settles once the sweep passes it; the slope lets the last ones finish on time.
    const settledUpTo = (p * 1.15 - 0.1) * total;
    let i = 0;
    for (const { node, text } of nodes) {
      let out = "";
      for (const ch of text) {
        out += ch === " " || i < settledUpTo ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        i++;
      }
      node.nodeValue = out;
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    restore();
  };
}
