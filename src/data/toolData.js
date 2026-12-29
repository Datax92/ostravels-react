// Country data for the /tools/ pages, derived from the same sources as the
// country pages (countryDirectory + pricing) so tools never disagree with them.
import { countryDirectory, guidePath } from "./countryDirectory.js";
import { routeOf, ROUTE_LABEL } from "./countryRoutes.js";
import { formatPrice } from "./pricing.js";

export { ROUTE_LABEL };

const REGIONS = {
  "Asia": ["malaysia", "singapore", "indonesia", "thailand", "nepal", "vietnam", "china", "philippines", "sri-lanka", "cambodia", "hong-kong", "japan", "south-korea", "bangladesh", "maldives", "bhutan", "brunei"],
  "Central Asia & Caucasus": ["kazakhstan", "azerbaijan", "tajikistan", "kyrgyzstan", "uzbekistan", "turkmenistan", "georgia"],
  "Middle East & Gulf": ["saudi-arabia", "bahrain", "dubai-uae", "qatar", "oman", "kuwait", "iran", "iraq", "jordan", "turkey"],
  "Africa": ["egypt", "south-africa", "morocco", "kenya", "uganda", "ethiopia", "tanzania", "zambia", "zimbabwe", "rwanda", "seychelles", "tunisia"],
  "Americas & Oceania": ["usa", "canada", "mexico", "brazil", "australia", "new-zealand"],
};
export const REGION_BY_KEY = Object.fromEntries(Object.entries(REGIONS).flatMap(([r, keys]) => keys.map((k) => [k, r])));
export const REGION_NAMES = [...Object.keys(REGIONS).slice(0, 4), "Europe", "Americas & Oceania"];

// Worst case in working days: "12-15 Working Days" → 15, "24 Hours" → 1,
// "2 to 3 weeks" → 15, "45 calendar days" → 33. null if unknown.
export function processingDays(text) {
  // "3–5 working days direct from ICA, or about 2 weeks ...": two routes, each with its own unit; use the longest.
  const routes = (text || "").split(", or ");
  if (routes.length > 1) return Math.max(...routes.map((r) => processingDays(r) || 0)) || null;
  if (!text) return null;
  const t = text.toLowerCase();
  const nums = (t.match(/\d+/g) || []).map(Number);
  if (!nums.length) return null;
  const n = Math.max(...nums);
  if (/hour/.test(t)) return Math.max(1, Math.ceil(n / 24));
  if (/week/.test(t)) return n * 5;
  if (/month/.test(t)) return n * 22;
  if (/calendar/.test(t)) return Math.ceil((n * 5) / 7);
  return n;
}

const factValue = (facts, re) => facts.find((f) => re.test(f.label || ""))?.value || null;

export const toolCountries = countryDirectory
  .map((e) => {
    const d = e.data;
    const processing = factValue(d.facts || [], /processing time/i);
    const route = routeOf(e);
    return {
      key: e.key,
      name: e.name,
      route,
      routeLabel: ROUTE_LABEL[route],
      region: REGION_BY_KEY[e.key] || "Europe",
      priceEntry: d.priceEntry || null,
      priceText: d.priceEntry ? `${d.priceEntry.options && !d.priceEntry.singlePrice ? "from " : ""}${formatPrice(d.priceEntry.price, d.priceEntry.currency)}` : "On request",
      processing,
      processingDays: processingDays(processing),
      requirements: d.requirements || [],
      servicePath: e.servicePath,
      guidePath: guidePath(e.key),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
