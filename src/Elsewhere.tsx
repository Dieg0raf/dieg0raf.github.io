import { useState, type MouseEvent } from "react";
import { elsewhere, type Link } from "./data";

// Hovering (or focusing) a link slides up a small card showing what's behind it.
// Touch screens have no hover, so there the cards stay hidden and links work as usual.

const canHover = () => window.matchMedia("(hover: hover)").matches;

function Card({ l, copied }: { l: Link; copied: boolean }) {
  switch (l.peek) {
    case "resume":
      return <img className="sheet" src="/resume-preview.webp" alt="" loading="lazy" />;
    case "github":
      return (
        <>
          <div className="who">
            <img src="https://github.com/dieg0raf.png?size=64" alt="" loading="lazy" />
            <div>
              <b>Dieg0raf</b>
              <div className="dim">github.com/dieg0raf</div>
            </div>
          </div>
          <div className="dim">Code, side projects and systems experiments</div>
        </>
      );
    case "linkedin":
      return (
        <>
          <div className="k">LinkedIn</div>
          <b>Diego Rafael</b>
          <div>
            Full Stack Engineer at RetailReady <span className="o">YC W24</span>
          </div>
          <div className="dim">San Francisco, CA</div>
        </>
      );
    case "email":
      return (
        <>
          <div className="k">Email</div>
          <b>{l.href.replace("mailto:", "")}</b>
          <div className={copied ? "o" : "dim"}>{copied ? "copied ✓" : "click to copy"}</div>
        </>
      );
    default:
      return null;
  }
}

function PeekLink({ l }: { l: Link }) {
  const [copied, setCopied] = useState(false);
  // With a mouse, clicking Email copies the address instead of opening a mail app.
  const onClick = (e: MouseEvent) => {
    if (l.peek !== "email" || !canHover() || !navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(l.href.replace("mailto:", "")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  const external = l.peek === "resume" ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <span className="peek-wrap">
      <a href={l.href} onClick={onClick} {...external}>
        {l.name}
      </a>
      <span className={`peek peek-${l.peek}`} aria-hidden="true">
        <Card l={l} copied={copied} />
      </span>
    </span>
  );
}

export default function Elsewhere() {
  return (
    <div className="links">
      {elsewhere.map((l) => (
        <PeekLink key={l.name} l={l} />
      ))}
    </div>
  );
}
