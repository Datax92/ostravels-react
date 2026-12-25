// Copy for /travel-assistant/ — shared by the React page and prerender.js.
import { site } from "./site.js";

export const assistantPage = {
  path: "/travel-assistant/",
  name: "Your Own Travel Assistant",
  title: "Your Own Travel Assistant — Visa, Umrah & Flight Answers",
  description: "Ask Your Own Travel Assistant about visa prices, documents, Umrah packages, air tickets and insurance. Instant answers from O.S Travel & Tours data.",
  intro: "Ask anything about your trip — visa prices and documents for any country we handle, Umrah packages and hotels, air tickets, travel insurance or our office. Answers come from the same prices and guides published on this website.",
  // Starter questions, one per category.
  starters: [
    { icon: "ri-passport-line", title: "Visit visas", q: "What is the Malaysia visit visa price from Pakistan and what documents are needed?" },
    { icon: "ri-moon-clear-line", title: "Umrah packages", q: "What is the cheapest 15 days Umrah package from Islamabad?" },
    { icon: "ri-earth-line", title: "Schengen & Europe", q: "Which Schengen country should I apply to and what does file processing include?" },
    { icon: "ri-flight-takeoff-line", title: "Air tickets", q: "How do I book an air ticket with you and what should I check before paying?" },
    { icon: "ri-shield-check-line", title: "Travel insurance", q: "What travel insurance do I need for a Schengen visa?" },
    { icon: "ri-map-pin-line", title: "Office & licence", q: "Where is your office and is O.S Travel & Tours DTS licensed?" },
  ],
  topics: [
    { label: "Visit visa prices and requirements for 90+ countries", path: "/visa/" },
    { label: "Visa consultants in Islamabad by country", path: "/visa-consultant-in-islamabad/" },
    { label: "Schengen, UK, USA, Canada & Australia file processing", path: "/schengen-visa-file-processing/" },
    { label: "Umrah packages 2027 — 15, 21 and 28 days", path: "/umrah-packages/" },
    { label: "Air ticketing", path: "/air-ticketing/" },
    { label: "Travel insurance", path: "/travel-insurance/" },
    { label: "Hotel booking and flight reservations for visas", path: "/hotel-booking/" },
  ],
  faqs: [
    {
      question: "Where do the assistant's answers come from?",
      answer: "Only from the content of ostravels.com — our visa price list, country requirements, Umrah package sheets, service pages and guides. If something is not on the website, the assistant says so and points you to our visa desk.",
    },
    {
      question: "Can the assistant book my visa or Umrah package?",
      answer: `No — it answers questions. To book, send your passport copy and travel dates on WhatsApp ${site.phones[1]} or visit our office in Blue Area, Islamabad.`,
    },
    {
      question: "Can I ask in Urdu or Roman Urdu?",
      answer: "Yes. Ask in English, Urdu or Roman Urdu and the assistant replies in the same language.",
    },
    {
      question: "Are the prices final?",
      answer: "Prices are the ones currently published on the website, with the date they were updated. Embassy and airline fees can change, so the price is confirmed in writing before you pay.",
    },
  ],
};
