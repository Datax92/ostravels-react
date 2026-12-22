// ============================================================================
// Visa file processing (/schengen-visa-file-processing/{slug}/) — first set.
// Rewritten 22 December 2026 to replace text scraped from the old WordPress
// site (outdated fees, dead "click here" lines, work and study visas).
//   description  overview paragraphs      more  extra sections on this page only
// Government fees for the UK, USA, Canada and Australia live in
// fileProcessingDetails.js. Refusal rates come from schengenStats.js.
// Never state an appointment provider we have not confirmed.
// ============================================================================

const NON_REFUNDABLE = "In case of visa refusal / rejection, embassy fee and service charges are not refundable";
const terms = { label: "Terms and Conditions", value: NON_REFUNDABLE };

const SCHENGEN_DOCS = [
  "Passport issued within the last 10 years, valid for at least 3 months after you leave Schengen, with 2 blank pages",
  "All old passports",
  "Signed Schengen visa application form",
  "Two photographs, 35 × 45 mm, white background",
  "Cover letter with a day-by-day itinerary",
  "Return flight reservation",
  "Hotel booking for every night, or the host's invitation",
  "Travel medical insurance of at least €30,000, valid in all Schengen countries",
  "Personal bank statement (last 6 months) with account maintenance letter",
  "Employment letter with approved leave and last 3 salary slips, or business registration, NTN and tax returns",
  "CNIC and Family Registration Certificate (FRC)",
];

const schengen = (slug, name, { meta, submission, extraDocs = [], description, more }) => ({
  slug,
  name,
  metaDescription: meta,
  facts: [
    { label: "Visa Type", value: "Schengen Short-Stay Visa (Type C): tourism, family or business visit" },
    { label: "Visa Fee", value: "€90 adult / €45 child aged 6–11 (Schengen standard)" },
    { label: "Duration Of Stay", value: "Up to 90 days in any 180-day period" },
    { label: "Submission", value: submission || `${name} embassy or its appointed visa application centre` },
    { label: "Processing Time", value: "Usually 15 calendar days after biometrics (can extend to 45)" },
    terms,
  ],
  requirements: [...SCHENGEN_DOCS, ...extraDocs],
  description,
  more,
});

