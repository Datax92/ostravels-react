// Currencies offered in /tools/currency-converter/, in rough order of how
// often Pakistani travellers need them.
export const CURRENCIES = [
  ["PKR", "Pakistani Rupee"], ["SAR", "Saudi Riyal"], ["AED", "UAE Dirham"], ["USD", "US Dollar"], ["EUR", "Euro"],
  ["GBP", "British Pound"], ["MYR", "Malaysian Ringgit"], ["THB", "Thai Baht"], ["SGD", "Singapore Dollar"],
  ["IDR", "Indonesian Rupiah"], ["VND", "Vietnamese Dong"], ["TRY", "Turkish Lira"], ["AZN", "Azerbaijani Manat"],
  ["QAR", "Qatari Riyal"], ["OMR", "Omani Rial"], ["BHD", "Bahraini Dinar"], ["KWD", "Kuwaiti Dinar"],
  ["CNY", "Chinese Yuan"], ["HKD", "Hong Kong Dollar"], ["JPY", "Japanese Yen"], ["KRW", "South Korean Won"],
  ["PHP", "Philippine Peso"], ["LKR", "Sri Lankan Rupee"], ["NPR", "Nepalese Rupee"], ["MVR", "Maldivian Rufiyaa"],
  ["BDT", "Bangladeshi Taka"], ["UZS", "Uzbek Som"], ["KZT", "Kazakh Tenge"], ["KGS", "Kyrgyz Som"], ["TJS", "Tajik Somoni"],
  ["GEL", "Georgian Lari"], ["EGP", "Egyptian Pound"], ["CHF", "Swiss Franc"], ["SEK", "Swedish Krona"],
  ["NOK", "Norwegian Krone"], ["DKK", "Danish Krone"], ["CAD", "Canadian Dollar"], ["AUD", "Australian Dollar"],
  ["NZD", "New Zealand Dollar"], ["ZAR", "South African Rand"], ["KES", "Kenyan Shilling"],
].map(([code, name]) => ({ code, name }));
