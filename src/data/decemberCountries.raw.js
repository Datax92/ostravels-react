// Seven destinations added 22 December 2026. Same shape as visaCountries.raw.js.
// We could not confirm current government fees for these, so none is quoted;
// the pages link the official source. O.S prices are "on request".
const NON_REFUNDABLE = "In case of visa refusal / rejection, embassy fee and service charges are not refundable";
const terms = { label: "Terms and Conditions", value: NON_REFUNDABLE };
const POLIO = "Polio vaccination certificate (checked when leaving Pakistan)";
const PASSPORT = "Passport valid for at least 6 months, with blank pages";
const FILE = [
  PASSPORT,
  "Application form and recent photographs",
  "CNIC copy",
  "Bank statement (last 6 months) with account maintenance letter",
  "Employment letter, or business registration and NTN",
  "Hotel booking or host's invitation",
  "Return flight reservation",
  "Travel insurance",
  POLIO,
];

export const decemberCountriesRaw = [
  {
    slug: "kuwait-visa",
    name: "Kuwait",
    route: "sponsor",
    metaDescription: "family and business visit visas through a sponsor in Kuwait: who can sponsor, documents, timing and the e-visa question.",
    officialSite: { label: "Kuwait Ministry of Interior — Visa Portal", url: "https://kuwaitvisa.moi.gov.kw" },
    facts: [
      { label: "Visa Type", value: "Family visit or business visit visa" },
      { label: "Application", value: "Requested in Kuwait by a resident relative or a company, through the Ministry of Interior" },
      { label: "Duration Of Stay", value: "Usually up to 30 days; family visits can be longer" },
      { label: "Processing Time", value: "About 5–15 working days" },
      { label: "Tourist e-Visa", value: "Reported not to accept Pakistani passports" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Recent photograph",
      "CNIC copy",
      "Sponsor's Kuwait civil ID",
      "Sponsor's salary certificate or company licence",
      "FRC or marriage certificate that proves the relationship",
      "Return air ticket",
      POLIO,
    ],
    description: [
      "A visit to Kuwait starts in Kuwait. A relative or a company there asks the Ministry of Interior for your visa, and it is sent to you once approved. We know of no tourist visa that a Pakistani can simply buy from an agent.",
      "Rules on the sponsor's salary and on which relatives qualify change often. Send us the sponsor's civil ID and salary certificate first, and we can tell you whether the request looks possible before anyone pays a fee.",
    ],
    steps: [
      "Send us your sponsor's civil ID and salary certificate, or the company licence, with your passport copy.",
      "We check whether the relationship and the sponsor look eligible and list what is missing.",
      "Your sponsor submits the request to the Ministry of Interior in Kuwait and pays the government fee there.",
      "Once the visa is issued, we check it, book your flight and insurance, and brief you for arrival.",
    ],
    included: [
      "Eligibility check of your sponsor's documents before anyone pays",
      "A document list for you and for the sponsor in Kuwait",
      "Return flight and travel insurance",
      "A check of the issued visa before you travel",
    ],
    more: [{
      h2: "Who Can Sponsor a Kuwait Visit?",
      table: [
        { label: "Husband or wife, parents, children", value: "The usual family visit, if the sponsor meets the current rules" },
        { label: "Brothers, sisters and other relatives", value: "Depends on the rule in force; ask before you apply" },
        { label: "A company in Kuwait", value: "Business visit with an invitation and the company licence" },
      ],
    }],
    guide: [{
      h2: "Warning Signs in a Kuwait Visa Offer",
      list: [
        "A 'tourist visa' with no named sponsor",
        "A visit visa sold as a job; working on it is illegal",
        "A visa that cannot be checked on the ministry's website",
      ],
    }],
  },
  {
    slug: "brunei-visa",
    name: "Brunei",
    route: "embassy",
    metaDescription: "visit visa from the Brunei High Commission in Islamabad: documents, stay, timing and trips with Malaysian Borneo.",
    officialSite: { label: "Brunei Ministry of Foreign Affairs", url: "https://www.mofa.gov.bn" },
    facts: [
      { label: "Visa Type", value: "Visit visa: tourist, family or business" },
      { label: "Submission", value: "High Commission of Brunei Darussalam, Islamabad" },
      { label: "Duration Of Stay", value: "As granted, often up to 14 days" },
      { label: "Processing Time", value: "About 5–15 working days" },
      terms,
    ],
    requirements: FILE,
    description: [
      "Brunei is a small, quiet Muslim sultanate on the island of Borneo. Visitors come for the Omar Ali Saifuddien Mosque, the Kampong Ayer water village and large areas of rainforest, usually for two or three nights.",
      "Pakistani passport holders apply at the High Commission in Islamabad before travel. Few tourists do, so a clear plan and a letter that explains why you chose Brunei are worth the effort.",
    ],
    more: [{
      h2: "Combining Brunei With Malaysia",
      paragraphs: ["Most visitors fly in from Kuala Lumpur or Kota Kinabalu. If you leave Malaysia for Brunei and go back, you enter Malaysia twice, so check that your Malaysian visa allows it. The road between Sabah, Sarawak and Brunei crosses borders several times in one day."],
    }],
    guide: [{
      h2: "Customs and Local Rules in Brunei",
      list: [
        "Alcohol is not sold in the country.",
        "Shops, restaurants and sights close during Friday prayers.",
        "Dress modestly, especially at the main mosques.",
        "The Brunei dollar has the same value as the Singapore dollar, and both are accepted.",
      ],
    }],
  },
  {
    slug: "turkmenistan-visa",
    name: "Turkmenistan",
    route: "embassy",
    metaDescription: "Letter of Invitation, licensed tour operator and embassy steps for Ashgabat and the Darvaza gas crater, with timing.",
    officialSite: { label: "Turkmenistan Ministry of Foreign Affairs", url: "https://www.mfa.gov.tm" },
    facts: [
      { label: "Visa Type", value: "Tourist visa with a Letter of Invitation (LOI)" },
      { label: "Submission", value: "Embassy of Turkmenistan, Islamabad, after a licensed Turkmen operator gets the invitation" },
      { label: "Duration Of Stay", value: "As stated on the invitation" },
      { label: "Processing Time", value: "About 3–6 weeks, mostly for the invitation" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Letter of Invitation from a licensed Turkmen tour operator",
      "Colour passport scan and photographs",
      "Application form",
      "CNIC copy",
      "Employment or business letter",
      "Confirmed tour programme",
      "Return or onward ticket",
      POLIO,
    ],
    description: [
      "Turkmenistan is among the hardest visas in Central Asia. Tourists need a Letter of Invitation, and a licensed local operator requests it as part of an organised tour.",
      "So the tour comes first and the visa second. Budget for a guide, a vehicle and hotels for the whole stay, and send your documents at least two months before travel.",
    ],
    more: [{
      h2: "Places That Justify the Effort",
      list: [
        "The Darvaza gas crater, which has burned in the desert for decades",
        "Ancient Merv, once one of the great cities of the Islamic world",
        "Ashgabat, a capital built largely of white marble",
        "Köneürgench, near the border with Khiva in Uzbekistan",
      ],
    }],
    guide: [{
      h2: "Can Your Invitation Be Refused?",
      paragraphs: ["Yes, and often no reason is given. Pay the operator only a deposit until the invitation arrives, ask what is returned if it is refused, and do not buy flights before then. Travellers crossing from Uzbekistan by land should have the border post written into the programme."],
    }],
  },
  // ── Balkans & Eastern Europe ──────────────────────────────────────────────
  {
    slug: "bosnia-and-herzegovina-visa",
    name: "Bosnia and Herzegovina",
    route: "embassy",
    metaDescription: "Sarajevo and Mostar: visa file, entry with a multiple-entry Schengen or US visa, documents and timing.",
    officialSite: { label: "Bosnia and Herzegovina Ministry of Foreign Affairs", url: "https://www.mvp.gov.ba" },
    facts: [
      { label: "Visa Type", value: "Short-stay visa (Type C), or entry with a qualifying visa" },
      { label: "Submission", value: "The Bosnian embassy responsible for Pakistan" },
      { label: "Duration Of Stay", value: "Up to 30 days per visit with a qualifying visa; otherwise as granted" },
      { label: "Processing Time", value: "About 10–20 working days" },
      { label: "With Another Visa", value: "Holders of a valid multiple-entry Schengen or US visa can generally enter without a Bosnian visa" },
      terms,
    ],
    requirements: [
      ...FILE.slice(0, 5),
      "Certified invitation letter from the host, or a paid hotel or tour arrangement",
      ...FILE.slice(6),
    ],
    description: [
      "Sarajevo's old bazaar, its Ottoman mosques and the bridge at Mostar make Bosnia feel familiar to Pakistani visitors. Halal food is normal there, and prices are far lower than in western Europe.",
      "If you already hold a valid multiple-entry Schengen or US visa, you can generally visit without a separate visa. Everyone else needs a short-stay visa, supported by an invitation or a proper hotel or tour booking.",
    ],
    more: [{
      h2: "Add Bosnia to a Croatia Trip",
      paragraphs: ["Mostar is two to three hours by road from Dubrovnik or Split. Bosnia is outside Schengen, so you leave the Schengen area when you drive in, and you need a multiple-entry visa to return to Croatia. With a single-entry visa you could not go back."],
    }],
    guide: [{
      h2: "Four Days in Bosnia",
      list: [
        "Sarajevo, 2 nights: Baščaršija, the Gazi Husrev-beg Mosque and the Tunnel Museum",
        "Travnik and the Jajce waterfall as a day trip",
        "Mostar, 1 night, with Blagaj and Počitelj nearby",
        "The Srebrenica memorial, for visitors who want to understand the war",
      ],
    }],
  },
  {
    slug: "montenegro-visa",
    name: "Montenegro",
    route: "embassy",
    metaDescription: "Kotor and Budva: when a Schengen, UK or US visa is enough, embassy route, documents and timing.",
    officialSite: { label: "Government of Montenegro", url: "https://www.gov.me/en" },
    facts: [
      { label: "Visa Type", value: "Short-stay visa (Type C), or entry with a qualifying visa" },
      { label: "Submission", value: "The embassy that represents Montenegro for Pakistan" },
      { label: "Duration Of Stay", value: "Up to 30 days with a qualifying visa; otherwise as granted" },
      { label: "Processing Time", value: "About 10–20 working days" },
      { label: "With Another Visa", value: "Holders of a valid Schengen, UK or US visa can usually enter without a Montenegrin visa" },
      terms,
    ],
    requirements: FILE,
    description: [
      "Montenegro packs mountains, medieval towns and Adriatic beaches into a very small country. The Bay of Kotor is the sight everyone comes for.",
      "A separate Montenegrin visa is slow to arrange from Pakistan. It is most practical as an extra stop on a trip for which you already have a Schengen, UK or US visa.",
    ],
    more: [{
      h2: "Before You Rely on Your Schengen Visa",
      list: [
        "It must still be valid on the day you leave Montenegro.",
        "Ask for multiple entries if you will go back into Croatia.",
        "Days in Montenegro do not count towards your 90 Schengen days.",
        "Carry a printout of the government's rule, because check-in staff may not know it.",
      ],
    }],
    guide: [{
      h2: "Best Time and Route",
      paragraphs: ["May, June and September are warm without the August crowds. Land in Dubrovnik, Podgorica or Tivat, stay in Kotor or Budva and keep one day for Durmitor or Lake Skadar. Montenegro uses the euro."],
    }],
  },
  {
    slug: "north-macedonia-visa",
    name: "North Macedonia",
    route: "embassy",
    metaDescription: "Skopje and Lake Ohrid: entry with a multiple-entry Schengen, UK or US visa, embassy route and documents.",
    officialSite: { label: "North Macedonia Ministry of Foreign Affairs", url: "https://mfa.gov.mk" },
    facts: [
      { label: "Visa Type", value: "Short-stay visa (Type C), or entry with a qualifying visa" },
      { label: "Submission", value: "The embassy that represents North Macedonia for Pakistan" },
      { label: "Duration Of Stay", value: "Up to 15 days per visit with a qualifying visa; otherwise as granted" },
      { label: "Processing Time", value: "About 10–20 working days" },
      { label: "With Another Visa", value: "Holders of a valid multiple-entry Schengen, UK or US visa can usually enter without a separate visa" },
      terms,
    ],
    requirements: FILE,
    description: [
      "Lake Ohrid is one of the oldest lakes in Europe, and the town beside it costs a fraction of an Italian or Swiss lake resort. In Skopje, the Old Bazaar still has its Ottoman mosques and inns.",
      "Travellers with a multiple-entry Schengen, UK or US visa can usually visit for up to 15 days. Without one, you apply through the embassy that covers Pakistan, so allow extra time.",
    ],
    more: [{
      h2: "A Balkan Loop on One Visa",
      paragraphs: ["Tirana, Ohrid, Skopje and Sofia make an easy week by road. Albania and North Macedonia both accept certain valid visas, and Bulgaria is in Schengen. You leave and re-enter the Schengen area on this route, so a single-entry visa will not work."],
    }],
    guide: [{
      h2: "Practical Points for Pakistanis",
      list: [
        "The currency is the Macedonian denar; carry some cash for small towns.",
        "Halal food is easy to find in Skopje's Old Bazaar and in Tetovo.",
        "June to September is best for the lake; winters are cold.",
        "Foreign guests are registered. Hotels do this; in a private home, ask the host.",
      ],
    }],
  },
  {
    slug: "belarus-visa",
    name: "Belarus",
    route: "embassy",
    metaDescription: "Minsk visit visa from the embassy in Islamabad: invitation, medical insurance, documents and family visits to students.",
    officialSite: { label: "Embassy of Belarus in Pakistan", url: "https://pakistan.mfa.gov.by" },
    facts: [
      { label: "Visa Type", value: "Short-stay visa: tourist, guest or business" },
      { label: "Submission", value: "Embassy of Belarus, Islamabad" },
      { label: "Duration Of Stay", value: "Up to 30 days, as granted" },
      { label: "Processing Time", value: "About 5–15 working days" },
      { label: "Insurance", value: "Medical insurance valid in Belarus is required" },
      terms,
    ],
    requirements: [
      PASSPORT,
      "Application form and photograph",
      "CNIC copy",
      "Invitation, or a tourist voucher from a Belarusian company",
      "Medical insurance valid in Belarus",
      "Bank statement with account maintenance letter",
      "Employment letter or NTN",
      "Student's university letter, for parents who visit",
      "Return flight booking",
      POLIO,
    ],
    description: [
      "Pakistanis travel to Belarus mainly to see children at university in Minsk, or on business. The embassy in Islamabad handles visit visas directly.",
      "Plan the route with care. Most airlines from western Europe do not fly to Minsk, so travellers usually connect through a city such as Istanbul or Dubai, and land borders with the European Union can close at short notice.",
    ],
    more: [{
      h2: "Parents Visiting a Student in Minsk",
      paragraphs: ["Include the university's letter, a copy of the student's residence permit, an FRC and a simple plan of the visit. If the student arranges the accommodation, give the address and the landlord's details."],
    }],
    guide: [{
      h2: "Know Before You Go to Belarus",
      list: [
        "Some governments advise against travel to Belarus; read current advice first.",
        "International bank cards may not work, so carry cash.",
        "Longer stays must be registered; hotels do this for guests.",
        "A Belarus visa does not allow you to enter Poland, Lithuania or Latvia.",
      ],
    }],
  },
];
