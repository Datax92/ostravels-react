import { useState } from "react";
import { Link } from "react-router-dom";
import { toolCountries, ROUTE_LABEL, REGION_NAMES } from "../../data/toolCountries.generated";

const ROUTES = ["evisa", "voa", "visafree", "sponsor", "schengen", "embassy"].filter((r) => toolCountries.some((c) => c.route === r));

export default function VisaFinder() {
  const [route, setRoute] = useState("all");
  const [region, setRegion] = useState("all");
  const [q, setQ] = useState("");

  const query = q.trim().toLowerCase();
  const list = toolCountries.filter(
    (c) =>
      (route === "all" || c.route === route) &&
      (region === "all" || c.region === region) &&
      (!query || c.name.toLowerCase().includes(query))
  );

  return (
    <div className="tool__card">
      <fieldset className="tool__chips">
        <legend>Visa type</legend>
        {["all", ...ROUTES].map((r) => (
          <button
            type="button"
            key={r}
            className={`tool__chip ${route === r ? "active" : ""}`}
            aria-pressed={route === r}
            onClick={() => setRoute(r)}
          >
            {r === "all" ? "All" : ROUTE_LABEL[r]} <span>{r === "all" ? toolCountries.length : toolCountries.filter((c) => c.route === r).length}</span>
          </button>
        ))}
      </fieldset>

      <div className="tool__grid">
        <div className="tool__field">
          <label htmlFor="vf-region">Region</label>
          <select id="vf-region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {REGION_NAMES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="vf-q">Search country</label>
          <input id="vf-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Thailand" />
        </div>
      </div>

      <p className="tool__result-label" aria-live="polite">{list.length} {list.length === 1 ? "country" : "countries"}</p>
      <ul className="finder__list">
        {list.map((c) => (
          <li key={c.key} className="finder__item">
            <div>
              <p className="finder__name">{c.name}</p>
              <p>{c.routeLabel} · {c.region}</p>
            </div>
            <div className="finder__meta">
              <strong>{c.priceText}</strong>
              {c.processing && <span>{c.processing}</span>}
            </div>
            <div className="finder__links">
              <Link to={c.guidePath} aria-label={`${c.name} visa requirements`}>Requirements</Link>
              <Link to={c.servicePath} aria-label={`Apply for ${c.name} visa`}>Apply</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
