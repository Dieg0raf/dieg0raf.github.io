import type { ReactNode } from "react";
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
  const hidden = projects.slice(PROJECTS_SHOWN);
  return (
    <main>
      <header>
        <h1>Diego Rafael</h1>
        <p className="title">Full Stack Engineer <span className="where"><span className="sep">· </span>San Francisco, East Bay native</span></p>
        <p className="intro">
          Early engineer (#4) at <a href={RETAILREADY_URL}>RetailReady</a> <YC />. I build supply chain compliance
          software for brands that ship to big retailers.
        </p>
      </header>

      <Section title="Experience">
        {experience.map((j) => (
          <Item key={j.company} left={j.years}>
            <p className="name">
              <a href={j.href}>{j.company}</a>
              {j.yc && <> <YC /></>}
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
        {projects.slice(0, PROJECTS_SHOWN).map((p, i) => (
          <ProjectItem key={p.name} p={p} n={i + 1} />
        ))}
        {hidden.length > 0 && (
          <details>
            <summary>[ show {hidden.length} more ]</summary>
            {hidden.map((p, i) => (
              <ProjectItem key={p.name} p={p} n={PROJECTS_SHOWN + i + 1} />
            ))}
          </details>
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
    </main>
  );
}
