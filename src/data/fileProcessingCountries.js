import { fileProcessingCountriesData } from "./fileProcessingCountries.raw.js";
import { newFileProcessingCountries } from "./newVisaCountries.raw.js";
import { moreFileCountriesRaw } from "./moreCountries.raw.js";
import { regionMap } from "./regionMap.js";
import { osPrices, priceFacts, stripOldFeeFacts } from "./pricing.js";
import { officialSources } from "./officialSources.js";
import { schengenStats, STATS_YEAR, STATS_TOTAL } from "./schengenStats.js";

// Refusal-rate section for the Schengen countries we have EU figures for.
const ranked = Object.keys(schengenStats).sort((a, b) => schengenStats[a].refused - schengenStats[b].refused);
function ratioSection(c) {
  const s = schengenStats[c.slug];
  if (!s) return [];
  const gap = s.refused - STATS_TOTAL.refused;
  const versus = Math.abs(gap) < 3 ? "close to" : gap < 0 ? "below" : "above";
  return [{
    h2: `${c.name} Visa Ratio for Pakistanis (${STATS_YEAR})`,
    paragraphs: [`${c.name} refused ${s.refused}% of ${s.applications.toLocaleString("en-US")} applications made in Pakistan. That is ${versus} the average of ${STATS_TOTAL.refused}% for all Schengen countries, and number ${ranked.indexOf(c.slug) + 1} of ${ranked.length} when the countries are ordered from the lowest refusal rate.`],
    links: [{ label: "Compare Schengen refusal rates by country", path: "/schengen-visa-ratio-from-pakistan/" }],
  }];
}

// "Visa File Processing" category — matches /schengen-visa-file-processing/ slugs
export const fileProcessingCountries = [...fileProcessingCountriesData, ...newFileProcessingCountries, ...moreFileCountriesRaw].map((c) => {
  const entry = osPrices[c.slug];
  return {
    ...c,
    facts: entry ? [...priceFacts(entry), ...stripOldFeeFacts(c.facts)] : c.facts,
    priceEntry: entry || null,
    officialSite: c.officialSite || officialSources[c.slug] || null,
    more: [...(c.more || []), ...ratioSection(c)],
    region: regionMap[c.slug] || "Non-Schengen",
    summary: c.description[0] || c.metaDescription,
  };
});

export const schengenDocList = [
  "Valid passport (6 months validity, 2 blank pages, copies of old visas/passports)",
  "Visa application form, duly signed",
  "Recent passport-size photographs (Schengen specification)",
  "Cover letter addressed to the Embassy/Consulate",
  "Confirmed round-trip flight reservation",
  "Hotel booking confirmation for the full stay",
  "Travel insurance covering the Schengen area (minimum €30,000)",
  "Bank statement (last 6 months) and proof of financial standing",
  "Employment letter / business documents / student enrolment proof",
  "NIC copy and family registration certificate (if applicable)",
];
