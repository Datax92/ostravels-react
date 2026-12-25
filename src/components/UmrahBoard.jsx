import { useState } from "react";
import { site } from "../data/site";
import logo from "../assets/logo.webp";
import { sheetsFor, sheetTitle, ROOMS, INCLUDES, NOTES, rs, nightsText } from "../data/umrahPackages";

// Small drawn icons (no extra icon-font glyphs or image requests).
const Kaaba = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className="umrah__hotel-icon">
    <rect width="40" height="40" rx="9" fill="#e8eef9" />
    <path d="M9 15 20 10l11 5v14l-11 5-11-5z" fill="#111827" />
    <path d="M9 18.5 20 23.5l11-5v2.6L20 26.2 9 21.1z" fill="#d4a017" />
  </svg>
);
const Dome = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className="umrah__hotel-icon">
    <rect width="40" height="40" rx="9" fill="#e9f7ef" />
    <path d="M12 30v-6c0-5 3.6-9 8-9s8 4 8 9v6z" fill="#15803d" />
    <path d="M20 9v6" stroke="#15803d" strokeWidth="1.6" />
    <circle cx="20" cy="8.2" r="1.4" fill="#d4a017" />
    <rect x="10" y="30" width="20" height="2.4" rx="1" fill="#14532d" />
  </svg>
);

function Hotel({ city, h, Icon }) {
  return (
    <div className="umrah__hotel">
      <Icon />
      <div>
        <p className="umrah__nights">{nightsText(h.nights)} · {city}</p>
        <p className="umrah__hotel-name">{h.name}</p>
        <p className="umrah__dist">{h.dist === "Shuttle" ? "Shuttle to the Haram" : h.dist === "Markazia" ? "Markazia (central area)" : `${h.dist} from the Haram`}</p>
      </div>
    </div>
  );
}

// Supplier-style package board: pick a departure (city · airline · days),
// then 15 package cards with Makkah + Madinah hotels and per-person prices.
export default function UmrahBoard({ filter = {} }) {
  const sheets = sheetsFor(filter);
  const [id, setId] = useState(sheets[0]?.id);
  const s = sheets.find((x) => x.id === id) || sheets[0];
  if (!s) return null;
  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <div className="umrah">
      {sheets.length > 1 && (
        <div className="umrah__tabs" role="tablist" aria-label="Choose a departure">
          {sheets.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={x.id === s.id} className={`umrah__tab${x.id === s.id ? " is-active" : ""}`} onClick={() => setId(x.id)}>
              <strong>{sheetTitle(x)}</strong>
              <span>{x.season === "ramadan" ? "Ramadan" : "January"} · from {rs(x.from)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="umrah__sheet">
        <div className="umrah__head">
          <img src={logo} alt="O.S Travel & Tours" width="96" height="64" loading="lazy" decoding="async" className="umrah__logo" />
          <div className="umrah__title">
            <span className="umrah__badge">{s.season === "ramadan" ? "Ramadan 2027" : "Economy"}</span>
            <h3>Umrah Packages from {s.cityName}</h3>
            <p>{s.route} · {s.airline} · baggage {s.baggage}{s.meal ? " · meal on board" : ""}</p>
          </div>
          <div className="umrah__days" aria-label={s.daysLabel}>
            <strong>{s.daysLabel.replace(/ days$/, "")}</strong>
            <span>days</span>
          </div>
        </div>

        <div className="umrah__dates">
          <p className="umrah__dates-label"><i className="ri-flight-takeoff-line" aria-hidden="true"></i> Departure → return ({s.dates.length} date{s.dates.length > 1 ? "s" : ""}, 2027)</p>
          <ul>
            {s.dates.map(([a, b]) => <li key={a}><strong>{a}</strong> → {b}</li>)}
          </ul>
        </div>

        <div className="umrah__grid">
          {s.rows.map((r) => (
            <article key={r.pkg} className="umrah__card">
              <span className="umrah__pkg">PKG<strong>{String(r.pkg).padStart(2, "0")}</strong></span>
              <div className="umrah__hotels">
                <Hotel city="Makkah" h={r.makkah} Icon={Kaaba} />
                <Hotel city="Madinah" h={r.madinah} Icon={Dome} />
              </div>
              <ul className="umrah__prices">
                {r.prices.map((p, i) => p && (
                  <li key={ROOMS[i]}><span>{ROOMS[i]}</span><strong>{rs(p)}</strong></li>
                ))}
              </ul>
              <a className="umrah__book" target="_blank" rel="noopener noreferrer"
                href={wa(`Assalam o Alaikum O.S Travel, I want to book Umrah package ${String(r.pkg).padStart(2, "0")}: ${sheetTitle(s)} (${s.seasonLabel}), Makkah ${r.makkah.name}, Madinah ${r.madinah.name}. Please confirm seats and the date.`)}>
                <i className="ri-whatsapp-fill" aria-hidden="true"></i> Book PKG {String(r.pkg).padStart(2, "0")}
              </a>
            </article>
          ))}
        </div>

        <div className="umrah__foot">
          <div>
            <h4>Package includes</h4>
            <ul className="umrah__includes">
              {INCLUDES.map((x) => <li key={x}><i className="ri-checkbox-circle-fill" aria-hidden="true"></i> {x}</li>)}
            </ul>
            <p className="umrah__kids">Infant {rs(s.infant)} · Child without bed {rs(s.child)} · Child with bed: same as adult</p>
          </div>
          <div>
            <h4>Important notes</h4>
            <ul className="umrah__notes">
              {NOTES.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
        <p className="umrah__contact">
          O.S Travel &amp; Tours · {site.address} · Call {site.phones[0]} · WhatsApp {site.phones[1]}
        </p>
      </div>
    </div>
  );
}
