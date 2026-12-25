// Extra explanatory sections for the service pages that were thin (air
// ticketing, travel insurance, contact). Rendered by the React pages through
// <ContentSections> and by scripts/prerender.js through sectionsToHtml(), so
// the static HTML and the live page say the same thing.
// No prices here — prices live only in pricing.js.

import { site } from "./site.js";

export const ticketingGuide = [
  {
    h2: "How Booking a Flight With Us Works",
    ordered: [
      "Send the route, dates, number of passengers and any airline preference through the form above or on WhatsApp.",
      "We compare fares across the airlines flying that route — direct and one-stop — and send you the best options with baggage and change rules spelled out.",
      "You choose a fare; we hold it while you confirm the passenger names exactly as printed in the passports.",
      "After payment the e-ticket is issued and sent by email and WhatsApp, with the airline booking reference (PNR) you can check on the airline's own website.",
      "Before you fly we remind you about online check-in, baggage limits and any transit or visa rules on the way.",
    ],
  },
  {
    h2: "What to Check Before You Pay for a Ticket",
    list: [
      "Name spelling — it must match the passport exactly; airlines charge for name corrections and some fares do not allow them.",
      "Checked and cabin baggage — budget fares on routes to the Gulf and Malaysia often include cabin bags only.",
      "Change and refund rules — the cheapest fares are usually non-refundable, and date changes carry a fee plus any fare difference.",
      "Transit visas — a stop in some countries needs a transit visa for Pakistani passports even if you never leave the airport.",
      "Passport validity — most destinations want at least six months' validity on the day you arrive.",
    ],
  },
  {
    h2: "Umrah, Group and Family Bookings",
    paragraphs: [
      "We book Umrah flights to Jeddah and Madinah from Islamabad, Lahore, Peshawar, Sialkot, Faisalabad and Multan, either on their own or as part of our Umrah packages. Families and groups travelling together are booked on one reservation so seats and baggage stay consistent.",
      "Companies can book staff travel through one contact person, with invoices for every ticket.",
    ],
  },
  {
    h2: "Tickets for Visa Applications",
    paragraphs: [
      "If you need a flight itinerary for a visa file, you do not need to buy the ticket first. We issue a genuine airline reservation for the application and turn it into a paid ticket once the visa is approved.",
    ],
    links: [
      { label: "Flight reservation for visa applications", path: "/flight-reservation-for-visa/" },
      { label: "Umrah packages 2027 from Pakistan", path: "/umrah-packages/" },
      { label: "Hotel booking", path: "/hotel-booking/" },
      { label: "Packing checklist for international travel", path: "/blog/packing-checklist-international-travel/" },
    ],
  },
];

export const insuranceGuide = [
  {
    h2: "Schengen Travel Insurance Requirements",
    list: [
      "Medical cover of at least €30,000, including emergency hospital treatment and repatriation.",
      "Valid in every Schengen country, not only the one you are applying to.",
      "Covers every day of the trip — from the date you enter to the date you leave.",
      "Issued by an insurer the embassy or visa centre accepts, with the policy number and dates printed on the certificate.",
    ],
    paragraphs: [
      "Embassies check the dates on the policy against your flight reservation and itinerary. We issue the policy with matching dates so the file stays consistent.",
    ],
  },
  {
    h2: "Which Trips Need Travel Insurance",
    table: [
      { label: "Schengen visa", value: "Mandatory for the application" },
      { label: "UK, USA, Canada, Australia", value: "Not required for the visa, but strongly advised — medical bills abroad are high" },
      { label: "Umrah and Gulf visits", value: "Recommended for medical emergencies and lost baggage" },
      { label: "Asia holidays (Malaysia, Thailand, Turkey…)", value: "Recommended; some e-visas ask for proof of cover" },
      { label: "Students and families", value: "Long-stay and family plans available" },
    ],
  },
  {
    h2: "Before You Buy a Policy",
    list: [
      "Declare any existing medical condition — undisclosed conditions are the most common reason claims are refused.",
      "Check the deductible (excess) you would pay yourself for each claim.",
      "Keep the policy certificate and the insurer's emergency number on your phone while travelling.",
      "If your visa is refused, ask us about cancelling the policy before the start date.",
    ],
  },
  {
    h2: "Related Services",
    links: [
      { label: "Schengen visa file processing", path: "/schengen-visa-file-processing/" },
      { label: "Flight reservation for visa", path: "/flight-reservation-for-visa/" },
      { label: "Visa refusal & reapplication help", path: "/visa-refusal-reapplication/" },
      { label: "Schengen visa guide for Pakistanis", path: "/blog/schengen-visa-guide-pakistan/" },
    ],
  },
];

export const contactGuide = [
  {
    h2: "Visiting Our Office in Blue Area",
    paragraphs: [
      `Our only office is at ${site.address}. Clients from F-6, F-7, G-6, G-9, I-8, E-11, DHA, Bahria Town and Rawalpindi usually visit in person; please message us on WhatsApp first so the right visa officer is free when you arrive.`,
      "Bring your original passport, CNIC and any documents you already have. For e-visas, scans on WhatsApp are enough and you do not need to visit.",
    ],
  },
  {
    h2: "What We Can Help With",
    links: [
      { label: "Visit visas by country", path: "/visa/" },
      { label: "Visa consultants in Islamabad", path: "/visa-consultant-in-islamabad/" },
      { label: "Schengen, UK, USA & Canada file processing", path: "/schengen-visa-file-processing/" },
      { label: "Umrah packages 2027", path: "/umrah-packages/" },
      { label: "Air ticketing", path: "/air-ticketing/" },
      { label: "Travel insurance", path: "/travel-insurance/" },
      { label: "Visa fee vs agent service charge — what you pay", path: "/blog/visa-fee-vs-service-charge-pakistan/" },
      { label: "How visa file processing works", path: "/blog/visa-file-processing-explained/" },
    ],
  },
  {
    h2: "Clients Outside Islamabad",
    paragraphs: [
      "Clients in Lahore, Karachi, Peshawar, Multan, Faisalabad, Sialkot and abroad work with us on WhatsApp and video call. Where an original passport is needed, it travels by courier and comes back the same way.",
      "We handle visit, tourist, family and business-visit visas, Umrah, flights, hotels and insurance. We do not arrange work visas or job offers.",
    ],
  },
];
