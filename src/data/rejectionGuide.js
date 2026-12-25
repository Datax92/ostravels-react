// ============================================================================
// "Why visas get rejected" guide — /visa-rejection-reasons-pakistan/
//
// Written from our visa desk's experience: refusals split into two groups,
// Asian visas (documents and status) and USA / UK / Schengen / Canada /
// Australia (travel history, ties and income). Country requirements in the
// tables are pulled from the country data, so they match the country pages.
// Also used by consultantContent.js for the per-country refusal lists.
// ============================================================================

import { site } from "./site.js";
import { osPrices } from "./pricing.js";
import { countryDirectory, consultantPath } from "./countryDirectory.js";
import { REGION_BY_KEY } from "./toolData.js";

export const REJECTION_PATH = "/visa-rejection-reasons-pakistan/";
const WA = site.phones[1];

const ASIAN_REGIONS = new Set(["Asia", "Central Asia & Caucasus", "Middle East & Gulf"]);
// Countries that judge travel history, ties and income the hardest.
const STRICT_KEYS = new Set(["usa", "uk", "canada", "australia", "new-zealand", "ireland"]);

export const isAsianVisa = (entry) => ASIAN_REGIONS.has(REGION_BY_KEY[entry.key]);
export const isStrictVisa = (entry) => entry.category === "schengen" || STRICT_KEYS.has(entry.key);

// Refusal reasons we see for Asian visas (shown on each Asian consultant page).
export function asianRefusals(n) {
  return [
    `Bank statement that is not genuine, is incomplete, or does not show what the ${n} embassy asks for (period, maintenance letter, closing balance)`,
    "Employed applicants without salary slips that support the trip, or without the employer's NOC / leave letter",
    "Business owners without a valid NTN and filed, paid FBR tax returns showing enough income",
    "A previous deportation, blacklisting or overstay — or a passport blocked in Pakistan",
  ];
}

// Refusal reasons we see for USA, UK, Schengen, Canada and Australia.
export function strictRefusals(n) {
  return [
    `A fresh passport with no travel history — nothing shows the ${n} embassy that you travel and come back`,
    "Income or business in Pakistan too weak to show you would return rather than stay and work",
    "Bank statement that is not maintained over time, or has sudden deposits before applying",
    "A purpose that is unclear or not backed by documents (meeting letter, invitation, event or family details)",
  ];
}

const req = (e, re) => (e.data.requirements || []).filter((r) => re.test(r));
const short = (arr) => (arr.length ? arr.join("; ") : "—");

function asianTable() {
  const keys = ["malaysia", "thailand", "singapore", "indonesia", "turkey", "japan", "south-korea", "china", "hong-kong", "uzbekistan", "dubai-uae", "philippines"];
  return keys
    .map((k) => countryDirectory.find((e) => e.key === k))
    .filter(Boolean)
    .map((e) => {
      const note = osPrices[e.data.slug]?.note || "";
      const balance = note.split(/(?<=\.)\s+/).filter((s) => /balance|funds/i.test(s));
      return [
        e.name,
        short([...req(e, /bank|statement|balance|solvency|funds/i), ...balance]),
        short(req(e, /salary|employ|NOC|leave|NTN|tax|business|company/i)),
      ];
    });
}

const link = (e, label) => ({ label: label || `${e.name} visa consultant in Islamabad`, path: consultantPath(e.key) });
const byKey = (k) => countryDirectory.find((e) => e.key === k);

