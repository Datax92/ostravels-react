import { visaCountriesRaw } from "./visaCountries.raw.js";
import { fileProcessingCountriesData } from "./fileProcessingCountries.raw.js";
import { osPrices, formatPrice, PRICES_UPDATED } from "./pricing.js";

function priceLine(slug) {
  const p = osPrices[slug];
  if (!p) return "on request (ask on WhatsApp)";
  const rows = p.options || [{ label: p.label, price: p.price }];
  return `${rows.map((o) => `${o.label} ${formatPrice(o.price, p.currency)}`).join("; ")} (${PRICES_UPDATED})${p.note ? `. ${p.note}` : ""}`;
}

function formatCountry(c, category) {
  const facts = (c.facts || [])
    .filter((f) => f.label || f.value)
    .map((f) => `  - ${f.label ? f.label + ": " : ""}${f.value}`)
    .join("\n");

  const requirements = (c.requirements || []).map((r) => `  - ${r}`).join("\n");
  const description = (c.description || []).join(" ");

  return `
### ${c.name} (${category})
O.S price: ${priceLine(c.slug)}
Facts:
${facts || "  (none listed)"}
Requirements:
${requirements || "  (none listed)"}
Details:
${description}
`.trim();
}

// One big text block — this is what gets pasted into Grok's system prompt.
export function buildKnowledgeBase() {
  const visaSection = visaCountriesRaw
    .map((c) => formatCountry(c, "Visa"))
    .join("\n\n");

  const processingSection = fileProcessingCountriesData
    .map((c) => formatCountry(c, "Visa File Processing"))
    .join("\n\n");

  return `${visaSection}\n\n${processingSection}`;
}
