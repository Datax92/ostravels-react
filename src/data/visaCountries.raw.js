// ============================================================================
// Core visa destinations. Rewritten 22 December 2026: the text scraped from the
// old WordPress site (contradictory validity periods, embassy phone numbers in
// the document lists, COVID rules) was replaced with checked facts.
//
// Fields
//   route        how Pakistanis get the visa (see countryRoutes.js)
//   facts        "Visa Snapshot" rows; labels are read by the page builders
//   requirements documents only, one per line
//   description  overview paragraphs on /visa/{slug}/
//   more         extra sections on /visa/{slug}/ only
//   guide        extra sections on /{key}-visa-for-pakistani/ only
//                (keep the two different, so the pages never repeat each other)
//
// Prices live in pricing.js. Rules change: re-check against `officialSources`
// before editing, and never state a rule we could not confirm.
// ============================================================================

const NON_REFUNDABLE = "In case of visa refusal / rejection, embassy fee and service charges are not refundable";
const POLIO = "Polio vaccination certificate (checked when leaving Pakistan)";
const PASSPORT = "Passport valid for at least 6 months, with blank pages";
const terms = { label: "Terms and Conditions", value: NON_REFUNDABLE };

export const visaCountriesRaw = [
  // ── South-East Asia & Gulf ────────────────────────────────────────────────
  {
    slug: "malaysia-visa",
    name: "Malaysia",
    route: "evisa",
    // Most-searched phrase for this page (owner's target keyword).
    seoTitle: "Malaysia Visit Visa from Pakistan 2027",
    leadPhrase: "Malaysia visit visa from Pakistan",
    metaDescription: "e-Visa or sticker visa via our authorized drop box in Islamabad. 30-day stay, documents and processing time.",
    whyUs: [
      "O.S Travel & Tours is an authorized Malaysia visa drop box in Islamabad. You can read the letter from the High Commission of Malaysia on this page.",
      "We file the e-Visa on the official Malaysia portal or submit your sticker visa through the drop box, and check every document first. We are also government-licensed (DTS ID-1878) and IATA-approved, with 10+ years of experience and an office in Blue Area, Islamabad.",
    ],
    // The letter is for 18 January to 31 December 2020. Replace the image when a newer one is available.
    letter: {
      h2: "Our Letter from the High Commission of Malaysia",
      text: "In this letter the High Commission of Malaysia in Islamabad reappoints O.S Travel & Tours as its Authorised Visa Agent.",
      image: "/img/letters/malaysia-high-commission-visa-agent-letter-os-travel.webp",
      thumb: "/img/letters/malaysia-high-commission-visa-agent-letter-os-travel-480.webp",
      alt: "Letter from the High Commission of Malaysia, Islamabad, reappointing O.S Travel & Tours as an Authorised Visa Agent",
      caption: "Reference number, officer's name and signature blurred for security. Tap to read the full letter.",
      width: 480, height: 680,
    },
    // Nearby countries come first on every page; the last five differ from page to page.
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Malaysia Visa in Islamabad", "Best Travel Agent for Malaysia Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["thailand-visa", "singapore-visa", "indonesia-visa", "vietnam-visa", "cambodia-visa", "sri-lanka-visa", "saudi-arabia-visa", "azerbaijan-visa", "bahrain-visa", "turkey-visa"],
    },
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Malaysia Visa Sample",
        image: "/img/visas/malaysia-e-visa-sample-os-travel.webp",
        thumb: "/img/visas/malaysia-e-visa-sample-os-travel-640.webp",
        alt: "Sample Malaysia e-Visa for a Pakistani citizen: single entry, 30 days, issued 4 December 2026, expires 4 June 2027",
        caption: "Malaysia e-Visa: single entry, 30-day stay, valid 6 months from issue. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 907,
      },
    ],
    facts: [
      { label: "Visa Type", value: "Tourist e-Visa (online) or sticker visa (High Commission)" },
      { label: "Application", value: "Online on the official Malaysia eVisa portal, or by sticker visa through our authorized drop box in Islamabad" },
      { label: "Visa Validity", value: "6 months from issue (e-Visa). Sticker visa: usually up to 6 months" },
      { label: "Duration Of Stay", value: "Up to 30 days per visit" },
      { label: "Processing Time", value: "Usually 15 working days" },
      { label: "Arrival Card", value: "MDAC, free, within 3 days before landing" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Scan of the passport bio-page (e-Visa) or the original passport (sticker visa)",
      "Recent photograph, white background, 35 × 50 mm",
      "CNIC copy",
      "Bank statement with account maintenance letter",
      "Confirmed return air ticket",
      "Hotel booking, or the host's address and ID copy",
      "Employment letter, or NTN / business registration",
      "Visa request letter with travel dates",
      POLIO,
    ],
    description: [
      "Pakistani passport holders need a visa before flying to Malaysia; there is no visa on arrival. Two routes exist. The e-Visa is applied for online with scanned documents and suits most holidaymakers. The sticker visa is placed in your passport by the High Commission of Malaysia and is submitted through an approved drop box agent.",
      "Both allow a tourist visit of up to 30 days. An e-Visa must be used within six months of issue, and a sticker visa is also usually valid for up to six months. If your travel dates are not fixed yet, ask us which suits your plan.",
      "Malaysia is an easy first trip abroad for Pakistani families. Halal food is everywhere, English is widely spoken, and a direct flight takes about six hours.",
    ],
    more: [
      {
        h2: "How to Get a Malaysia Visit Visa from Pakistan",
        ordered: [
          "Send your passport bio-page, CNIC and travel dates on WhatsApp. We confirm whether the e-Visa or the sticker visa suits your plan.",
          "We send a checklist for your profile (employed, business owner, student, family or single lady) and review the bank statement before anything is filed.",
          "We prepare the visa request letter, return flight and hotel reservations so every date in the file matches.",
          "e-Visa: we file it on the official Malaysia eVisa portal. Sticker visa: you hand the original passport to our authorized drop box in Blue Area, Islamabad.",
          "The approved visa reaches you by email and WhatsApp (e-Visa) or with your passport (sticker visa). We then send the MDAC link to fill in within three days before landing.",
        ],
        paragraphs: [
          "Clients from Rawalpindi, Lahore, Peshawar, Karachi and other cities apply for the e-Visa fully online through us. Only the sticker visa needs the original passport, which can be sent by courier.",
        ],
      },
      {
        h2: "Malaysia e-Visa or Sticker Visa: Which Should You Choose?",
        compare: {
          head: ["", "e-Visa", "Sticker visa"],
          rows: [
            ["How you apply", "Online, scanned documents", "Original passport through our drop box"],
            ["Use it within", "6 months of issue", "Usually up to 6 months"],
            ["Stay", "Up to 30 days", "Up to 30 days"],
            ["Best for", "Clients outside Islamabad, fully online", "Travellers who prefer a visa in the passport"],
          ],
        },
      },
      {
        h2: "Planning a Malaysia Trip From Pakistan",
        list: [
          "Kuala Lumpur, Genting Highlands and Langkawi fit comfortably into 7 nights.",
          "The west coast (Langkawi, Penang) is driest from December to April.",
          "Adding Singapore needs a separate visa; apply for both before you book the bus or flight between them.",
          "Cameron Highlands and Penang work well for families who have already seen Kuala Lumpur.",
        ],
      },
    ],
    guide: [
      {
        h2: "Malaysia Digital Arrival Card (MDAC) for Pakistanis",
        paragraphs: [
          "The MDAC is a free online declaration that visitors file within three days before landing. It is separate from the visa: the visa lets you travel, and the MDAC tells immigration when and where you are arriving. Use the official immigration website only, and keep the confirmation on your phone.",
        ],
      },
      {
        h2: "What to Have Ready for Immigration in Kuala Lumpur",
        list: [
          "The printed e-Visa, or the sticker visa in your passport",
          "Your return ticket, dated within 30 days",
          "A hotel booking that covers every night",
          "Enough money for the trip, in cash or on a card",
        ],
      },
    ],
  },
  {
    slug: "saudi-arabia-visa",
    name: "Saudi Arabia",
    route: "embassy",
    metaDescription: "family visit, business and tourist visas explained, plus Umrah. Who can use the e-visa, documents, biometrics and stay.",
    facts: [
      { label: "Visa Type", value: "Family visit, business visit, tourist e-visa (conditional) or Umrah visa" },
      { label: "Submission", value: "Visit visas go through the Saudi visa centre in Pakistan with biometrics; the tourist e-visa is online for eligible travellers" },
      { label: "Duration Of Stay", value: "Up to 90 days, depending on the visa issued" },
      { label: "Processing Time", value: "Usually 5–10 working days after biometrics" },
      { label: "Vaccination", value: "Polio certificate; meningitis (ACWY) for Umrah" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Recent photographs with white background",
      "CNIC copy",
      "Visit visa approval number issued to the host in Saudi Arabia (family or business visit)",
      "Host's Iqama copy and proof of relationship (family visit)",
      "Valid US, UK or Schengen visa (only for the tourist e-visa)",
      "Return air ticket",
      POLIO,
    ],
    description: [
      "Saudi Arabia has several visas, and choosing the right one saves weeks. If a relative lives in the Kingdom, they apply for a family visit approval and you complete the visa in Pakistan. If a Saudi company invites you, the business visit visa works the same way.",
      "The tourist e-visa is not open to every Pakistani passport holder. It is mainly for travellers who already hold a valid US, UK or Schengen visa that has been used at least once. If you qualify, it is the quickest route, and it also lets you perform Umrah outside the Hajj season.",
      "If your only purpose is Umrah, you need an Umrah visa, which is issued as part of a package through licensed operators. See our Umrah packages page for this season's dates.",
    ],
    more: [
      {
        h2: "Which Saudi Visa Do You Need?",
        table: [
          { label: "Visiting parents, spouse or children", value: "Family visit visa, started by the relative in Saudi Arabia" },
          { label: "Meetings, exhibitions, suppliers", value: "Business visit visa with a Saudi company's invitation" },
          { label: "Holiday, and you hold a US, UK or Schengen visa", value: "Tourist e-visa, applied for online" },
          { label: "Umrah only", value: "Umrah visa, booked with a Nusuk-registered hotel" },
          { label: "Hajj", value: "Hajj visa only, through the government scheme or an approved private company" },
        ],
      },
      {
        h2: "Umrah and Hajj From Pakistan",
        links: [
          { label: "Umrah packages from Islamabad", path: "/umrah-packages/", note: "season dates, what is included, how to compare quotes" },
          { label: "Ramadan Umrah 2027", path: "/ramadan-umrah-packages/", note: "when to go and the Saudi deadlines" },
          { label: "Hajj 2027 from Pakistan", path: "/hajj-packages/", note: "government and private schemes, cost and how to apply" },
        ],
      },
    ],
    guide: [
      {
        h2: "Can You Perform Umrah on a Saudi Visit Visa?",
        paragraphs: [
          "Yes. Outside the Hajj season, visitors who hold a valid Saudi visit or tourist visa can book an Umrah permit in the Nusuk app. During the Hajj season entry to Makkah is restricted, and a visit visa never allows you to perform Hajj.",
        ],
      },
      {
        h2: "Family Visit Visa: Who Does What",
        ordered: [
          "Your relative in Saudi Arabia applies for the visit approval on the Ministry of Foreign Affairs visa platform.",
          "They send you the approval number.",
          "We prepare your application and documents in Pakistan and book your biometrics appointment.",
          "You give biometrics, and the passport comes back with the decision.",
        ],
      },
    ],
  },
  {
    slug: "singapore-visa",
    name: "Singapore",
    route: "evisa",
    // Most-searched phrase for this page.
    seoTitle: "Singapore Visa from Pakistan 2027: Price & LOI",
    leadPhrase: "Singapore visa from Pakistan",
    // Personal details, barcode and reference numbers are removed from the image itself. Never publish an unredacted visa.
    sampleVisa: {
      h2: "Singapore Visa Sample",
      image: "/img/visas/singapore-e-visa-sample-os-travel.webp",
      thumb: "/img/visas/singapore-e-visa-sample-os-travel-640.webp",
      alt: "Sample Singapore e-Visa issued by ICA to a Pakistani citizen: single journey, issued 29 December 2026, valid till 2 March 2027",
      caption: "A Singapore e-Visa issued by ICA: single journey, valid about 2 months. Personal details and reference numbers are hidden. Tap to enlarge.",
      width: 640, height: 764,
    },
    updated: "2026-12-29",
    metaDescription: "Direct from ICA with the LOI letter included, usually 3-5 working days. Documents and steps.",
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Singapore Visa in Islamabad: ICA-Approved Agent Partnership", "Best Travel Agent for Singapore Visa in Islamabad: ICA-Approved Agent Partnership"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["malaysia-visa", "thailand-visa", "indonesia-visa", "vietnam-visa", "hongkong-visa", "south-korea-visa", "dubai-uae-visa", "sri-lanka-visa", "qatar-visa", "georgia-visa"],
    },
    facts: [
      { label: "Visa Type", value: "Electronic entry visa (tourist, family or business visit)" },
      { label: "Application", value: "Direct from ICA Singapore through our partner agent, or through the Singapore Consulate in Karachi" },
      { label: "LOI (Invitation Letter)", value: "Direct from ICA: we provide it. Karachi Consulate: you provide it" },
      { label: "Visa Validity", value: "2 months" },
      { label: "Duration Of Stay", value: "Up to 30 days, decided by the officer on arrival" },
      { label: "Processing Time", value: "Usually 3–5 working days direct from ICA, or about 2 weeks through the Karachi Consulate" },
      { label: "Arrival Card", value: "SG Arrival Card, free, within 3 days before arrival" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Scan of the passport bio-page",
      "One recent photograph with white background (35 × 45 mm)",
      "Completed Form 14A",
      "CNIC copy",
      "Bank statement with account maintenance letter",
      "Employment letter and last three salary slips, or NTN, tax returns and company letterhead",
      "Return flight booking and hotel booking",
      "Letter of introduction (LOI): we provide it for a tourist visa direct from ICA; you provide it for the Karachi Consulate",
    ],
    description: [
      "Pakistani citizens need a visa for Singapore, and it is electronic: nothing is stuck in your passport. O.S Travel & Tours offers two routes. Direct from ICA Singapore costs Rs 18,000 and we provide the letter of introduction (LOI). Through the Singapore Consulate in Karachi it costs Rs 12,000 and you provide the LOI yourself. Both prices include the visa fee and our service charges.",
      "ICA is Singapore's Immigration & Checkpoints Authority, the office that decides every visa. We work in partnership with an ICA-approved travel agent in Singapore. That partner gives the LOI for your tourist visa and submits your application to ICA.",
      "A direct ICA application usually gets a result in 3 to 5 working days. The Karachi Consulate route takes about 2 weeks. Some cases take longer, because only ICA decides when a visa is issued.",
    ],
    whyUs: [
      "We have a partnership with an ICA-approved travel agent in Singapore. It provides the LOI and submits your application to ICA, so you do not need a friend or relative there to give you an LOI for a tourist visa.",
      "We are a government-licensed (DTS ID-1878) and IATA-approved travel agency in Blue Area, Islamabad, with 10+ years of experience. We check your file before it goes to ICA.",
    ],
    more: [
      {
        h2: "Direct from ICA or Karachi Consulate: Which Route Is Better?",
        compare: {
          head: ["", "Karachi Consulate", "Direct from ICA"],
          rows: [
            ["Price", "Rs 12,000", "Rs 18,000"],
            ["LOI letter", "You provide it", "We provide it"],
            ["Usual time", "About 2 weeks", "3–5 working days"],
            ["Visa fee and service charges", "Included", "Included"],
          ],
        },
        paragraphs: ["Choose the direct route if you have no contact in Singapore or need the visa soon. Choose the Karachi route if a friend, relative or company in Singapore can give you the LOI."],
      },
      {
        h2: "What Is an LOI (Invitation Letter) for a Singapore Visa?",
        paragraphs: ["LOI means letter of introduction. Many people call it an invitation letter. It is ICA's Form V39A, and a local contact in Singapore signs it to introduce you. On our direct ICA route, our partner agent provides the LOI for tourist visas."],
      },
      {
        h2: "How to Apply for a Singapore Visa from Pakistan",
        ordered: [
          "Send your passport, photograph and documents on WhatsApp (0333-5542877). You can apply from Lahore, Karachi, Peshawar or any other city.",
          "Choose your route. For the Karachi Consulate, send us your LOI as well.",
          "We check the file, fill Form 14A and submit the application.",
          "ICA decides. We send you the e-visa on WhatsApp or email to print.",
          "File the free SG Arrival Card within three days before you land.",
        ],
      },
      {
        h2: "Timing, Refusal and Refund: Please Read Before You Pay",
        list: [
          "The times on this page are usual times, not a promise. Some cases are delayed.",
          "After we submit your application, the time and the decision are up to ICA. We cannot speed it up or change the result.",
          "If the visa is refused or delayed, the payment is not refundable. This applies to both routes.",
          "Do not buy a non-refundable ticket before the visa is approved.",
        ],
      },
      {
        h2: "Singapore Trip Ideas for Pakistani Families",
        list: [
          "Four nights cover Marina Bay, Gardens by the Bay, Sentosa and Universal Studios.",
          "Halal food is easy to find around Arab Street, Kampong Glam and Geylang Serai.",
          "Kuala Lumpur is about one hour away by air, so many families see both countries in one trip.",
          "Singapore is one of the most expensive stops in the region; budget for hotels first.",
        ],
      },
      {
        h2: "Singapore With Malaysia: The Order That Works",
        paragraphs: [
          "Apply for Singapore first, because its decision is harder to predict. File the Malaysia e-Visa once your dates are firm. Each country also has its own arrival card. We match the bookings in both applications so the dates never contradict each other.",
        ],
      },
    ],
    guide: [
      {
        h2: "Weak Points in a Singapore Visa File",
        list: [
          "A bank balance that appeared just before the application",
          "No proof of a job, business or studies to return to",
          "A hotel or flight booking that cannot be verified",
          "A local contact who does not know the applicant or cannot be reached",
        ],
      },
      {
        h2: "SG Arrival Card",
        paragraphs: [
          "Once the visa is approved, file the SG Arrival Card on the ICA website within three days before you land. It is free, and it is not a visa. Travellers entering from Malaysia by bus need it too.",
        ],
      },
    ],
  },
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    route: "embassy",
    metaDescription: "invitation number, Embassy of Kazakhstan in Islamabad, documents and timing. Why the e-visa is not open to Pakistanis.",
    facts: [
      { label: "Visa Type", value: "Single-entry tourist or business visa (sticker)" },
      { label: "Submission", value: "Embassy of Kazakhstan, Islamabad, after an invitation is approved in Kazakhstan" },
      { label: "Duration Of Stay", value: "Up to 30 days" },
      { label: "Processing Time", value: "About 10–15 working days at the embassy, after the invitation is ready" },
      { label: "e-Visa", value: "Not open to Pakistani passports" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Invitation (visa support) number approved in Kazakhstan",
      "Completed visa application form",
      "Recent photographs with white background",
      "CNIC copy",
      "Bank statement (last 6 months) with maintenance letter",
      "Request letter to the embassy, on company letterhead if employed",
      "Flight reservation and hotel booking",
      "Travel insurance",
      POLIO,
    ],
    description: [
      "Kazakhstan runs an e-visa system, but Pakistan is one of the few nationalities it does not cover. Pakistanis need a sticker visa from the Embassy of Kazakhstan in Islamabad, and the embassy accepts the file only after an invitation has been approved in Kazakhstan.",
      "That invitation is the real first step. A host, a company or a licensed Kazakh tour operator requests it, and you receive a number to quote in your application. O.S Travel & Tours arranges the invitation, prepares the embassy file and handles submission and collection.",
    ],
    more: [
      {
        h2: "What to See in Kazakhstan",
        list: [
          "Almaty: the Medeu ice rink, Shymbulak cable car and Big Almaty Lake",
          "Charyn Canyon and the Kolsai Lakes, a two-day trip from Almaty",
          "Astana's modern architecture, best from May to September",
        ],
      },
    ],
    guide: [
      {
        h2: "Kazakhstan Visa Timeline for Pakistanis",
        ordered: [
          "Send your passport scan and travel dates so the invitation can be requested.",
          "Wait for the invitation number. This stage can take longer than the embassy itself.",
          "We submit the file to the embassy in Islamabad with the number.",
          "Collect the passport, then buy the final ticket.",
        ],
        paragraphs: ["Start at least five to six weeks before travel, and do not pay for non-refundable flights until the visa is issued."],
      },
    ],
  },
  {
    slug: "indonesia-visa",
    name: "Indonesia",
    route: "evisa",
    seoTitle: "Indonesia Visa from Pakistan 2027: Authorized Drop Box",
    leadPhrase: "Indonesia visa from Pakistan",
    metaDescription: "Embassy-authorized visa drop box in Islamabad for Bali e-Visa and sticker visa. Embassy fee included, 60-day stay.",
    updated: "2026-12-28",
    // Replaces the generic "Why Apply Through Us" text on this page.
    whyUs: [
      "O.S Travel & Tours is authorized by the Embassy of Indonesia in Islamabad. The embassy has given us an official visa drop box, so our Blue Area office works as a visa facilitation centre where Pakistani applicants can submit their Indonesia visa documents.",
      "Our team checks your documents and bank statement, prepares the file and submits your e-Visa or sticker visa application. One price covers the embassy fee and our service charges for either visa.",
    ],
    // A thank-you letter, not the drop box authorization: keep the wording that way.
    letter: {
      h2: "Letter of Appreciation from the Ambassador of Indonesia",
      text: "In August 2025 the Ambassador of the Republic of Indonesia to Pakistan wrote to our CEO, Mr. Obaid Ur Rehman, to thank O.S Travel & Tours for its support during Indonesia's 80th Independence Day celebrations at the embassy in Islamabad.",
      image: "/img/letters/indonesia-ambassador-appreciation-letter-os-travel.webp",
      thumb: "/img/letters/indonesia-ambassador-appreciation-letter-os-travel-480.webp",
      alt: "Letter of appreciation from the Ambassador of Indonesia to Pakistan to the CEO of O.S Travel & Tours, 21 August 2025",
      caption: "Letter dated 21 August 2025. Signature blurred for security. Tap to enlarge.",
      width: 480, height: 668,
    },
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Indonesia Visa in Islamabad", "Best Travel Agent for Indonesia Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["malaysia-visa", "thailand-visa", "singapore-visa", "vietnam-visa", "philippine-visa", "cambodia-visa", "jordan-visa", "oman-visa", "egypt-visa", "tajikistan-visa"],
    },
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Indonesia Visa Samples",
        image: "/img/visas/indonesia-tourist-sticker-visa-sample-os-travel.webp",
        thumb: "/img/visas/indonesia-tourist-sticker-visa-sample-os-travel-640.webp",
        alt: "Sample Indonesia C1 tourist sticker visa issued in Islamabad: single entry, 60-day stay, must be used before 17 March 2027",
        caption: "Indonesia tourist sticker visa (C1) from Islamabad: single entry, 60 days, use within 3 months. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 474,
      },
      {
        image: "/img/visas/indonesia-e33g-e-visa-sample-os-travel.webp",
        thumb: "/img/visas/indonesia-e33g-e-visa-sample-os-travel-640.webp",
        alt: "Sample Indonesia E33G limited stay e-Visa issued to a Pakistani citizen in November 2026",
        caption: "An Indonesia e-Visa. This one is an E33G limited stay visa for remote workers, not a tourist visa. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 882,
      },
    ],
    facts: [
      { label: "Visa Type", value: "Single-entry tourist e-Visa (C1) or sticker visa" },
      { label: "Application", value: "Online on Indonesia's official e-Visa portal, or by sticker visa through our authorized drop box" },
      { label: "Visa Validity", value: "Enter within 90 days of issue" },
      { label: "Duration Of Stay", value: "Up to 60 days" },
      { label: "Processing Time", value: "Usually 7–10 working days" },
      { label: "Visa On Arrival", value: "Not available to Pakistani passports" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Recent photograph with white background",
      "Bank statement for the last 3 months showing at least USD 2,000 or the equivalent",
      "Confirmed return air ticket",
      "Hotel booking in Bali, Jakarta or your first stop",
      "CNIC copy",
      "Employment letter or business proof",
    ],
    description: [
      "Yes, Pakistani passport holders need a visa for Indonesia, including Bali, and it must be approved before you fly. Indonesia offers a visa on arrival to many nationalities, but Pakistan is not on that list. You can apply for an e-Visa or a sticker visa; both cost the same through O.S Travel & Tours, with the embassy fee included.",
      "The tourist e-Visa allows a single stay of up to 60 days. The key document is a bank statement for the last three months showing at least USD 2,000 or its equivalent in rupees. If a spouse or parent is paying, send their statement with proof of relationship.",
      "O.S Travel & Tours is an authorized Indonesia visa drop box in Islamabad, so we can file the e-Visa online or submit your sticker visa through the embassy's approved channel.",
    ],
    more: [
      {
        h2: "How to Apply for an Indonesia Visa from Pakistan",
        ordered: [
          "Send your passport bio-page, CNIC and travel dates on WhatsApp, or visit our visa drop box in Blue Area, Islamabad.",
          "We confirm whether the e-Visa or the sticker visa suits your plan and send a document checklist.",
          "We check your three-month bank statement, photograph, return ticket and hotel booking before anything is filed.",
          "e-Visa: we file it on Indonesia's official portal. Sticker visa: you hand the original passport to our authorized drop box.",
          "You receive the approved e-Visa on WhatsApp and email, or collect your passport with the sticker visa.",
        ],
      },
      {
        h2: "Indonesia e-Visa or Sticker Visa: Which Should You Choose?",
        compare: {
          head: ["", "e-Visa", "Sticker visa"],
          rows: [
            ["How you apply", "Online, with scanned documents", "Original passport through our authorized drop box"],
            ["Processing", "7–8 working days", "8–10 days"],
            ["Price", "Same price, embassy fee included", "Same price, embassy fee included"],
            ["Best for", "Clients outside Islamabad, fully online", "Travellers who prefer a visa in the passport"],
          ],
        },
      },
      {
        h2: "Indonesia Visa Agent for Clients Across Pakistan",
        paragraphs: [
          "Our authorized drop box is at Office No. 03, Aaly Plaza, Blue Area, Islamabad. Applicants from Rawalpindi, Lahore, Karachi, Peshawar, Faisalabad, Multan, Sialkot and other cities can apply for the e-Visa through us on WhatsApp without visiting the office.",
          "The Embassy of Indonesia in Islamabad is on Street 5, Diplomatic Enclave, G-5/4. As an authorized agent we receive and check your documents at our own office, so ask us first before you visit the embassy.",
        ],
      },
      {
        h2: "Common Reasons an Indonesia Visa Is Delayed or Refused",
        list: [
          "Bank statement below USD 2,000, or covering less than three months",
          "A large deposit just before applying with no explanation",
          "Blurred passport scan, or a photograph with the wrong background",
          "Name or passport number typed differently from the passport",
          "Passport with less than six months' validity",
        ],
      },
      {
        h2: "Planning Bali From Pakistan",
        list: [
          "Flights need at least one stop, usually Kuala Lumpur, Singapore, Bangkok or a Gulf airport, and take about 10–12 hours.",
          "April to October is the dry season, and July and August are the most expensive months.",
          "Split the stay between Ubud for rice terraces and the south coast for beaches.",
          "If you plan to leave the airport during a stop, you need that country's visa too.",
        ],
      },
      {
        h2: "Bali Tourist Levy",
        paragraphs: ["Bali charges foreign visitors a separate provincial levy. Pay it online on the official Love Bali website before you fly and keep the QR code with your visa. It is not part of the visa fee."],
      },
    ],
    guide: [
      {
        h2: "Bank Statement for an Indonesia Visa",
        paragraphs: [
          "The statement covers three months of activity, not one closing figure. A salary that arrives every month and a balance that stays above the limit are stronger than a single large deposit. We check your statement before the fee is paid, because it is not refunded if the visa is refused.",
        ],
      },
      {
        h2: "Before You Land in Indonesia",
        list: [
          "Print the approved e-Visa",
          "Fill in the All Indonesia arrival declaration online shortly before travel",
          "Pay the Bali levy if you are going to Bali",
          "Keep the return ticket and hotel address within reach",
        ],
      },
    ],
  },
  {
    slug: "thailand-visa",
    name: "Thailand",
    route: "evisa",
    seoTitle: "Thailand Visa from Pakistan 2027: Price & e-Visa",
    leadPhrase: "Thailand visa from Pakistan",
    updated: "2026-12-29",
    metaDescription: "Embassy fee included. Authorized drop box in Islamabad. Documents, 60-day stay, about 2 weeks.",
    // Personal details and numbers are removed from the image itself. Never publish an unredacted visa.
    sampleVisa: {
      h2: "Thailand Visa Sample",
      image: "/img/visas/thailand-tourist-e-visa-sample-os-travel.webp",
      thumb: "/img/visas/thailand-tourist-e-visa-sample-os-travel-640.webp",
      alt: "Sample Thai e-Visa for a Pakistani citizen: tourist TR, single entry, issued in Islamabad, valid 25 December 2026 to 24 March 2027",
      caption: "A Thai tourist e-Visa (TR) issued in Islamabad: single entry, valid 3 months. Personal details are hidden. Tap to enlarge.",
      width: 640, height: 927,
    },
    // Owner: the embassy said to keep working under this letter until it issues the renewal. Replace the image when that arrives.
    letter: {
      h2: "Our Official Letter from the Royal Thai Embassy",
      text: "O.S Travel & Tours is an authorized Thailand visa drop box, approved by the Royal Thai Embassy in Islamabad. This is the embassy's letter appointing us as its Visa Processing Service Company.",
      image: "/img/letters/thailand-embassy-appointment-letter-os-travel.webp",
      thumb: "/img/letters/thailand-embassy-appointment-letter-os-travel-480.webp",
      alt: "Letter from the Royal Thai Embassy, Islamabad, confirming the appointment of O.S Travel and Tours as its Visa Processing Service Company",
      caption: "Reference number and signature blurred for security. Tap to read the full letter.",
      width: 480, height: 656,
    },
    whyUs: [
      "O.S Travel & Tours is an official, authorized Thailand visa drop box, approved by the Royal Thai Embassy in Islamabad. You can read the embassy's letter on this page.",
      "We are also government-licensed (DTS ID-1878) and IATA-approved, with 10+ years of experience and an office in Blue Area, Islamabad.",
      "We check every document before submission, fill the form on the official Thai e-Visa website and use only real, verifiable bookings. One price of Rs 18,000 covers the embassy fee and our service charges.",
    ],
    // Nearby countries come first on every page; the last five differ from page to page.
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Thailand Visa in Islamabad", "Best Travel Agent for Thailand Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["malaysia-visa", "singapore-visa", "indonesia-visa", "vietnam-visa", "philippine-visa", "hongkong-visa", "china-visa", "japan-visa", "nepal", "uzbekistan-visa"],
    },
    facts: [
      { label: "Visa Type", value: "Single-entry tourist e-Visa (TR)" },
      { label: "Application", value: "Online at thaievisa.go.th, to the Royal Thai Embassy Islamabad or the Consulate-General Karachi" },
      { label: "Visa Validity", value: "3 months from issue, single entry" },
      { label: "Duration Of Stay", value: "Up to 60 days" },
      { label: "Processing Time", value: "About 2 weeks" },
      { label: "Arrival Card", value: "TDAC, free, within 3 days before arrival" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Scan of the passport bio-page",
      "Photograph taken within the last 6 months (JPG)",
      "Proof that you are in Pakistan now, such as a utility bill or rental agreement",
      "Bank statement (last 6 months) with account maintenance letter",
      "Confirmed return air ticket",
      "Hotel bookings for every night",
      "CNIC copy",
      "Employment letter, or NTN and business registration",
      "Visa request letter with your itinerary",
    ],
    description: [
      "Pakistani citizens need a visa for Thailand before they travel. The Thailand tourist visa costs Rs 18,000 with O.S Travel & Tours, and that includes the embassy fee and our service charges. It is a single-entry e-Visa, valid for 3 months, with a stay of up to 60 days.",
      "Since 1 January 2025 Thai visas for people in Pakistan are applied for online. You no longer hand in your passport: documents are uploaded to Thailand's official e-Visa website, the fee is paid, and the approved visa arrives by email.",
      "Two rules catch people out. You must be physically in Pakistan during the whole application and upload proof of it. The embassy also rejects any file with a fake ticket or hotel booking, and says it may blacklist both the applicant and the agent. We use only real, verifiable bookings.",
      "O.S Travel & Tours is an authorized drop box agent for Thailand. The embassy also lets you apply yourself on the official website; clients use us to have the documents checked and to avoid a refusal over a small mismatch. If you have already applied yourself, we can submit your embassy fee in Islamabad for you.",
    ],
    more: [
      {
        h2: "How to Apply for a Thailand Visa from Pakistan",
        ordered: [
          "Send your passport, photograph, CNIC and bank statement on WhatsApp (0333-5542877). You can apply from Lahore, Karachi, Peshawar or any other city.",
          "We check your documents and tell you what is missing.",
          "We arrange your flight and hotel bookings, with dates that match the form.",
          "We create your account on the official Thai e-Visa website, fill in the form, upload your documents and submit the fee at the embassy.",
          "The embassy decides in about 2 weeks (15 days). We send you the e-Visa by WhatsApp or email.",
          "Print the e-Visa, and fill the free TDAC arrival card within three days before you land.",
        ],
      },
      {
        h2: "Thailand Visa Fee: What Rs 18,000 Covers",
        list: [
          "The embassy visa fee",
          "Our service charges: e-Visa account, online form, document check and upload, and fee submission at the embassy",
        ],
        paragraphs: ["Your air ticket and hotel stay are separate. The embassy fee and our service charges are not refundable if the visa is refused or you cancel after submission. Time and approval are decided by the embassy."],
      },
      {
        h2: "Applied Online Yourself? We Submit Your Fee at the Thai Embassy",
        paragraphs: ["This service is for people who do the whole online application themselves. The fee still has to be paid in person at the Royal Thai Embassy in Islamabad. If you live in Lahore, Peshawar, Faisalabad, Multan or any other city, you do not need to travel for this. Send us your fee slip and the fee, and we submit both at the embassy."],
        compare: {
          head: ["", "Fee submission only", "Full visa service"],
          rows: [
            ["Embassy fee", "Rs 13,000", "Included"],
            ["Our service charges", "Rs 3,000", "Included"],
            ["Total", "Rs 16,000", "Rs 18,000"],
            ["Thai e-Visa account", "You create it", "We create it"],
            ["Online form and documents", "You fill in and upload", "We fill in and upload"],
            ["Document check", "Not included", "Included"],
            ["Fee at the embassy", "We submit it", "We submit it"],
          ],
        },
        ordered: [
          "Complete your application on the official Thai e-Visa website and choose the Royal Thai Embassy, Islamabad.",
          "Send us your fee slip on WhatsApp (0333-5542877).",
          "Pay us Rs 16,000: the embassy fee of Rs 13,000 and our charges of Rs 3,000.",
          "We take the slip and fee to the embassy, submit them, and confirm it to you on WhatsApp.",
        ],
      },
      {
        h2: "Thailand Itineraries to Consider",
        list: [
          "Bangkok and Pattaya, 5–6 nights: the simplest first trip, with a two-hour road transfer",
          "Bangkok and Phuket, 7 nights: city and beach, with a domestic flight of about 90 minutes",
          "Phuket and Krabi, 7 nights: islands and boat trips, best from November to March",
        ],
        paragraphs: ["A direct flight from Pakistan to Bangkok takes about five hours. Schedules change by season, so ask us for current options."],
      },
    ],
    guide: [
      {
        h2: "Why Thailand Visas Are Refused",
        list: [
          "Hotel names or dates that differ between the form, the bookings and the cover letter",
          "No proof of current residence in Pakistan",
          "A bank statement with little activity or one sudden deposit",
          "Tickets or hotel vouchers the embassy cannot verify",
        ],
      },
      {
        h2: "Printing the e-Visa and Filing the TDAC",
        paragraphs: [
          "The Thai embassy says mobile copies of the e-Visa are not accepted, so print it. You show it at check-in in Pakistan and again to immigration in Thailand. Within three days before arrival, fill in the free Thailand Digital Arrival Card (TDAC) on the official immigration website.",
        ],
      },
    ],
  },
  {
    slug: "azerbaijan-visa",
    name: "Azerbaijan",
    route: "evisa",
    // Only the documents listed below are needed: the shared FAQs must not ask for a bank statement or bookings.
    minimalDocs: true,
    // Most-searched phrase for this page.
    seoTitle: "Azerbaijan Visa from Pakistan 2027 – Baku e-Visa",
    leadPhrase: "Azerbaijan visa from Pakistan",
    updated: "2026-12-28",
    metaDescription: "Baku e-visa in 3 working days, urgent in 3 working hours. Only a passport needed. Apply on WhatsApp.",
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Azerbaijan Visa in Islamabad", "Best Travel Agent for Azerbaijan Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["uzbekistan-visa", "turkey-visa", "malaysia-visa", "thailand-visa", "singapore-visa", "tajikistan-visa", "kazakhstan", "kyrgyzstan-visa", "indonesia-visa", "vietnam-visa"],
    },
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Azerbaijan Visa Sample",
        image: "/img/visas/azerbaijan-e-visa-sample-os-travel.webp",
        thumb: "/img/visas/azerbaijan-e-visa-sample-os-travel-640.webp",
        alt: "Sample Azerbaijan ASAN e-Visa for a Pakistani citizen: single entry, tourism, 30-day stay, valid 29 December 2026 to 28 March 2027",
        caption: "Azerbaijan e-Visa (ASAN): single entry, 30-day stay, valid 3 months. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 907,
      },
    ],
    facts: [
      { label: "Visa Type", value: "Single-entry tourist e-Visa (ASAN)" },
      { label: "Application", value: "Online on the official ASAN Visa portal (evisa.gov.az)" },
      { label: "Visa Validity", value: "3 months" },
      { label: "Duration Of Stay", value: "Up to 30 days" },
      { label: "Processing Time", value: "3 working days; an urgent option is available" },
      { label: "Registration", value: "Needed if you stay more than 15 days" },
      terms,
    ],
    requirements: [
      "Passport",
    ],
    description: [
      "Yes, Pakistani citizens need a visa for Azerbaijan, and it is issued online. O.S Travel & Tours charges Rs 13,000 for the normal Azerbaijan e-Visa (3 working days) and Rs 26,000 for the urgent one (3 working hours). Both prices include the government visa fee and our service charges. The only document you send is your passport.",
      "The Baku visa, the ASAN visa and the Azerbaijan e-Visa are the same thing. It is a single-entry tourist visa, valid for 3 months, with a stay of up to 30 days. You receive it by email and WhatsApp, so there is no embassy visit and no passport to courier.",
    ],
    whyUs: [
      "O.S Travel & Tours is a government-licensed (DTS ID-1878) and IATA-approved travel agency in Blue Area, Islamabad, with 10+ years of experience.",
      "We check your passport scan before filing, fill the application on the official ASAN portal, and give you one written price with the visa fee included. We can also book your Baku flights and hotel.",
    ],
    more: [
      {
        h2: "How to Apply for an Azerbaijan Visa from Pakistan",
        ordered: [
          "Send a clear scan or photo of your passport's bio-page on WhatsApp (0333-5542877), with your travel dates.",
          "Choose normal (3 working days) or urgent (3 working hours) and pay the all-inclusive price.",
          "We fill the application on the official ASAN Visa portal and match every detail with your passport.",
          "You receive the approved e-Visa by email and WhatsApp. Check your name, passport number and dates, then print a copy for the airport.",
        ],
        paragraphs: ["Clients in Lahore, Karachi, Peshawar, Rawalpindi, Faisalabad, Multan and other cities apply the same way. Nobody has to visit our Islamabad office."],
      },
      {
        h2: "Normal or Urgent Azerbaijan e-Visa: Which One Do You Need?",
        compare: {
          head: ["", "Normal e-Visa", "Urgent e-Visa"],
          rows: [
            ["Price", "Rs 13,000", "Rs 26,000"],
            ["Processing time", "3 working days", "3 working hours"],
            ["Visa fee and service charges", "Included", "Included"],
            ["Validity and stay", "3 months, stay up to 30 days", "3 months, stay up to 30 days"],
            ["Best for", "Travel in a week or more", "A flight in the next few days"],
          ],
        },
        paragraphs: ["The visa itself is the same. With urgent processing you pay only for speed."],
      },
      {
        h2: "Azerbaijan 15-Day Registration Rule",
        paragraphs: ["If you stay more than 15 days, you must be registered with the State Migration Service of Azerbaijan. Hotels normally do this for their guests. In a rented apartment or a friend's home, ask the host to register you, because travellers who miss it can be fined at the airport on the way out."],
      },
      {
        h2: "Mistakes That Delay a Baku Visa",
        list: [
          "Surname and given names entered in the wrong boxes",
          "A blurred passport scan with the bottom lines cut off",
          "Travel dates outside the visa's validity",
          "Paying a look-alike website instead of the official portal, evisa.gov.az, or a licensed agent",
        ],
      },
      {
        h2: "Baku Trip from Pakistan: Flights and a Five-Day Plan",
        paragraphs: ["Azerbaijan Airlines flies direct from Islamabad to Baku in about four hours, and there are direct flights from Lahore too. Schedules change by season, so ask us for current dates and fares."],
        list: [
          "Days 1–2: Baku Old City, the Flame Towers and the seaside boulevard",
          "Day 3: Gobustan rock carvings and mud volcanoes",
          "Days 4–5: Gabala or Shahdag for mountains, and for snow in winter",
        ],
      },
    ],
    guide: [
      {
        h2: "Staying More Than 15 Days in Azerbaijan",
        paragraphs: [
          "Foreign visitors who stay longer than 15 days must be registered with the State Migration Service. Hotels normally do this for their guests. If you rent an apartment or stay with friends, ask the host to register you, because people who miss it can be fined on departure.",
        ],
      },
      {
        h2: "Mistakes That Delay an Azerbaijan e-Visa",
        list: [
          "Entering the surname and given names in the wrong boxes",
          "A blurred scan with the machine-readable lines cut off",
          "An arrival date earlier than the visa start date",
          "Paying a copycat website instead of the official portal",
        ],
      },
    ],
  },
  {
    slug: "nepal",
    name: "Nepal",
    route: "voa",
    metaDescription: "visa on arrival in Kathmandu, one free 30-day visa a year for Pakistanis, online form and embassy option in Islamabad.",
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Nepal Visa Sample",
        image: "/img/visas/nepal-eta-tourist-visa-sample-os-travel.webp",
        thumb: "/img/visas/nepal-eta-tourist-visa-sample-os-travel-640.webp",
        alt: "Sample Nepal eTA for a Pakistani citizen: 30-day free tourist visa issued by the Embassy of Nepal, Islamabad",
        caption: "Nepal eTA from the Embassy of Nepal, Islamabad: 30-day tourist visa, valid until 21 June 2027. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 643,
      },
    ],
    facts: [
      { label: "Visa Type", value: "Tourist visa on arrival, or in advance from the Embassy of Nepal, Islamabad" },
      { label: "Free Visa", value: "One free 30-day tourist visa per calendar year for Pakistani passports" },
      { label: "Duration Of Stay", value: "30 days on the free visa; paid visas and extensions are available" },
      { label: "Processing Time", value: "3–5 working days through the embassy; no wait for the visa on arrival" },
      { label: "Where", value: "Tribhuvan International Airport, Kathmandu" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Completed online arrival form (Nepal Department of Immigration)",
      "Recent photograph",
      "Return air ticket",
      "Hotel booking or host's address in Nepal",
      "Money for the trip, and US dollars if a visa fee applies",
      "Transit visa for the connecting country, if you leave the airport there",
      POLIO,
    ],
    description: [
      "The Embassy of Nepal in Islamabad confirms that Pakistani passport holders can get a visa on arrival, and that a 30-day tourist visa is free once in each calendar year. You pay only for further visits in the same year.",
      "So why do some travellers still arrange the visa first? Most trips involve a connecting airport, and some travellers prefer to have the visa in hand before they check in. An embassy visa settles that before you leave. We will tell you honestly if you don't need it.",
    ],
    more: [
      {
        h2: "Visa on Arrival or Embassy Visa?",
        compare: {
          head: ["", "On arrival", "Embassy, before travel"],
          rows: [
            ["Cost", "30 days free once each year", "Our service price applies"],
            ["Time", "Queue at Kathmandu airport", "A few working days in Islamabad"],
            ["Best for", "Tourists with a hotel and return ticket", "Complicated connections, groups, first-time travellers"],
          ],
        },
      },
      {
        h2: "When to Go to Nepal",
        paragraphs: ["October and November have the clearest mountain views; March and April are warmer, with rhododendrons in bloom. Everest and Annapurna treks need separate permits, which your trekking company arranges."],
      },
    ],
    guide: [
      {
        h2: "Getting the Nepal Visa on Arrival: Step by Step",
        ordered: [
          "Fill in the online form on the immigration website shortly before you fly and save the receipt.",
          "At Kathmandu airport, go to the visa counter with your passport, form and photo.",
          "Tell the officer it is your first visit this calendar year, so the free visa applies.",
          "Collect the visa and continue to immigration.",
        ],
      },
    ],
  },
  {
    slug: "egypt-visa",
    name: "Egypt",
    route: "embassy",
    // Most-searched phrase for this page.
    seoTitle: "Egypt Visit Visa from Pakistan 2027",
    leadPhrase: "Egypt visit visa from Pakistan",
    updated: "2026-12-28",
    metaDescription: "Documents, bank balance, 6–8 week processing and visa on arrival rules. Apply with a licensed Islamabad agency.",
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Egypt Visa Samples",
        image: "/img/visas/egypt-tourist-visa-1-month-sample-os-travel.webp",
        thumb: "/img/visas/egypt-tourist-visa-1-month-sample-os-travel-640.webp",
        alt: "Sample Egypt sticker visa issued in Islamabad to a Pakistani citizen: single entry, 1-month stay, valid till 28 February 2027",
        caption: "Egypt sticker visa from Islamabad: single entry, stay 1 month, valid 30 November 2026 to 28 February 2027. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 445,
      },
      {
        image: "/img/visas/egypt-tourist-visa-2-weeks-sample-os-travel.webp",
        thumb: "/img/visas/egypt-tourist-visa-2-weeks-sample-os-travel-640.webp",
        alt: "Sample Egypt sticker visa issued in Islamabad to a Pakistani citizen: single entry, 2-week stay, valid till 9 March 2027",
        caption: "The embassy decides the stay. This one allows 2 weeks, valid 9 December 2026 to 9 March 2027. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 462,
      },
    ],
    facts: [
      { label: "Visa Type", value: "Single-entry tourist visa" },
      { label: "Submission", value: "Embassy of Egypt, Islamabad" },
      { label: "Visa Validity", value: "Usually 3 months" },
      { label: "Duration Of Stay", value: "Up to 30 days" },
      { label: "Processing Time", value: "Usually 6–8 weeks" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Recent photographs with white background",
      "CNIC copy",
      "Bank statement with account maintenance letter",
      "Hotel bookings, Nile cruise booking or an invitation from Egypt",
      "Return air ticket",
      "Employment letter, or NTN and business registration",
      "Visa request letter with a day-by-day plan",
      POLIO,
    ],
    description: [
      "Yes, Pakistani passport holders need a visa for Egypt. Most apply for a single-entry sticker visa through the Embassy of Egypt in Islamabad. It normally takes six to eight weeks and allows a stay of up to 30 days, so Egypt suits people who plan early.",
      "If you hold a valid and already used US, UK, Schengen, Japan, Canada, Australia or New Zealand visa, you may qualify for a tourist visa on arrival instead. The conditions can change, so send us a copy of that visa and we will check before you file anything.",
    ],
    more: [
      {
        h2: "How to Apply for an Egypt Visa from Pakistan",
        ordered: [
          "Send your passport bio-page, CNIC and travel dates on WhatsApp. We check whether you need the embassy visa or may qualify on arrival.",
          "We send a document checklist for your profile and review your bank statement before anything is filed.",
          "We prepare the visa request letter, day-by-day plan, hotel bookings and flight reservation so that every date matches.",
          "The file goes to the Embassy of Egypt in Islamabad. The embassy may ask for extra documents.",
          "Processing takes about six to eight weeks. We keep you updated on WhatsApp until the embassy decides.",
        ],
        paragraphs: ["Start at least two months before you travel, and do not buy non-refundable tickets until the visa is approved."],
      },
      {
        h2: "Embassy Visa, Visa on Arrival or e-Visa: Which One Applies to Pakistanis?",
        compare: {
          head: ["", "Who can use it", "What to know"],
          rows: [
            ["Embassy sticker visa", "All Pakistani passport holders", "The normal route. Apply in Islamabad, 6–8 weeks"],
            ["Visa on arrival", "Holders of a valid and used US, UK, Schengen, Japan, Canada, Australia or New Zealand visa", "An unused visa does not count. Carry your return ticket and hotel booking"],
            ["e-Visa (online portal)", "Selected nationalities only", "Ordinary Pakistani passports are not reported as eligible, so do not plan on it"],
          ],
        },
      },
      {
        h2: "Extra Documents by Applicant Type",
        table: [
          { label: "Employed", value: "Employment letter or NOC with approved leave" },
          { label: "Business owner", value: "NTN, business registration or chamber certificate, and a request letter on company letterhead" },
          { label: "Student", value: "Letter from the school or university, and the sponsor's bank statement" },
          { label: "Family", value: "Family Registration Certificate (FRC), and B-form for children" },
          { label: "Business visit", value: "Invitation letter from the company in Egypt" },
        ],
      },
      {
        h2: "Common Reasons an Egypt Visa File Is Delayed or Refused",
        list: [
          "Closing balance too low, or a large deposit just before applying with no explanation",
          "Hotel, flight and request letter dates that do not match",
          "Weak proof of job, business or family ties in Pakistan",
          "Missing signatures, unclear scans or a passport close to expiry",
        ],
      },
      {
        h2: "Embassy of Egypt in Islamabad",
        paragraphs: ["The embassy is at Plot 38–51, UN Boulevard, Diplomatic Enclave, Ramna 5/4, Islamabad. Confirm visa section timings before you visit. Applicants from Rawalpindi, Lahore, Karachi, Peshawar and other cities can prepare the file with us on WhatsApp."],
      },
      {
        h2: "A First Trip to Egypt",
        list: [
          "Cairo and Giza, 3 nights: the Pyramids, the Grand Egyptian Museum and Islamic Cairo",
          "Luxor and Aswan, 4 nights: temples and a Nile cruise",
          "Sharm El Sheikh or Hurghada, 3 nights: Red Sea beaches",
        ],
        paragraphs: ["October to April is the comfortable season. Summer in Luxor and Aswan is extremely hot."],
      },
    ],
    guide: [
      {
        h2: "Making an Egypt Visa File Stronger",
        paragraphs: ["A confirmed Nile cruise or tour booking gives the embassy a dated plan it can check. Match it with hotel bookings in Cairo and a return ticket, and explain in the request letter who is paying. If you have no travel history, add stronger proof of your job, business or family in Pakistan."],
      },
    ],
  },
  {
    slug: "vietnam-visa",
    name: "Vietnam",
    route: "evisa",
    // Most-searched phrase for this page.
    seoTitle: "Vietnam Visa from Pakistan 2027: Price & e-Visa",
    leadPhrase: "Vietnam visa from Pakistan",
    metaDescription: "e-Visa up to 90 days, or a sticker visa. Documents, processing time and visa agent in Islamabad. Apply on WhatsApp.",
    updated: "2026-12-29",
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Vietnam Visa in Islamabad", "Best Travel Agent for Vietnam Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["thailand-visa", "malaysia-visa", "cambodia-visa", "singapore-visa", "indonesia-visa", "philippine-visa", "hongkong-visa", "china-visa", "sri-lanka-visa", "azerbaijan-visa"],
    },
    // Personal details and numbers are removed from the images themselves. Never publish an unredacted visa.
    sampleVisa: [
      {
        h2: "Vietnam Visa Sample",
        image: "/img/visas/vietnam-e-visa-sample-os-travel.webp",
        thumb: "/img/visas/vietnam-e-visa-sample-os-travel-640.webp",
        alt: "Sample Vietnam e-Visa for a Pakistani citizen: tourist, single entry, valid 18 December 2026 to 16 January 2027",
        caption: "Vietnam tourist e-Visa: single entry, valid for the 30 days requested. Personal details are hidden. Tap to enlarge.",
        width: 640, height: 785,
      },
    ],
    facts: [
      { label: "Visa Type", value: "e-Visa, single or multiple entry, or a sticker visa" },
      { label: "Application", value: "Online at evisa.gov.vn, or by sticker visa through our authorized drop box in Islamabad" },
      { label: "Visa Validity", value: "e-Visa: up to 90 days, for the dates you request" },
      { label: "Duration Of Stay", value: "Up to 90 days on the e-Visa" },
      { label: "Processing Time", value: "Officially about 3 working days; allow 7" },
      { label: "Official e-Visa Cost", value: "USD 25 single entry, USD 50 multiple entry" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Portrait photo, 4 × 6 cm, white background, no glasses",
      "Travel dates and the airport where you will enter",
      "Hotel address in Vietnam",
      "Return air ticket and hotel booking",
      "CNIC copy and bank statement (for our file check and sticker visas)",
      "Approval letter from a Vietnamese host or company (sticker visa only)",
    ],
    description: [
      "Pakistani citizens need a visa for Vietnam, and tourists can get it online. The Vietnam e-Visa costs Rs 15,000 with O.S Travel & Tours and takes 7 to 10 days. It can be single or multiple entry, for a stay of up to 90 days.",
      "Vietnam opened its e-visa to every nationality in August 2023, and Pakistanis can now stay up to 90 days on one application. The government fee is USD 25 for a single entry or USD 50 for multiple entries, and it is not refunded if the visa is refused.",
      "The sticker visa still exists for travellers who need it, for example for a business invitation or an entry point the e-visa does not cover. It requires an approval letter from Vietnam. O.S Travel & Tours is an authorized drop box agent for the Embassy of Vietnam in Islamabad and handles both.",
      "Vietnam is good value once you arrive. The flight, with one stop, is usually the largest cost of the trip.",
    ],
    // The letter is valid 21 February to 20 August 2024. Replace the image and text when the embassy issues the renewal.
    letter: {
      h2: "Our 2024 Letter from the Embassy of Vietnam",
      text: "In this letter the Embassy of Vietnam in Islamabad appoints O.S Travel & Tours as its Drop Box Agent for 21 February to 20 August 2024.",
      image: "/img/letters/vietnam-embassy-appointment-letter-2024-os-travel.webp",
      thumb: "/img/letters/vietnam-embassy-appointment-letter-2024-os-travel-480.webp",
      alt: "Letter from the Embassy of Vietnam, Islamabad, appointing O.S Travel & Tours as its Drop Box Agent from 21 February to 20 August 2024",
      caption: "Ambassador's name and signature blurred for security. Tap to read the full letter.",
      width: 480, height: 675,
    },
    whyUs: [
      "O.S Travel & Tours is an authorized Vietnam visa drop box in Islamabad.",
      "We file the e-Visa on the official Vietnam website or submit your sticker visa through the drop box, and check every document first. We are also government-licensed (DTS ID-1878) and IATA-approved, with 10+ years of experience and an office in Blue Area, Islamabad.",
    ],
    more: [
      {
        h2: "How to Apply for a Vietnam Visa from Pakistan",
        ordered: [
          "Send your passport scan, photograph and travel dates on WhatsApp (0333-5542877). You can apply from Lahore, Karachi, Peshawar or any other city.",
          "Tell us the airport where you will land, and whether you need single or multiple entry.",
          "We check your documents and match every detail with your passport.",
          "We fill in the application on the official website, evisa.gov.vn, and submit it.",
          "You receive the approved e-Visa on WhatsApp or email. Check your name, passport number and dates, then print a copy for the airport.",
        ],
      },
      {
        h2: "Vietnam e-Visa or Sticker Visa?",
        table: [
          { label: "Holiday with fixed dates", value: "e-Visa, single entry" },
          { label: "Vietnam, then Cambodia, then back to Vietnam", value: "e-Visa, multiple entry" },
          { label: "Business visit with a Vietnamese sponsor", value: "Sticker visa with approval letter, or an e-Visa if the sponsor agrees" },
          { label: "Phu Quoc island only, flying in from abroad", value: "A 30-day visa exemption exists; check the conditions before you rely on it" },
        ],
      },
      {
        h2: "One Week in Vietnam",
        list: [
          "Hanoi and a Ha Long Bay cruise, 3–4 nights",
          "Da Nang and Hoi An for beaches and the old town, 3 nights",
          "Ho Chi Minh City and the Mekong Delta for a second trip",
          "Halal restaurants are easiest to find in Ho Chi Minh City, Hanoi and Da Nang",
        ],
      },
    ],
    guide: [
      {
        h2: "Filling In the Vietnam e-Visa Without Mistakes",
        list: [
          "Copy your name exactly as it appears in the passport, including middle names.",
          "Pick the airport where you will really land, because the e-visa names your entry point.",
          "Request dates a few days wider than your trip in case a flight moves.",
          "Use evisa.gov.vn. Private websites with similar names add their own charges.",
        ],
      },
      {
        h2: "Do Pakistanis Need an Invitation Letter for Vietnam?",
        paragraphs: ["Not for the tourist e-visa. An approval letter from Vietnam is needed for a sticker visa and some business visits. Older guides say every Pakistani needs one; they were written before the e-visa opened to all nationalities."],
      },
    ],
  },
  // ── Central Asia ──────────────────────────────────────────────────────────
  {
    slug: "tajikistan-visa",
    name: "Tajikistan",
    route: "evisa",
    metaDescription: "e-visa for Dushanbe and the Pamir Highway, GBAO permit, documents and timing. Applied online from Islamabad.",
    facts: [
      { label: "Visa Type", value: "Single-entry tourist e-Visa" },
      { label: "Application", value: "Online on Tajikistan's official e-Visa portal (evisa.tj)" },
      { label: "Duration Of Stay", value: "Up to 60 days, as printed on the visa" },
      { label: "Processing Time", value: "About 7–10 working days" },
      { label: "Pamir Permit", value: "GBAO permit, requested on the same form" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Recent photograph with white background",
      "CNIC scan",
      "Travel dates and address in Tajikistan",
      "Return ticket or onward route",
      "GBAO permit request, if you will enter the Pamirs",
      POLIO,
    ],
    description: [
      "Only the narrow Wakhan Corridor separates Tajikistan from Pakistan, yet few Pakistanis have seen it. The e-visa is applied for online and covers Dushanbe, the Fann Mountains and Iskanderkul.",
      "The Pamir Highway is different. It runs through the Gorno-Badakhshan region, which needs a GBAO permit on top of the visa. Tick that box in the original application, because adding it later usually means applying again.",
    ],
    more: [
      {
        h2: "Seasons and Routes in Tajikistan",
        paragraphs: ["June to September is the travel season; snow closes high passes for much of the year. A short trip can stay around Dushanbe and Iskanderkul. The Pamir Highway from Dushanbe to Osh in Kyrgyzstan needs at least eight days, a hired vehicle and visas for both countries."],
      },
    ],
    guide: [
      {
        h2: "GBAO Permit: Do You Need It?",
        table: [
          { label: "Dushanbe, Khujand, Iskanderkul, Fann Mountains", value: "No permit needed" },
          { label: "Khorog, Murghab, Wakhan Valley, Pamir Highway", value: "GBAO permit needed" },
        ],
      },
    ],
  },
  {
    slug: "kyrgyzstan-visa",
    name: "Kyrgyzstan",
    route: "evisa",
    metaDescription: "Bishkek visit visa for tourists and parents of students. e-Visa, embassy route, documents, processing and stay.",
    facts: [
      { label: "Visa Type", value: "Tourist or guest visa: e-Visa or embassy sticker" },
      { label: "Application", value: "Online on the official Kyrgyz e-Visa portal, or at the Embassy of Kyrgyzstan, Islamabad" },
      { label: "Duration Of Stay", value: "30 to 60 days, depending on the visa issued" },
      { label: "Processing Time", value: "About 5–10 working days" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Recent photograph with white background",
      "CNIC copy",
      "Hotel booking, or invitation from a host in Kyrgyzstan",
      "Return air ticket",
      "Bank statement",
      "Student's university letter and card (parents visiting a student)",
      POLIO,
    ],
    description: [
      "Two kinds of Pakistani visitor travel to Kyrgyzstan: tourists heading for the lakes and mountains, and parents visiting children who study in Bishkek. The documents differ, so tell us which you are.",
      "The e-visa is applied for online, but some applicants are asked for an invitation or directed to the embassy in Islamabad. Pakistanis who hold a residence permit from a Gulf country may have an easier route. We check your case before you pay the fee.",
    ],
    more: [
      {
        h2: "Where to Go in Kyrgyzstan",
        list: [
          "Ala-Archa National Park, about an hour from Bishkek",
          "Issyk-Kul, a vast mountain lake with summer resorts",
          "Song-Kol for yurt stays and horse riding from June to September",
        ],
      },
    ],
    guide: [
      {
        h2: "Visiting a Son or Daughter Studying in Bishkek",
        paragraphs: ["Attach the student's enrolment letter, student card and Kyrgyz visa or residence copy, together with an FRC that proves the relationship. These documents explain the purpose of the trip far better than a hotel booking does."],
      },
    ],
  },
  {
    slug: "uzbekistan-visa",
    name: "Uzbekistan",
    route: "embassy",
    // Most-searched phrase for this page.
    seoTitle: "Uzbekistan Visa from Pakistan 2027: Price & Telex",
    leadPhrase: "Uzbekistan visa from Pakistan",
    // Last block on the page. Slugs must exist in this file; the build stops if one does not.
    explore: {
      h2: "Explore Other Visa Destinations from Pakistan",
      agentLinks: ["Visa Consultant for Uzbekistan Visa in Islamabad", "Best Travel Agent for Uzbekistan Visa in Islamabad"],
      text: "Planning another trip? See the visa price, documents and processing time for these popular destinations.",
      slugs: ["tajikistan-visa", "azerbaijan-visa", "malaysia-visa", "thailand-visa", "singapore-visa", "kazakhstan", "kyrgyzstan-visa", "turkey-visa", "indonesia-visa", "vietnam-visa"],
    },
    // Personal details are removed from the image itself. Never publish an unredacted visa.
    sampleVisa: {
      h2: "Uzbekistan Visa Sample",
      image: "/img/visas/uzbekistan-tourist-visa-sample-os-travel.webp",
      thumb: "/img/visas/uzbekistan-tourist-visa-sample-os-travel-640.webp",
      alt: "Sample Uzbekistan 1-month tourist sticker visa issued in Islamabad, showing the FROM and UNTIL dates, one entry and a 30-day stay",
      caption: "A 1-month tourist visa: starts 15 January, expires 15 February, one entry, 30 days. Personal details are hidden. Tap to enlarge.",
      width: 640, height: 443,
    },
    updated: "2026-12-28",
    metaDescription: "Telex (invitation letter) and embassy fee included. Sticker visa in 14 working days.",
    facts: [
      { label: "Visa Type", value: "Sticker visa, tourist (single entry) or business" },
      { label: "Submission", value: "Embassy of Uzbekistan, Islamabad, with a telex (invitation) approved in Tashkent" },
      { label: "Visa Validity", value: "1-month visa (tourist or business): 1 month. 3-month business visa: 3 months. Counted from the start date on the visa" },
      { label: "Start Date", value: "You give us your travel date, and it is printed on the visa" },
      { label: "Duration Of Stay", value: "Up to 30 days on the tourist visa; 1 or 3 months on the business visa" },
      { label: "Processing Time", value: "14 working days, including the telex" },
      { label: "e-Visa", value: "Not available for Pakistani passports" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Telex (invitation letter) from Uzbekistan, which we arrange",
      "Completed visa form",
      "Recent photographs with white background",
      "CNIC copy",
      "Bank statement with account maintenance letter",
      "Employment letter or NTN",
      "Return air ticket and hotel bookings",
      "Your travel dates, including the exact start date",
    ],
    description: [
      "Yes, Pakistani citizens need a visa for Uzbekistan. It is a sticker visa issued by the Embassy of Uzbekistan in Islamabad. O.S Travel & Tours charges Rs 37,000 for the 1-month tourist visa. Business visas cost Rs 80,000 for 1 month and Rs 125,000 for 3 months. All three prices include the embassy visa fee, the telex (invitation letter) and our service charges. Processing takes 14 working days.",
      "The visa starts on a fixed date. You give us your travel date, we give it to the embassy, and that start date is printed on the visa. A 1-month visa is valid for 1 month from that date, and the 3-month business visa for 3 months, so decide your dates before you apply.",
      "Uzbekistan's e-visa is not available for Pakistani passport holders. Be careful with websites that offer Pakistanis an Uzbekistan e-visa.",
    ],
    whyUs: [
      "O.S Travel & Tours is a government-licensed (DTS ID-1878) and IATA-approved travel agency in Blue Area, Islamabad, with 10+ years of experience.",
      "We arrange the telex from Uzbekistan and prepare the embassy file together, so the dates and names match in both. We can also book your Tashkent flights and hotels.",
    ],
    more: [
      {
        h2: "How to Apply for an Uzbekistan Visa from Pakistan",
        ordered: [
          "Send your passport copy, documents and travel dates on WhatsApp (0333-5542877). Tell us the exact date you want the visa to start.",
          "We arrange the telex, which is the invitation approved in Tashkent.",
          "We prepare your file for the Embassy of Uzbekistan in Islamabad, with your start date on the application.",
          "The embassy places the sticker visa in your passport. Check your name, passport number and start date before you travel.",
        ],
        paragraphs: ["The process takes 14 working days, so apply at least a month before your flight. Clients in Lahore, Karachi, Peshawar, Rawalpindi and other cities can start on WhatsApp too."],
      },
      {
        // Source: the embassy's own pages, pakistan.mfa.uz/en/page/tourist-visa-fees and /visa-general-info
        h2: "Uzbekistan Telex (Invitation Letter): Can You Get It Yourself?",
        paragraphs: [
          "No, a tourist cannot apply for the telex alone. The Embassy of Uzbekistan in Islamabad asks for an invitation letter from a tourist company in Uzbekistan. A tour operator or travel agency applies for it to the Ministry of Foreign Affairs in Tashkent on your behalf.",
          "The telex is the Ministry's approval of that invitation. The Ministry sends it directly to the embassy, and the embassy issues the visa only after it arrives. People also call it an invitation letter, a letter of invitation (LOI) or visa support.",
          "Need a telex for Uzbekistan? O.S Travel & Tours arranges the telex and processes your visa together, for Rs 37,000 on the 1-month tourist visa. We do not provide the invitation for Uzbekistan on its own. You send your documents once, and we handle both the telex and the embassy file.",
          "Need a business visa for 1 month or 3 months? We can arrange the business telex for you too, and our prices include it along with the embassy fee and service charges: Rs 80,000 for 1 month and Rs 125,000 for 3 months. If you have a partner company in Uzbekistan, it can send the invitation. If you do not, we arrange it on your behalf.",
        ],
        compare: {
          head: ["Your trip", "Who invites you"],
          rows: [
            ["Tourism or ziyarat", "A tourist company in Uzbekistan"],
            ["Business, 1 or 3 months", "Your partner company in Uzbekistan, or we arrange it for you"],
            ["Visiting family or friends", "The relative or friend who lives there"],
          ],
        },
      },
      {
        h2: "Check These Points Before You Pay for a Telex",
        list: [
          "A telex is not a visa. You cannot travel on it; you still need the sticker in your passport.",
          "Ask what the price covers. Some quotes are for the invitation letter only, and the embassy fee comes on top. Our tourist and business prices cover both.",
          "Check that your name and passport number match your passport, and that the travel dates are right. A mistake in the telex can delay the visa.",
          "A PDF on WhatsApp is not enough. The approval has to reach the embassy from the Ministry.",
          "Do not buy a non-refundable ticket on the telex alone. The embassy can still refuse a visa.",
        ],
      },
      {
        h2: "Your Travel Date Is Printed on the Visa",
        paragraphs: [
          "The embassy needs your travel date when you apply. The sticker shows two dates: FROM (the day the visa starts) and UNTIL (the day it expires). You can enter only between them, and you must leave by the UNTIL date.",
          "Example of a 1-month tourist visa: FROM 15 January, UNTIL 15 February, number of entries 1, duration of stay 30 days. The issue date is printed separately and does not start your visa.",
          "The visa period counts from the start date, not from the day you land. If your 1-month visa starts on 1 March and you fly on 10 March, you have already used nine days. Keep your start date as close to your flight as possible, and tell us early if your plan changes.",
        ],
      },
      {
        h2: "Tourist or Business Visa: Which One Do You Need?",
        compare: {
          head: ["Visa", "Price", "Validity"],
          rows: [
            ["Tourist, 1 month", "Rs 37,000", "1 month"],
            ["Business, 1 month", "Rs 80,000", "1 month"],
            ["Business, 3 months", "Rs 125,000", "3 months"],
          ],
        },
        paragraphs: ["Choose the tourist visa for holidays, ziyarat and sightseeing, and a business visa for meetings and trade. Validity counts from the start date printed on the visa."],
      },
      {
        h2: "Registration After You Arrive",
        paragraphs: ["Visitors must be registered at the place where they stay, normally within three working days of arrival. Hotels do this for their guests. If you stay in a private home, ask your host to register you, and keep the registration slips until you leave the country."],
      },
      {
        h2: "Seven Days on the Silk Road",
        list: [
          "Tashkent, 2 nights: the Hazrati Imam complex and Chorsu bazaar",
          "Samarkand, 2 nights: the Registan, Shah-i-Zinda and Imam al-Bukhari's mausoleum",
          "Bukhara, 2 nights: the old city and the Naqshbandi shrine",
          "The Afrosiyob high-speed train links all three; seats sell out in spring and autumn",
        ],
        paragraphs: ["A direct flight from Pakistan to Tashkent takes only about two hours. Schedules change by season, so ask us for current dates and fares."],
      },
    ],
    guide: [
      {
        h2: "What Is a Telex for an Uzbekistan Visa?",
        paragraphs: ["A telex is an approval sent by the Ministry of Foreign Affairs in Tashkent to its embassy in Islamabad. It confirms that a company or host in Uzbekistan has invited you. The embassy issues the visa against it, so it is the first thing to arrange. A tourist cannot apply for it alone: a tour operator or travel agency does it."],
      },
    ],
  },
  // ── East & South Asia ─────────────────────────────────────────────────────
  {
    slug: "china-visa",
    name: "China",
    route: "embassy",
    metaDescription: "tourist (L) and business (M) visas, Canton Fair invitations, fingerprints, documents and processing in Pakistan.",
    facts: [
      { label: "Visa Type", value: "L (tourist), M (business), Q or S (family visit)" },
      { label: "Submission", value: "Chinese Visa Application Service Centre in Pakistan, with an online form and fingerprints" },
      { label: "Visa Validity", value: "Usually 3 months for a single entry" },
      { label: "Duration Of Stay", value: "Usually 30 days per entry, as granted" },
      { label: "Processing Time", value: "About 7–15 working days" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Online application form, printed and signed",
      "Photograph to the Chinese visa specification",
      "CNIC copy",
      "Invitation letter from the Chinese company or trade fair (M visa)",
      "Hotel bookings and return ticket (L visa)",
      "Bank statement with account maintenance letter",
      "Company letterhead, NTN and chamber of commerce certificate (business applicants)",
      POLIO,
    ],
    description: [
      "Many Pakistani travellers go to China for trade: suppliers in Guangzhou and Yiwu, factory visits in Shenzhen, and the Canton Fair each spring and autumn. They need an M visa with an invitation. Tourists apply for an L visa with hotel and flight bookings instead.",
      "Applications start with a detailed online form and finish at the visa application centre, where fingerprints are taken. The form asks for past employers, education and travel, and a gap or mismatch can send the file back. We complete it with you.",
    ],
    more: [
      {
        h2: "Canton Fair Visa From Pakistan",
        ordered: [
          "Register as an overseas buyer on the official Canton Fair website and download the invitation.",
          "Book a hotel in Guangzhou early, because prices rise sharply during the fair.",
          "Apply for the M visa four to six weeks before the phase you want to attend.",
          "Carry business cards and your buyer registration when you travel.",
        ],
      },
      {
        h2: "China With Hong Kong",
        paragraphs: ["A China visa does not cover Hong Kong. If your supplier trip includes Hong Kong, you need a separate Hong Kong visa, and going back into China afterwards uses a second entry. Ask for a double-entry China visa from the start."],
      },
    ],
    guide: [
      {
        h2: "Chinese Visa Categories Explained",
        table: [
          { label: "L", value: "Tourism" },
          { label: "M", value: "Trade and business visits" },
          { label: "Q1 / Q2", value: "Visiting relatives who are Chinese citizens or permanent residents" },
          { label: "S1 / S2", value: "Visiting family members who work or study in China" },
          { label: "G", value: "Transit" },
        ],
        paragraphs: ["We handle visit, tourist, family and business-visit categories only, not work (Z) or study (X) visas."],
      },
    ],
  },
  {
    slug: "philippine-visa",
    name: "Philippines",
    route: "evisa",
    metaDescription: "the new e-visa for Pakistan since December 2026. Who can apply, documents, embassy route, eTravel form and timing.",
    facts: [
      { label: "Visa Type", value: "Tourist e-Visa, or a sticker visa from the embassy" },
      { label: "Application", value: "Online at evisa.gov.ph for eligible residents of Pakistan; other purposes at the Embassy of the Philippines, Islamabad" },
      { label: "Duration Of Stay", value: "As granted; an e-Visa stay cannot be extended" },
      { label: "Processing Time", value: "Allow 10–15 working days" },
      { label: "Arrival Form", value: "eTravel, free, within 72 hours before arrival" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Recent photograph with white background",
      "Bank statement with account maintenance letter",
      "Return air ticket",
      "Hotel booking or host's invitation",
      "Certificate of employment, or business registration and NTN",
      "CNIC copy",
      POLIO,
    ],
    description: [
      "The Philippines has changed its visa process for Pakistan. The embassy in Islamabad opened the e-visa on a limited basis in October 2026 and put it fully into service on 1 December 2026. Eligible tourists can now apply online, and an approved visa is shown on your phone or on paper instead of being stuck in the passport.",
      "Not everyone qualifies automatically: the portal checks eligibility, and people travelling for work, study or another non-tourist reason still apply to the embassy for a sticker visa. An e-visa cannot be converted to another visa or extended after you arrive.",
    ],
    more: [
      {
        h2: "Island Planning in the Philippines",
        list: [
          "Palawan (El Nido and Coron) for lagoons and boat trips",
          "Boracay for an easy beach holiday",
          "Cebu and Bohol for waterfalls and the Chocolate Hills",
          "December to May is the dry season; typhoons are most likely from July to October",
        ],
      },
    ],
    guide: [
      {
        h2: "How the Philippines e-Visa Works for Pakistanis",
        ordered: [
          "Create an account on evisa.gov.ph and choose the temporary visitor category.",
          "Upload your passport, photo, financial and booking documents.",
          "Pay by bank transfer or at the embassy, as the system instructs.",
          "Download the approved e-visa.",
          "Fill in the eTravel form only after the visa is issued, within 72 hours before you land.",
        ],
      },
    ],
  },
  {
    slug: "sri-lanka-visa",
    name: "Sri Lanka",
    route: "evisa",
    metaDescription: "ETA online in 1–3 working days, 30-day stay, documents and Colombo travel tips for Pakistani families.",
    facts: [
      { label: "Visa Type", value: "ETA (Electronic Travel Authorisation), tourist or business" },
      { label: "Application", value: "Online on Sri Lanka's official ETA portal (eta.gov.lk)" },
      { label: "Duration Of Stay", value: "30 days, with extensions possible in Colombo" },
      { label: "Processing Time", value: "Usually 1–3 working days" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "CNIC scan",
      "Travel dates and first address in Sri Lanka",
      "Return air ticket",
      "Hotel booking",
      "Proof of funds for the stay",
      POLIO,
    ],
    description: [
      "Sri Lanka is one of the simplest holidays a Pakistani passport allows. The ETA is approved online, usually within three working days, and a direct flight to Colombo takes about four hours.",
      "The ETA fee has been changed several times, and SAARC nationals have often had a lower rate. We check the amount on the official portal on the day we apply, so you pay the right one.",
    ],
    more: [
      {
        h2: "A Week in Sri Lanka",
        list: [
          "Kandy and the hill-country train to Ella",
          "Sigiriya Rock and the Dambulla caves",
          "Galle Fort and the south-coast beaches, best from December to April",
          "Malé in the Maldives is about 90 minutes from Colombo if you want to combine the two",
        ],
      },
    ],
    guide: [
      {
        h2: "ETA Approved: What to Carry",
        paragraphs: ["Print the approval email. Airline staff in Pakistan look for it at check-in, and immigration in Colombo may ask for your return ticket and hotel booking. Make sure the passport number on the ETA matches the passport you travel on, especially if you renewed it recently."],
      },
    ],
  },
  {
    slug: "cambodia-visa",
    name: "Cambodia",
    route: "evisa",
    metaDescription: "e-visa for Siem Reap and Phnom Penh, 30-day stay, documents, e-Arrival card and official portal warning.",
    facts: [
      { label: "Visa Type", value: "Tourist e-Visa, single entry" },
      { label: "Application", value: "Online on Cambodia's official e-Visa portal; there is no Cambodian embassy in Pakistan" },
      { label: "Visa Validity", value: "3 months from issue" },
      { label: "Duration Of Stay", value: "Up to 30 days" },
      { label: "Processing Time", value: "Usually about 3–5 working days" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Colour scan of the passport bio-page",
      "Recent passport-size photo with white background",
      "CNIC copy, front and back",
      "Last 3-month bank statement",
      "Travel dates and entry point",
      "Return air ticket booking (we arrange it)",
      "Hotel booking (we arrange it)",
      POLIO,
    ],
    description: [
      "Cambodia has no embassy in Pakistan, so the online visa is the practical way in. It is quick, scanned documents are enough, and it covers the airports most tourists use. Our price includes the e-Visa fee and our service charges, and we arrange the return ticket and hotel bookings for your file.",
      "Few people fly from Pakistan for Cambodia alone. It works best as the second half of a Thailand or Vietnam trip, with three nights in Siem Reap for Angkor Wat.",
    ],
    more: [
      {
        h2: "Adding Cambodia to a Thailand or Vietnam Trip",
        paragraphs: ["Bangkok to Siem Reap is about an hour by air. Check the state of the Thailand–Cambodia land border before planning to cross by road, because crossings have been closed during border tensions. If you return to Vietnam afterwards, choose a multiple-entry Vietnam e-visa."],
      },
    ],
    guide: [
      {
        h2: "Avoid Fake Cambodia Visa Websites",
        list: [
          "The official portal ends in .gov.kh. Anything else is a private reseller.",
          "Resellers often charge several times the government fee.",
          "Check that the e-visa is valid for the entry point you will actually use.",
          "Air passengers also complete Cambodia's free e-Arrival form shortly before landing.",
        ],
      },
    ],
  },
  {
    slug: "turkey-visa",
    name: "Turkey",
    route: "embassy",
    metaDescription: "sticker visa file and conditional e-visa. Bank statement, documents, visa centre appointment and timing from Pakistan.",
    facts: [
      { label: "Visa Type", value: "Sticker tourist visa, or a conditional e-Visa" },
      { label: "Submission", value: "Türkiye's appointed visa application centre in Pakistan" },
      { label: "Duration Of Stay", value: "Usually up to 30 days on a single entry" },
      { label: "Processing Time", value: "Usually 10–18 working days" },
      { label: "e-Visa", value: "Usually only if you hold a valid US, UK, Irish or Schengen visa or residence permit" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Completed application form and photographs",
      "CNIC copy and FRC (families: MRC as well)",
      "Bank statement (last 6 months) with account maintenance letter",
      "Employment letter and salary slips, or NTN, tax returns and chamber certificate",
      "Return flight reservation",
      "Hotel bookings for every night",
      "Travel insurance",
      "Cover letter with a day-by-day plan",
      POLIO,
    ],
    description: [
      "There are two ways to get a Turkey visa on a Pakistani passport. Most people apply for a sticker visa through the visa application centre. If you already hold a valid visa or residence permit from the US, UK, Ireland or a Schengen country, you can usually skip that and get an e-visa online.",
      "The sticker visa is judged on paperwork. Regular income, a six-month statement that supports it, and bookings with no missing nights matter most. We prepare the file, check it against the current checklist and book the appointment.",
    ],
    more: [
      {
        h2: "Sticker Visa or e-Visa for Turkey?",
        compare: {
          head: ["", "Sticker visa", "Conditional e-visa"],
          rows: [
            ["Who can apply", "Any Pakistani passport holder", "Holders of a valid US, UK, Irish or Schengen visa or residence permit"],
            ["Where", "Visa application centre", "Türkiye's official e-visa website"],
            ["Time", "Usually 10–18 working days", "Usually the same day"],
            ["Main risk", "Weak finances, gaps in bookings", "The supporting visa expires before you arrive"],
          ],
        },
      },
      {
        h2: "Istanbul, Cappadocia and Antalya",
        paragraphs: ["Seven nights are enough for Istanbul and Cappadocia; add three for Antalya. Include the domestic flights or buses in your plan, so the hotel nights and the route between cities add up."],
      },
    ],
    guide: [
      {
        h2: "Documents That Decide a Turkey Visa",
        paragraphs: ["Three documents carry most of the weight: the bank statement, the proof of income behind it and the itinerary. If a relative is paying, add their statement, a sponsorship letter and an FRC. If you are travelling as a family, apply together so the bookings and finances are read as one file."],
      },
    ],
  },
  {
    slug: "hongkong-visa",
    name: "Hong Kong",
    route: "evisa",
    metaDescription: "visit visa from the Immigration Department: sponsor, documents, 4–6 week timing and why a China visa doesn't cover it.",
    facts: [
      { label: "Visa Type", value: "Visit visa, issued electronically" },
      { label: "Application", value: "Directly to the Hong Kong Immigration Department, online or by post, usually with a local sponsor" },
      { label: "Visa Validity", value: "Usually 3 months" },
      { label: "Duration Of Stay", value: "As granted, often up to 14 days" },
      { label: "Processing Time", value: "Usually 4–6 weeks" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Completed visit visa form",
      "Recent photograph",
      "CNIC copy",
      "Bank statement with account maintenance letter",
      "Employment letter, or business registration, NTN and tax returns",
      "Sponsor's letter and ID or company documents from Hong Kong",
      "Return ticket and hotel booking",
      POLIO,
    ],
    description: [
      "Hong Kong decides its own visas, and the application goes to its Immigration Department instead of an embassy in Islamabad. A sponsor in Hong Kong, such as a company, a trade-fair host or a relative, makes the case much stronger.",
      "Allow four to six weeks. Business visitors often come for the electronics and jewellery fairs, and the usual mistake is to book the stand or the hotel first and apply too late.",
    ],
    more: [
      {
        h2: "Hong Kong for Business and Leisure",
        list: [
          "Major trade fairs run in spring and autumn, close to Canton Fair dates",
          "Victoria Peak, Lantau and Disneyland fill three to four days",
          "Kowloon Mosque in Tsim Sha Tsui has halal restaurants nearby",
          "Ordinary Pakistani passports need a visa even for an airport transit",
        ],
      },
    ],
    guide: [
      {
        h2: "Who Can Sponsor a Hong Kong Visa?",
        paragraphs: ["A resident of Hong Kong or a company registered there can act as sponsor. They provide ID or registration papers and a letter that explains how they know you, why you are visiting and who pays. If you have no sponsor, tell us your purpose and we will say honestly whether the application is realistic."],
      },
    ],
  },
];
