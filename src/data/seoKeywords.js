import { visaCountriesRaw } from "./visaCountries.raw.js";
import { fileProcessingCountriesData } from "./fileProcessingCountries.raw.js";
import { newVisaCountriesRaw, newFileProcessingCountries } from "./newVisaCountries.raw.js";

export { baseKeywords } from "./baseKeywords.js";
import { baseKeywords } from "./baseKeywords.js";


// Keywords for the Air Ticketing / flight booking page.
export const ticketingKeywords = [
  "Air Ticketing Islamabad",
  "Best Air Ticketing Agency Islamabad",
  "Cheap Air Tickets Pakistan",
  "Flight Booking Islamabad",
  "Online Flight Booking Pakistan",
  "Cheap Flights from Islamabad",
  "Cheap Flights from Pakistan",
  "Domestic Flight Booking Pakistan",
  "International Flight Booking Pakistan",
  "PIA Ticket Booking Islamabad",
  "Emirates Ticket Booking Pakistan",
  "Qatar Airways Ticket Booking Pakistan",
  "Turkish Airlines Ticket Booking Pakistan",
  "Etihad Airways Ticket Booking Pakistan",
  "Airblue Ticket Booking Pakistan",
  "Serene Air Ticket Booking",
  "Fly Jinnah Ticket Booking",
  "One Way Flight Ticket Pakistan",
  "Round Trip Flight Ticket Pakistan",
  "Umrah Flight Tickets Pakistan",
  "Best Travel Agent for Air Tickets Islamabad",
  "IATA Approved Travel Agent Islamabad",
  "Book Flight Ticket Online Islamabad",
  "Air Ticket Reservation Islamabad",
  "Group Air Ticket Booking Pakistan",
  ...baseKeywords,
];

// Keywords for the Travel Insurance page.
export const insuranceKeywords = [
  "Travel Insurance Pakistan",
  "Best Travel Insurance Islamabad",
  "Schengen Visa Travel Insurance",
  "Schengen Compliant Travel Insurance Pakistan",
  "Travel Insurance for Visa Application",
  "International Travel Insurance Pakistan",
  "Travel Medical Insurance Pakistan",
  "Trip Cancellation Insurance Pakistan",
  "Umrah Travel Insurance Pakistan",
  "Student Travel Insurance Pakistan",
  "Family Travel Insurance Pakistan",
  "Online Travel Insurance Policy Pakistan",
  "Travel Insurance Quote Islamabad",
  "Emergency Medical Travel Insurance Pakistan",
  "Buy Travel Insurance Online Pakistan",
  ...baseKeywords,
];

// Per-country keyword builder for "Visa" category pages (Malaysia, Thailand, etc.)
// Sticker visa only, so no "eVisa" or "apply online" phrases here.
const thailandKeywords = [
  "Thailand Visa from Pakistan", "Thailand Visa Price in Pakistan 2027", "Thailand Visit Visa from Pakistan", "Thailand Visa for Pakistani",
  "Thailand Visa Fee for Pakistani", "Thailand e-Visa from Pakistan", "Thailand Tourist Visa from Pakistan", "Thai Visa Pakistan", "Bangkok Visa from Pakistan",
  "Phuket Visa from Pakistan", "Thailand Visa Bank Statement Requirement Pakistan", "Thailand Visa Processing Time Pakistan", "Thailand Visa Requirements for Pakistani",
  "Thailand Visa Drop Box Islamabad", "Thailand Visa Fee Submission Islamabad", "Thai Embassy Islamabad Fee Submission", "Thailand e-Visa Fee Payment Pakistan", "Authorized Thailand Visa Agent Islamabad", "Royal Thai Embassy Islamabad Visa", "TDAC Thailand",
  "Thailand Visa Agent in Islamabad", "Thailand Visa Consultant in Islamabad", "Best Travel Agent for Thailand Visa",
];

