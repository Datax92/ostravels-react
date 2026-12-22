import { useState } from "react";
import { CURRENCIES } from "../../data/currencies";
import { useRates } from "./useRates";
import RatesCredit from "./RatesCredit";

const fmt = (v) => v.toLocaleString("en-US", { maximumFractionDigits: v >= 100 ? 0 : v >= 1 ? 2 : 4 });

export default function CurrencyConverter() {
  const { status, updated, toPkr } = useRates();
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("SAR");
  const [to, setTo] = useState("PKR");

  const value = Math.max(0, Number(amount) || 0);
  const a = toPkr(from), b = toPkr(to);
  const rate = a && b ? a / b : null;

  const picker = (id, label, val, set) => (
    <div className="tool__field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={val} onChange={(e) => set(e.target.value)}>
        {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} — {c.name}</option>)}
      </select>
    </div>
  );

  return (
    <div className="tool__card">
      <div className="tool__grid">
        <div className="tool__field">
          <label htmlFor="fx-amount">Amount</label>
          <input id="fx-amount" type="number" min="0" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        {picker("fx-from", "From", from, setFrom)}
        {picker("fx-to", "To", to, setTo)}
      </div>
      <div className="tool__actions">
        <button type="button" className="btn btn--outline" onClick={() => { setFrom(to); setTo(from); }}>Swap currencies</button>
      </div>
      <div className="tool__result" aria-live="polite">
        {status === "loading" && <p className="tool__note">Loading today&rsquo;s rates…</p>}
        {status === "error" && <p className="tool__note">Today&rsquo;s rates could not be loaded. Check your connection and reload the page.</p>}
        {rate && (
          <>
            <p className="tool__result-label">{fmt(value)} {from} is about</p>
            <p className="tool__result-big">{fmt(value * rate)} {to}</p>
            <ul className="tool__facts">
              <li><span>1 {from}</span><strong>{fmt(rate)} {to}</strong></li>
              <li><span>1 {to}</span><strong>{fmt(1 / rate)} {from}</strong></li>
            </ul>
          </>
        )}
        {status !== "loading" && <RatesCredit updated={updated} />}
      </div>
    </div>
  );
}
