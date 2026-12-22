import { moreRegions } from "./moreCountries.raw.js";

const baseRegions = {
  "france-visa": "Schengen",
  "spain-visa": "Schengen",
  "united-kingdom-uk-visa": "Non-Schengen",
  "united-states-usa-visa": "Non-Schengen",
  "australia-visa": "Non-Schengen",
  "canada-visa": "Non-Schengen",
  "belgium-visa": "Schengen",
  "netherlands-visa": "Schengen",
  "poland-visa": "Schengen",
  "germany-visa": "Schengen",
  "italy-visa": "Schengen",
  "hungary-visa": "Schengen",
  "greece-visa": "Schengen",
  "czech-republic-visa": "Schengen",
  "switzerland-visa": "Schengen",
  "portugal-visa": "Schengen",
  "denmark-visa": "Schengen",
  "sweden-visa": "Schengen",
  "norway-visa": "Schengen",
  "turkey": "Non-Schengen",
  "hong-kong-visa": "Non-Schengen",
  "china-visa": "Non-Schengen",
  "philippine-visa": "Non-Schengen",
  "new-zealand-visa": "Non-Schengen",
};

export const regionMap = { ...baseRegions, ...moreRegions };
