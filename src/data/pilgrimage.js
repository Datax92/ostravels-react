// ============================================================================
// Hajj & Umrah pages (/{slug}/, kind "pilgrimage"). Rendered like the other
// articles. Each page has one job:
//   umrah-packages          choose and price a normal Umrah
//   ramadan-umrah-packages  plan Umrah for Ramadan 1448 (2027)
//   umrah-plus-packages     add a second country to Umrah
//   hajj-packages           how Hajj 2027 works from Pakistan
//
// Facts checked 22 December 2026:
//   Umrah season 1448 dates   Saudi Ministry of Hajj and Umrah (haj.gov.sa)
//   Hajj 2027 quota and cost  Ministry of Religious Affairs (mora.gov.pk),
//                             Arab News and The News, 11 August 2026
// Never say O.S Travel & Tours is a licensed Hajj or Umrah operator unless the
// owner supplies the licence. Umrah package prices come only from
// umrahPackages.js (the per-duration and per-city pages are in umrahPages.js).
// Update the dates each season (search for "1448" and "2027").
// ============================================================================

import { site } from "./site.js";
import { umrahSheets, sheetsFor, lowest, highest, rs, DURATIONS, CITIES, UMRAH_UPDATED } from "./umrahPackages.js";
import { offerSchema } from "./umrahPages.js";

const ALL = sheetsFor();
const RAMADAN = sheetsFor({ season: "ramadan" });

const WA = site.phones[1];
export const PILGRIMAGE_CHECKED = "22 December 2026";
const haj = { label: "Saudi Ministry of Hajj and Umrah", url: "https://www.haj.gov.sa/" };
const mora = { label: "Ministry of Religious Affairs, Pakistan", url: "https://mora.gov.pk/" };

