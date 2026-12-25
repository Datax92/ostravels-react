// ============================================================================
// Umrah package pages built from src/data/umrahPackages.js (kind "pilgrimage").
// Keyword map (one intent per page, no overlap):
//   /15-days-umrah-package/            "15 days Umrah package (price)"
//   /21-days-umrah-package/            "21 days Umrah package (price)"
//   /28-days-umrah-package/            "28 days / full Ramadan Umrah package"
//   /umrah-packages-from-islamabad/    "Umrah services / consultancy / providers in Islamabad"
//   /umrah-packages-from-{city}/       "Umrah package from {city}"
//   /umrah-packages/ (pilgrimage.js)   the Pakistan-wide hub
// Prices, dates and hotels come only from umrahPackages.js.
// ============================================================================

import { site } from "./site.js";
import { CITIES, DURATIONS, sheetsFor, lowest, highest, rs, nightsText, UMRAH_UPDATED, MAKKAH, MADINAH, durationOf } from "./umrahPackages.js";

const WA = site.phones[1];
const ORG = { "@id": "https://ostravels.com/#organization" };

const uniq = (a) => [...new Set(a)];
const listAnd = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const firstDate = (sheets) => sheets.flatMap((s) => s.dates.map((d) => d[0]))[0];

export function offerSchema(name, url, sheets) {
  return [{
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    url: `https://ostravels.com${url}`,
    touristType: "Umrah pilgrims",
    provider: ORG,
    itinerary: { "@type": "ItemList", itemListElement: [{ "@type": "ListItem", position: 1, item: { "@type": "City", name: "Makkah" } }, { "@type": "ListItem", position: 2, item: { "@type": "City", name: "Madinah" } }] },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: lowest(sheets),
      highPrice: highest(sheets),
      offerCount: sheets.reduce((n, s) => n + s.rows.length, 0),
      availability: "https://schema.org/InStock",
      seller: ORG,
    },
  }];
}

// "City | airline | dates | from" table for a set of sheets.
const departureTable = (sheets) => ({
  head: ["Departure", "Airline & baggage", "Dates", "From (sharing)"],
  rows: sheets.map((s) => [
    `${s.cityName} · ${s.daysLabel} · ${s.season === "ramadan" ? "Ramadan" : "January"}`,
    `${s.airline}, ${s.baggage}`,
    `${s.dates.length} date${s.dates.length > 1 ? "s" : ""}, first ${s.dates[0][0]}`,
    rs(s.from),
  ]),
});

const hotelGuide = {
  h2: "Which Hotel Package Should You Choose?",
  paragraphs: ["All departures use the same 15 hotel pairs, numbered PKG 01 to 15. The lower the number, the cheaper the package and the farther the Makkah hotel."],
  compare: {
    head: ["Packages", "Makkah hotel", "Madinah hotel", "Suits"],
    rows: [
      ["PKG 01–03", `${MAKKAH.W.name} (shuttle)`, "Shuttle, 650 m or 450 m", "Lowest budget, fit travellers"],
      ["PKG 04–06", `${MAKKAH.J.name} (1,200 m)`, "Shuttle, 650 m or 450 m", "Walk or shuttle, good value"],
      ["PKG 07–09", `${MAKKAH.L.name} (1,100 m)`, "Shuttle, 650 m or 450 m", "Slightly closer in Makkah"],
      ["PKG 10–13", `${MAKKAH.K.name} (750 m) or ${MAKKAH.G.name} (600 m)`, `${MADINAH.M.name} (650 m) or ${MADINAH.N.name} (450 m)`, "Elderly parents, families with children"],
      ["PKG 14–15", "Masarat Khalil or Golden (750 / 600 m)", MADINAH.Z.name, "Closest in Madinah; no sharing rooms"],
    ],
  },
};

