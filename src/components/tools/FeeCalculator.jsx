import { useState } from "react";
import { Link } from "react-router-dom";
import { toolCountries } from "../../data/toolCountries.generated";
import { formatPrice, PRICES_UPDATED } from "../../data/pricing";
import { site } from "../../data/site";
import CountrySelect from "./CountrySelect";

const priced = toolCountries.filter((c) => c.priceEntry);

export default function FeeCalculator() {
  const [key, setKey] = useState("malaysia");
  const [option, setOption] = useState(0);
  const [travellers, setTravellers] = useState(1);

  const c = priced.find((x) => x.key === key);
  const p = c?.priceEntry;
  const options = p?.options || (p ? [{ label: p.label, price: p.price }] : []);
  const chosen = options[Math.min(option, options.length - 1)];
  const count = Math.min(20, Math.max(1, Number(travellers) || 1));
  const total = chosen ? chosen.price * count : 0;

  const wa = c && chosen
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi O.S Travel, I used the visa fee calculator: ${c.name} — ${chosen.label} × ${count} traveller(s) = ${formatPrice(total, p.currency)}. Please confirm the final price.`)}`
    : null;

  return (
    <div className="tool__card">
      <div className="tool__grid">
        <CountrySelect id="fee-country" countries={priced} value={key} onChange={(v) => { setKey(v); setOption(0); }} />
        {options.length > 1 && (
          <div className="tool__field">
            <label htmlFor="fee-option">Visa option</label>
            <select id="fee-option" value={option} onChange={(e) => setOption(Number(e.target.value))}>
              {options.map((o, i) => <option key={o.label} value={i}>{o.label} — {formatPrice(o.price, p.currency)}</option>)}
            </select>
          </div>
        )}
        <div className="tool__field">
          <label htmlFor="fee-travellers">Number of travellers</label>
          <input id="fee-travellers" type="number" min="1" max="20" inputMode="numeric" value={travellers} onChange={(e) => setTravellers(e.target.value)} />
        </div>
      </div>

      {c && chosen ? (
        <div className="tool__result" aria-live="polite">
          <p className="tool__result-label">Estimated total for {count} traveller{count > 1 ? "s" : ""}</p>
          <p className="tool__result-big">{formatPrice(total, p.currency)}</p>
          <ul className="tool__facts">
            <li><span>Per traveller</span><strong>{formatPrice(chosen.price, p.currency)}</strong></li>
            <li><span>Visa type</span><strong>{c.routeLabel}</strong></li>
            {c.processing && <li><span>Processing time</span><strong>{c.processing}</strong></li>}
            <li><span>Price list</span><strong>{PRICES_UPDATED}</strong></li>
          </ul>
          {p.note && <p className="tool__note">{p.note}</p>}
          <div className="tool__actions">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><i className="ri-whatsapp-fill"></i> Confirm on WhatsApp</a>
            <Link to={c.servicePath} className="btn btn--outline">{c.name} visa service</Link>
            <Link to={c.guidePath} className="tool__link">{c.name} visa requirements →</Link>
          </div>
        </div>
      ) : (
        <p className="tool__note">Select a country to see the price.</p>
      )}
    </div>
  );
}
