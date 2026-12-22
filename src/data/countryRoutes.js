// How Pakistani passport holders get each destination's visa. Used by the hub
// pages (e-visa list, Gulf, Asia, Africa…) and the landing-page intro so they
// never contradict each other. New countries carry `route` in their own data.
//   evisa    → applied online before travel (e-visa / ETA / eTA)
//   voa      → visa issued on arrival
//   visafree → no visa; entry permit on arrival (pre-registration may apply)
//   sponsor  → issued online through a sponsor in the destination
//   embassy  → embassy / consulate / visa-centre application
//   schengen → Schengen visa (embassy or visa centre)
import { countryDirectory } from "./countryDirectory.js";

const ROUTES = {
  malaysia: "evisa", singapore: "evisa", indonesia: "evisa", thailand: "evisa", azerbaijan: "evisa",
  vietnam: "evisa", tajikistan: "evisa", kyrgyzstan: "evisa", uzbekistan: "evisa", "sri-lanka": "evisa",
  cambodia: "evisa", kenya: "evisa", uganda: "evisa", ethiopia: "evisa", tanzania: "evisa", zambia: "evisa",
  zimbabwe: "evisa", bahrain: "evisa", morocco: "evisa", "saudi-arabia": "evisa", turkey: "embassy",
  kazakhstan: "embassy", china: "embassy", philippines: "embassy", "hong-kong": "embassy", japan: "embassy",
  "south-korea": "embassy", "south-africa": "embassy", bangladesh: "embassy", egypt: "embassy", nepal: "embassy",
  uk: "embassy", usa: "embassy", canada: "embassy", australia: "embassy", "new-zealand": "embassy",
};

export const ROUTE_LABEL = {
  evisa: "e-Visa / ETA (online)",
  voa: "Visa on arrival",
  visafree: "No visa — permit on arrival",
  sponsor: "Online via sponsor",
  embassy: "Embassy / visa centre",
  schengen: "Schengen visa",
};

export function routeOf(entry) {
  if (entry.data.route) return entry.data.route;
  if (ROUTES[entry.key]) return ROUTES[entry.key];
  if (entry.category === "schengen") return "schengen";
  return "embassy";
}

export const byKeys = (keys) => keys.map((k) => countryDirectory.find((e) => e.key === k)).filter(Boolean);
export const byRoute = (...routes) => countryDirectory.filter((e) => routes.includes(routeOf(e)));