// ── Duration pages ──────────────────────────────────────────────────────────
const DURATION_COPY = {
  15: {
    title: "15 Days Umrah Package 2027 from Pakistan — Price List",
    h1: "15 Days Umrah Package 2027 from Pakistan",
    split: "a 15-day package gives 6 nights in Makkah and 8 nights in Madinah (8 to 10 nights in Madinah on some Lahore and Peshawar departures)",
    suits: [
      "First-time pilgrims who want time for ziyarat without a month away",
      "Working people with two weeks of leave",
      "Families travelling in the January school break",
    ],
    faqs: (sh) => [
      { question: "How much is a 15 days Umrah package from Pakistan?", answer: `From ${rs(lowest(sh))} per person in a sharing room, up to ${rs(highest(sh))} for a double room near the Haram. The price depends on the departure city, airline, hotels and room sharing.` },
      { question: "How many nights are in Makkah and Madinah in a 15-day package?", answer: "Usually 6 nights in Makkah and 8 nights in Madinah. Some Lahore and Peshawar departures give 9 or 10 nights in Madinah with the closer hotels." },
      { question: "Which cities have 15-day Umrah departures?", answer: `${listAnd(uniq(sh.map((s) => s.cityName)))}, on ${listAnd(uniq(sh.map((s) => s.airline)))}.` },
    ],
  },
  21: {
    title: "21 Days Umrah Package 2027 from Pakistan — Price List",
    h1: "21 Days Umrah Package 2027 from Pakistan",
    split: "a 21-day package gives 10 to 12 nights in Makkah and 8 to 11 nights in Madinah",
    suits: [
      "Retired parents who want an unhurried pace",
      "Pilgrims who want several Umrahs and long stays in both Harams",
      "Anyone travelling in Ramadan who wants the first or middle ten days",
    ],
    faqs: (sh) => [
      { question: "What is the price of a 21 days Umrah package?", answer: `From ${rs(lowest(sh))} per person (sharing room, hotel with shuttle) to ${rs(highest(sh))} for a double room at the closest hotels. Ramadan departures cost more than January ones.` },
      { question: "Is a 21-day Umrah better than 15 days?", answer: "It costs only a little more per person because the flight is the same, and you get about a week more in the two Harams. For elderly travellers the slower pace is easier." },
      { question: "Which airlines fly the 21-day packages?", answer: `${listAnd(uniq(sh.map((s) => s.airline)))}. Saudia allows 46 kg on the way back; Fly Jinnah, AirSial and flynas allow 30 kg.` },
    ],
  },
  28: {
    title: "28 Days Ramadan Umrah Package 2027 — Full Month Prices",
    h1: "28 Days Umrah Package for Ramadan 2027",
    split: "a 27- or 28-day package covers almost all of Ramadan, with 14 nights in Makkah and 13 or 14 nights in Madinah",
    suits: [
      "Pilgrims who want to spend the whole of Ramadan in the Harams",
      "I'tikaf in the last ten nights",
      "Families who want Eid ul Fitr in Makkah or Madinah",
    ],
    faqs: (sh) => [
      { question: "How much is a full Ramadan Umrah package in 2027?", answer: `The 27- and 28-day Ramadan packages start at ${rs(lowest(sh))} per person in a sharing room and reach ${rs(highest(sh))} for a double room near the Haram in Madinah.` },
      { question: "When do the 28-day Ramadan packages leave?", answer: `${listAnd(sh.map((s) => `${s.cityName} on ${s.dates.map((d) => d[0]).join(", ")}`))}, returning around 8 to 12 March 2027, around Eid.` },
      { question: "Can I do I'tikaf on a 28-day package?", answer: "Yes. The package covers the last ten nights. Tell us when you book so the hotel nights match your I'tikaf." },
    ],
  },
};

