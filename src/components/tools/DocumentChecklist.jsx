import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toolCountries } from "../../data/toolCountries.generated";
import { site } from "../../data/site";
import CountrySelect from "./CountrySelect";

// Papers Pakistani applicants are commonly asked for, by profile. The
// country's own requirement list (from its page) is shown first.
const PROFILES = {
  employed: {
    label: "Employed (salaried)",
    docs: [
      "Employer NOC / leave approval letter on company letterhead",
      "Last 3–6 months' salary slips",
      "Personal bank statement (last 6 months) with bank maintenance letter",
      "Employment / service card copy",
    ],
  },
  business: {
    label: "Business owner",
    docs: [
      "Business registration (NTN certificate / SECP or partnership deed)",
      "Company letterhead letter introducing you and the trip",
      "Business bank statement (last 6 months)",
      "Personal bank statement (last 6 months) with bank maintenance letter",
      "Income tax returns (last 1–2 years)",
      "Chamber of Commerce membership certificate (if available)",
    ],
  },
  student: {
    label: "Student",
    docs: [
      "Enrolment / student status letter and NOC from the institute",
      "Student ID card copy",
      "Sponsor's (parent's) bank statement and sponsorship letter",
      "Sponsor's CNIC copy and proof of income",
      "Family Registration Certificate (FRC) showing the relationship",
    ],
  },
  retired: {
    label: "Retired / pensioner",
    docs: [
      "Pension book or pension payment proof",
      "Bank statement (last 6 months) with bank maintenance letter",
      "Property documents or other assets (if available)",
      "Sponsorship letter and sponsor's documents (if a child is paying)",
    ],
  },
  child: {
    label: "Child (under 18)",
    docs: [
      "Child's passport and B-Form (CRC)",
      "Birth certificate (NADRA)",
      "Family Registration Certificate (FRC)",
      "NOC from the parent who is not travelling, with their CNIC copy",
      "Parents' bank statement and proof of income",
      "School enrolment letter / leave letter (if school age)",
    ],
  },
};

const TRAVEL = [
  "Return flight reservation",
  "Hotel booking or invitation letter for the whole stay",
  "Day-by-day travel plan (itinerary)",
];

export default function DocumentChecklist() {
  const [key, setKey] = useState("malaysia");
  const [profile, setProfile] = useState("employed");
  const [done, setDone] = useState({});

  const c = toolCountries.find((x) => x.key === key);
  const groups = useMemo(() => {
    if (!c) return [];
    const country = c.requirements.length ? c.requirements : ["Passport valid for at least 6 months with blank pages", "CNIC copy", "Recent passport-size photographs"];
    // Azerbaijan e-visa: passport, picture and CNIC only — no profile papers or bookings.
    if (c.key === "azerbaijan") return [{ title: `${c.name} requirements`, items: country }];
    const travel = [...TRAVEL];
    if (c.route === "schengen") travel.push("Schengen travel insurance (minimum €30,000 medical cover)");
    return [
      { title: `${c.name} requirements`, items: country },
      { title: `For your profile: ${PROFILES[profile].label}`, items: PROFILES[profile].docs },
      { title: "Travel bookings", items: travel },
    ];
  }, [c, profile]);

  const all = groups.flatMap((g) => g.items.map((item) => `${g.title}|${item}`));
  const doneCount = all.filter((id) => done[id]).length;

  const waText = c
    ? `Hi O.S Travel, please check my ${c.name} visa documents (${PROFILES[profile].label}). Ready: ${doneCount}/${all.length}.`
    : "";

  return (
    <div className="tool__card">
      <div className="tool__grid">
        <CountrySelect id="cl-country" countries={toolCountries} value={key} onChange={(v) => { setKey(v); setDone({}); }} />
        <div className="tool__field">
          <label htmlFor="cl-profile">Your profile</label>
          <select id="cl-profile" value={profile} onChange={(e) => { setProfile(e.target.value); setDone({}); }}>
            {Object.entries(PROFILES).map(([k, p]) => <option key={k} value={k}>{p.label}</option>)}
          </select>
        </div>
      </div>

      {c && (
        <div className="tool__result tool__result--list" aria-live="polite">
          <p className="tool__result-label">{doneCount} of {all.length} documents ready</p>
          <div className="tool__progress" role="progressbar" aria-valuemin={0} aria-valuemax={all.length} aria-valuenow={doneCount} aria-label="Documents ready">
            <span style={{ width: `${all.length ? (doneCount / all.length) * 100 : 0}%` }} />
          </div>
          {groups.map((g) => (
            <fieldset key={g.title} className="tool__checks">
              <legend>{g.title}</legend>
              {g.items.map((item) => {
                const id = `${g.title}|${item}`;
                return (
                  <label key={id} className="tool__check">
                    <input type="checkbox" checked={!!done[id]} onChange={(e) => setDone((d) => ({ ...d, [id]: e.target.checked }))} />
                    <span>{item}</span>
                  </label>
                );
              })}
            </fieldset>
          ))}
          <div className="tool__actions tool__noprint">
            <button type="button" className="btn btn--outline" onClick={() => window.print()}><i className="ri-printer-line"></i> Print checklist</button>
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><i className="ri-whatsapp-fill"></i> Get a free document check</a>
            <Link to={c.guidePath} className="tool__link">{c.name} visa requirements →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
