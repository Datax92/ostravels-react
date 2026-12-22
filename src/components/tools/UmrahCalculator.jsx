import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../../data/site";
import { useRates } from "./useRates";
import RatesCredit from "./RatesCredit";

const START = {
  people: "2", perRoom: "2",
  flight: "", visa: "",
  makkahNights: "8", makkahRate: "", madinahNights: "7", madinahRate: "",
  transport: "", food: "", rate: "",
};
const rs = (v) => `Rs ${Math.round(v).toLocaleString("en-US")}`;

// Prices are never pre-filled: visitors enter the figures from their quotes.
export default function UmrahCalculator() {
  const { updated, toPkr } = useRates();
  const [f, setF] = useState(START);
  const num = (k) => Math.max(0, Number(f[k]) || 0);

  const live = toPkr("SAR");
  const sar = num("rate") || live || 0;
  const people = Math.max(1, Math.floor(num("people")));
  const rooms = Math.ceil(people / Math.max(1, Math.floor(num("perRoom"))));
  const days = num("makkahNights") + num("madinahNights");

  const rows = [
    ["Flights", num("flight") * people],
    ["Umrah visas", num("visa") * people],
    [`Makkah hotel (${rooms} room${rooms > 1 ? "s" : ""})`, num("makkahNights") * num("makkahRate") * rooms * sar],
    [`Madinah hotel (${rooms} room${rooms > 1 ? "s" : ""})`, num("madinahNights") * num("madinahRate") * rooms * sar],
    ["Transport in Saudi Arabia", num("transport") * people * sar],
    ["Food and daily spending", num("food") * days * people * sar],
  ];
  const total = rows.reduce((t, r) => t + r[1], 0);
  const needsRate = !sar && ["makkahRate", "madinahRate", "transport", "food"].some((k) => num(k));

  const field = (k, label, props = {}) => (
    <div className="tool__field">
      <label htmlFor={`um-${k}`}>{label}</label>
      <input id={`um-${k}`} type="number" min="0" inputMode="decimal" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...props} />
    </div>
  );
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi O.S Travel, I used the Umrah cost calculator: ${people} traveller(s), ${num("makkahNights")} nights Makkah, ${num("madinahNights")} nights Madinah, my estimate is ${rs(total)}. Please send me a quote.`)}`;

  return (
    <div className="tool__card">
      <div className="tool__grid">
        {field("people", "Number of travellers", { min: 1 })}
        {field("perRoom", "People per room", { min: 1, max: 5 })}
        {field("flight", "Return flight per person (PKR)")}
        {field("visa", "Umrah visa per person (PKR)")}
        {field("makkahNights", "Nights in Makkah")}
        {field("makkahRate", "Makkah room per night (SAR)")}
        {field("madinahNights", "Nights in Madinah")}
        {field("madinahRate", "Madinah room per night (SAR)")}
        {field("transport", "Transport per person, whole trip (SAR)")}
        {field("food", "Food per person per day (SAR)")}
        {field("rate", "1 SAR in PKR", { placeholder: live ? `Today: ${live.toFixed(2)}` : "Enter the rate" })}
      </div>

      <div className="tool__result" aria-live="polite">
        {total > 0 ? (
          <>
            <p className="tool__result-label">Estimated total for {people} traveller{people > 1 ? "s" : ""}</p>
            <p className="tool__result-big">{rs(total)}</p>
            <ul className="tool__facts">
              {rows.filter((r) => r[1] > 0).map(([l, v]) => <li key={l}><span>{l}</span><strong>{rs(v)}</strong></li>)}
              <li><span>Per person</span><strong>{rs(total / people)}</strong></li>
            </ul>
            <div className="tool__actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><i className="ri-whatsapp-fill"></i> Get a quote on WhatsApp</a>
              <Link to="/umrah-packages/" className="tool__link">Umrah packages →</Link>
            </div>
          </>
        ) : (
          <p className="tool__note">Enter the prices from your quotes to see the total.</p>
        )}
        {needsRate && <p className="tool__note">Enter the riyal rate to add the hotel, transport and food costs.</p>}
        <RatesCredit updated={updated} />
      </div>
    </div>
  );
}