export function rejectionPages() {
  const firstTrips = ["malaysia", "thailand", "turkey", "azerbaijan", "dubai-uae", "singapore", "uzbekistan", "sri-lanka"].map(byKey).filter(Boolean);
  const strict = ["usa", "uk", "canada", "australia", "france", "spain", "germany", "italy"].map(byKey).filter(Boolean);

  return [
    {
      slug: "visa-rejection-reasons-pakistan",
      kind: "hub",
      hreflang: { en: REJECTION_PATH, ur: "/ur/visa-rejection-reasons-pakistan/" },
      title: "Visa Rejection Reasons for Pakistanis: Asia, USA, UK & Europe",
      h1: "Why Visas Get Rejected for Pakistanis — and How to Avoid It",
      metaDescription: "Why visas get rejected for Pakistanis: bank statements, salary slips, NTN and blacklisting for Asian visas; travel history and ties for USA, UK and Schengen.",
      intro: [
        "Most refusals we see at our Islamabad visa desk fall into two groups. Asian visas are usually refused over documents — the bank statement, salary or business proof — or the applicant's status. USA, UK, Schengen, Canada and Australia are usually refused over the person's profile: no travel history, weak ties to Pakistan, or income that doesn't explain the trip.",
        "Below are both groups, what each embassy actually asks for, and what to fix before you apply. No agent can guarantee a visa — but most refusals can be prevented.",
      ],
      sections: [
        {
          h2: "Part 1: Why Asian Visas Get Rejected",
          paragraphs: [
            "Malaysia, Thailand, Singapore, Indonesia, Türkiye, Japan, Korea, China, the Gulf and Central Asia mostly decide on paper. When the documents are complete and genuine, approval is common; when one piece is missing or doesn't look right, the file is refused.",
          ],
        },
        {
          h2: "1. Bank Statement Not Genuine, Incomplete or Not as Required",
          paragraphs: [
            "Every embassy has its own rule: how many months, whether a maintenance letter is needed, and sometimes a minimum balance. A statement that is edited, borrowed, too short, or missing the bank's letter is the single most common reason Asian visas are refused. Embassies can and do check statements with the bank.",
            "What each embassy asks for, from our country pages:",
          ],
          compare: {
            head: ["Country", "Bank statement / funds", "Job or business proof"],
            rows: asianTable(),
          },
        },
        {
          h2: "2. Incomplete Job Documents",
          list: [
            "Salary slips for the last few months that show enough income to support the trip.",
            "An employment letter, and for some countries an NOC or leave approval from the employer — we add it to every file because it never hurts.",
            "Salary credits in the bank statement that match the salary slips. A mismatch looks like a made-up job.",
          ],
        },
        {
          h2: "3. Business Owners Without Tax Proof",
          list: [
            "A valid NTN, and FBR income tax returns that are filed and paid.",
            "Business registration or chamber certificate and company letterhead.",
            "Income in the returns and the bank statement that supports the cost of the trip.",
          ],
        },
        {
          h2: "4. Blacklisted, Deported or Passport Blocked",
          paragraphs: [
            "If you were deported or overstayed in any country, or your passport has been blocked in Pakistan, embassies and airlines can see it. A clean file does not override it. Tell us before applying — we check what is possible honestly instead of filing an application that cannot succeed. Always declare previous refusals and deportations; hiding them is treated as deception.",
          ],
        },
        {
          h2: "Part 2: Why USA, UK, Schengen, Canada & Australia Visas Get Rejected",
          paragraphs: [
            "These embassies ask a different question: will this person really come back? They look at your whole profile, not just the documents.",
          ],
        },
        {
          h2: "1. No Travel History on a Fresh Passport",
          paragraphs: [
            "A fresh passport applying for a USA, UK or European visit visa is usually refused, because nothing shows that the applicant is a traveller who visits and returns. The same applies to a first visa for Spain, France or Germany with no stamp in the passport.",
            "Build the history first. Five or six trips to Asian and nearby countries — Malaysia, Thailand, Türkiye, Azerbaijan, Dubai, Singapore — show embassies that you travel, respect visa rules and come back to Pakistan.",
          ],
          links: firstTrips.map((e) => link(e, `${e.name} visa — a good early trip`)),
        },
        {
          h2: "2. Weak Ties and Income in Pakistan",
          paragraphs: [
            "Embassies weigh what you would leave behind. Someone running a strong business or holding a good job, with a well-maintained bank statement, earns more at home than they could by staying abroad illegally — so the visit looks genuine: a business meeting, a family reunion, a wedding or gathering, or a holiday.",
            "A fresh passport holder with no business, no maintained bank statement and too little money for the trip gives the embassy no reason to believe they will return. These files are refused almost every time.",
          ],
        },
        {
          h2: "Typical Profiles We See — and What to Do First",
          compare: {
            head: ["Profile", "Likely result for USA / UK / Schengen", "What to do first"],
            rows: [
              ["Fresh passport, no business, thin bank statement", "Refusal very likely", "Build Asian travel history and steady, documented income first"],
              ["Salaried, a few Asian trips, salary credited to the bank", "Reasonable chance", "Salary slips, NOC / leave letter, 6 months' statement, clear purpose"],
              ["Business owner, NTN and paid FBR returns, maintained statement, several trips", "Strongest profile", "Meeting or invitation letter and a consistent itinerary"],
              ["Visiting family abroad", "Depends on both sides", "Host's invitation, status and address proof plus your own ties"],
            ],
          },
        },
        {
          h2: "3. Funds and Purpose That Don't Add Up",
          list: [
            "Sudden large deposits just before applying — embassies want a balance maintained over months.",
            "A trip that costs more than your income can explain.",
            "No document for the purpose: meeting letter, invitation, event or hotel and itinerary.",
            "Dates that differ between the form, cover letter, hotel, flight and insurance.",
          ],
          links: strict.map((e) => ({ label: `${e.name} visa file processing`, path: e.servicePath })),
        },
        {
          h2: "Already Refused?",
          paragraphs: [
            `Bring the refusal letter. We read the exact ground used, tell you honestly whether to reapply now or fix something first, and prepare a file that answers the refusal. WhatsApp ${WA}.`,
          ],
          links: [
            { label: "Visa refusal review & reapplication", path: "/visa-refusal-reapplication/" },
            { label: "Visa consultants in Islamabad by country", path: "/visa-consultant-in-islamabad/" },
          ],
        },
      ],
      faqs: [
        {
          question: "Why is my visa rejected when all my documents are complete?",
          answer: "For Asian visas, check that the bank statement meets that embassy's rule (months, maintenance letter, balance) and that salary or business proof matches it. For USA, UK and Schengen, complete documents are not enough — no travel history or weak ties to Pakistan are the usual reasons.",
        },
        {
          question: "Can I get a USA or UK visa on a fresh passport?",
          answer: "It is very difficult. A fresh passport with no travel history is usually refused. Travel to five or six Asian or nearby countries first, keep a well-maintained bank statement and documented income, then apply.",
        },
        {
          question: "Does a deportation or blocked passport stop me getting a visa?",
          answer: "It is a serious problem that embassies and airlines can see, and a good file does not override it. Tell your consultant before applying and always declare it — hiding it is treated as deception.",
        },
        {
          question: "Do I need an NOC from my employer?",
          answer: "Some embassies ask for it and others don't, but an employer's NOC or leave letter with salary slips always strengthens an employed applicant's file, so we include it in every case.",
        },
        {
          question: "Can a visa agent guarantee approval?",
          answer: "No. Only the embassy decides. A good consultant prevents the avoidable refusals — wrong bank statement, missing tax proof, mismatched dates — and tells you honestly when your profile needs building first.",
        },
      ],
      related: [
        { label: "یہ گائیڈ اردو میں پڑھیں (Urdu)", path: "/ur/visa-rejection-reasons-pakistan/" },
        { label: "Visa refusal review & reapplication", path: "/visa-refusal-reapplication/" },
        { label: "Visa fee vs agent service charge", path: "/blog/visa-fee-vs-service-charge-pakistan/" },
      ],
    },
  ];
}
