// Free travel tools — /tools/{slug}/. Text here is shared by the React pages
// (src/pages/ToolPage.jsx) and scripts/prerender.js, so the static HTML Google
// reads matches what visitors see. The interactive part lives in
// src/components/tools/.
import { PRICES_UPDATED } from "./pricing.js";

export const tools = [
  {
    slug: "visa-fee-calculator",
    icon: "ri-calculator-line",
    title: "Visa Fee Calculator for Pakistani Citizens",
    h1: "Visa Fee Calculator for Pakistani Citizens",
    short: "Work out the total visa cost for your family or group, for 80+ countries.",
    metaDescription: `Free visa fee calculator for Pakistanis: pick a country and number of travellers to see the total visa cost from our ${PRICES_UPDATED} price list. 80+ countries.`,
    intro: [
      `Choose the country, the visa option and how many people are travelling, and the calculator adds up the cost using the O.S Travel & Tours price list (${PRICES_UPDATED}) — the same prices shown on every country page.`,
      "Where a country charges an embassy or government fee separately, the note under the result says so. Send the result to our visa desk on WhatsApp to confirm the final amount for your profile before paying.",
    ],
    how: [
      "Pick a destination from the list (search by typing).",
      "Choose a visa option if the country has more than one (for example e-visa or sticker visa).",
      "Enter the number of travellers — each traveller needs a separate visa.",
      "Read the total, the processing time and any notes, then send it to us on WhatsApp.",
    ],
    faqs: [
      { question: "Is the calculated price final?", answer: "It is our current list price. Embassy fees and exchange rates can change, so we confirm the final amount on WhatsApp before you pay." },
      { question: "Do children need their own visa?", answer: "Yes. Every traveller, including infants, needs their own visa, so count every family member." },
      { question: "Are visa fees refundable if the visa is refused?", answer: "No. Embassy fees and service charges are not refunded after a refusal, because the work and the government fee have already been paid." },
    ],
  },
  {
    slug: "schengen-90-180-calculator",
    icon: "ri-calendar-check-line",
    title: "Schengen 90/180 Day Calculator",
    h1: "Schengen 90/180 Day Calculator",
    short: "Check how many Schengen days you have left before your next trip.",
    metaDescription: "Free Schengen 90/180 day calculator: add your past trips and a planned trip to see how many days you have used and whether the new trip fits the 90-day rule.",
    intro: [
      "A Schengen visit visa lets you stay up to 90 days in any 180-day period. The 180 days roll — every day, you look back 180 days and count every day you spent in the Schengen area, including the days you entered and left.",
      "Add your previous Schengen trips and, if you like, a planned trip. The calculator shows how many days you have used, how many are left on any date, and the first day a planned trip would break the 90-day limit.",
    ],
    how: [
      "Add each past trip with its entry and exit date (both days count).",
      "Pick the date you want to check — usually your next entry date.",
      "Optionally add the trip you are planning to see whether it fits.",
      "If the planned trip goes over 90 days, shorten it or move it later.",
    ],
    faqs: [
      { question: "Do the entry and exit days count?", answer: "Yes. Both the day you enter and the day you leave the Schengen area count as days of stay." },
      { question: "Does a multiple-entry visa give me more than 90 days?", answer: "No. A multiple-entry visa lets you enter several times, but the total stay is still limited to 90 days in any 180-day period." },
      { question: "Is this calculator official?", answer: "No — it follows the published 90/180 rule, but border officers make the final decision. The European Commission also offers an official short-stay calculator." },
    ],
  },
  {
    slug: "visa-document-checklist",
    icon: "ri-file-list-3-line",
    title: "Visa Document Checklist Maker for Pakistanis",
    h1: "Visa Document Checklist Maker",
    short: "Get a printable document checklist for your country and profile.",
    metaDescription: "Make a printable visa document checklist for Pakistanis: choose the country and whether you are employed, in business, a student, retired or a child.",
    intro: [
      "Most visa refusals start with a missing or weak document. Pick your destination and your profile — employed, business owner, student, retired or a child travelling with family — and get one checklist that combines the country's requirements with the papers Pakistani applicants are usually asked for.",
      "Tick items off as you collect them, print the list, or send it to our visa desk on WhatsApp for a free check.",
    ],
    how: [
      "Choose the country you are applying for.",
      "Choose your profile (each traveller may have a different one).",
      "Tick each document once it is ready; print or share the list.",
      "Send scans to us on WhatsApp so we can check them before submission.",
    ],
    faqs: [
      { question: "Is this the complete list for every embassy?", answer: "It covers the documents most applicants need. Embassies can ask for more, so we review your profile and tell you if anything else is required." },
      { question: "Do documents need to be attested or translated?", answer: "Some embassies ask for attested or translated documents (for example the Family Registration Certificate). We tell you which ones for your country." },
      { question: "How recent should a bank statement be?", answer: "Usually it should be issued within the last few days to a month before you apply and cover the last 3 to 6 months. The exact period depends on the embassy." },
    ],
  },
  {
    slug: "visa-finder-pakistani-passport",
    icon: "ri-earth-line",
    title: "Visa Finder for Pakistani Passport Holders",
    h1: "Visa Finder for Pakistani Passport Holders",
    short: "See which countries offer e-visas, visa on arrival or embassy visas.",
    metaDescription: "Find countries by visa type for the Pakistani passport: e-visa, visa on arrival, visa-free entry, Schengen or embassy visa — with price and requirements links.",
    intro: [
      "Not every trip needs an embassy appointment. Filter 80+ destinations by how Pakistani passport holders get the visa — online e-visa or ETA, visa on arrival, visa-free entry, sponsor visa, Schengen or embassy application — and by region.",
      "Every result links to the country's requirements guide and our service page with the current price.",
    ],
    how: [
      "Choose a visa type (for example e-visa) or leave it on All.",
      "Narrow down by region, or type a country name.",
      "Open the requirements guide or the service page for any result.",
    ],
    faqs: [
      { question: "Which countries are easiest for Pakistani passport holders?", answer: "Countries with an online e-visa, visa on arrival or visa-free entry need the least paperwork. Use the filter to list them, then check each country's requirements." },
      { question: "Does visa on arrival mean no documents?", answer: "No. Immigration can still ask for a return ticket, hotel booking, funds and a valid passport, and can refuse entry if they are missing." },
      { question: "Do visa rules change?", answer: "Yes, sometimes at short notice. We keep this list in line with our country pages, but always confirm with us or the official portal before you travel." },
    ],
  },
  {
    slug: "visa-apply-by-date-planner",
    icon: "ri-timer-line",
    title: "Visa Apply-By Date Planner",
    h1: "When Should I Apply for My Visa? Apply-By Date Planner",
    short: "Find the latest safe date to apply for your visa before you travel.",
    metaDescription: "Free visa apply-by date planner: enter your travel date and destination to see the latest safe date to apply, based on processing time, plus a passport validity check.",
    intro: [
      "Applying too late is one of the most common reasons trips get cancelled. Enter your destination and travel date and the planner counts back the country's longest usual processing time, the time we need to prepare your file and a safety buffer — giving you the latest safe date to apply.",
      "Add your passport expiry date to check the usual six-month validity rule at the same time.",
    ],
    how: [
      "Choose your destination and enter your travel date.",
      "Optionally enter your passport expiry date.",
      "Apply on or before the date shown — earlier in peak seasons (summer, Eid, December).",
    ],
    faqs: [
      { question: "How is the apply-by date calculated?", answer: "We count back working days (Monday to Friday): the longest usual processing time for the country, 3 working days for us to prepare the file, and a 3-day safety buffer." },
      { question: "Can I apply earlier than the date shown?", answer: "Yes, and in peak seasons you should. Most embassies accept applications several weeks to a few months before travel." },
      { question: "Why does my passport need six months' validity?", answer: "Many countries require the passport to stay valid for at least six months after you arrive. Renew it first if it expires sooner." },
    ],
  },
  {
    slug: "umrah-cost-calculator",
    icon: "ri-moon-clear-line",
    title: "Umrah Cost Calculator from Pakistan",
    h1: "Umrah Cost Calculator from Pakistan",
    short: "Add up flights, visa, hotels and riyal spending for your family.",
    metaDescription: "Free Umrah cost calculator for Pakistani families: add flights, visa, Makkah and Madinah room rates in riyals, transport and food to see the total in PKR.",
    intro: [
      "Umrah costs come in two currencies. Flights and the visa are priced in rupees, while hotels, transport and food are often in riyals. Enter the figures from your quotes and the calculator turns everything into one total in rupees.",
      "We do not fill in prices for you, because room rates change every week and a guess would mislead you. Use it to check a package quote, or to see whether booking each part separately is really cheaper.",
    ],
    how: [
      "Enter how many people travel and how many share a room.",
      "Add the flight and visa price per person in rupees.",
      "Add nights and room rates for Makkah and Madinah in riyals. The rate is per room, not per bed.",
      "Add transport and daily food, then read the total and the cost per person.",
    ],
    faqs: [
      { question: "Which costs do people forget in an Umrah budget?", answer: "Food for every day, transport between Jeddah, Makkah and Madinah, ziyarat trips, vaccination, extra baggage and gifts. Two weeks of meals for a family is often the largest forgotten cost." },
      { question: "How many nights should I plan in each city?", answer: "On a 15-day trip many families choose about 8 nights in Makkah and 7 in Madinah. Change the nights in the calculator to see how the total moves." },
      { question: "Is a package cheaper than booking separately?", answer: "Sometimes. Groups get lower room rates, but a package may use a more distant hotel. Enter both versions here with the same hotel distance and compare." },
      { question: "Which riyal rate does the calculator use?", answer: "Today's published rate, unless you type your own. Your bank or exchange company will charge slightly more." },
    ],
  },
  {
    slug: "currency-converter",
    icon: "ri-calculator-line",
    title: "Currency Converter to Pakistani Rupee (PKR)",
    h1: "Currency Converter: Riyal, Dirham, Dollar & Euro to PKR",
    short: "Convert riyals, dirhams, ringgit, baht and 35+ currencies to rupees.",
    metaDescription: "Free currency converter for Pakistani travellers: Saudi riyal, UAE dirham, US dollar, euro, ringgit, baht and 35+ currencies to PKR at today's rate.",
    intro: [
      "Convert any travel budget to Pakistani rupees, or the other way round, at today's published rate. The list covers the currencies of the countries our clients visit most.",
      "It is useful when a visa rule names a foreign amount. Indonesia, for example, asks for a statement with about USD 2,000, and Schengen insurance must cover €30,000. The converter shows what those figures mean in rupees today.",
    ],
    how: [
      "Type the amount.",
      "Choose the currency you have and the currency you want.",
      "Read the result, or press Swap to turn it around.",
      "Expect a slightly worse rate at a bank, airport or exchange company.",
    ],
    faqs: [
      { question: "Why is the rate at my exchange company different?", answer: "This tool shows a mid-market rate. Banks, card companies and exchange companies add a margin, and open-market cash rates can differ again." },
      { question: "Should I carry cash or a card?", answer: "Both. Turn on international use for your debit card before you leave, and carry some clean US dollar notes as a backup. Declare amounts above the State Bank limit." },
      { question: "How often do the rates update?", answer: "Once a day. The date of the last update is shown under the result." },
    ],
  },
];

export const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
export const toolPath = (slug) => `/tools/${slug}/`;

export const toolsHub = {
  title: "Free Travel & Visa Tools for Pakistani Travellers",
  h1: "Free Travel & Visa Tools",
  metaDescription: "Free tools for Pakistani travellers: visa fee calculator, Umrah cost calculator, currency converter, Schengen 90/180 days, document checklist and visa finder.",
  intro: "Simple, free tools built by our visa desk in Blue Area, Islamabad to help you plan a trip — check costs, documents, Schengen days and deadlines before you apply.",
};
