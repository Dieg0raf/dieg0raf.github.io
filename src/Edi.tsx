import { Fragment } from "react";
import { experience, education, projects, elsewhere, YC_URL } from "./data";

// The whole page written as an X12 856 advance ship notice.
// Built from data.ts, so it stays in sync with the normal view.
// (N1*SF is the real EDI code for "Ship From", which happens to read as San Francisco.)

type El = string | { text: string; href: string };
type Seg = [string, ...El[]];

const up = (s: string) => s.toUpperCase();
const link = (text: string, href: string): El => ({ text: up(text), href });
const pad = (s: string, n: number) => s.padEnd(n, " ").slice(0, n);

function segments(now: Date): Seg[] {
  const y = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hhmm = String(now.getHours()).padStart(2, "0") + String(now.getMinutes()).padStart(2, "0");
  const date8 = `${y}${mm}${dd}`;
  const date6 = date8.slice(2);
  const ctrl = "000000004";

  const body: Seg[] = [
    ["ST", "856", "0001"],
    ["BSN", "00", "PORTFOLIO", date8, hhmm],
    ["HL", "1", "", "S"],
    ["N1", "SF", "DIEGO RAFAEL"],
    ["N4", "SAN FRANCISCO", "CA"],
    ["REF", "ZZ", "HOMETOWN: ANTIOCH, CA"],
    ["REF", "JB", "FULL STACK ENGINEER"],
    ["MSG", "EARLY ENGINEER (#4) AT RETAILREADY (YC W24). I BUILD SUPPLY CHAIN COMPLIANCE SOFTWARE FOR BRANDS THAT SHIP TO BIG RETAILERS."],
  ];

  let hl = 1;
  for (const j of experience) {
    body.push(["HL", String(++hl), "1", "O"]);
    body.push(["N1", "BY", link(j.company, j.href)]);
    if (j.yc) body.push(["REF", "YC", link("W24", YC_URL)]);
    body.push(["REF", "ZZ", up(j.role)]);
    body.push(["DTM", "ZZ", up(j.years)]);
    body.push(["MSG", up(j.note)]);
  }
  for (const s of education) {
    body.push(["HL", String(++hl), "1", "O"]);
    body.push(["N1", "ED", link(s.name, s.href)]);
    body.push(["REF", "ZZ", up(s.degree)]);
    body.push(["DTM", "ZZ", up(s.years)]);
  }
  for (const p of projects) {
    body.push(["HL", String(++hl), "1", "I"]);
    body.push(["LIN", "", "SK", link(p.name, p.href)]);
    body.push(["PID", "F", "", "", "", up(p.tech)]);
  }
  const find = (name: string) => elsewhere.find((l) => l.name === name)!;
  const email = find("Email");
  body.push([
    "PER", "IC", "DIEGO RAFAEL",
    "EM", link(email.href.replace("mailto:", ""), email.href),
    "UR", link("GITHUB", find("GitHub").href),
    "UR", link("LINKEDIN", find("LinkedIn").href),
  ]);
  body.push(["CTT", String(hl)]);
  body.push(["SE", String(body.length + 1), "0001"]);

  return [
    ["ISA", "00", pad("", 10), "00", pad("", 10), "ZZ", pad("DIEGORAFAEL", 15), "ZZ", pad("YOU", 15), date6, hhmm, "U", "00401", ctrl, "0", "P", ">"],
    ["GS", "SH", "DIEGORAFAEL", "YOU", date8, hhmm, "4", "X", "004010"],
    ...body,
    ["GE", "1", "4"],
    ["IEA", "1", ctrl],
  ];
}

export default function Edi() {
  return (
    <pre className="edi">
      {segments(new Date()).map(([id, ...els], i) => (
        <Fragment key={i}>
          <span className="seg">{id}</span>
          {els.map((e, k) => (
            <Fragment key={k}>
              <span className="sep">*</span>
              {typeof e === "string" ? e : <a href={e.href}>{e.text}</a>}
            </Fragment>
          ))}
          <span className="sep">~</span>
          {"\n"}
        </Fragment>
      ))}
    </pre>
  );
}
