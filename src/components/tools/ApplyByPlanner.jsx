import { useState } from "react";
import { Link } from "react-router-dom";
import { toolCountries } from "../../data/toolCountries.generated";
import CountrySelect from "./CountrySelect";

const PREP_DAYS = 3; // our file preparation
const BUFFER_DAYS = 3; // safety margin
const DEFAULT_PROCESSING = 15; // when a country has no published processing time

const toDate = (s) => {
  if (!s) return null;
  const [y, m, d] = s.split("-").map(Number);
  return y && m && d ? new Date(Date.UTC(y, m - 1, d)) : null;
};
const fmt = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Count back `n` working days (Mon–Fri) from date.
function minusWorkingDays(date, n) {
  const d = new Date(date);
  let left = n;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() - 1);
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d;
}

export default function ApplyByPlanner() {
  const [key, setKey] = useState("thailand");
  const [travel, setTravel] = useState("");
  const [expiry, setExpiry] = useState("");

  const c = toolCountries.find((x) => x.key === key);
  const t = toDate(travel);
  const processing = c?.processingDays || DEFAULT_PROCESSING;
  const total = processing + PREP_DAYS + BUFFER_DAYS;
  const applyBy = t ? minusWorkingDays(t, total) : null;

  const today = new Date();
  const todayUtc = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const late = applyBy && applyBy < todayUtc;

  const exp = toDate(expiry);
  let passport = null;
  if (t && exp) {
    const sixMonths = new Date(t);
    sixMonths.setUTCMonth(sixMonths.getUTCMonth() + 6);
    passport = exp >= sixMonths;
  }

  return (
    <div className="tool__card">
      <div className="tool__grid">
        <CountrySelect id="ab-country" countries={toolCountries} value={key} onChange={setKey} />
        <div className="tool__field">
          <label htmlFor="ab-travel">Travel date</label>
          <input id="ab-travel" type="date" value={travel} onChange={(e) => setTravel(e.target.value)} />
        </div>
        <div className="tool__field">
          <label htmlFor="ab-expiry">Passport expiry date (optional)</label>
          <input id="ab-expiry" type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
        </div>
      </div>

      {c && applyBy ? (
        <div className="tool__result" aria-live="polite">
          <p className="tool__result-label">Apply for your {c.name} visa no later than</p>
          <p className="tool__result-big tool__result-big--date">{fmt(applyBy)}</p>
          <ul className="tool__facts">
            <li><span>{c.name} processing (longest usual)</span><strong>{c.processingDays ? `${processing} working days` : `about ${processing} working days (estimate)`}</strong></li>
            <li><span>File preparation</span><strong>{PREP_DAYS} working days</strong></li>
            <li><span>Safety buffer</span><strong>{BUFFER_DAYS} working days</strong></li>
          </ul>
          {c.processing && <p className="tool__note">Published processing time: {c.processing}.</p>}
          {late && <p className="tool__warn"><i className="ri-error-warning-fill"></i> This date has already passed — message us today; some countries offer urgent processing.</p>}
          {passport === true && <p className="tool__ok"><i className="ri-checkbox-circle-fill"></i> Your passport is valid for 6+ months after your travel date.</p>}
          {passport === false && <p className="tool__warn"><i className="ri-error-warning-fill"></i> Your passport expires less than 6 months after travel — renew it before applying.</p>}
          <div className="tool__actions">
            <Link to={c.servicePath} className="btn">Start my {c.name} visa</Link>
            <Link to={c.guidePath} className="tool__link">{c.name} visa requirements →</Link>
          </div>
        </div>
      ) : (
        <p className="tool__note">Choose a country and your travel date to see the latest safe date to apply.</p>
      )}
    </div>
  );
}
