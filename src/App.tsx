import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Stars from "./Stars";
import Edi from "./Edi";
import { decode } from "./decode";
import { experience, education, projects, elsewhere, PROJECTS_SHOWN, RETAILREADY_URL, YC_URL, type Project } from "./data";

function YC() {
  return (
    <a className="yc" href={YC_URL}>
      YC W24
    </a>
  );
}

function Item({ left, children }: { left: string; children: ReactNode }) {
  return (
    <div className="item">
      <span className="left">{left}</span>
      <div>{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={title.toLowerCase()}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ProjectItem({ p, n }: { p: Project; n: number }) {
  return (
    <Item left={String(n).padStart(2, "0")}>
      <p className="name">
        <a href={p.href}>{p.name}</a>
        <span className="tech">{p.tech}</span>
      </p>
      {p.note && <p className="note">{p.note}</p>}
    </Item>
  );
}

export default function App() {
  const [showAll, setShowAll] = useState(false);
  const hidden = projects.length - PROJECTS_SHOWN;
  // "[ view as EDI ]" swaps the page for an X12 856 ship notice. Always opens in the normal view.
  const [edi, setEdi] = useState(false);
  const toggleEdi = () => setEdi(!edi);
  // Each switch (not the first page load) decodes the new view into place.
  const view = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    return view.current ? decode(view.current) : undefined;
  }, [edi]);
  return (
    <main>
      <Stars />
      <button className="edi-toggle" onClick={toggleEdi} aria-pressed={edi}>
        {edi ? "[ view as human ]" : "[ view as EDI ]"}
      </button>
      <div ref={view}>
        {edi ? (
          <Edi />
        ) : (
          <>
            <header>
              <h1>Diego Rafael</h1>
              <p className="title">
                Full Stack Engineer{" "}
                <span className="route" aria-label="Antioch, California to San Francisco, California">
                  <span className="sep">· </span>Antioch, CA
                  <span className="track" aria-hidden="true">
                    <span className="pkg" />
                  </span>
                  San Francisco, CA
                </span>
              </p>
              <p className="intro">
                Early engineer (#4) at <a href={RETAILREADY_URL}>RetailReady</a> <YC />. I build supply chain compliance software for brands
                that ship to big retailers.
              </p>
            </header>

            <Section title="Experience">
              {experience.map((j) => (
                <Item key={j.company} left={j.years}>
                  <p className="name">
                    <a href={j.href}>{j.company}</a>
                    {j.yc && (
                      <>
                        {" "}
                        <YC />
                      </>
                    )}
                  </p>
                  <p className="role">{j.role}</p>
                  <p className="note">{j.note}</p>
                </Item>
              ))}
            </Section>

            <Section title="Education">
              {education.map((s) => (
                <Item key={s.name} left={s.years}>
                  <p className="name">
                    <a href={s.href}>{s.name}</a>
                  </p>
                  <p className="role">{s.degree}</p>
                </Item>
              ))}
            </Section>

            <Section title="Projects">
              {(showAll ? projects : projects.slice(0, PROJECTS_SHOWN)).map((p, i) => (
                <ProjectItem key={p.name} p={p} n={i + 1} />
              ))}
              {hidden > 0 && (
                <button className="more" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>
                  {showAll ? "[ – ] show less" : `[ + ] show ${hidden} more`}
                </button>
              )}
            </Section>

            <Section title="Elsewhere">
              <div className="links">
                {elsewhere.map((l) => (
                  <a key={l.name} href={l.href}>
                    {l.name}
                  </a>
                ))}
              </div>
            </Section>
          </>
        )}
      </div>
    </main>
  );
}
