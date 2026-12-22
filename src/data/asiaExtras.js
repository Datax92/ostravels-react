// Two hub pages with their own data (kind "hub"), kept out of articles.js:
//   digital-arrival-cards-asia          every online arrival form in one table
//   schengen-visa-ratio-from-pakistan   refusal rates from EU statistics
// Arrival-card rules checked December 2026; all are free on the official site.
import { schengenStats, STATS_YEAR, STATS_TOTAL, STATS_SOURCE } from "./schengenStats.js";
import { fileProcessingCountries } from "./fileProcessingCountries.js";

const n = (x) => x.toLocaleString("en-US");

const CARDS = [
  ["Malaysia", "MDAC", "Within 3 days before arrival", "imigresen-online.imi.gov.my/mdac"],
  ["Thailand", "TDAC", "Within 3 days before arrival", "tdac.immigration.go.th"],
  ["Singapore", "SG Arrival Card", "Within 3 days before arrival", "ica.gov.sg"],
  ["Indonesia", "All Indonesia declaration", "Shortly before travel", "allindonesia.imigrasi.go.id"],
  ["Philippines", "eTravel", "Within 72 hours before arrival, after the visa is issued", "etravel.gov.ph"],
  ["Cambodia", "e-Arrival", "In the days before a flight lands", "arrival.gov.kh"],
  ["Maldives", "IMUGA", "Within 96 hours before arrival, and again before departure", "imuga.immigration.gov.mv"],
  ["Nepal", "Online arrival form", "Shortly before travel, for a visa on arrival", "immigration.gov.np"],
];

