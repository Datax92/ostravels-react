// ============================================================================
// December 2026 blog update — Asia visa guides that support the country fee,
// requirements and "authorized agent" pages. O.S prices come from pricing.js;
// "authorized" is only said for the drop-box countries in dropboxNotices.js.
// ============================================================================
import { osPrices, formatPrice, PRICE_YEAR } from "./pricing.js";

const p = (slug, i) => {
  const e = osPrices[slug];
  const price = i == null ? e.price : e.options[i].price;
  return formatPrice(price, e.currency);
};

export const december2026Posts = [
  {
    slug: "authorized-visa-drop-box-agents-islamabad",
    category: "Visa Guides",
    title: "Authorized Visa Drop Box Agents in Islamabad: Malaysia, Thailand, Indonesia & Vietnam",
    excerpt:
      "What an authorized visa drop box agent is, why it matters for Malaysia, Thailand, Indonesia and Vietnam visas, how to check an agent is genuine, and current prices.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1400&auto=format&fit=crop",
    author: "O.S Travel & Tours Desk",
    date: "2026-12-22",
    readTime: "6 mins read",
    tags: [
      "Authorized Visa Agent Islamabad",
      "Authorized Malaysia Visa Agent",
      "Authorized Thailand Visa Agent",
      "Indonesia Visa Drop Box Islamabad",
      "Vietnam Visa Agent Pakistan",
      "Visa Drop Box Pakistan",
    ],
    content: [
      {
        type: "p",
        text: "Some embassies in Islamabad do not take visa files from every walk-in applicant or any travel agent. Instead they approve a small number of agents to receive, check and submit applications on their behalf — these are called authorized visa drop box agents. O.S Travel & Tours holds this authorization for Malaysia, Thailand, Indonesia and Vietnam.",
      },
      { type: "h2", text: "What does an authorized drop box agent do?" },
      {
        type: "list",
        items: [
          "Receives your visa documents and checks them against the embassy's current checklist.",
          "Submits complete files to the embassy through the official channel.",
          "Collects your passport (for sticker visas) or the visa decision and returns it to you.",
          "Keeps you updated — we send status updates on WhatsApp.",
        ],
      },
      {
        type: "quote",
        text: "An authorized agent cannot change the embassy's decision or its fee. What it guarantees is that your file reaches the embassy through a recognised channel, checked and complete.",
      },
      { type: "h2", text: `Prices for the four drop box countries (${PRICE_YEAR})` },
      {
        type: "list",
        items: [
          `Malaysia visa — ${p("malaysia-visa")}`,
          `Thailand tourist visa — ${p("thailand-visa")}`,
          `Indonesia e-Visa — ${p("indonesia-visa", 0)} | sticker visa — ${p("indonesia-visa", 1)}`,
          `Vietnam visa — ${p("vietnam-visa")}`,
        ],
      },
      {
        type: "p",
        text: "Use our free visa fee calculator to total the cost for a family or group, and the apply-by date planner to see the latest safe date to submit before your flight.",
      },
      { type: "h2", text: "How to check that an agent is genuinely authorized" },
      {
        type: "list",
        items: [
          "Ask to see the authorization letter from the embassy or high commission.",
          "Check the agency's Department of Tourist Services (DTS) licence on the government portal.",
          "Make sure you get a written receipt with the agency's name and address.",
          "Be careful with anyone who promises a guaranteed visa — no genuine agent can.",
        ],
      },
      { type: "h2", text: "Applying from outside Islamabad" },
      {
        type: "p",
        text: "You do not need to live in Islamabad. Clients from Rawalpindi, Lahore, Karachi, Peshawar and across Pakistan send scanned documents on WhatsApp and courier passports when a sticker visa is needed. Our only office is in Blue Area, Islamabad.",
      },
    ],
    faqs: [
      { q: "Which countries is O.S Travel & Tours an authorized drop box agent for?", a: "Malaysia, Thailand, Indonesia and Vietnam, at our Blue Area, Islamabad office." },
      { q: "Is the visa faster through an authorized agent?", a: "Processing time is set by the embassy. A checked, complete file avoids delays caused by missing documents, which is where most time is lost." },
      { q: "Can I still apply online myself?", a: "Where a country offers an online e-visa you can apply yourself. Many clients use us to avoid mistakes in the form and documents, which can lead to refusal." },
    ],
    related: ["malaysia-visa-guide-from-pakistan", "thailand-e-visa-vs-sticker-visa", "vietnam-visa-pakistan-guide"],
  },
  {
    slug: "southeast-asia-trip-from-pakistan-visa-plan",
    category: "Travel Tips",
    title: "Malaysia, Thailand & Singapore Trip from Pakistan: Visa Plan and Timeline",
    excerpt:
      "Planning a multi-country Southeast Asia holiday from Pakistan? Which visas you need, in what order to apply, how long to allow and what it costs.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1400&auto=format&fit=crop",
    author: "O.S Travel & Tours Desk",
    date: "2026-12-22",
    readTime: "7 mins read",
    tags: [
      "Malaysia Thailand Singapore Tour from Pakistan",
      "Southeast Asia Visa for Pakistani",
      "Asia Tour Package Visa Pakistan",
      "Malaysia Thailand Visa Together",
      "Singapore Visa for Pakistani",
    ],
    content: [
      {
        type: "p",
        text: "Malaysia, Thailand and Singapore are close together and well connected by cheap flights, which makes them the most popular multi-country holiday from Pakistan. Pakistani passport holders need a separate visa for each country — there is no shared Southeast Asian visa — so the order you apply in matters.",
      },
      { type: "h2", text: "Visas you need" },
      {
        type: "list",
        items: [
          `Malaysia — e-visa, ${p("malaysia-visa")} through O.S Travel & Tours.`,
          `Thailand — tourist visa, ${p("thailand-visa")}.`,
          `Singapore — ${p("singapore-visa", 0)} direct from ICA with the LOI provided, or ${p("singapore-visa", 1)} through the Karachi Consulate with your own LOI.`,
          `Optional add-ons: Indonesia (Bali) from ${p("indonesia-visa", 0)}, Vietnam ${p("vietnam-visa")}.`,
        ],
      },
      { type: "h2", text: "In which order should you apply?" },
      {
        type: "list",
        items: [
          "Fix your route and dates first, then book refundable flight and hotel reservations for every country.",
          "Apply for the visa with the longest processing time first — check each one in our apply-by date planner.",
          "Apply for the others in parallel where your passport is not needed at the embassy (e-visas).",
          "Make sure your passport stays valid for at least six months after the last country you visit.",
        ],
      },
      { type: "h2", text: "Documents most travellers need" },
      {
        type: "list",
        items: [
          "Passport valid 6+ months with blank pages, CNIC and recent photographs",
          "Bank statement for the last 6 months showing enough funds for the whole trip",
          "Return flight reservation and hotel bookings for each country",
          "Employer NOC / leave letter, or business documents if self-employed",
        ],
      },
      {
        type: "p",
        text: "Our document checklist maker combines each country's requirements with the papers for your profile (employed, business owner, student, retired or child), so the whole family's files are ready at once.",
      },
      { type: "h2", text: "How much time to allow" },
      {
        type: "p",
        text: "As a rule, start four to six weeks before departure for a three-country trip, and earlier around Eid, summer holidays and December, when embassies are busiest. Single-country e-visas can be faster, but a refusal or a request for more documents can add days.",
      },
    ],
    faqs: [
      { q: "Can one visa cover Malaysia, Thailand and Singapore?", a: "No. Pakistani citizens need a separate visa for each country." },
      { q: "Which visa should I apply for first?", a: "The one with the longest processing time. Use our apply-by date planner to compare them against your travel dates." },
      { q: "Do you arrange the hotels and flights too?", a: "Yes. We provide flight and hotel reservations for the visa application, and can book the confirmed tickets and hotels for the trip." },
    ],
    related: ["malaysia-visa-guide-from-pakistan", "thailand-e-visa-vs-sticker-visa", "visa-price-list-pakistan-2026"],
  },
  {
    slug: "visa-fee-vs-service-charge-pakistan",
    category: "Visa Guides",
    title: "Visa Fee vs Agent Service Charge: What You Really Pay for a Visa from Pakistan",
    excerpt:
      "Embassy fee, e-visa portal fee, agent service charge, insurance and reservations — what each part of a visa price covers, and what is refundable.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1400&auto=format&fit=crop",
    author: "O.S Travel & Tours Desk",
    date: "2026-12-22",
    readTime: "5 mins read",
    tags: [
      "Visa Fee from Pakistan",
      "Malaysia Visit Visa Fee from Pakistan",
      "Thailand Visa Fee Pakistan",
      "Visa Agent Service Charges",
      "Visa Fee Refund Pakistan",
    ],
    content: [
      {
        type: "p",
        text: "When people search for a \"visit visa fee from Pakistan\", they often find very different numbers for the same country. That is because a visa price is usually made up of several parts, and websites quote different ones.",
      },
      { type: "h2", text: "The parts of a visa price" },
      {
        type: "list",
        items: [
          "Government or embassy fee — set by the destination country, sometimes in a foreign currency.",
          "E-visa portal or visa centre fee — charged by the online system or the visa application centre.",
          "Agent service charge — for checking documents, filling forms, preparing the file and submitting it.",
          "Extras when needed — travel insurance, flight and hotel reservations, courier and translations.",
        ],
      },
      { type: "h2", text: "How O.S Travel & Tours quotes prices" },
      {
        type: "p",
        text: `Every country page shows one price from our ${PRICE_YEAR} price list, with a note where an embassy fee is paid separately. For example: Malaysia ${p("malaysia-visa")}, Thailand ${p("thailand-visa")}, Vietnam ${p("vietnam-visa")}. Our visa fee calculator multiplies the price by the number of travellers so families can see the full cost.`,
      },
      { type: "h2", text: "Is a visa fee refundable?" },
      {
        type: "p",
        text: "No. Once an application is submitted, the government fee and the service charge are not refunded if the visa is refused, because both have already been used. This is why checking the file properly before submission matters more than saving a small amount.",
      },
      { type: "h2", text: "How to avoid paying twice" },
      {
        type: "list",
        items: [
          "Check the requirements for your profile before you apply — use our document checklist maker.",
          "Apply early enough that you are not forced into urgent processing.",
          "Make sure bank statements, NOCs and bookings all show the same dates and names.",
        ],
      },
    ],
    faqs: [
      { q: "Why do websites show different visa fees for the same country?", a: "Some quote only the government fee, others the total with service charges and extras. Always ask what is included." },
      { q: "Do children pay the same visa fee?", a: "Often yes — every traveller needs their own visa, and many countries charge the same fee for children." },
      { q: "Can I pay the embassy fee myself?", a: "For some e-visas you can pay online yourself. We tell you which fees you pay directly and which are included in our price." },
    ],
    related: ["visa-price-list-pakistan-2026", "malaysia-visa-guide-from-pakistan", "visa-file-processing-explained"],
  },
];