export const fileProcessingCountriesData = [
  schengen("france-visa", "France", {
    meta: "Paris and Riviera trips, family visits and trade fairs. Schengen file, documents, appointment and refusal rate for Pakistanis.",
    extraDocs: ["Attestation d'accueil from the town hall, if you stay with a host in France"],
    description: [
      "France handled about 9,500 Schengen applications from Pakistan in 2025. Most are holidays in Paris, family visits and business trips, and each one is checked against its bookings: every night needs an address.",
      "If you stay with a relative, a normal invitation letter is not enough. Your host must get an attestation d'accueil from their local town hall, which can take several weeks, so start there before you book an appointment.",
    ],
    more: [{ h2: "Planning a France Visa File", list: [
      "List day trips such as Versailles or Disneyland under the same Paris hotel.",
      "Going on to Switzerland or Italy? Count the nights; France must have the most.",
      "Trade-fair visitors should attach the exhibitor or visitor badge confirmation.",
      "Summer appointments go first. Plan a July trip in March or April.",
    ] }],
  }),
  schengen("spain-visa", "Spain", {
    meta: "Barcelona, Madrid and Andalusia trips. Schengen file through BLS, documents, summer appointments and refusal rate for Pakistanis.",
    submission: "BLS International, Spain's visa application centre in Pakistan",
    extraDocs: ["Carta de invitación from the Spanish police, if you stay with a host in Spain"],
    description: [
      "Spain is one of the three most requested Schengen countries in Pakistan, and in 2025 it refused more than half of the applications made here. The quality of the file therefore matters more than the speed of the appointment.",
      "Applications are lodged at BLS International. Slots before summer disappear quickly, so we prepare the documents first and book the earliest date that suits you.",
    ],
    more: [{ h2: "Why the Alhambra Belongs in Your Itinerary", paragraphs: [
      "Many Pakistani families go to Spain for Córdoba, Granada and Seville. A file that names the monuments, the trains between the cities and a hotel in each one reads like a real trip. A file that says only 'Barcelona, 12 days' does not. If you will also visit relatives, say so openly and add their residence card.",
    ] }],
  }),
  {
    slug: "united-kingdom-uk-visa",
    name: "United Kingdom (UK)",
    metaDescription: "Standard Visitor Visa file: online form, VFS biometrics, bank statement checks and refusal help from our desk in Islamabad.",
    facts: [
      { label: "Visa Type", value: "Standard Visitor Visa: tourism, family or business visit" },
      { label: "Submission", value: "Online on GOV.UK, then biometrics at VFS Global" },
      { label: "Duration Of Stay", value: "Up to 6 months per visit" },
      { label: "Visa Validity", value: "6 months, or 2, 5 or 10 years for frequent visitors" },
      { label: "Processing Time", value: "Usually about 3 weeks after biometrics" },
      terms,
    ],
    requirements: [
      "Passport valid for the whole trip with a blank page, and old passports",
      "Completed online application on GOV.UK",
      "Bank statement (last 6 months) with account maintenance letter",
      "Employment letter with approved leave and salary slips, or business registration and bank statement",
      "Tax returns or NTN",
      "CNIC, and FRC or marriage certificate for family visits",
      "Travel plan with dates and estimated cost",
      "Host's invitation, UK status and proof of home (family visits)",
      "Property or family evidence that shows your ties to Pakistan",
      "Previous visas and any refusal letters",
    ],
    description: [
      "The UK visitor visa is decided on paper. An officer who never meets you asks three questions: can you afford this trip, is the purpose genuine, and will you go home? Every document should help answer one of them.",
      "We build the file around those questions. We compare the income on your statement with your job or business, explain large deposits, and write a covering letter that agrees with the online form.",
      "The visa fee and VFS charges are paid to the UK authorities and are separate from our charge. Check GOV.UK for the current fee, because it changes often.",
    ],
    more: [
      { h2: "Which UK Visitor Visa Length Should You Choose?", paragraphs: [
        "A six-month visa is right for a first application. The two, five and ten-year visas cost much more and still limit each visit to six months. If the officer thinks a long visa isn't justified, you can receive a shorter one or a refusal, and the extra fee is not returned. Choose a long visa only if you have a history of UK travel and a reason to go back regularly.",
      ] },
      { h2: "Refused a UK Visa Before?", paragraphs: [
        "The refusal letter gives the rules and the reasons. A new application must answer each reason with new evidence; sending the same file again usually brings the same result. Always declare the earlier refusal, because hiding it can lead to a ban of up to ten years.",
      ] },
    ],
  },
  {
    slug: "united-states-usa-visa",
    name: "United States (USA)",
    metaDescription: "B1/B2 visit visa: DS-160 form, MRV fee, interview slots in Islamabad and Karachi, and interview preparation.",
    facts: [
      { label: "Visa Type", value: "B1/B2 visitor visa: business, tourism or medical visit" },
      { label: "Submission", value: "DS-160 online, then an interview at the U.S. Embassy Islamabad or Consulate General Karachi" },
      { label: "Duration Of Stay", value: "Decided at the airport, often up to 6 months" },
      { label: "Processing Time", value: "Depends on the interview wait, which changes every month" },
      terms,
    ],
    requirements: [
      "Passport valid for at least 6 months beyond the visit, and old passports",
      "DS-160 confirmation page",
      "MRV fee receipt",
      "Interview appointment letter",
      "One photograph, 2 × 2 inches (51 × 51 mm), white background",
      "Employment letter and salary slips, or business and tax documents",
      "Bank statement (last 6 months)",
      "Travel plan and approximate cost",
      "Invitation and status of relatives in the USA, if you visit them",
      "Family and property evidence in Pakistan",
    ],
    description: [
      "A US visit visa comes down to a short conversation. The officer already has your DS-160 and often decides in a few minutes, sometimes without asking for a single document. The form has to be right, and you have to know what it says.",
      "We complete the DS-160 with you, check that it agrees with your papers, watch for interview slots and practise the likely questions. We never tell clients to memorise answers, because rehearsed replies are easy to notice.",
    ],
    more: [
      { h2: "Questions US Visa Officers Often Ask", list: [
        "Why do you want to visit the United States now?",
        "What do you do in Pakistan, and who does your work while you are away?",
        "Who is paying for the trip?",
        "Do you have relatives in the US, and what is their status?",
        "Which countries have you visited before?",
      ] },
      { h2: "After a 214(b) Refusal", paragraphs: [
        "Section 214(b) means the officer was not convinced you would return. There is no appeal. You may apply again with a new fee, but it makes sense only when something has changed, such as a new job, more travel or a clearer purpose.",
      ] },
    ],
  },
  {
    slug: "australia-visa",
    name: "Australia",
    metaDescription: "Visitor visa subclass 600: ImmiAccount application, documents, biometrics, family visits and genuine-visitor evidence.",
    facts: [
      { label: "Visa Type", value: "Visitor visa (subclass 600): tourist, business visitor or sponsored family stream" },
      { label: "Submission", value: "Online through ImmiAccount; biometrics in Pakistan if requested" },
      { label: "Duration Of Stay", value: "Often 3 months, sometimes longer, as granted" },
      { label: "Processing Time", value: "Several weeks, depending on the stream and the season" },
      terms,
    ],
    requirements: [
      "Colour scan of the passport and old visas",
      "Recent photograph",
      "CNIC and FRC, with English translation where needed",
      "Bank statement (last 6 months)",
      "Employment letter with approved leave, or business and tax documents",
      "Travel plan with dates",
      "Invitation and residence proof of family in Australia, if you visit them",
      "Property, family and job evidence that shows you will return",
      "Health examination, if the department asks for it",
    ],
    description: [
      "Everything about an Australian visitor visa is electronic: the application, the documents and the grant letter. No label goes into the passport, so the passport number on the form must be exact.",
      "The main test is whether you are a genuine visitor. The department looks at your past travel, your reasons to return and whether the length of the trip fits your job. Parents who visit children in Australia should explain who looks after home and business in Pakistan while they are away.",
    ],
    more: [{ h2: "Tourist Stream or Sponsored Family Stream?", paragraphs: [
      "Most people apply in the tourist stream, even to see relatives. In the sponsored family stream an Australian relative formally sponsors you and may have to pay a security bond. It involves more people and more paperwork, but it can help when an applicant has little income or an earlier refusal. We advise after seeing the profile.",
    ] }],
  },
  {
    slug: "canada-visa",
    name: "Canada",
    metaDescription: "Visitor visa (TRV): IRCC online form, biometrics, letter of purpose, family invitation and GCMS notes after a refusal.",
    facts: [
      { label: "Visa Type", value: "Visitor visa (Temporary Resident Visa), usually multiple entry" },
      { label: "Submission", value: "Online with IRCC, then biometrics at VFS Global in Pakistan" },
      { label: "Duration Of Stay", value: "Usually up to 6 months per visit" },
      { label: "Processing Time", value: "Varies widely; check the IRCC processing-time tool before you apply" },
      terms,
    ],
    requirements: [
      "Passport and scans of all stamped pages",
      "IRCC application form and family information form",
      "Digital photograph to the IRCC specification",
      "Bank statement (last 6 months) and other savings or property evidence",
      "Employment letter with approved leave, or business and tax documents",
      "Letter of purpose with a travel plan",
      "Invitation letter and status proof of the host in Canada (family visits)",
      "FRC and marriage certificate",
      "Travel history: earlier visas and entry stamps",
    ],
    description: [
      "Two applicants with the same bank balance can get different answers from Canada because one explained the trip and the other only uploaded papers. The letter of purpose is the heart of the file.",
      "We write that letter from your real circumstances, check the family information form for missing relatives, and organise the documents so the officer finds the answer to each doubt quickly.",
    ],
    more: [{ h2: "What Are GCMS Notes?", paragraphs: [
      "A Canadian refusal letter is short and general. The officer's own notes, called GCMS notes, show what was actually in doubt. They can be requested under Canada's access-to-information law and usually take a month or more. Reading them before a second application is much better than guessing.",
    ] }],
  },
  schengen("belgium-visa", "Belgium", {
    meta: "Brussels, Antwerp and Bruges. Schengen file for business and family visits, host guarantee, documents and appointment.",
    extraDocs: ["Belgian company invitation with its registration number, or the host's annex 3bis undertaking"],
    description: [
      "Belgium attracts business visitors to Brussels and Antwerp and families who combine Bruges with Paris or Amsterdam. Because the country is small, the file has to show why Belgium is the main destination and not a stop on the way.",
      "If a relative in Belgium pays for your stay, they can sign a formal guarantee, known as annex 3bis, at their town hall. Without it, your own bank statement has to carry the trip.",
    ],
    more: [{ h2: "Belgium, France or the Netherlands?", paragraphs: ["A typical week has three nights in Paris, two in Brussels and two in Amsterdam. That is a French application, even if you land in Brussels. Move one night and the answer can change, so settle the itinerary before anyone books an appointment."] }],
  }),
  schengen("netherlands-visa", "Netherlands", {
    meta: "Amsterdam, tulip season and trade fairs. Schengen file, documents, proof of sponsorship, appointment and refusal rate.",
    extraDocs: ["Proof of sponsorship form, legalised by the municipality, if a host in the Netherlands pays or gives accommodation"],
    description: [
      "The Netherlands received over 13,000 applications from Pakistan in 2025, second only to Germany, and refused just over half. A plain Amsterdam holiday with thin finances is the sort of file that struggles.",
      "Hosts in the Netherlands use an official form for sponsorship and private accommodation, and the municipality legalises the signature. Ask your host to arrange it early.",
    ],
    more: [{ h2: "Visiting for the Tulips", paragraphs: ["Keukenhof opens for only about eight weeks, from late March to mid-May. Many people then want the same appointments in January and February. You can apply up to six months before travel, so go early and book a hotel that can be cancelled."] }],
  }),
  schengen("poland-visa", "Poland", {
    meta: "Warsaw and Kraków trips and business visits. Schengen file, company invitation, documents and appointment in Pakistan.",
    extraDocs: ["Invitation from the Polish company with its KRS number (business visits)"],
    description: [
      "Poland is good value once you arrive, but it refused about two in three applications from Pakistan in 2025. An unclear purpose, or anything that looks like a job search on a visit visa, is hard to defend.",
      "We process genuine tourist, family and business visits only. For business, the Polish company's KRS registration, the meeting agenda and your own company's papers must tell the same story.",
    ],
    more: [{ h2: "A Believable First Trip to Poland", list: [
      "Warsaw for three nights and Kraków for three, linked by a train of about two and a half hours",
      "Day trips to the Wieliczka salt mine and Zakopane",
      "Warm-clothing and transport costs in the budget, if you go in winter",
    ] }],
  }),
  schengen("germany-visa", "Germany", {
    meta: "Trade fairs, family visits and holidays. Schengen file, invitation, Verpflichtungserklärung, documents and refusal rate.",
    extraDocs: ["Trade-fair ticket or German company's invitation (business)", "Verpflichtungserklärung, if a host in Germany pays for the visit"],
    description: [
      "Germany is the most popular Schengen destination for applicants in Pakistan, with almost 18,800 applications in 2025. It refused about one in four, well below the average for all countries.",
      "For family visits, a host who will pay can sign a formal obligation letter, the Verpflichtungserklärung, at the local foreigners' office. It counts far more than an informal invitation.",
    ],
    more: [{ h2: "German Trade Fair Visa From Pakistan", ordered: [
      "Register for the fair and keep the ticket or exhibitor confirmation.",
      "Reserve a hotel early; prices in Frankfurt, Hannover, Düsseldorf and Cologne rise sharply during fairs.",
      "Collect the company papers: registration, NTN, bank statement and chamber letter.",
      "Apply around three months ahead, because the appointment wait is the usual problem.",
    ] }],
  }),
  schengen("italy-visa", "Italy", {
    meta: "Rome, Florence, Venice and Milan. Schengen file, declaration of hospitality, train plan, documents and appointment.",
    extraDocs: ["Declaration of hospitality with the host's residence permit and ID, if you stay with family or friends"],
    description: [
      "Italy has a large Pakistani community, with many families around Brescia and Bologna, so visits to relatives are as common as holidays. The two need different files, and mixing them up causes trouble: do not call a visit to your brother 'tourism'.",
      "Tourists do best with a rail-based plan. Rome, Florence and Venice are linked by fast trains, and adding the train times makes the itinerary easy to believe.",
    ],
    more: [{ h2: "Staying With Family in Italy", paragraphs: ["Your host completes a declaration of hospitality and sends it with a copy of their ID or residence permit and proof of the home. Add an FRC that shows how you are related. If they also pay, include their recent income documents."] }],
  }),
  schengen("hungary-visa", "Hungary", {
    meta: "Budapest city breaks and business visits. Schengen file, main-destination rule, documents and appointment for Pakistanis.",
    description: [
      "Budapest is one of the cheaper capitals in the Schengen area, and thermal baths, river cruises and the castle district fill four or five days easily.",
      "Hungary refused about two in three applications from Pakistan in 2025. A plan with two nights in Budapest and a week elsewhere invites a refusal, so Hungary should be your real main destination.",
    ],
    more: [{ h2: "Budapest With Vienna and Prague", paragraphs: ["All three cities fit in nine nights. Give Budapest at least four of them if you apply to Hungary. Trains take about two and a half hours to Vienna and around seven to Prague, so do not plan sightseeing in two capitals on the same day."] }],
  }),
  schengen("greece-visa", "Greece", {
    meta: "Athens, Santorini and Crete. Schengen file, ferry bookings, honeymoon trips, documents and refusal rate for Pakistanis.",
    extraDocs: ["Ferry or domestic flight bookings between islands"],
    description: [
      "Greece receives few applications from Pakistan, around 630 in 2025, and refused 36% of them. It suits honeymoon couples and families who want beaches and history in one trip.",
      "Island plans need care. A ferry from Athens to Santorini can take most of a day, and services are thinner outside April to October. Bookings that ignore this look invented.",
    ],
    more: [{ h2: "A Ten-Day Greece Plan That Holds Together", list: [
      "Athens, 3 nights: the Acropolis and a day trip to Delphi",
      "Santorini, 3 nights: arrive by morning ferry or a short flight",
      "Crete, 3 nights, or Naxos for a quieter and cheaper island",
      "Back to Athens for the last night, so a late ferry cannot make you miss the flight",
    ] }],
  }),
  schengen("czech-republic-visa", "Czech Republic", {
    meta: "Prague and Český Krumlov. Schengen file, documents, appointment and what the low refusal rate for Pakistanis really means.",
    description: [
      "The Czech Republic had the lowest refusal rate for applications in Pakistan in 2025 among the countries we track: about 12%. Before you rush to apply, notice that there were fewer than 400 applications in the whole year.",
      "A small group of well-prepared applicants can produce a low rate, so do not read it as an easy rule. You still need Prague as your main stop, steady finances and a complete file.",
    ],
    more: [{ h2: "Making Prague Your Real Main Stop", paragraphs: ["Five nights are easy to fill: Prague Castle, the Old Town, Kutná Hora, Karlovy Vary and Český Krumlov. If you also want Vienna or Dresden, treat them as day trips or a shorter second stop."] }],
  }),
  schengen("switzerland-visa", "Switzerland", {
    meta: "Interlaken, Lucerne and Zurich. Schengen file, Swiss budget, travel pass, documents and appointment for Pakistanis.",
    description: [
      "Switzerland is in the Schengen area but not in the European Union, and it is expensive. Your statement has to support Swiss hotels, trains and food for the entire stay.",
      "About half of the applications made in Pakistan were refused in 2025. A shorter trip with a proper budget is easier to defend than two weeks on a balance that barely covers the hotel.",
    ],
    more: [{ h2: "Budget Evidence for a Swiss Trip", paragraphs: ["Work out hotels, a rail pass, mountain tickets and food for each day, then compare the total with your monthly income. If the trip costs a year of savings, the officer will wonder why. Five nights in Lucerne and Interlaken with one mountain excursion is a sensible first plan."] }],
  }),
  schengen("portugal-visa", "Portugal", {
    meta: "Lisbon, Porto and the Algarve. Schengen file, Spain combination, term of responsibility, documents and appointment.",
    extraDocs: ["Termo de responsabilidade, if a host in Portugal takes responsibility for your stay"],
    description: [
      "Many Pakistani families now have relatives in Portugal, and tourists are discovering it too: Lisbon and Porto are walkable, mild in winter and cheaper than Paris.",
      "Close to half of the applications from Pakistan were refused in 2025. A visitor with family in Portugal should state it, attach the host's residence permit and show strong reasons to come home.",
    ],
    more: [{ h2: "Portugal and Spain on One Visa", paragraphs: ["Lisbon to Seville or Madrid is a natural extension. Apply to Portugal only if it has more nights. If both have the same number, apply to the country you enter first."] }],
  }),
  schengen("denmark-visa", "Denmark", {
    meta: "Copenhagen trips and family visits. Schengen file, host documents, documents checklist and the high refusal rate explained.",
    extraDocs: ["Invitation form and residence permit of the host in Denmark"],
    description: [
      "Denmark refused almost four in five applications from Pakistan in 2025, the highest rate of the countries we track. The question behind most refusals is whether the visitor will leave again.",
      "We tell some clients not to apply yet. If you have no travel history and few ties at home, a few well-documented trips to Asia or the Gulf first will help more than a second attempt after a refusal.",
    ],
    more: [{ h2: "Strengthening a Denmark Family Visit", list: [
      "Explain why the visit happens now: a wedding, a birth or an illness, with proof",
      "Show who stays behind in Pakistan and what you return to",
      "Keep the stay short and in line with your leave letter",
      "Give the host's documents and your FRC, so the relationship is clear",
    ] }],
  }),
  schengen("sweden-visa", "Sweden", {
    meta: "Stockholm and Gothenburg. Schengen file for family, business and tourist visits, host invitation, documents and appointment.",
    extraDocs: ["Swedish invitation form and the host's population register extract, personbevis (family visits)"],
    description: [
      "Family visits are a common reason for Pakistanis to apply for Sweden. The Swedish Migration Agency has its own invitation form, and the host adds a population register extract called a personbevis.",
      "For tourists, Stockholm works best between May and September, when the archipelago boats run and the days are long.",
    ],
    more: [{ h2: "Leave Letters and Dates", paragraphs: ["A strong employer's letter names the job, salary, joining date and the exact days of approved leave. The return date in that letter, on the ticket and on the insurance must be the same. It is a small detail that is easy to get wrong when a trip moves by a few days."] }],
  }),
  schengen("norway-visa", "Norway", {
    meta: "Fjords, northern lights and family visits. UDI online application, Schengen documents, budget and appointment in Pakistan.",
    submission: "Online registration with UDI first, then documents and biometrics at the appointed visa application centre",
    description: [
      "Norway's process begins on the website of UDI, the Norwegian immigration directorate. You register and pay online, print the checklist and then give documents and biometrics.",
      "UDI publishes a daily amount that a visitor must have available. We check your statement against the current figure before the fee is paid.",
    ],
    more: [{ h2: "Fjords or Northern Lights?", paragraphs: ["They are different trips. The fjords around Bergen are best from May to September. The northern lights need dark skies, so think of Tromsø between late September and March. Your itinerary, clothing budget and flights should match the season you claim."] }],
  }),
  // ── Also covered by a /visa/ page; this page is about preparing the file ──
  {
    slug: "turkey",
    name: "Turkey",
    metaDescription: "Sticker visa file preparation: bank statement review, family files, cover letter and visa-centre appointment from Islamabad.",
    facts: [
      { label: "Visa Type", value: "Sticker tourist or business visa" },
      { label: "Submission", value: "Türkiye's appointed visa application centre in Pakistan" },
      { label: "Duration Of Stay", value: "Usually up to 30 days on a single entry" },
      { label: "Processing Time", value: "Usually 10–18 working days" },
      terms,
    ],
    requirements: [
      "Passport valid for at least 6 months, and old passports",
      "Application form and photographs",
      "Bank statement (last 6 months) with account maintenance letter",
      "Salary slips and employment letter, or NTN, tax returns and chamber certificate",
      "CNIC, FRC, and MRC for couples",
      "Return flight reservation and hotels for every night",
      "Travel insurance",
      "Cover letter with a day-by-day plan",
    ],
    description: [
      "This page is for people who need the sticker visa and want the file prepared by someone else. If you hold a valid US, UK, Irish or Schengen visa, look at our Turkey visa page first, because you may qualify for the e-visa and not need a file at all.",
      "We check the statement line by line, write the cover letter, arrange the reservations and insurance, and book the visa-centre appointment.",
    ],
    more: [{ h2: "Turkey Files for Families", paragraphs: ["One parent's income often supports the whole trip. The file should then show that parent's statement, a sponsorship line in the cover letter and an FRC that lists everybody. Children need their own form, photo and insurance, and a consent letter if one parent stays in Pakistan."], links: [{ label: "Turkey visa: routes, e-visa conditions and price", path: "/visa/turkey-visa/" }] }],
  },
  {
    slug: "hong-kong-visa",
    name: "Hong Kong",
    metaDescription: "Visit visa file preparation: sponsor letter, financial documents and submission to the Immigration Department.",
    facts: [
      { label: "Visa Type", value: "Visit visa: business, trade fair, family or tourism" },
      { label: "Submission", value: "Hong Kong Immigration Department, online or by post" },
      { label: "Visa Validity", value: "Usually 3 months" },
      { label: "Duration Of Stay", value: "As granted, often up to 14 days" },
      { label: "Processing Time", value: "Usually 4–6 weeks" },
      terms,
    ],
    requirements: [
      "Passport copy with at least 6 months' validity",
      "Visit visa application form and photograph",
      "Bank statement (last 6 months)",
      "Company letterhead letter, NTN, registration and tax returns",
      "Sponsor's form, letter and Hong Kong ID or business registration",
      "Trade-fair registration, if you attend one",
      "Return ticket and hotel booking",
    ],
    description: [
      "We prepare Hong Kong files mainly for traders and exhibition visitors. The Immigration Department works from documents alone and may write back with questions, so a clear first submission saves time.",
      "Before we start, we look at the sponsor. A company with real trade history, invoices and a named contact makes a strong case. A sponsor found on the internet does not.",
    ],
    more: [{ h2: "Business Evidence That Helps", list: [
      "Past invoices, bills of lading or bank remittances with the Hong Kong company",
      "The fair registration and hotel for the same dates",
      "An explanation of what you will buy or sell",
    ], links: [{ label: "Hong Kong visa: price and stay", path: "/visa/hongkong-visa/" }] }],
  },
  {
    slug: "china-visa",
    name: "China",
    metaDescription: "China visa file preparation: online form, invitation check, company papers, fingerprints and visa-centre appointment.",
    facts: [
      { label: "Visa Type", value: "L (tourist), M (business), Q or S (family visit)" },
      { label: "Submission", value: "Chinese Visa Application Service Centre in Pakistan" },
      { label: "Duration Of Stay", value: "Usually 30 days per entry, as granted" },
      { label: "Processing Time", value: "About 7–15 working days" },
      terms,
    ],
    requirements: [
      "Passport valid for at least 6 months, with old Chinese visas",
      "Online application form, printed and signed",
      "Photograph to the Chinese visa specification",
      "Invitation letter with the inviting company's stamp (M visa)",
      "Company registration, NTN and chamber certificate",
      "Bank statement with account maintenance letter",
      "Hotel and return flight bookings (L visa)",
    ],
    description: [
      "The Chinese form is longer than most, and it wants dates for jobs, education and travel. We fill it from your documents, so that nothing in the form contradicts the papers behind it.",
      "For business files we also read the invitation. It must name you, your passport number, the purpose, the dates and who pays, and carry the company's stamp. An incomplete invitation is an easy reason to return a file.",
    ],
    more: [{ h2: "Invitation Letter Checklist", list: [
      "Your full name, passport number, nationality and date of birth",
      "Purpose, cities and dates of the visit",
      "Number of entries requested, with a reason for more than one",
      "Company name, address, phone, stamp and the signature of a named person",
    ], links: [{ label: "China visa: categories, Canton Fair and price", path: "/visa/china-visa/" }] }],
  },
  {
    slug: "philippine-visa",
    name: "Philippines",
    metaDescription: "Philippines visa file preparation for the embassy route and the new e-visa: finances, bookings and invitation.",
    facts: [
      { label: "Visa Type", value: "Temporary visitor visa: e-visa, or a sticker visa from the embassy" },
      { label: "Submission", value: "evisa.gov.ph for eligible tourists; Embassy of the Philippines, Islamabad, for others" },
      { label: "Duration Of Stay", value: "As granted" },
      { label: "Processing Time", value: "Allow 10–15 working days" },
      terms,
    ],
    requirements: [
      "Passport valid for at least 6 months",
      "Application form and photographs",
      "Bank statement with account maintenance letter",
      "Employment certificate, or business registration and NTN",
      "Return flight and hotel bookings",
      "Invitation and ID of the host, for family or business visits",
    ],
    description: [
      "Since December 2026 many tourists from Pakistan can use the Philippines e-visa. Business visitors and people the portal does not accept still need an embassy file, and that is what this page covers.",
      "We check which route fits you before anything is paid, then prepare the financial documents, letters and bookings for it.",
    ],
    more: [{ h2: "e-Visa or Embassy File?", table: [
      { label: "Holiday, clear finances", value: "Try the e-visa first" },
      { label: "Company visit or conference", value: "Embassy, with an invitation" },
      { label: "You may want to extend your stay", value: "Ask the embassy; the e-visa cannot be extended" },
    ], links: [{ label: "Philippines visa: e-visa steps and price", path: "/visa/philippine-visa/" }] }],
  },
];
