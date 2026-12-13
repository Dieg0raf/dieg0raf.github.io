import { Fragment } from "react";
import { work, education, projects, elsewhere, PROJECTS_SHOWN, type Row } from "./data";

function Line({ name, href, suffix, right, note }: Row) {
  return (
    <>
      <div className="row">
        <span className="l">
          <a href={href}>{name}</a>
          {suffix}
        </span>
        <span className="dots" />
        <span className="r">{right}</span>
      </div>
      {note && <p className="note">{note}</p>}
    </>
  );
}

function Section({ id, title, rows, shown = rows.length }: { id: string; title: string; rows: Row[]; shown?: number }) {
  const hidden = rows.slice(shown);
  return (
    <section id={id}>
      <h2>
        {title} <span className="dim">({rows.length})</span>
      </h2>
      {rows.slice(0, shown).map((r) => (
        <Line key={r.name} {...r} />
      ))}
      {hidden.length > 0 && (
        <details>
          <summary>[ show {hidden.length} more ]</summary>
          {hidden.map((r) => (
            <Line key={r.name} {...r} />
          ))}
        </details>
      )}
    </section>
  );
}

const sections = [
  { id: "work", title: "Work", rows: work },
  { id: "education", title: "Education", rows: education },
  { id: "projects", title: "Projects", rows: projects, shown: PROJECTS_SHOWN },
  { id: "elsewhere", title: "Elsewhere", rows: elsewhere },
];

export default function App() {
  return (
    <main>
      <h1>Diego Rafael</h1>
      <p>
        Full Stack Engineer at <a href="#">RetailReady</a> (YC W24), where I was the 4th engineer. I build supply chain compliance software for brands that ship to big retailers. San Francisco.
      </p>
      <nav>
        {sections.map((s, i) => (
          <Fragment key={s.id}>
            <a href={`#${s.id}`}>{s.id}</a>
            {` ${s.rows.length}${i < sections.length - 1 ? " · " : ""}`}
          </Fragment>
        ))}
      </nav>
      {sections.map((s) => (
        <Section key={s.id} {...s} />
      ))}
    </main>
  );
}
