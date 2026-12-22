import { useMemo, useState } from "react";

// Dates are handled as whole UTC day numbers so time zones never shift a day.
const toDay = (s) => {
  if (!s) return null;
  const [y, m, d] = s.split("-").map(Number);
  return y && m && d ? Math.floor(Date.UTC(y, m - 1, d) / 86400000) : null;
};
const fromDay = (n) => new Date(n * 86400000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const todayStr = () => new Date().toISOString().slice(0, 10);

const LIMIT = 90;
const WINDOW = 180;

function daysUsed(set, day) {
  let n = 0;
  for (let d = day - WINDOW + 1; d <= day; d++) if (set.has(d)) n++;
  return n;
}

let nextId = 1;
const emptyTrip = () => ({ id: nextId++, from: "", to: "" });

export default function SchengenCalculator() {
  const [trips, setTrips] = useState([emptyTrip()]);
  const [check, setCheck] = useState(todayStr());
  const [plan, setPlan] = useState({ from: "", to: "" });

  const update = (id, field, value) => setTrips((t) => t.map((x) => (x.id === id ? { ...x, [field]: value } : x)));

  const result = useMemo(() => {
    const days = new Set();
    let invalid = false;
    for (const t of trips) {
      const a = toDay(t.from), b = toDay(t.to);
      if (a == null || b == null) continue;
      if (b < a) { invalid = true; continue; }
      for (let d = a; d <= b; d++) days.add(d);
    }
    const c = toDay(check);
    if (c == null) return { invalid };
    const used = daysUsed(days, c);

    // Longest stay possible if you enter on the check date.
    const sim = new Set(days);
    let maxStay = 0;
    for (let k = 0; k < LIMIT + 1; k++) {
      sim.add(c + k);
      if (daysUsed(sim, c + k) > LIMIT) break;
      maxStay = k + 1;
    }

    let planResult = null;
    const pa = toDay(plan.from), pb = toDay(plan.to);
    if (pa != null && pb != null && pb >= pa) {
      const withPlan = new Set(days);
      for (let d = pa; d <= pb; d++) withPlan.add(d);
      let breach = null;
      for (let d = pa; d <= pb; d++) if (daysUsed(withPlan, d) > LIMIT) { breach = d; break; }
      planResult = { length: pb - pa + 1, breach };
    }
    return { invalid, used, remaining: Math.max(0, LIMIT - used), maxStay, planResult, check: c };
  }, [trips, check, plan]);

  return (
    <div className="tool__card">
      <h2 className="tool__subhead">Your previous Schengen trips</h2>
      <div className="tool__trips">
        {trips.map((t, i) => (
          <div className="tool__trip" key={t.id}>
            <div className="tool__field">
              <label htmlFor={`in-${t.id}`}>Trip {i + 1} — entry date</label>
              <input id={`in-${t.id}`} type="date" value={t.from} onChange={(e) => update(t.id, "from", e.target.value)} />
            </div>
            <div className="tool__field">
              <label htmlFor={`out-${t.id}`}>Exit date</label>
              <input id={`out-${t.id}`} type="date" value={t.to} min={t.from || undefined} onChange={(e) => update(t.id, "to", e.target.value)} />
            </div>
            {trips.length > 1 && (
              <button type="button" className="tool__remove" onClick={() => setTrips((x) => x.filter((y) => y.id !== t.id))} aria-label={`Remove trip ${i + 1}`}>
                <i className="ri-close-line"></i>
              </button>
            )}
          </div>
        ))}
      </div>
      <button type="button" className="btn btn--outline" onClick={() => setTrips((t) => [...t, emptyTrip()])}>
        <i className="ri-add-line"></i> Add another trip
      </button>

      <div className="tool__grid tool__grid--spaced">
        <div className="tool__field">
          <label htmlFor="check-date">Date to check (e.g. next entry)</label>
          <input id="check-date" type="date" value={check} onChange={(e) => setCheck(e.target.value)} />
        </div>
        <div className="tool__field">
          <label htmlFor="plan-from">Planned trip — entry (optional)</label>
          <input id="plan-from" type="date" value={plan.from} onChange={(e) => setPlan((p) => ({ ...p, from: e.target.value }))} />
        </div>
        <div className="tool__field">
          <label htmlFor="plan-to">Planned trip — exit</label>
          <input id="plan-to" type="date" value={plan.to} min={plan.from || undefined} onChange={(e) => setPlan((p) => ({ ...p, to: e.target.value }))} />
        </div>
      </div>

      {result.invalid && <p className="tool__warn">One trip has an exit date before its entry date — it is ignored.</p>}

      {result.used != null && (
        <div className="tool__result" aria-live="polite">
          <p className="tool__result-label">Days used in the 180 days up to {fromDay(result.check)}</p>
          <p className="tool__result-big">{result.used} <small>/ 90 days</small></p>
          <ul className="tool__facts">
            <li><span>Days still available</span><strong>{result.remaining}</strong></li>
            <li><span>Longest stay if you enter on {fromDay(result.check)}</span><strong>{result.maxStay} day{result.maxStay === 1 ? "" : "s"}</strong></li>
          </ul>
          {result.planResult && (
            result.planResult.breach == null ? (
              <p className="tool__ok"><i className="ri-checkbox-circle-fill"></i> Your planned {result.planResult.length}-day trip stays within the 90/180 rule.</p>
            ) : (
              <p className="tool__warn"><i className="ri-error-warning-fill"></i> Your planned trip breaks the 90-day limit on {fromDay(result.planResult.breach)}. Leave before that date or start the trip later.</p>
            )
          )}
        </div>
      )}
    </div>
  );
}