export function pilgrimagePages() {
  return [
    // ── Umrah packages ─────────────────────────────────────────────────────
    {
      slug: "umrah-packages",
      kind: "pilgrimage",
      hreflang: { en: "/umrah-packages/", ur: "/ur/umrah-packages/" },
      title: "Umrah Packages 2027 from Pakistan — 15, 21 & 28 Days",
      h1: "Umrah Packages 2027 from Pakistan — 15, 21 & 28 Days",
      metaDescription: `Umrah packages 2027 from ${rs(lowest(ALL))} per person: 15, 21 and 28 days from Islamabad, Lahore, Peshawar, Multan, Sialkot and Faisalabad, with hotels and dates.`,
      intro: [
        "O.S Travel & Tours arranges Umrah for families, couples and groups from Islamabad and the rest of Pakistan: the Umrah visa through a licensed operator, return flights to Jeddah, hotels in Makkah and Madinah, transport and ziyarat.",
        `January and Ramadan 2027 packages start at ${rs(lowest(ALL))} per person. Pick a duration or a departure city below, then compare the 15 hotel packages. Prices updated ${UMRAH_UPDATED}; season dates checked ${PILGRIMAGE_CHECKED}.`,
      ],
      sections: [
        {
          h2: "Umrah Packages by Duration and City",
          compare: {
            head: ["Package", "Departure cities", "Months", "From (per person)"],
            rows: Object.keys(DURATIONS).map((d) => {
              const sh = sheetsFor({ duration: d });
              return [`${d} days Umrah package`, [...new Set(sh.map((s) => s.cityName))].join(", "), [...new Set(sh.map((s) => (s.season === "ramadan" ? "Ramadan" : "January")))].join(" & "), rs(lowest(sh))];
            }),
          },
          links: [
            ...Object.keys(DURATIONS).map((d) => ({ label: `${d} days Umrah package`, path: `/${d}-days-umrah-package/` })),
            ...Object.keys(CITIES).map((c) => ({ label: `Umrah packages from ${CITIES[c].name}`, path: `/umrah-packages-from-${c}/`, note: `from ${rs(lowest(sheetsFor({ city: c })))}` })),
          ],
        },
        {
          h2: "All Umrah Packages 2027: Hotels, Dates and Prices",
          paragraphs: ["Choose a departure to see its dates and all 15 hotel packages. Tap Book to send the package to our WhatsApp."],
          umrah: {},
          umrahStatic: false,
        },
        {
          h2: "Every Umrah Departure at a Glance",
          paragraphs: [`Lowest and highest price per person for each departure (sharing room to double room), updated ${UMRAH_UPDATED}.`],
          compare: {
            head: ["Departure city", "Airline", "Days", "Month", "Price per person"],
            rows: umrahSheets.map((x) => [x.cityName, x.airline, x.daysLabel, x.season === "ramadan" ? "Ramadan 2027" : "January 2027", `${rs(x.from)} – ${rs(x.to)}`]),
          },
        },
        {
          h2: "Umrah Season 1448: Last Dates to Know",
          paragraphs: ["The Saudi Ministry of Hajj and Umrah closes the season before Hajj. If you plan to travel after Ramadan, these dates decide whether you still can."],
          table: [
            { label: "Last day Umrah visas are issued", value: "9 March 2027 (1 Shawwal 1448)" },
            { label: "Last day to enter Saudi Arabia for Umrah", value: "23 March 2027" },
            { label: "Last day to leave Saudi Arabia", value: "7 April 2027" },
            { label: "Ramadan 1448 expected to start", value: "About 8 February 2027, subject to the moon" },
          ],
        },
        {
          h2: "15, 21 or 28 Days: Which Umrah Package Suits You?",
          compare: {
            head: ["Package", "Nights in our packages", "Suits", "Watch out for"],
            rows: [
              ["15 days", "6 nights Makkah, 8–10 Madinah", "First Umrah, two weeks of leave", "Cheapest rooms are on a shuttle route"],
              ["21 days", "10–12 nights Makkah, 8–11 Madinah", "Retired travellers, a slower pace", "Meals add up over three weeks"],
              ["28 days", "14 nights Makkah, 13–14 Madinah", "The whole of Ramadan, I'tikaf, Eid", "Only a few departures; book early"],
            ],
          },
        },
        {
          h2: "What Changes the Price of an Umrah Package",
          list: [
            "Walking distance to the Haram. This matters more than hotel stars.",
            "How many people share a room: quint and quad are cheapest, double costs the most per person.",
            "A direct flight or one stop, and how early you book.",
            "The month. December school holidays and Ramadan are the most expensive.",
            "Private car, shared bus or the Haramain train between the cities.",
            "Meals, ziyarat tours and laundry, which some quotes leave out.",
          ],
          paragraphs: [`Our own packages show the effect clearly: the same flight costs ${rs(lowest(ALL))} with a shuttle hotel in a sharing room and up to ${rs(highest(ALL))} with a hotel near the Haram in a double room.`],
        },
        {
          h2: "Compare Umrah Quotes Line by Line",
          ordered: [
            "Ask for the hotel names in writing, then measure the walk to the Haram on a map.",
            "Check how many people share the room and whether children get a bed.",
            "Ask whether visa, transport, insurance and taxes are inside the price.",
            "Ask for the airline, the route and the baggage allowance, not only 'return ticket'.",
            "Ask which licensed Umrah operator issues the visa.",
            "Read what is refunded if the visa is refused or you have to cancel.",
          ],
        },
        {
          h2: "Documents for an Umrah Visa",
          list: [
            "Passport valid for at least 6 months",
            "Recent photograph with white background",
            "CNIC copy",
            "Meningitis (ACWY) vaccination certificate",
            "Polio vaccination certificate",
            "Confirmed hotels registered in the Nusuk system",
            "Return air ticket",
            "FRC or marriage certificate for families travelling together",
          ],
        },
        {
          h2: "Umrah on a Saudi Visit or Tourist Visa",
          paragraphs: ["You do not always need a package. Anyone with a valid Saudi visit or tourist visa can book an Umrah permit in the Nusuk app outside the Hajj season. Our Saudi Arabia page explains who qualifies for the tourist e-visa."],
        },
        {
          h2: "More Umrah and Hajj Pages",
          links: [
            { label: "Ramadan Umrah 2027", path: "/ramadan-umrah-packages/", note: "first, middle or last ten days, and the closing dates" },
            { label: "Umrah plus Dubai, Türkiye or Baku", path: "/umrah-plus-packages/", note: "a second country on the way home" },
            { label: "Umrah cost calculator", path: "/tools/umrah-cost-calculator/", note: "add up flights, rooms and riyals for your family" },
            { label: "Hajj 2027 from Pakistan", path: "/hajj-packages/", note: "government and private schemes" },
          ],
        },
      ],
      faqs: [
        { question: "How much does an Umrah package cost in 2027?", answer: `Our January and Ramadan 2027 packages cost ${rs(lowest(ALL))} to ${rs(highest(ALL))} per person, depending on the days, departure city, hotels and room sharing. Infants are ${rs(Math.min(...ALL.map((x) => x.infant)))} to ${rs(Math.max(...ALL.map((x) => x.infant)))}. Send your dates on WhatsApp ${WA} to book.` },
        { question: "What is the last date for Umrah in 2027?", answer: "For the 1448 season the last Umrah visas are issued on 9 March 2027, the last entry is 23 March 2027 and everyone on an Umrah visa must leave by 7 April 2027." },
        { question: "How long does the Umrah visa take?", answer: "Usually a few working days once the passport, photo, vaccination certificates and Nusuk-registered hotels are in place. Allow longer before Ramadan." },
        { question: "Can women travel for Umrah without a mahram?", answer: "Yes. Saudi Arabia allows women aged 18 and over to perform Umrah without a mahram. Ask us to confirm the airline and operator conditions when you book." },
        { question: "Does O.S Travel & Tours issue Umrah visas itself?", answer: "Umrah visas are issued through licensed Umrah operators. We arrange the visa with one of them and tell you its name before you pay." },
      ],
      schema: offerSchema("Umrah packages 2027 from Pakistan", "/umrah-packages/", ALL),
      official: haj,
      related: [
        { label: "عمرہ پیکجز اردو میں (Urdu)", path: "/ur/umrah-packages/" },
        { label: "Saudi Arabia visa for Pakistanis", path: "/saudi-arabia-visa-for-pakistani/" },
        { label: "Ziyarat travel guide", path: "/ziyarat-visa-from-pakistan/" },
        { label: "Umrah visa documents and fees (blog)", path: "/blog/umrah-visa-guide-pakistan/" },
      ],
    },

    // ── Ramadan Umrah ──────────────────────────────────────────────────────
    {
      slug: "ramadan-umrah-packages",
      kind: "pilgrimage",
      title: "Ramadan Umrah Packages 2027 from Pakistan — Prices & Dates",
      h1: "Ramadan Umrah Packages 2027 from Pakistan",
      metaDescription: `Ramadan Umrah packages 2027 from ${rs(lowest(RAMADAN))}: 14 to 28 days from Islamabad, Lahore, Multan, Peshawar, Sialkot and Faisalabad, plus dates and deadlines.`,
      intro: [
        "Ramadan 1448 is expected to begin around 8 February 2027, subject to the moon. It is the busiest and most expensive month for Umrah, and in 2027 it falls right before the season closes, so late plans leave little room for error.",
        "This page helps you choose which part of Ramadan to go, book in the right order and stay within the Saudi deadlines.",
      ],
      sections: [
        {
          h2: "Ramadan 2027 Umrah Packages and Prices",
          paragraphs: [`February and Ramadan departures start at ${rs(lowest(RAMADAN))} per person. Choose a departure to see its dates and all 15 hotel packages.`],
          compare: {
            head: ["Departure", "Airline", "Dates", "From"],
            rows: RAMADAN.map((x) => [`${x.cityName} · ${x.daysLabel}`, x.airline, x.dates.map((d) => d[0]).slice(0, 4).join(", ") + (x.dates.length > 4 ? ` +${x.dates.length - 4} more` : ""), rs(x.from)]),
          },
          umrah: { season: "ramadan" },
          umrahStatic: false,
        },
        {
          h2: "First, Middle or Last Ten Days of Ramadan?",
          compare: {
            head: ["Part of Ramadan", "Expected dates in 2027", "What it is like", "Cost"],
            rows: [
              ["First ten days", "About 8–17 February", "Easier to find rooms, busy at Taraweeh", "Lowest of the month"],
              ["Middle ten days", "About 18–27 February", "Fuller each day", "Higher"],
              ["Last ten days", "About 28 February – 9 March", "The most crowded nights of the year, with I'tikaf and the 27th night", "Highest; many hotels sell all ten nights as one block"],
            ],
          },
        },
        {
          h2: "Deadlines After Ramadan 2027",
          paragraphs: ["Visa issue for the season ends on 1 Shawwal, 9 March 2027. Pilgrims must enter by 23 March and leave by 7 April. A plan to 'go right after Eid' works only if the visa is issued by the day of Eid."],
        },
        {
          h2: "Book in This Order",
          ordered: [
            "Fix the dates, and check annual leave and school exams.",
            "Reserve the Makkah hotel first. It is the part that sells out.",
            "Choose flights that land in time for the hotel check-in, ideally into Madinah on one side and Jeddah on the other.",
            "Complete vaccinations at least ten days before you travel.",
            "Let the operator issue the visa against the confirmed hotels.",
            "Book Umrah and Rawdah permits in the Nusuk app as soon as the visa arrives.",
          ],
        },
        {
          h2: "How to Keep a Ramadan Umrah Affordable",
          list: [
            "Travel in the first ten days and be home before the last ten.",
            "Stay farther out on a hotel shuttle route, and use the saving for a longer trip.",
            "Put more nights in Madinah, where rooms are usually cheaper than in Makkah.",
            "Share a quad room with relatives.",
            "Skip a full-board plan: many people break the fast with the iftar shared in the Haram.",
          ],
        },
        {
          h2: "Fasting, Crowds and Elderly Parents",
          paragraphs: ["The walk to the Haram matters more in Ramadan than at any other time, because you may make it five times a day while fasting. For parents or anyone with a health problem, choose a close hotel for fewer nights over a distant hotel for more nights. Carry prescriptions and a doctor's letter."],
        },
      ],
      faqs: [
        { question: "When is Ramadan 2027 in Saudi Arabia?", answer: "It is expected to start around 8 February 2027 and end around 9 March 2027. The exact dates depend on the moon sighting." },
        { question: "Which part of Ramadan is cheapest for Umrah?", answer: "The first ten days. Prices climb through the month, and the last ten nights cost the most." },
        { question: "How much is a Ramadan Umrah package from Pakistan?", answer: `Our Ramadan 2027 packages start at ${rs(lowest(RAMADAN))} per person (sharing room) and reach ${rs(highest(RAMADAN))} for a 28-day double room near the Haram. Send your dates to ${WA} to book.` },
        { question: "Can I stay for Eid in Makkah?", answer: "Yes, if your visa and hotel cover it. Pilgrims on an Umrah visa must leave Saudi Arabia by 7 April 2027." },
      ],
      schema: offerSchema("Ramadan Umrah packages 2027", "/ramadan-umrah-packages/", RAMADAN),
      official: haj,
      related: [
        { label: "All Umrah packages", path: "/umrah-packages/" },
        { label: "Umrah cost calculator", path: "/tools/umrah-cost-calculator/" },
        { label: "Travel insurance", path: "/travel-insurance/" },
      ],
    },

    // ── Umrah plus ─────────────────────────────────────────────────────────
    {
      slug: "umrah-plus-packages",
      kind: "pilgrimage",
      title: "Umrah Plus Dubai, Türkiye & Baku Packages from Pakistan",
      h1: "Umrah Plus Packages: Add Dubai, Türkiye, Baku or Doha",
      metaDescription: "Umrah plus Dubai, Istanbul, Baku or Doha from Pakistan: which stopover works, the extra visa each one needs, extra days and the order to apply in.",
      intro: [
        "Flights to Jeddah and Madinah often connect through Dubai, Doha or Istanbul. With a few extra days and one more visa, the stop becomes a second trip on the same ticket.",
        "The visa decides which combination is realistic. Pick the stop you can get a visa for, and only then choose the airline.",
      ],
      sections: [
        {
          h2: "Umrah Stopovers Compared for Pakistani Passports",
          compare: {
            head: ["Add-on", "Extra days", "Visa you need", "Good to know"],
            rows: [
              ["Dubai", "3–4", "UAE visit visa through a sponsor", "Approvals have been uncertain in 2026; get it before you buy the ticket"],
              ["Istanbul", "4–5", "Türkiye sticker visa, or e-visa with a valid US, UK, Irish or Schengen visa", "Start four weeks earlier than for Umrah alone"],
              ["Baku", "3–4", "ASAN e-visa, about 3–5 working days", "The easiest visa of the four, but flights need a connection"],
              ["Doha", "2–3", "Qatar entry through the Hayya platform", "Confirm current rules with the airline"],
            ],
          },
        },
        {
          h2: "Before or After Umrah?",
          paragraphs: [
            "After is usually better. You travel to Makkah rested, finish your worship, then relax on the way home.",
            "Go before only if the second country's visa is about to expire.",
          ],
        },
        {
          h2: "Order of Work",
          ordered: [
            "Choose the add-on country and check the visa route on its page.",
            "Apply for the slower visa first. For Istanbul that is Türkiye, not Umrah.",
            "Hold a multi-city fare: Pakistan to Jeddah, Madinah to the stop, and the stop to Pakistan.",
            "Confirm Makkah and Madinah hotels, then issue the Umrah visa.",
            "Pay for the final ticket only when both visas are in hand.",
          ],
        },
        {
          h2: "Visa Pages for Each Stop",
          links: [
            { label: "Dubai (UAE) visa", path: "/visa/dubai-uae-visa/" },
            { label: "Turkey visa", path: "/visa/turkey-visa/" },
            { label: "Azerbaijan visa", path: "/visa/azerbaijan-visa/" },
            { label: "Qatar visa", path: "/visa/qatar-visa/" },
            { label: "Saudi Arabia visa", path: "/visa/saudi-arabia-visa/" },
          ],
        },
      ],
      faqs: [
        { question: "Can I visit Dubai after Umrah on the same ticket?", answer: "Yes, on a multi-city or stopover fare, if you hold a UAE visa. An Umrah visa does not let you leave the airport in Dubai." },
        { question: "Which Umrah plus trip is easiest from Pakistan?", answer: "Baku has the simplest visa, because it is issued online in a few working days. Türkiye is easy only for people who already hold a US, UK, Irish or Schengen visa." },
        { question: "Does Umrah plus cost much more?", answer: "The flight difference can be small. The real cost is the extra visa, hotel nights and daily spending. We price both versions so you can compare." },
      ],
      related: [
        { label: "Umrah packages from Islamabad", path: "/umrah-packages/" },
        { label: "Holiday packages", path: "/holiday-packages/" },
      ],
    },

    // ── Hajj ───────────────────────────────────────────────────────────────
    {
      slug: "hajj-packages",
      kind: "pilgrimage",
      title: "Hajj 2027 from Pakistan — Packages, Cost & How to Apply",
      h1: "Hajj 2027 from Pakistan: Packages, Cost and How to Apply",
      metaDescription: "Hajj 2027 from Pakistan: government scheme cost of Rs 1.2–1.3 million, private quota, vacant seats, how to apply and how to check a Hajj operator.",
      intro: [
        "Hajj 1448 falls in about mid-May 2027. Pakistan has a quota of 179,210 pilgrims: 107,526 seats in the government scheme and 71,684 with private companies approved by the Ministry of Religious Affairs.",
        `There is no other legal way to perform Hajj from Pakistan. A visit, tourist or Umrah visa does not allow it. This page explains both schemes and how to avoid being cheated. It was checked on ${PILGRIMAGE_CHECKED}.`,
      ],
      sections: [
        {
          h2: "Government or Private Hajj Scheme?",
          compare: {
            head: ["", "Government scheme", "Private scheme"],
            rows: [
              ["Seats for 2027", "107,526", "71,684"],
              ["Cost", "About Rs 1.2 million (long, around 40 days) or Rs 1.3 million (short, 20–25 days)", "Set by each company and package, usually higher"],
              ["How to book", "Pak Hajj app or the ministry's portal, and designated banks", "Directly with a company on the ministry's approved list"],
              ["Choice of hotel and Mina camp", "Assigned by the ministry", "Written in the package you sign"],
              ["Suits", "Pilgrims who want the lowest cost", "Families who want closer hotels or fewer days"],
            ],
          },
        },
        {
          h2: "Vacant Government Seats for Hajj 2027",
          paragraphs: [
            "The ministry reopened booking for vacant government seats on 21 December 2026. Seats go to the first people who apply, without a ballot, and the full amount is paid at once through a 1Link PSID. No closing date or number of seats was published, so check the Pak Hajj app soon if you want one.",
            "People who applied earlier had until 10 December 2026 to pay the second instalment.",
          ],
        },
        {
          h2: "How to Apply for Government Hajj",
          ordered: [
            "Install the Pak Hajj app or open the ministry's Hajj portal.",
            "Register with your CNIC and a passport that stays valid well past the Hajj season.",
            "Choose the long or short package and the departure city.",
            "Pay with the PSID the system gives you, in a bank or banking app. Do not pay any person.",
            "Complete the medical fitness certificate, training sessions and vaccinations when the ministry calls you.",
          ],
        },
        {
          h2: "Check a Private Hajj Company Before You Pay",
          list: [
            "Find the company, by its exact name, on the ministry's current approved list. Last year's list is not proof.",
            "For 2027 the ministry requires each operator to handle at least 3,000 pilgrims, so many smaller agencies book through a larger approved company. Ask for that company's name.",
            "Get a signed agreement with the hotel names, walking distance, Mina category, meals and refund terms.",
            "Pay into the approved company's bank account and keep the receipt. Never pay cash to an agent.",
            "Ask us the same questions. O.S Travel & Tours will show you which approved company is behind any Hajj booking before you pay.",
          ],
        },
        {
          h2: "Hajj Scams to Refuse",
          list: [
            "'Hajj on a visit visa.' Saudi Arabia fines, deports and bans people who try it.",
            "'Direct Hajj' with no company name or ministry approval.",
            "A price far below the government package.",
            "A promise of a guaranteed seat after a private payment.",
          ],
        },
        {
          h2: "If You Cannot Go in 2027",
          paragraphs: ["Many families perform Umrah first and register for the next Hajj as soon as the ministry opens applications, which for 2027 was in August. The Umrah season ends in early April 2027 and normally reopens after Hajj."],
          links: [
            { label: "Umrah packages from Islamabad", path: "/umrah-packages/" },
            { label: "Ramadan Umrah 2027", path: "/ramadan-umrah-packages/" },
          ],
        },
      ],
      faqs: [
        { question: "How much does Hajj 2027 cost from Pakistan?", answer: "The government scheme costs about Rs 1.2 million for the long package and Rs 1.3 million for the short one. Private packages are priced by each approved company." },
        { question: "Can I still apply for Hajj 2027?", answer: "Vacant government seats reopened on 21 December 2026, first come, first served. Check the Pak Hajj app for what is left. Private seats depend on each approved company." },
        { question: "When is Hajj 2027?", answer: "In Zul Hijjah 1448, about the middle of May 2027. The exact dates depend on the moon sighting." },
        { question: "Can I perform Hajj on a Saudi visit visa?", answer: "No. Only a Hajj visa allows it. People caught without one face fines, deportation and a ban." },
        { question: "Is O.S Travel & Tours a Hajj operator?", answer: "We give guidance on both schemes and will tell you which ministry-approved company would hold your booking. Always check that company on the ministry's list before paying anyone, including us." },
      ],
      official: mora,
      related: [
        { label: "Saudi Arabia visa", path: "/visa/saudi-arabia-visa/" },
        { label: "Ziyarat travel guide", path: "/ziyarat-visa-from-pakistan/" },
      ],
    },
  ];
}