function durationPage(d) {
  const sheets = sheetsFor({ duration: d });
  const c = DURATION_COPY[d];
  const slug = `${d}-days-umrah-package`;
  const others = Object.keys(DURATIONS).filter((x) => x !== String(d));
  return {
    slug,
    kind: "pilgrimage",
    title: c.title,
    h1: c.h1,
    metaDescription: `${d} days Umrah package 2027 from ${rs(lowest(sheets))} per person: ${listAnd(uniq(sheets.map((s) => s.cityName)))} departures, hotel names, distances and dates.`,
    intro: [
      `These are our ${DURATIONS[d].label} Umrah packages for 2027, with the hotels, nights, flights and prices for each departure. In short, ${c.split}.`,
      `Prices are per person and start at ${rs(lowest(sheets))}. Pick your departure, compare the 15 hotel packages and book on WhatsApp ${WA}. Rates updated ${UMRAH_UPDATED}.`,
    ],
    sections: [
      { h2: `${d} Days Umrah Departures and Lowest Prices`, compare: departureTable(sheets) },
      { h2: `${d} Days Umrah Packages: Hotels and Prices`, paragraphs: ["Choose a departure to see all 15 packages. Prices are per person for sharing, quad, triple or double rooms."], umrah: { duration: d } },
      { h2: `Who a ${d}-Day Umrah Suits`, list: c.suits },
      hotelGuide,
      {
        h2: "Other Umrah Packages",
        links: [
          ...others.map((x) => ({ label: `${x} days Umrah package`, path: `/${x}-days-umrah-package/`, note: `from ${rs(lowest(sheetsFor({ duration: x })))}` })),
          { label: "Umrah packages from Islamabad", path: "/umrah-packages-from-islamabad/", note: "visit our Blue Area office" },
          { label: "Umrah cost calculator", path: "/tools/umrah-cost-calculator/", note: "price your family in a minute" },
        ],
      },
    ],
    faqs: c.faqs(sheets),
    related: [
      { label: "All Umrah packages 2027", path: "/umrah-packages/" },
      { label: "Ramadan Umrah 2027 guide", path: "/ramadan-umrah-packages/" },
    ],
    schema: offerSchema(c.h1, `/${slug}/`, sheets),
    side: { title: "Book Your Umrah", whatsappText: `Hi O.S Travel, I want a ${d} days Umrah package.` },
  };
}

// ── City pages ──────────────────────────────────────────────────────────────
const CITY_COPY = {
  islamabad: {
    title: "Umrah Packages from Islamabad 2027 — Umrah Services",
    h1: "Umrah Packages from Islamabad 2027 — Umrah Services in Blue Area",
    lead: "O.S Travel & Tours provides Umrah services from our office in Blue Area, Islamabad: package advice, the Umrah visa, flights from Islamabad International Airport, hotels in Makkah and Madinah, and transport. Families from Rawalpindi, Murree, Attock and Azad Kashmir book with us here.",
    extra: {
      h2: "Umrah Consultancy at Our Islamabad Office",
      paragraphs: [
        `Walk in to ${site.address} with your passports, or send scans on WhatsApp. We compare the packages for your dates, check passports and vaccinations, and explain the hotels with a map before you pay.`,
        "Payment is made at the office or by bank transfer, and you get the package, hotel and flight details in writing.",
      ],
      ordered: [
        "Choose a departure and package on this page, or ask us to suggest one.",
        "Send passport scans, photos and CNIC copies.",
        "Pay to confirm seats and hotels.",
        "Get the Umrah visa, tickets and hotel vouchers, usually within a few working days.",
        "Join the pre-departure briefing on Nusuk permits, ihram and ziyarat.",
      ],
    },
    faqs: [
      { question: "Which is the best Umrah service provider in Islamabad?", answer: "Choose a registered agency that names its hotels and airline in writing and gives a receipt. O.S Travel & Tours is a DTS-licensed travel agency in Blue Area, Islamabad, and every package on this page lists the exact hotels, distances, nights and flight." },
      { question: "Where is your Umrah office in Islamabad?", answer: `${site.address}. Call ${site.phones[0]} or WhatsApp ${WA}.` },
    ],
  },
  lahore: { airport: "Allama Iqbal International Airport", near: "Lahore, Kasur, Sheikhupura and Gujranwala" },
  peshawar: { airport: "Bacha Khan International Airport", near: "Peshawar, Mardan, Nowshera, Charsadda and Swat" },
  sialkot: { airport: "Sialkot International Airport", near: "Sialkot, Gujrat, Narowal and Daska" },
  faisalabad: { airport: "Faisalabad International Airport", near: "Faisalabad, Jhang, Toba Tek Singh and Chiniot" },
  multan: { airport: "Multan International Airport", near: "Multan, Khanewal, Bahawalpur and Vehari" },
};