export function asiaExtraPages() {
  const rows = fileProcessingCountries
    .filter((c) => schengenStats[c.slug])
    .map((c) => ({ c, s: schengenStats[c.slug] }))
    .sort((a, b) => a.s.refused - b.s.refused);
  const approx = (r) => (100 - r).toFixed(1).replace(/\.0$/, "");
  const low = rows[0], high = rows[rows.length - 1];
  const biggest = [...rows].sort((a, b) => b.s.applications - a.s.applications)[0];

  return [
    {
      slug: "digital-arrival-cards-asia",
      kind: "hub",
      title: "Asia Digital Arrival Cards for Pakistanis — MDAC, TDAC, SGAC",
      h1: "Digital Arrival Cards in Asia: MDAC, TDAC, SG Arrival Card and More",
      metaDescription: "Which Asian countries need an online arrival card from Pakistanis? MDAC, TDAC, SG Arrival Card, All Indonesia, eTravel and IMUGA: when and where to file.",
      intro: [
        "Most of South-East Asia has replaced the paper landing card with an online form. It is not a visa, it does not replace one, and airline staff may ask for it at check-in in Pakistan.",
        "Every form below is free. If a website asks you to pay for an arrival card, you are on the wrong website.",
      ],
      sections: [
        {
          h2: "Arrival Cards by Country",
          compare: { head: ["Country", "Form", "When to file", "Official website"], rows: CARDS },
        },
        {
          h2: "What the Form Asks",
          list: [
            "Passport number and expiry date, exactly as printed",
            "Flight number and arrival date",
            "Address of your first hotel or host",
            "Countries visited recently, and simple health questions in some cases",
            "An email address that works, because the confirmation is sent there",
          ],
        },
        {
          h2: "Visiting Two or Three Countries",
          paragraphs: ["Each country needs its own form, and each has its own time window. On a Malaysia, Singapore and Thailand trip you file three. If you go back to Malaysia for the flight home, you file the MDAC again for the second entry."],
        },
        {
          h2: "Common Mistakes",
          list: [
            "Filing too early, so the form is not accepted",
            "Using a paid look-alike site that appears above the official one in search results",
            "Entering the visa number in the passport field",
            "Making one form for the whole family where each traveller needs an entry",
          ],
        },
        {
          h2: "Visa Requirements for These Countries",
          links: [
            { label: "Malaysia visa requirements", path: "/malaysia-visa-for-pakistani/" },
            { label: "Thailand visa requirements", path: "/thailand-visa-for-pakistani/" },
            { label: "Singapore visa requirements", path: "/singapore-visa-for-pakistani/" },
            { label: "Indonesia visa requirements", path: "/indonesia-visa-for-pakistani/" },
            { label: "Philippines visa requirements", path: "/philippines-visa-for-pakistani/" },
            { label: "Cambodia visa requirements", path: "/cambodia-visa-for-pakistani/" },
            { label: "Maldives entry requirements", path: "/maldives-visa-for-pakistani/" },
            { label: "Nepal entry requirements", path: "/nepal-visa-for-pakistani/" },
          ],
        },
      ],
      faqs: [
        { question: "Is the MDAC the same as a Malaysia visa?", answer: "No. Pakistanis need an e-Visa or sticker visa first. The MDAC is a free form you complete within three days before landing." },
        { question: "Do children need an arrival card?", answer: "Yes. Each traveller needs an entry, including infants. Several systems let a parent add the family in one submission." },
        { question: "Is there a fee for the TDAC or SG Arrival Card?", answer: "No. Both are free on the official immigration websites." },
      ],
      related: [{ label: "Asia visas from Pakistan", path: "/asia-visa-from-pakistan/" }],
    },
    {
      slug: "schengen-visa-ratio-from-pakistan",
      kind: "hub",
      title: `Schengen Visa Ratio from Pakistan — Refusal Rate by Country`,
      h1: "Schengen Visa Ratio from Pakistan: Refusal Rates by Country",
      metaDescription: `Schengen visa ratio for Pakistan from EU statistics: ${n(STATS_TOTAL.applications)} applications in ${STATS_YEAR}, ${STATS_TOTAL.refused}% refused. Compare ${rows.length} countries and see what it means.`,
      intro: [
        `In ${STATS_YEAR}, people in Pakistan made ${n(STATS_TOTAL.applications)} applications for a Schengen short-stay visa, and ${STATS_TOTAL.refused}% were refused. These are European Commission figures published in May 2026, not an agent's estimate.`,
        `The gap between countries is wide: ${low.c.name} refused ${low.s.refused}% and ${high.c.name} refused ${high.s.refused}%. Most applications went to ${biggest.c.name}.`,
      ],
      sections: [
        {
          h2: `Schengen Refusal Rate for Applications in Pakistan (${STATS_YEAR})`,
          compare: {
            head: ["Country", "Applications", "Refused", "Not refused"],
            rows: rows.map(({ c, s }) => [c.name, n(s.applications), `${s.refused}%`, `${approx(s.refused)}%`]),
          },
          paragraphs: ["Countries that are missing either do not accept applications in Pakistan or are represented by another country's consulate."],
        },
        {
          h2: "Should You Apply to the Country With the Lowest Refusal Rate?",
          paragraphs: [
            "No. You must apply to the country where you spend the most nights. An application to a country you barely visit can be refused for that reason alone.",
            "The rates also describe different applicants. A consulate that receives mostly business visitors with invitations will refuse fewer people than one that receives many first-time tourists. A small number of applications can move the rate a lot as well.",
          ],
        },
        {
          h2: "What You Can Take From the Numbers",
          list: [
            "Nearly half of all files fail, so treat the file as seriously as an exam.",
            "If your plan honestly allows two main destinations, compare appointment dates and document rules as well as the rate.",
            "A refusal is recorded in the shared visa system, so fix weak finances before you apply, not after.",
          ],
        },
        {
          h2: "Prepare a File for These Countries",
          links: rows.map(({ c }) => ({ label: `${c.name} visa file processing`, path: `/schengen-visa-file-processing/${c.slug}/` })),
        },
      ],
      faqs: [
        { question: "What is the Schengen visa success rate for Pakistanis?", answer: `In ${STATS_YEAR}, ${STATS_TOTAL.refused}% of applications made in Pakistan were refused, so a little over half were not.` },
        { question: "Which Schengen country has the lowest refusal rate in Pakistan?", answer: `Among the countries in our table, ${low.c.name} at ${low.s.refused}%, but from only ${n(low.s.applications)} applications. Germany refused 24.2% of 18,792.` },
        { question: "Can an agent improve my visa ratio?", answer: "An agent cannot change the decision. A careful file check removes avoidable mistakes, such as dates that do not match, missing income proof or weak insurance." },
      ],
      official: STATS_SOURCE,
      related: [
        { label: "Schengen visa file processing", path: "/schengen-visa-file-processing/" },
        { label: "Visa refusal and reapplication help", path: "/visa-refusal-reapplication/" },
        { label: "Schengen 90/180-day calculator", path: "/tools/schengen-90-180-calculator/" },
      ],
    },
  ];
}