// "Authorized" phrases stay out of this list until the embassy issues the renewed drop box letter.
const vietnamKeywords = [
  "Vietnam Visa from Pakistan", "Vietnam Visa Price in Pakistan 2027", "Vietnam Visit Visa from Pakistan", "Vietnam Visa for Pakistani",
  "Vietnam Visa Fee for Pakistani", "Vietnam e-Visa from Pakistan", "Vietnam e-Visa for Pakistani Citizens", "Vietnam Tourist Visa from Pakistan",
  "Vietnam Visa Apply Online Pakistan", "Vietnam Visa Requirements for Pakistani", "Vietnam Visa Documents Pakistan", "Vietnam Visa Processing Time Pakistan",
  "Vietnam 90 Days Visa Pakistan", "Vietnam Multiple Entry Visa Pakistan", "Vietnam Sticker Visa Pakistan", "Vietnam Business Visa from Pakistan",
  "Hanoi Visa from Pakistan", "Ho Chi Minh City Visa from Pakistan", "Phu Quoc Visa for Pakistani", "Vietnam Embassy Islamabad Visa",
  "Vietnam Visa Drop Box Islamabad", "Vietnam Visa Agent in Islamabad", "Vietnam Visa Consultant in Islamabad", "Best Visa Agent for Vietnam Visa",
  "Best Travel Agent for Vietnam Visa", "Vietnam Visa Agent Pakistan", "Vietnam Visa Lahore", "Vietnam Visa Karachi",
];

const singaporeKeywords = [
  "Singapore Visa from Pakistan", "Singapore Visa Price in Pakistan 2027", "Singapore Visit Visa from Pakistan", "Singapore Visa for Pakistani",
  "Singapore Visa Fee for Pakistani", "Singapore e-Visa from Pakistan", "Singapore Tourist Visa from Pakistan",
  "Singapore LOI", "LOI for Singapore Visa", "Singapore Visa LOI Letter Pakistan", "Singapore Visa Invitation Letter", "Letter of Introduction Singapore Visa", "Form V39A Singapore",
  "Singapore Visa Without LOI", "ICA Singapore Visa Pakistan", "ICA Approved Visa Agent Singapore", "Form 14A Singapore Visa",
  "Singapore Consulate Karachi Visa", "Singapore Visa Processing Time Pakistan", "Singapore Visa Bank Statement Requirement Pakistan",
  "Singapore Visa Agent in Islamabad", "Singapore Visa Consultant in Islamabad", "Best Travel Agent for Singapore Visa",
];

const uzbekistanKeywords = [
  "Uzbekistan Telex", "Telex for Uzbekistan Visa", "Uzbekistan Visa Telex Pakistan", "Uzbekistan Telex Price in Pakistan",
  "Uzbekistan Invitation Letter", "Invitation for Uzbekistan", "Uzbekistan Invitation Letter for Pakistani", "Uzbekistan Visa Invitation Letter Price",
  "Uzbekistan LOI", "Uzbekistan Visa Support",
  "Uzbekistan Visa from Pakistan", "Uzbekistan Visa Price in Pakistan 2027", "Uzbekistan Sticker Visa", "Uzbekistan Tourist Visa for Pakistani",
  "Uzbekistan Business Visa from Pakistan", "Uzbekistan Visa Consultant in Islamabad", "Best Travel Agent for Uzbekistan Visa",
];

export function visaCountryKeywords(countryName) {
  if (countryName === "Thailand") return [...thailandKeywords, ...baseKeywords];
  if (countryName === "Singapore") return [...singaporeKeywords, ...baseKeywords];
  if (countryName === "Vietnam") return [...vietnamKeywords, ...baseKeywords.filter((k) => !/authorized/i.test(k))];
  if (countryName === "Uzbekistan") return [...uzbekistanKeywords, ...baseKeywords];
  return [
    `Best ${countryName} Visa Services`,
    `${countryName} Visa for Pakistani Citizens`,
    `${countryName} Visa Islamabad`,
    `${countryName} Visa Consultant Pakistan`,
    `${countryName} Visa Requirements`,
    `${countryName} Visa Fee Pakistan`,
    `Apply ${countryName} Visa Online`,
    `Best ${countryName} Visa Agent Islamabad`,
    `${countryName} eVisa Pakistan`,
    `${countryName} Visa for Pakistani`,
    `${countryName} Visa Price in Pakistan 2027`,
    `Best Travel Agency for ${countryName} Visa`,
    ...baseKeywords,
  ];
}
// Edit these lists anytime — they drive the SEO keyword strip in the footer.
// Keep entries short (2-5 words) and specific; that's what ranks for long-tail searches.