function cityPage(key) {
  const city = CITIES[key];
  const sheets = sheetsFor({ city: key });
  const c = CITY_COPY[key];
  const slug = `umrah-packages-from-${key}`;
  const airlines = uniq(sheets.map((s) => s.airline));
  const groups = uniq(sheets.map(durationOf)).sort((x, y) => x - y);
  const durations = [`${listAnd(groups)} days`];
  const remote = key !== "islamabad";
  const others = Object.keys(CITIES).filter((x) => x !== key);
  const cheapest = sheets.reduce((a, b) => (b.from < a.from ? b : a));

  const sections = [
    { h2: `Umrah Flights from ${city.name} (${city.code})`, compare: departureTable(sheets) },
    { h2: `Umrah Packages from ${city.name}: Hotels and Prices`, paragraphs: [`Choose a ${city.name} departure to see all 15 hotel packages and the price for each room type.`], umrah: { city: key } },
  ];
  if (c.extra) sections.push(c.extra);
  if (remote) {
    sections.push({
      h2: `Booking from ${city.name} with Our Islamabad Office`,
      paragraphs: [
        `Our only office is in Blue Area, Islamabad. Pilgrims from ${c.near} book fully online: send passport scans, photos and CNIC copies on WhatsApp ${WA}, pay by bank transfer, and receive the visa, e-tickets and hotel vouchers by WhatsApp and email. You fly from ${c.airport}; you never need to travel to Islamabad.`,
      ],
    });
  }
  sections.push(hotelGuide, {
    h2: "Umrah Packages from Other Cities",
    links: [
      ...others.map((x) => ({ label: `Umrah packages from ${CITIES[x].name}`, path: `/umrah-packages-from-${x}/`, note: `from ${rs(lowest(sheetsFor({ city: x })))}` })),
      ...Object.keys(DURATIONS).map((d) => ({ label: `${d} days Umrah package`, path: `/${d}-days-umrah-package/` })),
    ],
  });

  const faqs = [
    { question: `What is the cheapest Umrah package from ${city.name}?`, answer: `${cheapest.daysLabel} on ${cheapest.airline} (${cheapest.seasonLabel}) from ${rs(cheapest.from)} per person in a sharing room with the Wedam Six hotel and shuttle. Rooms closer to the Haram cost more.` },
    { question: `Which airlines fly Umrah packages from ${city.name}?`, answer: `${listAnd(airlines)}, for ${listAnd(durations)}. ${uniq(sheets.map((s) => `${s.airline}: ${s.baggage}`)).join("; ")}.` },
    { question: `When is the next Umrah departure from ${city.name}?`, answer: `The first listed departure is ${firstDate(sheets)} 2027. See the dates under each departure, and ask on WhatsApp for seats.` },
    ...(c.faqs || [{ question: `Do I have to come to Islamabad to book Umrah from ${city.name}?`, answer: `No. Everything is done on WhatsApp and bank transfer, and you fly from ${c.airport}.` }]),
  ];

  return {
    slug,
    kind: "pilgrimage",
    title: c.title || `Umrah Packages from ${city.name} 2027 — Price & Dates`,
    h1: c.h1 || `Umrah Packages from ${city.name} 2027`,
    metaDescription: `Umrah packages from ${city.name} 2027 from ${rs(lowest(sheets))}: ${listAnd(durations)} on ${listAnd(airlines)}, hotel names, distances and departure dates.`,
    intro: [
      c.lead || `Umrah packages with flights from ${c.airport} for 2027: ${listAnd(durations)} on ${listAnd(airlines)}, with the Umrah visa, hotels in Makkah and Madinah, and transport.`,
      `Prices start at ${rs(lowest(sheets))} per person. Rates updated ${UMRAH_UPDATED}.`,
    ],
    sections,
    faqs,
    related: [
      { label: "All Umrah packages 2027", path: "/umrah-packages/" },
      { label: "Umrah cost calculator", path: "/tools/umrah-cost-calculator/" },
      ...(remote ? [{ label: `Visa services for ${city.name}`, path: `/visa-services-in-${key}/` }] : []),
    ],
    schema: offerSchema(`Umrah packages from ${city.name}`, `/${slug}/`, sheets),
    side: { title: "Book Your Umrah", whatsappText: `Hi O.S Travel, I want an Umrah package from ${city.name}.` },
  };
}

export function umrahPackagePages() {
  return [...Object.keys(DURATIONS).map(durationPage), ...Object.keys(CITIES).map(cityPage)];
}

export { durationOf };
