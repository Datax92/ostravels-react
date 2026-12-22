// ============================================================================
// Destinations added in the December 2026 expansion. Same shape as
// newVisaCountries.raw.js. Government fees change often, so the pages quote
// facts that are stable (route, stay, where to apply) and link the official
// portal for the current fee. O.S prices for these countries are "on request"
// unless listed in pricing.js (Schengen countries use the standard Schengen
// file-processing charge).
//
// Policy: O.S Travel & Tours handles visit / tourist / family / business-visit
// visas only — never work visas.
// ============================================================================

const NON_REFUNDABLE = "In case of visa refusal / rejection, embassy fee and service charges are not refundable";
const POLIO = "Polio vaccination certificate (NIMS) — required by Pakistan for outbound travel";

// ── Visa category (/visa/{slug}/) ───────────────────────────────────────────
export const moreVisaCountriesRaw = [
  {
    slug: "dubai-uae-visa",
    name: "Dubai (UAE)",
    route: "sponsor",
    region: "gulf",
    metaDescription:
      "Dubai / UAE visit visa for Pakistani citizens 2026 — 30 & 60 day tourist visa, documents, hotel & return ticket rules, processing time. Apply from Islamabad.",
    officialSite: { label: "UAE Federal Authority for Identity & Citizenship (ICP)", url: "https://icp.gov.ae/en/" },
    facts: [
      { label: "Visa Type", value: "Tourist / Visit Visa — 30 or 60 days (single or multiple entry)" },
      { label: "Application", value: "Online through a UAE sponsor — licensed travel agent, airline or hotel (no embassy submission)" },
      { label: "Duration Of Stay", value: "30 or 60 days from entry (as issued)" },
      { label: "Processing Time", value: "Usually 3–7 working days; longer in peak season" },
      { label: "At Immigration", value: "Return ticket, hotel booking and funds for the stay are checked on arrival" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months (clear colour scan of bio-page)",
      "Recent photograph with white background",
      "CNIC copy (front and back)",
      "Confirmed return air ticket",
      "Hotel booking for the full stay, or host's Emirates ID, tenancy contract and invitation",
      "Bank statement (last 3–6 months) showing funds for the trip",
      "Employment letter / business proof (recommended for first-time travellers)",
      POLIO,
    ],
    description: [
      "Pakistani passport holders need a visa before flying to Dubai or any other emirate. There is no embassy appointment: UAE tourist visas are issued electronically through a UAE-based sponsor — a licensed travel agency, the airline you fly with, or your hotel — and the e-visa is sent to you as a PDF.",
      "Since 2024 UAE immigration has applied stricter checks to Pakistani visitors. Applications with incomplete hotel bookings, one-way tickets or unclear purpose are the ones most often rejected, and travellers can be refused boarding or entry if they cannot show a return ticket and accommodation. O.S Travel & Tours prepares the application with a matching hotel booking and return ticket so the file is consistent from start to finish.",
      "Family visit visas are sponsored by the UAE resident (parent, spouse or sibling) through ICP or GDRFA Dubai. We help you prepare the documents your relative needs to upload, and book your flight and travel insurance.",
    ],
  },
  {
    slug: "qatar-visa",
    name: "Qatar",
    route: "evisa",
    region: "gulf",
    metaDescription:
      "Qatar visa for Pakistani citizens 2026 — tourist e-visa on the Hayya platform, hotel booking rules, family visit visa, documents & processing time.",
    officialSite: { label: "Hayya — Qatar Visa Platform (Official)", url: "https://hayya.qa/" },
    facts: [
      { label: "Visa Type", value: "Tourist e-Visa (Hayya A1) / Family Visit Visa" },
      { label: "Application", value: "Online on the Hayya platform — no embassy visit" },
      { label: "Duration Of Stay", value: "Up to 30 days (tourist), as granted" },
      { label: "Processing Time", value: "Usually a few working days" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Digital photograph to Hayya specification",
      "Confirmed hotel booking for the whole stay (or host details for family visits)",
      "Confirmed return or onward air ticket",
      "Bank statement / proof of funds",
      "Host's Qatar ID and residence details (family visit visa)",
      POLIO,
    ],
    description: [
      "Pakistani citizens apply for a Qatar tourist visa online before travel through Hayya, the Ministry of Interior's visa platform. The application is linked to your hotel booking and flight, and the approved visa is issued electronically.",
      "If you are visiting a relative who lives and works in Qatar, the resident applies for a family visit visa through the Ministry of Interior and you travel on the approval. O.S Travel & Tours prepares your tourist application, books Doha flights on Qatar Airways, PIA and other carriers, and arranges hotel reservations that match the visa dates.",
    ],
  },
  {
    slug: "oman-visa",
    name: "Oman",
    route: "evisa",
    region: "gulf",
    metaDescription:
      "Oman visit visa for Pakistani citizens 2026 — Royal Oman Police e-visa, sponsored & unsponsored tourist visa, documents, processing time & stay.",
    officialSite: { label: "Royal Oman Police e-Visa (Official)", url: "https://evisa.rop.gov.om/" },
    facts: [
      { label: "Visa Type", value: "Tourist e-Visa (sponsored by a hotel / tour company) or Family Visit Visa" },
      { label: "Application", value: "Online on the Royal Oman Police e-Visa portal" },
      { label: "Duration Of Stay", value: "Up to 30 days (as granted)" },
      { label: "Processing Time", value: "Usually 3–5 working days" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Recent photograph with white background",
      "Confirmed hotel booking (the hotel or tour company usually acts as sponsor)",
      "Return air ticket",
      "Bank statement for the last 3–6 months",
      "Valid US, UK, Schengen, Canada, Australia or Japan visa (if applying for an unsponsored tourist visa)",
      POLIO,
    ],
    description: [
      "Oman issues visit visas electronically through the Royal Oman Police (ROP) e-Visa portal. For most Pakistani tourists the application is sponsored by an Omani hotel or licensed tour company; travellers who already hold a valid visa or residence permit from the US, UK, Schengen area, Canada, Australia or Japan may qualify for an unsponsored tourist visa.",
      "Muscat is a short flight from Islamabad, Lahore, Karachi, Peshawar, Multan and Sialkot, which makes Oman a popular family-holiday and business-visit destination. O.S Travel & Tours checks which Oman visa type fits your profile, arranges the sponsored hotel booking and files the e-visa for you.",
    ],
  },
  {
    slug: "iran-visa",
    name: "Iran",
    route: "embassy",
    region: "middle-east",
    metaDescription:
      "Iran visa for Pakistani citizens 2026 — tourist & Ziyarat visa (Mashhad, Qom), e-visa authorisation, stamping at the Iranian embassy or consulate, documents.",
    officialSite: { label: "Iran Ministry of Foreign Affairs e-Visa (Official)", url: "https://evisatraveller.mfa.ir/en/" },
    facts: [
      { label: "Visa Type", value: "Tourist / Pilgrimage (Ziyarat) Visa" },
      { label: "Application", value: "Online authorisation on the MFA e-Visa portal, then visa issued at the Iranian Embassy Islamabad or a consulate (Karachi, Lahore, Peshawar, Quetta)" },
      { label: "Duration Of Stay", value: "Usually up to 30 days (as granted)" },
      { label: "Processing Time", value: "Approx. 7–15 working days" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months with two blank pages",
      "Recent photograph (women: with headscarf)",
      "CNIC copy",
      "Completed e-visa application and authorisation reference",
      "Return air ticket or road travel plan (Taftan border)",
      "Hotel booking in Mashhad / Qom / Tehran",
      "Travel insurance valid in Iran",
    ],
    description: [
      "Pakistani passport holders need a visa for Iran. Most applications start with an online authorisation through the Iranian Ministry of Foreign Affairs e-visa system; once approved, the visa is issued at the Iranian Embassy in Islamabad or at the consulate you choose in Karachi, Lahore, Peshawar or Quetta.",
      "Iran is one of the main Ziyarat destinations for Pakistani pilgrims — the shrines of Imam Reza in Mashhad and Bibi Masooma in Qom. O.S Travel & Tours prepares individual tourist and Ziyarat visa files, books flights to Mashhad and Tehran, and advises on travel insurance. Group pilgrims should travel only with a Ziyarat organiser registered with the Ministry of Religious Affairs.",
    ],
  },
  {
    slug: "iraq-visa",
    name: "Iraq",
    route: "evisa",
    region: "middle-east",
    metaDescription:
      "Iraq visa for Pakistani citizens 2026 — Ziyarat visa for Karbala & Najaf, Arbaeen travel, Iraq e-visa, registered group organisers, documents & rules.",
    officialSite: { label: "Iraq e-Visa Portal (Official)", url: "https://evisa.iq/" },
    facts: [
      { label: "Visa Type", value: "Pilgrimage (Ziyarat) / Tourist Visa" },
      { label: "Application", value: "Iraq e-Visa portal; Ziyarat groups through registered organisers" },
      { label: "Duration Of Stay", value: "Usually up to 30 days (as granted)" },
      { label: "Processing Time", value: "Varies — apply early before Muharram and Arbaeen" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Recent photograph with white background",
      "CNIC copy",
      "Confirmed return air ticket (Baghdad / Najaf)",
      "Hotel booking in Karbala / Najaf / Baghdad",
      "Group organiser details (Ziyarat group travel)",
      POLIO,
    ],
    description: [
      "Iraq issues visas to Pakistani citizens mainly for Ziyarat to Karbala, Najaf, Kazimain and Samarra. Individual applications are made through the Iraq e-Visa portal; large Ziyarat groups — especially around Muharram and Arbaeen — travel through organisers registered with Pakistan's Ministry of Religious Affairs, which now regulates Ziyarat groups because of past overstays.",
      "O.S Travel & Tours books flights to Najaf and Baghdad, arranges hotel reservations close to the shrines and prepares individual visa files. We do not arrange travel for work in Iraq, and we recommend that every pilgrim returns on the date shown on the visa — overstays affect future applications for everyone.",
    ],
  },
  {
    slug: "jordan-visa",
    name: "Jordan",
    route: "embassy",
    region: "middle-east",
    metaDescription:
      "Jordan visa for Pakistani citizens 2026 — prior visa through the Jordanian Embassy Islamabad, Petra & Dead Sea trips, documents, processing time.",
    officialSite: { label: "Jordan Ministry of Interior — e-Visa (Official)", url: "https://eservices.moi.gov.jo/" },
    facts: [
      { label: "Visa Type", value: "Tourist / Visit Visa (prior approval required)" },
      { label: "Application", value: "Embassy of the Hashemite Kingdom of Jordan, Islamabad" },
      { label: "Visa on Arrival", value: "Not available to Pakistani passports — the Jordan Pass does not waive this" },
      { label: "Processing Time", value: "Often 3–6 weeks (security clearance)" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Two recent photographs with white background",
      "CNIC and Family Registration Certificate copies",
      "Bank statement (last 6 months) and bank maintenance certificate",
      "Employment letter or business registration documents",
      "Return flight reservation and hotel booking",
      "Invitation letter (family or business visits)",
    ],
    description: [
      "Jordan places Pakistan on its list of nationalities that need a visa approved before travel, so the visa-on-arrival and Jordan Pass options used by many tourists are not available on a Pakistani passport. Applications are lodged at the Jordanian Embassy in Islamabad and go through a security clearance that can take several weeks.",
      "Petra, Wadi Rum, the Dead Sea and the companions' shrines near Amman make Jordan a rewarding trip, often combined with Egypt or Türkiye. O.S Travel & Tours prepares the full Jordan file with a day-by-day itinerary, reservations and cover letter, and tells you honestly how long to allow before booking non-refundable tickets.",
    ],
  },
  {
    slug: "maldives-visa",
    name: "Maldives",
    route: "voa",
    region: "asia",
    metaDescription:
      "Maldives visa for Pakistani citizens 2026 — free 30-day visa on arrival, IMUGA traveller declaration, resort booking & return ticket rules, honeymoon tips.",
    officialSite: { label: "Maldives Immigration (Official)", url: "https://immigration.gov.mv/" },
    facts: [
      { label: "Visa Type", value: "Tourist Visa on Arrival — free of charge" },
      { label: "Duration Of Stay", value: "30 days" },
      { label: "Before Travel", value: "IMUGA traveller declaration online within 96 hours of arrival" },
      { label: "Processing Time", value: "Issued on arrival at Velana International Airport, Malé" },
    ],
    requirements: [
      "Passport valid for at least 1 month beyond arrival (6 months recommended)",
      "Confirmed booking at a registered resort, hotel or guesthouse",
      "Confirmed return or onward air ticket",
      "Sufficient funds for the stay",
      "IMUGA traveller declaration completed online before arrival",
      POLIO,
    ],
    description: [
      "The Maldives gives every nationality, including Pakistanis, a free 30-day tourist visa on arrival. There is no advance application, but immigration at Malé checks that you have a confirmed resort or hotel booking, a return ticket and enough money for the stay, and every traveller must complete the IMUGA online declaration in the 96 hours before arrival.",
      "The Maldives is the most popular honeymoon destination from Pakistan. Because the visa is simple, the real work is choosing the right island and transfer (speedboat or seaplane) and getting a fare that connects well from Islamabad, Lahore or Karachi via Dubai, Doha or Colombo. O.S Travel & Tours books flights, resorts and transfers together so the documents immigration asks for are ready.",
    ],
  },
  {
    slug: "bhutan-visa",
    name: "Bhutan",
    route: "evisa",
    region: "asia",
    metaDescription:
      "Bhutan visa for Pakistani citizens 2026 — online visa, Sustainable Development Fee (SDF), licensed tour operator, flights via Kathmandu, documents.",
    officialSite: { label: "Department of Immigration Bhutan — Visit Bhutan (Official)", url: "https://visit.doi.gov.bt/" },
    facts: [
      { label: "Visa Type", value: "Tourist Visa (online)" },
      { label: "Application", value: "Online through the Department of Immigration / a licensed Bhutanese tour operator" },
      { label: "Sustainable Development Fee", value: "US$100 per person per night (current rate, check before booking)" },
      { label: "Processing Time", value: "Usually within 5 working days of payment" },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Recent passport photograph",
      "Travel insurance valid for the whole stay in Bhutan",
      "Confirmed flights into Paro (Drukair / Bhutan Airlines)",
      "Hotel or tour booking for every night",
      "Visa fee and SDF payment",
    ],
    description: [
      "Every visitor to Bhutan except Indian, Bangladeshi and Maldivian nationals needs a visa, applied for online before travel together with the Sustainable Development Fee charged for each night in the country. Pakistani travellers usually fly to Paro from Kathmandu, Bangkok or Dhaka on Drukair or Bhutan Airlines.",
      "Because of the nightly SDF, Bhutan suits short, well-planned trips. O.S Travel & Tours plans the routing from Pakistan, books the connecting flights and coordinates with a licensed Bhutanese operator so your visa, hotels and SDF line up.",
    ],
  },
  {
    slug: "georgia-visa",
    name: "Georgia",
    route: "evisa",
    region: "europe",
    metaDescription:
      "Georgia visa for Pakistani citizens 2026 — Georgia e-visa, visa-free entry with a valid US/UK/Schengen visa, Tbilisi & Batumi trips, documents.",
    officialSite: { label: "Georgia e-Visa Portal (Official)", url: "https://www.evisa.gov.ge/" },
    facts: [
      { label: "Visa Type", value: "e-Visa (tourism / business visit)" },
      { label: "Visa-Free Option", value: "Holders of a valid US, UK, Schengen, Canada or Japan visa / residence permit — up to 90 days in 180" },
      { label: "Duration Of Stay", value: "Up to 30 days on an e-visa (as granted)" },
      { label: "Processing Time", value: "Usually 5–10 working days" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 3 months beyond departure from Georgia",
      "Passport-size digital photograph",
      "Travel insurance valid in Georgia",
      "Hotel booking and return air ticket",
      "Bank statement showing funds for the stay",
      "Copy of valid US / UK / Schengen visa (for visa-free entry)",
    ],
    description: [
      "Georgia is one of the easier European-style destinations for Pakistanis. Travellers without other visas apply online through Georgia's official e-visa portal, while anyone holding a valid US, UK, Schengen, Canadian or Japanese visa or residence permit can usually enter without a Georgian visa for up to 90 days in any 180-day period.",
      "Tbilisi, Batumi and the Kazbegi mountains are popular for families and honeymooners, and flights connect via Dubai, Doha, Sharjah and Istanbul. O.S Travel & Tours checks which route fits your passport history, files the e-visa if you need one and books flights, hotels and insurance.",
    ],
  },
  {
    slug: "serbia-visa",
    name: "Serbia",
    route: "embassy",
    region: "europe",
    metaDescription:
      "Serbia visa for Pakistani citizens 2026 — embassy visa from Islamabad or visa-free with a valid Schengen, UK or US visa. Documents & processing time.",
    officialSite: { label: "Serbia Ministry of Foreign Affairs — Visa Regime (Official)", url: "https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-regime" },
    facts: [
      { label: "Visa Type", value: "Short-stay Visa C (tourism / business)" },
      { label: "Application", value: "Embassy of the Republic of Serbia, Islamabad" },
      { label: "Visa-Free Option", value: "Holders of a valid Schengen, UK or US visa — up to 90 days in 180, within the visa's validity" },
      { label: "Processing Time", value: "Approx. 2–4 weeks" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 3 months beyond departure",
      "Visa application form and recent photograph",
      "Bank statement (last 6 months) and maintenance certificate",
      "Employment letter / business registration",
      "Return flight reservation and hotel booking",
      "Travel health insurance valid in Serbia",
      "Copy of valid Schengen / UK / US visa (for visa-free entry)",
    ],
    description: [
      "Pakistani citizens need a visa for Serbia, applied for at the Serbian Embassy in Islamabad. Travellers who already hold a valid Schengen, UK or US visa can currently enter Serbia without a separate visa for up to 90 days in a 180-day period, as long as that visa remains valid.",
      "Belgrade and Novi Sad are easy add-ons to a Schengen trip. O.S Travel & Tours confirms whether your existing visa qualifies, or prepares a full Serbian visa file with itinerary, reservations and insurance.",
    ],
  },
  {
    slug: "albania-visa",
    name: "Albania",
    route: "evisa",
    region: "europe",
    metaDescription:
      "Albania visa for Pakistani citizens 2026 — visa-free with a used multiple-entry Schengen, UK or US visa, or e-visa via e-Albania. Rules & documents.",
    officialSite: { label: "Albania Ministry for Europe & Foreign Affairs (Official)", url: "https://punetejashtme.gov.al/en/" },
    facts: [
      { label: "Visa Type", value: "Short-stay Visa C (e-visa through e-Albania)" },
      { label: "Visa-Free Option", value: "Valid multiple-entry Schengen, UK or US visa that has been used at least once — up to 90 days in 180" },
      { label: "Duration Of Stay", value: "Up to 90 days in 180 (as granted)" },
      { label: "Processing Time", value: "Approx. 2–3 weeks for an e-visa" },
    ],
    requirements: [
      "Passport valid for at least 3 months beyond departure",
      "Digital photograph",
      "Bank statement and proof of funds",
      "Hotel booking and return air ticket",
      "Travel health insurance",
      "Copy of used multiple-entry Schengen / UK / US visa (for visa-free entry)",
    ],
    description: [
      "Albania lets travellers who hold a valid multiple-entry Schengen, UK or US visa — already used at least once — enter visa-free for up to 90 days in any 180-day period. Everyone else applies for a visa online through the e-Albania portal.",
      "Tirana, Berat and the Albanian Riviera are some of the best-value beach and history destinations in Europe. O.S Travel & Tours checks your existing visa, files the e-visa when it is needed, and books flights via Istanbul or the Gulf.",
    ],
  },
  {
    slug: "russia-visa",
    name: "Russia",
    route: "embassy",
    region: "europe",
    metaDescription:
      "Russia visa for Pakistani citizens 2026 — tourist & business visa via the Russian Embassy Islamabad, invitation (voucher), documents & processing time.",
    officialSite: { label: "Embassy of the Russian Federation in Pakistan", url: "https://pakistan.mid.ru/en/" },
    facts: [
      { label: "Visa Type", value: "Tourist Visa (with invitation / voucher) or Business Visa" },
      { label: "Application", value: "Embassy of Russia, Islamabad (or its authorised visa centre)" },
      { label: "e-Visa", value: "The unified Russian e-visa is not currently available on Pakistani passports" },
      { label: "Processing Time", value: "Approx. 10–20 working days" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months beyond the visa end date, with two blank pages",
      "Online visa application form (printed and signed)",
      "Recent photograph 35mm x 45mm",
      "Tourist invitation / voucher from a registered Russian tour operator, or business invitation",
      "Medical insurance valid in Russia",
      "Bank statement and employment / business documents",
      "Return flight reservation and hotel booking",
    ],
    description: [
      "Pakistani citizens need a visa for Russia. Tourist visas are issued on the basis of an invitation (tourist voucher) from a registered Russian tour operator; business visas need an invitation from the Russian company. The application is lodged with the Russian Embassy in Islamabad.",
      "Moscow and St Petersburg are reached via the Gulf or Central Asia. O.S Travel & Tours arranges the invitation through a registered operator, prepares the online form and file, and books your flights and insurance.",
    ],
  },
  {
    slug: "rwanda-visa",
    name: "Rwanda",
    route: "voa",
    region: "africa",
    metaDescription:
      "Rwanda visa for Pakistani citizens 2026 — visa on arrival or e-visa via Irembo, 30-day tourist visa, gorilla trekking trips, yellow fever & documents.",
    officialSite: { label: "Rwanda Directorate General of Immigration (Official)", url: "https://www.migration.gov.rw/" },
    facts: [
      { label: "Visa Type", value: "Tourist Visa — on arrival or online in advance (Irembo)" },
      { label: "Duration Of Stay", value: "30 days" },
      { label: "East Africa Tourist Visa", value: "Covers Rwanda, Uganda and Kenya on one visa (apply in advance)" },
      { label: "Processing Time", value: "On arrival at Kigali, or a few days online" },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Return air ticket",
      "Hotel booking or tour itinerary",
      "Yellow fever vaccination certificate (if arriving from a yellow-fever country)",
      "Funds for the stay",
    ],
    description: [
      "Rwanda gives a 30-day visa on arrival to visitors of every nationality, and the same visa can be applied for online before travel through the Irembo portal. The East Africa Tourist Visa covers Rwanda, Uganda and Kenya together for 90 days and must be applied for in advance.",
      "Kigali is clean, safe and well connected via Doha, Dubai and Addis Ababa. O.S Travel & Tours books flights and hotels and combines Rwanda with our Kenya, Uganda and Tanzania visa services for East Africa safaris.",
    ],
  },
  {
    slug: "seychelles-visa",
    name: "Seychelles",
    route: "visafree",
    region: "africa",
    metaDescription:
      "Seychelles visa for Pakistani citizens 2026 — no visa required, Visitor's Permit on arrival, mandatory online Travel Authorisation, hotel & funds rules.",
    officialSite: { label: "Seychelles Travel Authorisation (Official)", url: "https://seychelles.govtas.com/" },
    facts: [
      { label: "Visa Type", value: "No visa required — Visitor's Permit issued on arrival" },
      { label: "Before Travel", value: "Online Travel Authorisation (mandatory)" },
      { label: "Duration Of Stay", value: "Up to 30 days initially (as granted)" },
      { label: "Funds", value: "Proof of sufficient funds for each day of stay" },
    ],
    requirements: [
      "Passport valid for the whole stay (6 months recommended)",
      "Seychelles Travel Authorisation approved online",
      "Confirmed hotel or registered guesthouse booking",
      "Return air ticket",
      "Sufficient funds for the stay",
    ],
    description: [
      "Seychelles does not require a visa from any nationality. Pakistani travellers receive a Visitor's Permit on arrival, but must first get the online Travel Authorisation and must show a confirmed booking at registered accommodation, a return ticket and enough funds.",
      "Mahé, Praslin and La Digue make Seychelles a premium honeymoon alternative to the Maldives. O.S Travel & Tours books flights via Dubai, Doha or Addis Ababa, the hotel and the Travel Authorisation so the arrival checks are straightforward.",
    ],
  },
  {
    slug: "tunisia-visa",
    name: "Tunisia",
    route: "embassy",
    region: "africa",
    metaDescription:
      "Tunisia visa for Pakistani citizens 2026 — tourist & business visa via the Tunisian Embassy Islamabad, documents, processing time & travel tips.",
    officialSite: { label: "Tunisia Ministry of Foreign Affairs (Official)", url: "https://www.diplomatie.gov.tn/en/" },
    facts: [
      { label: "Visa Type", value: "Tourist / Business Visit Visa" },
      { label: "Application", value: "Embassy of Tunisia, Islamabad" },
      { label: "Duration Of Stay", value: "Up to 30 days (as granted)" },
      { label: "Processing Time", value: "Approx. 2–4 weeks" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Visa application form and two photographs",
      "Bank statement (last 6 months)",
      "Employment letter or business documents",
      "Hotel booking and return air ticket",
      "Invitation letter (business visits)",
    ],
    description: [
      "Pakistani citizens need a visa for Tunisia, issued by the Tunisian Embassy in Islamabad. The embassy looks for a clear purpose, a confirmed hotel booking and evidence that the trip is affordable.",
      "Tunis, Carthage, Sidi Bou Said and the Sahara at Tozeur suit travellers who have already visited Türkiye, Egypt or Morocco. O.S Travel & Tours prepares the file and books flights via the Gulf or Istanbul.",
    ],
  },
  {
    slug: "mexico-visa",
    name: "Mexico",
    route: "embassy",
    region: "americas",
    metaDescription:
      "Mexico visa for Pakistani citizens 2026 — embassy visa or visa-free entry with a valid US visa or UK/Schengen/Canada residence. Documents & tips.",
    officialSite: { label: "Mexican Government — Consular Information (Official)", url: "https://www.gob.mx/sre" },
    facts: [
      { label: "Visa Type", value: "Visitor Visa (tourism / business, no paid activity)" },
      { label: "Visa-Free Option", value: "Valid US visa, or permanent residence in the US, Canada, UK, Japan or a Schengen country" },
      { label: "Application", value: "Embassy of Mexico, Islamabad (appointment required)" },
      { label: "Processing Time", value: "Varies — allow several weeks" },
    ],
    requirements: [
      "Passport valid for the whole stay (6 months recommended)",
      "Visa application form and one photograph",
      "Bank statements (last 3–6 months) showing regular income",
      "Employment letter / business registration",
      "Return ticket and hotel booking",
      "Copy of valid US visa (for visa-free entry)",
    ],
    description: [
      "Mexico requires Pakistani citizens to hold a visa — but anyone with a valid US visa, or permanent residence in the US, Canada, UK, Japan or the Schengen area, can enter Mexico as a tourist without a Mexican visa. Others apply at the Mexican Embassy in Islamabad.",
      "Most Pakistani travellers add Cancún or Mexico City to a US trip. O.S Travel & Tours confirms whether your US visa qualifies and books the flights; if you need a Mexican visa we prepare the full file.",
    ],
  },
  {
    slug: "brazil-visa",
    name: "Brazil",
    route: "embassy",
    region: "americas",
    metaDescription:
      "Brazil visa for Pakistani citizens 2026 — visit visa (VIVIS) via the Brazilian Embassy Islamabad, documents, bank statement, processing time & tips.",
    officialSite: { label: "Brazil Consular Portal (Official)", url: "https://www.gov.br/mre/en" },
    facts: [
      { label: "Visa Type", value: "Visit Visa (tourism / business)" },
      { label: "Application", value: "Online form, then Embassy of Brazil, Islamabad" },
      { label: "Duration Of Stay", value: "Up to 90 days (as granted)" },
      { label: "Processing Time", value: "Approx. 2–4 weeks" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Online visa application form and photograph",
      "Bank statements (last 3–6 months)",
      "Employment letter, salary slips or business registration",
      "Return flight reservation and hotel booking",
      "Invitation letter (business visits)",
    ],
    description: [
      "Pakistani citizens need a visit visa for Brazil, applied for online and lodged with the Brazilian Embassy in Islamabad. Brazil's electronic visa is only for a few nationalities, so a regular visa file is required.",
      "Rio de Janeiro, São Paulo and Iguaçu Falls are usually reached via the Gulf or Europe. O.S Travel & Tours prepares the file — financial documents, itinerary, cover letter — and books long-haul fares.",
    ],
  },
];

// ── Europe file processing (/schengen-visa-file-processing/{slug}/) ─────────
const SCHENGEN_DOCS = [
  "Passport valid for at least 3 months beyond departure, issued within the last 10 years, with old passports",
  "Schengen visa application form, signed",
  "Two photographs 35mm x 45mm (Schengen specification)",
  "Cover letter and day-by-day itinerary",
  "Return flight reservation and hotel booking for every night",
  "Travel medical insurance — minimum €30,000, valid in all Schengen states",
  "Personal bank statement (last 6 months) and bank maintenance certificate",
  "Employment letter with approved leave / business registration & tax returns",
  "CNIC and Family Registration Certificate (FRC) copies",
];

function schengen(slug, name, { meta, extraDocs = [], description, noEmbassy = false }) {
  return {
    slug,
    name,
    metaDescription: meta,
    facts: [
      { label: "Visa Type", value: "Schengen Short-Stay Visa (Type C) — tourism, family or business visit" },
      { label: "Visa Fee", value: "€90 adult / €45 child aged 6–11 (Schengen standard)" },
      { label: "Duration Of Stay", value: "Up to 90 days in any 180-day period" },
      { label: "Submission", value: noEmbassy ? `No ${name} embassy in Pakistan — lodged with the representing Schengen state / its visa centre` : `${name} embassy or its appointed visa application centre` },
      { label: "Processing Time", value: "Usually 15 calendar days after biometrics (can extend to 45)" },
      { label: "Terms and Conditions", value: NON_REFUNDABLE },
    ],
    requirements: [...SCHENGEN_DOCS, ...extraDocs],
    description,
  };
}

export const moreFileCountriesRaw = [
  schengen("austria-visa", "Austria", {
    meta: "Austria Schengen visa for Pakistani citizens 2026 — Vienna & Salzburg trips, €90 fee, documents, appointment & file processing in Islamabad.",
    description: [
      "Austria issues Schengen visas through its embassy in Islamabad and appointed visa centre. Vienna's palaces, Salzburg and the lakes of Hallstatt make it a popular summer and winter destination, and a common first entry for Central Europe tours.",
      "Apply to Austria only if it is your main destination (most nights) or, with equal nights, your first entry. O.S Travel & Tours prepares the complete Austrian Schengen file — application, cover letter, itinerary, reservations and insurance — and books your appointment.",
    ],
    extraDocs: ["Ski / event bookings if travelling for winter sports or a conference"],
  }),
  schengen("finland", "Finland", {
    meta: "Finland Schengen visa for Pakistani citizens 2026 — Helsinki & Lapland trips, €90 fee, documents, appointment & visa file processing in Islamabad.",
    description: [
      "Finland is a Schengen state; Pakistani visitors need a Type C Schengen visa for tourism, family or business visits to Helsinki, Lapland and the lake district. Finland pays close attention to the purpose of travel and the applicant's ties to Pakistan.",
      "Winter trips to Rovaniemi and the northern lights need realistic budgets — Finland is expensive, and the bank statement should reflect that. O.S Travel & Tours prepares the Finnish file, checks your finances against your itinerary and books the appointment.",
    ],
    extraDocs: ["Host's invitation and Finnish residence permit copy (family visits)"],
  }),
  schengen("iceland-visa", "Iceland", {
    noEmbassy: true,
    meta: "Iceland visa for Pakistani citizens 2026 — Schengen visa via the representing embassy, northern lights trips, documents & file processing.",
    description: [
      "Iceland is part of Schengen but has no embassy in Pakistan, so Pakistani applicants lodge their Iceland Schengen visa with the Schengen country that represents Iceland for visas, through its visa centre.",
      "Reykjavík, the Golden Circle and the northern lights draw honeymooners and photographers. Because Iceland is costly and remote, a clear itinerary, car or tour bookings and strong funds matter. O.S Travel & Tours confirms the current representation and prepares the complete file.",
    ],
    extraDocs: ["Tour or car-rental bookings for the itinerary"],
  }),
  schengen("estonia-visa", "Estonia", {
    noEmbassy: true,
    meta: "Estonia Schengen visa for Pakistani citizens 2026 — Tallinn trips & business visits, representing embassy, €90 fee, documents & file processing.",
    description: [
      "Estonia is a Schengen member without an embassy in Pakistan; visas for Pakistani residents are handled by the Schengen state that represents Estonia. Tallinn is a hub for tech-sector business visits and a charming medieval city break.",
      "O.S Travel & Tours confirms where your Estonian application must be lodged, prepares the business or tourist file and books your appointment.",
    ],
    extraDocs: ["Invitation from the Estonian company with its registry code (business visits)"],
  }),
  schengen("latvia-visa", "Latvia", {
    noEmbassy: true,
    meta: "Latvia Schengen visa for Pakistani citizens 2026 — Riga trips, representing embassy, €90 fee, documents & visa file processing in Islamabad.",
    description: [
      "Latvia has no embassy in Pakistan; its Schengen visas are lodged with the representing Schengen state. Riga's Art Nouveau old town and Baltic coast make it a good-value European break, often combined with Estonia and Lithuania.",
      "If Latvia is the main stop on a Baltic tour, apply to Latvia. O.S Travel & Tours checks the representation, plans a consistent Baltic itinerary and prepares the full file.",
    ],
  }),
  schengen("lithuania-visa", "Lithuania", {
    noEmbassy: true,
    meta: "Lithuania Schengen visa for Pakistani citizens 2026 — Vilnius trips, representing embassy, €90 fee, documents & visa file processing.",
    description: [
      "Lithuania is a Schengen state that is represented for visas in Pakistan by another Schengen country. Vilnius and Kaunas attract business visitors and tourists exploring the Baltics.",
      "O.S Travel & Tours confirms where the Lithuanian application is lodged and prepares the file — cover letter, itinerary, reservations and insurance.",
    ],
  }),
  schengen("slovakia-visa", "Slovakia", {
    noEmbassy: true,
    meta: "Slovakia Schengen visa for Pakistani citizens 2026 — Bratislava & High Tatras, representing embassy, €90 fee, documents & file processing.",
    description: [
      "Slovakia's Schengen visas for Pakistani residents are lodged through the representing Schengen state. Bratislava sits an hour from Vienna, and the High Tatras offer hiking and skiing.",
      "Because Bratislava is so close to Vienna and Budapest, make sure Slovakia is genuinely your main destination before applying here. O.S Travel & Tours plans a consistent itinerary and prepares the file.",
    ],
  }),
  schengen("slovenia-visa", "Slovenia", {
    noEmbassy: true,
    meta: "Slovenia Schengen visa for Pakistani citizens 2026 — Lake Bled & Ljubljana, representing embassy, €90 fee, documents & file processing.",
    description: [
      "Slovenia is a Schengen member represented for visas in Pakistan by another Schengen state. Lake Bled, Ljubljana and the Postojna caves make it a favourite for honeymoons and road trips with Croatia and Italy.",
      "O.S Travel & Tours confirms the current lodging arrangement and prepares the Slovenian file with a realistic road-trip itinerary and reservations.",
    ],
  }),
  schengen("luxembourg-visa", "Luxembourg", {
    noEmbassy: true,
    meta: "Luxembourg Schengen visa for Pakistani citizens 2026 — business & tourist visits, representing embassy, €90 fee, documents & file processing.",
    description: [
      "Luxembourg has no embassy in Pakistan; its Schengen visas are handled by the representing Schengen state. Most Pakistani visitors travel for banking, finance or EU-institution business, or add Luxembourg to a Benelux tour.",
      "For business trips we prepare the invitation-based file; for tourism we make sure Luxembourg really is the main destination. O.S Travel & Tours books your appointment and handles the paperwork.",
    ],
    extraDocs: ["Invitation from the Luxembourg company or institution (business visits)"],
  }),
  schengen("malta-visa", "Malta", {
    noEmbassy: true,
    meta: "Malta Schengen visa for Pakistani citizens 2026 — Valletta & Gozo, representing embassy / visa centre, €90 fee, documents & file processing.",
    description: [
      "Malta is a Schengen and EU member. Pakistani residents lodge Malta Schengen visas through the arrangement Malta has in place for Pakistan, via its appointed visa centre or representing state.",
      "Valletta, Mdina and Gozo make Malta a compact island holiday. O.S Travel & Tours confirms the current submission channel and prepares the file — we process visit visas only, not Malta work permits.",
    ],
  }),
  schengen("croatia-visa", "Croatia", {
    meta: "Croatia Schengen visa for Pakistani citizens 2026 — Dubrovnik & Split, €90 fee, documents, appointment & visa file processing in Islamabad.",
    description: [
      "Croatia joined the Schengen area in January 2023, so Pakistani visitors now apply for a standard Schengen visa. Dubrovnik, Split, Plitvice Lakes and the Adriatic islands are among Europe's most visited summer destinations.",
      "Summer is peak season — book appointments early and include ferry or transfer plans for island itineraries. O.S Travel & Tours prepares the Croatian file and books your appointment. (We do not process Croatian work permits.)",
    ],
  }),
  schengen("bulgaria-visa", "Bulgaria", {
    meta: "Bulgaria Schengen visa for Pakistani citizens 2026 — full Schengen member since 2025, €90 fee, documents & visa file processing in Islamabad.",
    description: [
      "Bulgaria became a full Schengen member in January 2025, so the Schengen visa now applies to Bulgaria and a Bulgarian Schengen visa is valid across the area. Sofia, Plovdiv and the Black Sea coast are good-value destinations.",
      "Bulgaria's embassy in Islamabad handles visa applications. O.S Travel & Tours prepares the full file, books the appointment and advises on the itinerary.",
    ],
  }),
  schengen("romania-visa", "Romania", {
    meta: "Romania Schengen visa for Pakistani citizens 2026 — full Schengen member since 2025, Bucharest & Transylvania, documents & file processing.",
    description: [
      "Romania joined the Schengen area in full in January 2025. Pakistani travellers now apply for a Schengen visa for Bucharest, Transylvania and the Carpathians, and the visa is valid across the Schengen area.",
      "The Romanian Embassy in Islamabad accepts visa applications. O.S Travel & Tours prepares tourist and business-visit files — we do not arrange Romanian work permits or job offers.",
    ],
  }),
  schengen("liechtenstein-visa", "Liechtenstein", {
    noEmbassy: true,
    meta: "Liechtenstein visa for Pakistani citizens 2026 — Schengen visa handled by Switzerland, documents, Vaduz trips & visa file processing.",
    description: [
      "Liechtenstein is a Schengen member without an embassy in Pakistan; its visa applications are handled through Switzerland's representation. Most visitors see Vaduz as part of a Swiss or Austrian itinerary.",
      "If Liechtenstein is only a day trip, apply to Switzerland or Austria instead. O.S Travel & Tours advises on the correct country and prepares the file.",
    ],
  }),
  {
    slug: "ireland-visa",
    name: "Ireland",
    metaDescription:
      "Ireland visit visa for Pakistani citizens 2026 — short-stay 'C' visa, AVATS online form, documents, bank statement, processing & file preparation.",
    officialSite: { label: "Irish Immigration Service — Visit Visas (Official)", url: "https://www.irishimmigration.ie/coming-to-visit-ireland/" },
    facts: [
      { label: "Visa Type", value: "Short Stay 'C' Visa (tourist / family / business visit)" },
      { label: "Application", value: "Online AVATS form, then documents and passport via the designated visa office / VFS" },
      { label: "Visa Fee", value: "€60 single entry / €100 multiple entry (check the official site)" },
      { label: "Not Schengen", value: "A Schengen or UK visa does not allow entry to Ireland" },
      { label: "Processing Time", value: "Often 6–8 weeks — apply early" },
    ],
    requirements: [
      "Passport valid for at least 6 months beyond departure, with previous passports",
      "AVATS application summary, signed",
      "Two recent colour photographs",
      "Signed application letter explaining the purpose of the visit",
      "Bank statements for the last 6 months",
      "Employment letter, salary slips and leave approval / business documents",
      "Travel medical insurance",
      "Return flight reservation and accommodation",
      "Invitation letter and host's Irish status documents (family visits)",
    ],
    description: [
      "Ireland is not in the Schengen area and does not accept UK visas for Pakistani citizens, so a separate Irish short-stay visa is required. The application is completed online on AVATS and the documents are then submitted to the designated visa office.",
      "Irish visa officers want a clear letter explaining the purpose of the trip and evidence that you will return to Pakistan. O.S Travel & Tours completes the AVATS form, writes the application letter and reviews your finances before submission.",
    ],
  },
  {
    slug: "cyprus-visa",
    name: "Cyprus",
    metaDescription:
      "Cyprus visa for Pakistani citizens 2026 — national visa, entry with a valid Schengen visa, documents, Limassol & Larnaca trips, file processing.",
    officialSite: { label: "Cyprus Ministry of Foreign Affairs — Visas (Official)", url: "https://mfa.gov.cy/" },
    facts: [
      { label: "Visa Type", value: "Cyprus national short-stay visa (EU member, not yet in Schengen)" },
      { label: "Schengen Visa Holders", value: "A valid double/multiple-entry Schengen visa is generally accepted for short stays" },
      { label: "Duration Of Stay", value: "Up to 90 days in 180 (as granted)" },
      { label: "Processing Time", value: "Approx. 2–4 weeks" },
    ],
    requirements: [
      "Passport valid for at least 3 months beyond departure",
      "Visa application form and photographs",
      "Bank statements (last 6 months)",
      "Employment / business documents",
      "Return flight reservation and hotel booking",
      "Travel medical insurance",
      "Copy of valid Schengen visa (if entering on a Schengen visa)",
    ],
    description: [
      "Cyprus is in the EU but has not yet joined the Schengen area, so it issues its own national visa. Travellers who already hold a valid double- or multiple-entry Schengen visa can generally visit the Republic of Cyprus for short stays without a separate Cypriot visa.",
      "Limassol, Larnaca, Paphos and Ayia Napa are popular summer destinations. O.S Travel & Tours checks whether your Schengen visa covers your trip, or prepares the Cyprus visa file. (We process visit visas only — not Cyprus study or work permits.)",
    ],
  },
];

// Regions (file-processing category) and reference details for the new pages.
export const moreRegions = {
  "austria-visa": "Schengen", finland: "Schengen", "iceland-visa": "Schengen", "estonia-visa": "Schengen",
  "latvia-visa": "Schengen", "lithuania-visa": "Schengen", "slovakia-visa": "Schengen", "slovenia-visa": "Schengen",
  "luxembourg-visa": "Schengen", "malta-visa": "Schengen", "croatia-visa": "Schengen", "bulgaria-visa": "Schengen",
  "romania-visa": "Schengen", "liechtenstein-visa": "Schengen", "ireland-visa": "Non-Schengen", "cyprus-visa": "Non-Schengen",
};

export const moreDetails = {
  "austria-visa": { capital: "Vienna", currency: "Euro (EUR)", cities: "Vienna, Salzburg, Innsbruck, Hallstatt", tip: "Vienna is often combined with Prague and Budapest — keep Austria as the longest stay if you apply to Austria." },
  finland: { capital: "Helsinki", currency: "Euro (EUR)", cities: "Helsinki, Rovaniemi, Turku, Tampere", tip: "Lapland trips are expensive — show funds that match northern-lights tours and winter accommodation prices." },
  "iceland-visa": { capital: "Reykjavík", currency: "Icelandic Króna (ISK)", cities: "Reykjavík, Vík, Akureyri, Golden Circle", tip: "Include tour or car-rental bookings — the consulate wants to see how you will travel around the island." },
  "estonia-visa": { capital: "Tallinn", currency: "Euro (EUR)", cities: "Tallinn, Tartu, Pärnu", tip: "Business visitors should attach the Estonian company's invitation with its registry code and the meeting agenda." },
  "latvia-visa": { capital: "Riga", currency: "Euro (EUR)", cities: "Riga, Jūrmala, Sigulda", tip: "For a Baltic tour apply to the country with the most nights — a clear day-by-day plan avoids questions." },
  "lithuania-visa": { capital: "Vilnius", currency: "Euro (EUR)", cities: "Vilnius, Kaunas, Klaipėda, Trakai", tip: "Confirm the current representation before booking — Lithuania's visa channel for Pakistan is through another Schengen state." },
  "slovakia-visa": { capital: "Bratislava", currency: "Euro (EUR)", cities: "Bratislava, Košice, High Tatras", tip: "If most nights are in Vienna with a day in Bratislava, apply to Austria instead." },
  "slovenia-visa": { capital: "Ljubljana", currency: "Euro (EUR)", cities: "Ljubljana, Bled, Piran, Postojna", tip: "Road trips with Croatia and Italy are common — make sure Slovenia has the most nights if you apply here." },
  "luxembourg-visa": { capital: "Luxembourg City", currency: "Euro (EUR)", cities: "Luxembourg City, Vianden, Echternach", tip: "Business files should include the host institution's letter and proof of who pays for the trip." },
  "malta-visa": { capital: "Valletta", currency: "Euro (EUR)", cities: "Valletta, Mdina, Sliema, Gozo", tip: "Malta is popular for English-language courses — short courses need enrolment proof and fee receipts." },
  "croatia-visa": { capital: "Zagreb", currency: "Euro (EUR)", cities: "Zagreb, Dubrovnik, Split, Plitvice Lakes", tip: "Book summer appointments early — June to August is peak season on the Adriatic coast." },
  "bulgaria-visa": { capital: "Sofia", currency: "Euro (EUR, since 2026)", cities: "Sofia, Plovdiv, Varna, Burgas", tip: "Bulgaria is now full Schengen — a Bulgarian visa lets you continue to other Schengen states within its validity." },
  "romania-visa": { capital: "Bucharest", currency: "Romanian Leu (RON)", cities: "Bucharest, Brașov, Cluj-Napoca, Sibiu", tip: "Romania is now full Schengen — ignore old advice about 'Romania-only' national visas." },
  "liechtenstein-visa": { capital: "Vaduz", currency: "Swiss Franc (CHF)", cities: "Vaduz, Schaan, Malbun", tip: "For a day trip from Zurich, apply for your Swiss visa — Liechtenstein is covered by it." },
  "ireland-visa": { capital: "Dublin", currency: "Euro (EUR)", cities: "Dublin, Cork, Galway, Killarney", tip: "Ireland is not Schengen and does not accept UK visas for Pakistanis — budget 6–8 weeks for the decision." },
  "cyprus-visa": { capital: "Nicosia", currency: "Euro (EUR)", cities: "Limassol, Larnaca, Paphos, Ayia Napa", tip: "A valid multiple-entry Schengen visa usually covers a short Cyprus holiday — check before applying for a separate visa." },
};
