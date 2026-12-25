import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";

const UmrahBoard = lazy(() => import("./UmrahBoard"));

// Renders the section objects produced by src/data/landingContent.js and
// src/data/articles.js — the same objects scripts/prerender.js turns into the
// static HTML, so users and crawlers get identical content.
export default function ContentSections({ sections }) {
  return sections.map((s) => (
    <section key={s.h2}>
      <h2>{s.h2}</h2>
      {(s.paragraphs || []).map((p, i) => <p key={i}>{p}</p>)}
      {s.umrah && (
        <div dir={s.ltr ? "ltr" : undefined} lang={s.ltr ? "en" : undefined}>
          <Suspense fallback={<p>Loading packages…</p>}><UmrahBoard filter={s.umrah} /></Suspense>
        </div>
      )}
      {s.table && s.table.length > 0 && (
        <div className="landing__table-wrap">
          <table className="landing__table">
            <tbody>
              {s.table.map((r) => (
                <tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.list && (
        <ul className="req__list">
          {s.list.map((item) => (
            <li key={item}><i className="ri-checkbox-circle-fill"></i> {item}</li>
          ))}
        </ul>
      )}
      {s.ordered && (
        <ol className="landing__steps">
          {s.ordered.map((item) => <li key={item}>{item}</li>)}
        </ol>
      )}
      {s.compare && (
        <div className="landing__table-wrap">
          <table className="landing__table landing__table--compare">
            <thead>
              <tr>{s.compare.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {s.compare.rows.map((r) => (
                <tr key={r[0]}>{r.map((x, i) => (i === 0 ? <th key={i} scope="row">{x}</th> : <td key={i}>{x}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.links && (
        <ul className="req__list">
          {s.links.map((l) => (
            <li key={l.path}>
              <i className="ri-arrow-right-circle-fill"></i>{" "}
              <Link to={l.path}><strong>{l.label}</strong></Link>
              {l.note && <> — {l.note}</>}
              {l.extra && <> · <Link to={l.extra.path}>{l.extra.label}</Link></>}
            </li>
          ))}
        </ul>
      )}
    </section>
  ));
}
