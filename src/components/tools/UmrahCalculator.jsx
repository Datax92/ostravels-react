import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../../data/site";
import { DURATIONS, MAKKAH, MADINAH, ROOMS, sheetsFor, rs, nightsText } from "../../data/umrahPackages";

const distLabel = (h) => (h.dist === "Shuttle" ? "shuttle to the Haram" : h.dist === "Markazia" ? "central area" : `${h.dist} from the Haram`);
const sheetLabel = (s) => `${s.cityName} · ${s.airline} · ${s.season === "ramadan" ? "Ramadan" : "January"} (${s.daysLabel})`;

// Prices come from the package sheets in src/data/umrahPackages.js.
export default function UmrahCalculator() {
  const [days, setDays] = useState("15");
  const sheets = sheetsFor({ duration: days });
  const [sheetId, setSheetId] = useState(sheets[0].id);
  const sheet = sheets.find((s) => s.id === sheetId) || sheets[0];

  const makkahCodes = [...new Set(sheet.rows.map((r) => r.makkah.code))];
  const [mk, setMk] = useState("W");
  const mkCode = makkahCodes.includes(mk) ? mk : makkahCodes[0];
  const madinahRows = sheet.rows.filter((r) => r.makkah.code === mkCode);
  const [md, setMd] = useState("Q");
  const row = madinahRows.find((r) => r.madinah.code === md) || madinahRows[0];

  const rooms = ROOMS.map((name, i) => ({ name, i, price: row.prices[i] })).filter((r) => r.price);
  const [room, setRoom] = useState("Quad");
  const pick = rooms.find((r) => r.name === room) || rooms[0];
  const [people, setPeople] = useState("2");
  const n = Math.max(1, Math.min(50, Math.floor(Number(people) || 1)));
  const total = pick.price * n;
  const pkg = String(row.pkg).padStart(2, "0");

  const changeDays = (d) => { setDays(d); setSheetId(sheetsFor({ duration: d })[0].id); };
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Assalam o Alaikum O.S Travel, I used the Umrah calculator: ${sheetLabel(sheet)}, package ${pkg} (Makkah ${row.makkah.name}, Madinah ${row.madinah.name}), ${pick.name} room, ${n} traveller(s), total ${rs(total)}. Please confirm seats and dates.`
  )}`;

  return (
    <div className="tool__card">
      <div className="tool__grid">
        <div className="tool__field">
          <label htmlFor="um-days">Number of days</label>
          <select id="um-days" value={days} onChange={(e) => changeDays(e.target.value)}>
            {Object.keys(DURATIONS).map((d) => <option key={d} value={d}>{d} days{d === "28" ? " (Ramadan)" : ""}</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="um-dep">Departure city and month</label>
          <select id="um-dep" value={sheet.id} onChange={(e) => setSheetId(e.target.value)}>
            {sheets.map((s) => <option key={s.id} value={s.id}>{sheetLabel(s)}</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="um-mk">Hotel in Makkah</label>
          <select id="um-mk" value={mkCode} onChange={(e) => setMk(e.target.value)}>
            {makkahCodes.map((c) => <option key={c} value={c}>{MAKKAH[c].name.replace(/ or similar$/, "")} — {distLabel(MAKKAH[c])}</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="um-md">Hotel in Madinah</label>
          <select id="um-md" value={row.madinah.code} onChange={(e) => setMd(e.target.value)}>
            {madinahRows.map((r) => <option key={r.madinah.code} value={r.madinah.code}>{MADINAH[r.madinah.code].name.replace(/ or similar$/, "")} — {distLabel(MADINAH[r.madinah.code])}</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="um-room">Room sharing</label>
          <select id="um-room" value={pick.name} onChange={(e) => setRoom(e.target.value)}>
            {rooms.map((r) => <option key={r.name} value={r.name}>{r.name} — {rs(r.price)} per person</option>)}
          </select>
        </div>
        <div className="tool__field">
          <label htmlFor="um-people">Number of travellers</label>
          <input id="um-people" type="number" min="1" max="50" inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} />
        </div>
      </div>

      <div className="tool__result" aria-live="polite">
        <p className="tool__result-label">Package {pkg} total for {n} traveller{n > 1 ? "s" : ""} ({pick.name} room)</p>
        <p className="tool__result-big">{rs(total)}</p>
        <ul className="tool__facts">
          <li><span>Per person</span><strong>{rs(pick.price)}</strong></li>
          <li><span>Makkah</span><strong>{row.makkah.name}, {nightsText(row.makkah.nights)}</strong></li>
          <li><span>Madinah</span><strong>{row.madinah.name}, {nightsText(row.madinah.nights)}</strong></li>
          <li><span>Flight</span><strong>{sheet.route}, {sheet.airline}, baggage {sheet.baggage}</strong></li>
          <li><span>Departures</span><strong>{sheet.dates.map((d) => d[0]).join(", ")}</strong></li>
        </ul>
        <p className="tool__note">Includes the Umrah visa, return flight, hotels, transport and ziyarat. Infant {rs(sheet.infant)}; child without bed {rs(sheet.child)}; child with bed pays the adult price.</p>
        <div className="tool__actions">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><i className="ri-whatsapp-fill"></i> Book on WhatsApp</a>
          <Link to={`/${days}-days-umrah-package/`} className="tool__link">See all {days} days packages →</Link>
        </div>
      </div>
    </div>
  );
}