export const airlinePartners = [
  "Kuwait Airways", "Kenya Airways", "Gulf Air", "Fly Dubai", "Cathay Pacific",
  "Etihad Airways", "Pakistan International Airlines", "Saudi Airlines", "Serene Air",
  "SriLankan Airlines", "British Airways", "Oman Air", "Qatar Airways", "KLM Airlines",
  "Lufthansa", "Ryanair", "Singapore Airlines", "Air Asia", "Air Canada",
  "Austrian Airlines", "EasyJet", "Thai Airways", "American Airlines", "Turkish Airlines",
  "Air Malindo", "Air China", "Air Arabia", "AirBlue", "Emirates", "Fly Jinnah", "AirSial",
];

export const hotelKeywords = [
  "Al-Eiman Royal Hotel", "Hotels In Makkah And Madinah", "Shaza Al Madina",
  "Sofaraa Al Huda Hotel Madinah", "Al Kiswah Towers Hotel", "Serena Hotel Faisalabad",
  "Serena Hotel Gilgit", "Serena Hotel Hunza", "Serena Hotel Islamabad",
  "Serena Hotel Khaplu", "Serena Hotel Quetta", "Serena Hotel Shigar Fort",
  "Serena Hotel Swat", "Marriott Hotel Islamabad", "Marriott Hotel Karachi",
  "Dar Al Tawhid", "Makarim Ajyad Hotel", "Intercontinental Dar Al Tawhid",
  "Fairmont Clock Tower Makkah", "Hotels in Makkah Near Haram", "Pullman Zamzam Makkah",
  "Swissotel Makkah", "Movenpick Hajar Tower", "Makkah Millennium Hotel",
  "Hilton Makkah Convention Hotel", "Dar Al Taqwa", "Al Haram Hotel", "Anjum Hotel",
  "Dar Al Hijra Intercontinental Hotel", "Al Marwa Rayhaan By Rotana", "Umrah Hotels",
  "3 Star Hotels in Makkah", "Nearest Hotels in Makkah and Madinah", "Madinah Hilton Hotel",
  "Pullman zamzam Madina", "Intercontinental Madinah Dar Al Iman an IHG Hotel",
  "Closest Hotel to Makkah", "10 Best Hotels in Makkah", "Nearest Hotel in Makkah Haram",
  "Luxury Hotels in Makkah Saudi Arabia", "4 Star Hotels in Makkah Near Haram",
  "3 Star Hotels in Medina", "4 Star Hotels in Medina",
];

// Shown as a single centered line at the very bottom, separated by " • "
export const bottomKeywordLine = [
  "Cheap Flights Islamabad",
  "Visa Consultant Blue Area",
  "Umrah Packages 2027",
  "Best Travel Agency Pakistan",
  "Travel Insurance Online",
  "Hajj Services",
  "Corporate Travel Management",
  "Air Blue Tickets",
  "Serene Air Booking",
  "PIA Flight Schedule",
];

// Per-country keyword builder for "Visa File Processing" category (Schengen, USA, UK, etc.)
export function fileProcessingKeywords(countryName) {
  return [
    `Best ${countryName} Visa File Processing`,
    `${countryName} Visa File Processing Islamabad`,
    `${countryName} Visa Documentation Services`,
    `${countryName} Visa Application Pakistan`,
    `Best ${countryName} Visa File Processing Agent`,
    `${countryName} Visa Consultant Islamabad`,
    ...baseKeywords,
  ];
}

// Auto-built master keyword lists for the two index/listing pages —
// pulls every country name straight from your raw data, no manual syncing needed.
export const visaIndexKeywords = [
  ...baseKeywords,
  ...[...visaCountriesRaw, ...newVisaCountriesRaw].map((c) => `Best ${c.name} Visa Services`),
];

export const fileProcessingIndexKeywords = [
  ...baseKeywords,
  ...[...fileProcessingCountriesData, ...newFileProcessingCountries].map((c) => `Best ${c.name} Visa File Processing`),
];

// Blog listing page — broad travel/visa content keywords for ranking on
// informational searches, on top of the core brand keywords.
export const blogIndexKeywords = [
  ...baseKeywords,
  "Travel Blog Pakistan",
  "Visa Guide Blog Pakistan",
  "Visa Requirements Blog",
  "Travel Tips Pakistan",
  "Umrah Guide Blog",
  "Visa News Pakistan",
  "How to Apply Visa from Pakistan",
];

// Per-article keyword builder — combines the post's own tags with the
// site-wide base keywords so every blog page still ranks for the brand.
export function blogPostKeywords(post) {
  if (!post) return baseKeywords;
  return [...(post.tags || []), ...baseKeywords];
}
