// ============================================================================
// Hub, service and city pages (/{slug}/). Each page answers a distinct search
// intent that the country pages don't:
//   hub     → "which countries…" lists built from the live country data
//   service → a service O.S Travel & Tours sells (Umrah, hotels, appointments…)
//   city    → how clients in a given city use our Islamabad office remotely,
//             with that city's own visa centres, consulates and travel routes
// Rendered by src/pages/ArticlePage.jsx and scripts/prerender.js from the same
// objects, so crawlers and users see identical content.
// ============================================================================

import { site } from "./site.js";
import { formatPrice, PRICES_UPDATED } from "./pricing.js";
import { countryDirectory, guidePath, consultantPath } from "./countryDirectory.js";
import { routeOf, ROUTE_LABEL, byKeys, byRoute } from "./countryRoutes.js";
import { pilgrimagePages } from "./pilgrimage.js";
import { umrahPackagePages } from "./umrahPages.js";
import { asiaExtraPages } from "./asiaExtras.js";
import { rejectionPages } from "./rejectionGuide.js";
import { rejectionPagesUrdu } from "./rejectionGuideUrdu.js";
import { umrahPagesUrdu } from "./umrahUrdu.js";

const YEAR = PRICES_UPDATED.split(" ")[1];
const WA = site.phones[1];
const IMG = "https://ostravels.com/img/og-cover.jpg";

const fact = (entry, re) => {
  const f = entry.data.facts.find((x) => re.test(x.label) && x.value);
  return f ? f.value.replace(/\{\s*(.*?)\s*\}/g, "($1)").replace(/^:\s*/, "").trim() : null;
};
const priceOf = (e) => {
  const p = e.data.priceEntry;
  return p ? `${p.options ? "from " : ""}${formatPrice(p.price, p.currency)}` : "price on request";
};
const short = (s, n = 60) => (s && s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

// One linked line per country: route · stay · O.S price
function countryLinks(entries, { withAgency = false } = {}) {
  return entries.map((e) => {
    const stay = fact(e, /duration of stay|stay allowed/i);
    return {
      label: `${e.name} visa for Pakistani citizens`,
      path: guidePath(e.key),
      note: [ROUTE_LABEL[routeOf(e)], stay && `stay ${short(stay, 40)}`, `O.S ${priceOf(e)}`].filter(Boolean).join(" · "),
      extra: withAgency ? { label: `${e.name} visa consultant`, path: consultantPath(e.key) } : null,
    };
  });
}

const contactPara = `Talk to our visa desk on WhatsApp ${WA}, call ${site.phones[0]}, or visit us at ${site.address}. We are licensed by the Department of Tourist Services (DTS), Government of Pakistan.`;
const workNote = "O.S Travel & Tours handles visit, tourist, family and business-visit visas only — we do not arrange work visas, work permits or job offers for any country.";

// ═══════════════════════════════ HUBS ═══════════════════════════════
function hubs() {
  // Kuwait needs a personal or company sponsor, so it is not an e-visa for tourists.
  const evisa = byRoute("evisa", "sponsor").filter((e) => e.key !== "kuwait");
  const voa = byRoute("voa", "visafree");
  const gulf = byKeys(["dubai-uae", "saudi-arabia", "qatar", "oman", "bahrain", "kuwait"]);
  const central = byKeys(["uzbekistan", "kazakhstan", "kyrgyzstan", "tajikistan", "turkmenistan", "azerbaijan", "georgia"]);
  const asia = byKeys(["malaysia", "thailand", "singapore", "indonesia", "vietnam", "cambodia", "philippines", "china", "hong-kong", "japan", "south-korea", "sri-lanka", "nepal", "bangladesh", "maldives", "bhutan", "brunei"]);
  const africa = byKeys(["kenya", "uganda", "tanzania", "rwanda", "ethiopia", "zambia", "zimbabwe", "south-africa", "seychelles", "egypt", "morocco", "tunisia"]);
  const europeNon = byKeys(["uk", "ireland", "cyprus", "turkey", "georgia", "serbia", "albania", "bosnia-and-herzegovina", "montenegro", "north-macedonia", "belarus", "russia"]);
  const western = byKeys(["usa", "canada", "australia", "new-zealand", "mexico", "brazil"]);
  const schengen = countryDirectory.filter((e) => e.category === "schengen");
  const honeymoon = byKeys(["maldives", "seychelles", "indonesia", "thailand", "malaysia", "turkey", "georgia", "azerbaijan", "sri-lanka", "switzerland", "greece", "bhutan"]);
  const cheapest = byKeys(["sri-lanka", "azerbaijan", "vietnam", "cambodia", "thailand", "malaysia", "nepal", "kyrgyzstan", "uzbekistan", "georgia", "egypt", "maldives"]);
  const easiest = [...byRoute("voa", "visafree"), ...byKeys(["sri-lanka", "azerbaijan", "cambodia", "vietnam", "kenya", "ethiopia", "uganda", "tanzania", "malaysia", "thailand", "georgia", "qatar", "bahrain"])];

  const consultLinks = (entries) => entries.map((e) => {
    const r = routeOf(e);
    const visit = r === "embassy" || r === "schengen";
    return {
      label: `${e.name} ${visit ? "visit visa" : "visa"} consultant in Islamabad`,
      path: consultantPath(e.key),
      note: `${ROUTE_LABEL[r]} · O.S ${priceOf(e)}`,
    };
  });
  const inGroups = new Set([...asia, ...central, ...gulf, ...europeNon, ...western, ...africa, ...schengen].map((e) => e.key));
  const middleEast = [...gulf, ...countryDirectory.filter((e) => !inGroups.has(e.key))];

  return [
    {
      slug: "visa-consultant-in-islamabad",
      kind: "hub",
      title: `Visa Consultant in Islamabad — ${countryDirectory.length} Countries`,
      h1: "Visa Consultant in Islamabad for Every Country",
      metaDescription: `Find a visa consultant in Islamabad for ${countryDirectory.length} countries — Malaysia, Thailand, UK, Schengen & more. Free profile check at our Blue Area office or on WhatsApp.`,
      intro: [
        `O.S Travel & Tours runs a visa consultancy desk in Blue Area, Islamabad for Pakistani travellers. Pick your destination below to see what our consultant reviews for that country, which visa fits your trip, the usual refusal reasons and a realistic timeline.`,
        `We focus on Asian destinations — Malaysia, Thailand, Singapore, Indonesia, Vietnam and the rest of the region — and also advise on UK, Schengen, USA, Canada and Australia visit visas. ${workNote}`,
      ],
      sections: [
        { h2: "Asia Visa Consultants", links: consultLinks(asia) },
        { h2: "Central Asia & Caucasus Visa Consultants", links: consultLinks(central) },
        { h2: "Gulf & Middle East Visa Consultants", links: consultLinks(middleEast) },
        { h2: "UK & Non-Schengen Europe Visit Visa Consultants", links: consultLinks(europeNon) },
        { h2: "Schengen Visit Visa Consultants", links: consultLinks(schengen) },
        { h2: "USA, Canada & Australia Visit Visa Consultants", links: consultLinks(western) },
        { h2: "Africa Visa Consultants", links: consultLinks(africa) },
        {
          h2: "How a Visa Consultation Works",
          ordered: [
            "Message us on WhatsApp or walk into our Blue Area office with your passport and travel plan.",
            "The consultant assesses your profile and tells you honestly whether to apply now or strengthen the file first.",
            "If you go ahead, we prepare the file, book appointments and submit — you pay the service charge only at this stage.",
            "We track the application and update you on WhatsApp until the decision.",
          ],
        },
      ],
      faqs: [
        { question: "Which is the best visa consultant in Islamabad?", answer: `Choose a DTS-licensed agency with a physical office, written prices and no "guaranteed visa" promises. O.S Travel & Tours meets all three and has ${site.stats[0].value} years of experience. ${contactPara}` },
        { question: "Is the first visa consultation free?", answer: "Yes. The first assessment on WhatsApp or at our office costs nothing; you pay only if you decide to apply through us." },
        { question: "Do you have visa consultants outside Islamabad?", answer: "Our only office is in Blue Area, Islamabad. Clients in other cities consult on WhatsApp or video call." },
      ],
    },
    {
      slug: "e-visa-countries-for-pakistani",
      kind: "hub",
      title: `E-Visa Countries for Pakistani Passport ${YEAR} — Full List`,
      h1: `E-Visa & ETA Countries for Pakistani Passport Holders (${YEAR})`,
      metaDescription: `Every country that gives Pakistanis an e-visa or ETA in ${YEAR}: ${evisa.length} destinations with stay, official portal and O.S price. Apply online — no embassy visit.`,
      intro: [
        `These ${evisa.length} countries let Pakistani passport holders apply online — no embassy queue and no posting your passport. You upload scanned documents, pay the government fee by card and receive the visa or travel authorisation as a PDF.`,
        "The list below is built from the same data as our country pages, so the route, stay and price shown here always match the country page you click through to.",
      ],
      sections: [
        { h2: `E-Visa Countries for Pakistanis — ${YEAR} List`, links: countryLinks(evisa) },
        {
          h2: "How an E-Visa Application Works",
          ordered: [
            "Check eligibility — some e-visas depend on holding another visa (Türkiye, Oman) or a sponsor (UAE).",
            "Prepare scans: passport bio-page, photo to the portal's specification, CNIC, hotel booking and return ticket.",
            "Apply on the official government portal only — look-alike sites charge 3–5× the real fee.",
            "Pay by an international-enabled debit or credit card.",
            "Print the approved e-visa and carry it with your passport; airlines check it at check-in.",
          ],
        },
        {
          h2: "E-Visa vs Sticker Visa — What's the Difference?",
          compare: {
            head: ["", "E-visa / ETA", "Sticker (embassy) visa"],
            rows: [
              ["Where you apply", "Official online portal", "Embassy, consulate or visa centre"],
              ["Passport submission", "Not needed", "Usually required"],
              ["Typical time", "1–10 working days", "1–6 weeks"],
              ["Biometrics / interview", "Rare", "Common"],
              ["Refusal risk", "Lower when documents are complete", "Depends on full file assessment"],
            ],
          },
        },
        {
          h2: "Common E-Visa Mistakes Pakistanis Make",
          list: [
            "Name entered differently from the passport (spelling, order of surname / given name).",
            "Photo with a coloured background, glasses or a cropped face — the portal rejects it automatically.",
            "Applying on a copycat website instead of the government portal.",
            "Card not enabled for international payments, so the fee fails and the application expires.",
            "Booking non-refundable flights before the e-visa is approved.",
          ],
        },
      ],
      faqs: [
        { question: "Which countries give Pakistanis an e-visa?", answer: `${evisa.map((e) => e.name).join(", ")}. Rules change, so check the country page before you book.` },
        { question: "Can I apply for an e-visa myself?", answer: "Yes, on the official portal. We apply on your behalf when you want the documents checked first, need the hotel and flight reservations prepared, or don't have an international payment card." },
        { question: "Is an e-visa enough to enter the country?", answer: "An e-visa permits travel, but immigration can still ask for your return ticket, hotel booking and funds. Carry printed copies." },
      ],
    },
    {
      slug: "visa-on-arrival-countries-for-pakistani",
      kind: "hub",
      title: `Visa on Arrival Countries for Pakistani Passport ${YEAR}`,
      h1: `Visa on Arrival Countries for Pakistanis (${YEAR})`,
      metaDescription: `Which countries give Pakistanis a visa on arrival in ${YEAR}? Maldives, Nepal, Rwanda, Seychelles — what immigration checks, plus the fastest e-visa alternatives.`,
      intro: [
        "Very few countries issue a genuine visa on arrival to Pakistani passport holders, and many lists online are out of date. The destinations below are the ones where Pakistanis can currently arrive without applying in advance — provided they carry the documents immigration checks at the airport.",
        "If your destination is not here, an e-visa is usually the next-fastest option; see our e-visa list.",
      ],
      sections: [
        { h2: "Visa on Arrival & Visa-Free Destinations for Pakistanis", links: countryLinks(voa) },
        {
          h2: "What Immigration Checks on Arrival",
          list: [
            "Passport validity (6 months recommended) and a blank page for the entry stamp.",
            "Confirmed hotel or resort booking for the whole stay.",
            "Return or onward air ticket.",
            "Enough money for the trip — card plus some cash in US dollars.",
            "Pre-arrival registration where required (IMUGA for the Maldives, Travel Authorisation for Seychelles).",
            "Polio vaccination certificate, which Pakistan requires for every outbound traveller.",
          ],
        },
        {
          h2: "Why Airlines Still Check Your Documents",
          paragraphs: [
            "Airlines are fined when a passenger is refused entry, so check-in staff in Islamabad, Lahore and Karachi ask for the same hotel booking and return ticket that immigration will. Travellers without them can be offloaded even when the destination offers a visa on arrival.",
          ],
        },
        { h2: "Fastest Alternatives: E-Visa Countries", links: countryLinks(byKeys(["sri-lanka", "azerbaijan", "cambodia", "kenya", "georgia", "qatar"])) },
        {
          h2: "Further Reading",
          links: [
            { label: "Visa-free countries for the Pakistani passport", path: "/blog/visa-free-countries-pakistani-passport/" },
            { label: "Visa price list for Pakistanis", path: "/blog/visa-price-list-pakistan-2026/" },
          ],
        },
      ],
      faqs: [
        { question: "Does Dubai give Pakistanis a visa on arrival?", answer: "No. Pakistani passport holders need a UAE visa issued before travel, through a UAE sponsor such as a licensed travel agency or airline." },
        { question: "Is the Maldives visa free for Pakistanis?", answer: "The Maldives gives a free 30-day visa on arrival to all nationalities, including Pakistanis, when you have a confirmed resort booking, return ticket and the IMUGA declaration." },
        { question: "Do I need to book hotels for a visa on arrival?", answer: "Yes. A confirmed booking for the whole stay is the document most often checked at arrival." },
      ],
    },
    {
      slug: "countries-visa-free-with-us-uk-schengen-visa",
      kind: "hub",
      title: "Countries Pakistanis Can Visit with a US, UK or Schengen Visa",
      h1: "Countries You Can Visit with a Valid US, UK or Schengen Visa (Pakistani Passport)",
      metaDescription: "Hold a valid US, UK or Schengen visa? These countries let Pakistanis enter visa-free or apply faster: Georgia, Serbia, Albania, Mexico, Türkiye, Oman, Cyprus & more.",
      intro: [
        "A valid US, UK or Schengen visa is worth more than the trip it was issued for. Several countries let Pakistani passport holders who already hold one enter without a separate visa, or grant an easier e-visa.",
        "Conditions differ — some require a multiple-entry visa that has already been used, others accept residence permits only. Always check the country page and the official source before you fly.",
      ],
      sections: [
        {
          h2: "Countries and Their Conditions",
          table: [
            { label: "Georgia", value: "Visa-free up to 90 days in 180 with a valid US, UK, Schengen, Canada or Japan visa / residence permit" },
            { label: "Serbia", value: "Visa-free up to 90 days in 180 with a valid Schengen, UK or US visa (within its validity)" },
            { label: "Albania", value: "Visa-free with a multiple-entry Schengen, UK or US visa that has been used at least once" },
            { label: "Mexico", value: "Visa-free for tourism with a valid US visa, or residence in the US, Canada, UK, Japan or Schengen" },
            { label: "Cyprus", value: "A valid double / multiple-entry Schengen visa is generally accepted for short stays" },
            { label: "Türkiye", value: "Online conditional e-visa with a valid US, UK, Schengen or Irish visa / residence permit" },
            { label: "Oman", value: "May qualify for an unsponsored tourist e-visa with a US, UK, Schengen, Canada, Australia or Japan visa" },
            { label: "Saudi Arabia", value: "Tourist e-visa / visa on arrival for holders of a valid US, UK or Schengen visa (used at least once)" },
          ],
        },
        { h2: "Country Guides", links: countryLinks(byKeys(["georgia", "serbia", "albania", "mexico", "cyprus", "turkey", "oman", "saudi-arabia"])) },
        {
          h2: "Before You Rely on Another Country's Visa",
          list: [
            "Check the visa type and entries — single-entry or unused visas often don't qualify.",
            "Make sure the visa stays valid for your whole stay, not just the arrival date.",
            "Carry the original passport containing the visa — a copy is not accepted.",
            "Have a return ticket and hotel booking; immigration still checks them.",
          ],
        },
      ],
      faqs: [
        { question: "Can I go to Georgia with a Schengen visa?", answer: "Yes. Georgia lets holders of a valid Schengen, US, UK, Canadian or Japanese visa or residence permit enter visa-free for up to 90 days in 180." },
        { question: "Does a UK visa let Pakistanis enter Ireland?", answer: "No. Ireland's visa-waiver programme does not cover Pakistani citizens — you need an Irish visa." },
        { question: "Can I visit Mexico with a US visa?", answer: "Yes — a valid US visa allows Pakistani passport holders to enter Mexico for tourism without a Mexican visa." },
      ],
    },
    {
      slug: "gulf-visit-visa-from-pakistan",
      kind: "hub",
      title: `Gulf Visit Visa from Pakistan ${YEAR} — Dubai, Saudi, Qatar, Oman`,
      h1: "Gulf Visit Visas for Pakistanis — Dubai, Saudi, Qatar, Oman, Bahrain & Kuwait",
      metaDescription: `Compare UAE (Dubai), Saudi, Qatar, Oman, Bahrain and Kuwait visit visas for Pakistanis in ${YEAR}: route, stay, processing time and what Gulf immigration checks.`,
      intro: [
        "The Gulf is the most-visited region from Pakistan, but each country issues visit visas differently — sponsored e-visas for the UAE, the Hayya platform for Qatar, the Royal Oman Police portal for Oman, an online e-visa for Bahrain, a sponsor for Kuwait, and several different visas for Saudi Arabia.",
      ],
      sections: [
        { h2: "Gulf Visas Compared", links: countryLinks(gulf, { withAgency: true }) },
        {
          h2: "What Gulf Immigration Checks Now",
          list: [
            "Return ticket matching your visa dates — one-way tickets are a common reason for offloading.",
            "Hotel booking, or your host's ID and address for family visits.",
            "Funds for the stay (card and cash).",
            "Polio vaccination certificate from NIMS.",
            "Clean travel history — overstays are flagged across GCC systems.",
          ],
        },
        {
          h2: "Umrah, Family Visits and Business Trips",
          paragraphs: [
            "Umrah is arranged as a package through licensed operators; see our Umrah packages page. Family visit visas in the UAE, Qatar, Oman and Kuwait are sponsored by the resident relative, and business visits need an invitation from the Gulf company.",
            workNote,
          ],
        },
      ],
      faqs: [
        { question: "Which Gulf visa is easiest for Pakistanis?", answer: "Bahrain and Qatar e-visas are applied for fully online with a hotel booking and return ticket. UAE visas depend most on a complete, consistent application through a sponsor." },
        { question: "How long does a Dubai visa take from Pakistan?", answer: "Usually 3–7 working days through a sponsor, longer in peak season." },
        { question: "Do you arrange Gulf work visas?", answer: workNote },
      ],
      related: [{ label: "Umrah packages from Islamabad", path: "/umrah-packages/" }],
    },
    {
      slug: "ziyarat-visa-from-pakistan",
      kind: "hub",
      title: "Ziyarat Visa from Pakistan — Iran, Iraq & Umrah Travel Guide",
      h1: "Ziyarat Travel from Pakistan — Iran, Iraq and Saudi Arabia",
      metaDescription: "Ziyarat visa guide for Pakistani pilgrims: Iran (Mashhad, Qom), Iraq (Karbala, Najaf), Arbaeen rules, registered group organisers, flights and Umrah.",
      intro: [
        "Every year thousands of Pakistani pilgrims travel for Ziyarat to Mashhad and Qom in Iran and to Karbala, Najaf, Kazimain and Samarra in Iraq, and for Umrah to Makkah and Madinah. Each route has its own visa process — and since 2024 Pakistan regulates Ziyarat groups through registered organisers.",
      ],
      sections: [
        { h2: "Ziyarat Destinations", links: countryLinks(byKeys(["iran", "iraq", "saudi-arabia"])) },
        {
          h2: "Group or Individual Travel?",
          paragraphs: [
            "Group Ziyarat around Muharram and Arbaeen should be booked only with organisers registered with the Ministry of Religious Affairs, which introduced the rules after overstays affected visas for everyone. Families travelling outside peak dates often apply individually through the Iran or Iraq e-visa systems.",
            "O.S Travel & Tours books flights to Mashhad, Najaf and Baghdad, arranges hotels near the shrines, prepares individual visa files and sells travel insurance.",
          ],
        },
        {
          h2: "Ziyarat Checklist",
          list: [
            "Passport valid for 6 months with blank pages",
            "CNIC copy and photographs (women: with headscarf for Iran)",
            "Polio vaccination certificate",
            "Return ticket dated within the visa validity",
            "Hotel bookings in each city",
            "Travel insurance",
          ],
        },
      ],
      faqs: [
        { question: "Can I travel for Ziyarat by road through Taftan?", answer: "Road travel to Iran via Taftan is possible on a valid Iranian visa, but security advisories change — check current government guidance before planning a road trip." },
        { question: "Do I need a group organiser for Arbaeen?", answer: "Pakistani pilgrims travelling in groups must use an organiser registered with the Ministry of Religious Affairs. Individual travellers apply for their own visa." },
      ],
      related: [{ label: "Umrah packages", path: "/umrah-packages/" }],
    },
    {
      slug: "central-asia-visa-from-pakistan",
      kind: "hub",
      title: `Central Asia Visa from Pakistan ${YEAR} — Uzbekistan, Kazakhstan, Azerbaijan`,
      h1: "Central Asia & Caucasus Visas for Pakistanis",
      metaDescription: "Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan, Azerbaijan and Georgia visas for Pakistanis: e-visa or embassy, stay and price.",
      intro: [
        "Central Asia is close to Pakistan, affordable and increasingly well connected — Samarkand and Bukhara, Almaty's mountains, Bishkek's lakes, Baku's old city and Tbilisi are all a few hours from Islamabad or Lahore via direct or one-stop flights.",
        "The visa route differs from one country to the next. Azerbaijan, Georgia, Tajikistan and Kyrgyzstan accept online applications. Kazakhstan, Uzbekistan and Turkmenistan start with an invitation from the country, followed by an embassy visa in Islamabad.",
      ],
      sections: [
        { h2: "Central Asia & Caucasus Visa Guides", links: countryLinks(central, { withAgency: true }) },
        {
          h2: "Planning a Multi-Country Silk Road Trip",
          list: [
            "Uzbekistan + Kyrgyzstan + Kazakhstan by road needs a visa for each country — check entry types before crossing borders.",
            "Azerbaijan and Georgia combine well (Baku – Tbilisi by train or a short flight).",
            "Carry US dollars in clean, recent notes; card acceptance varies outside capital cities.",
            "Register your stay where local rules require (hotels usually do this for you).",
          ],
        },
      ],
      faqs: [
        { question: "Which Central Asian country is easiest for Pakistanis?", answer: "Azerbaijan. Its e-visa needs few documents and usually takes three to five working days. Georgia also offers an e-visa, and is visa-free if you hold a valid US, UK or Schengen visa." },
        { question: "Does Kazakhstan give Pakistanis an e-visa?", answer: "No. A Kazakhstan visa for Pakistanis needs an invitation (visa support) and is issued by the Embassy of Kazakhstan in Islamabad." },
      ],
    },
    {
      slug: "asia-visa-from-pakistan",
      kind: "hub",
      title: `Asia Visa from Pakistan ${YEAR} — Malaysia, Thailand, Singapore, Japan`,
      h1: "East & Southeast Asia Visas for Pakistani Citizens",
      metaDescription: `Malaysia, Thailand, Singapore, Indonesia, Vietnam, Japan, Korea, China, Sri Lanka, Maldives and more — Asia visas for Pakistanis with ${YEAR} route & price.`,
      intro: [
        "Asia is where most Pakistanis take their first international holiday. Malaysia, Thailand, Singapore, Indonesia (Bali), Vietnam, Cambodia and Sri Lanka issue visas online, and the Philippines joined them in December 2026. Nepal and the Maldives give a visa on arrival. China, Japan and South Korea still need an embassy or visa-centre file, and Hong Kong decides applications at its own Immigration Department.",
        "O.S Travel & Tours is an authorised visa drop-box agent for several Asian embassies in Islamabad, which means fewer trips for you and a document check before submission.",
      ],
      sections: [
        { h2: "Asia Visa Guides for Pakistanis", links: countryLinks(asia, { withAgency: true }) },
        {
          h2: "Which Asian Visa Is Realistic for Your First Trip?",
          compare: {
            head: ["Your situation", "Good choices", "Why"],
            rows: [
              ["You leave in two weeks", "Sri Lanka, Azerbaijan, Vietnam", "Online decisions, usually within a few working days"],
              ["No travel history", "Malaysia, Thailand, Indonesia", "Clear document lists, and trips that support later applications"],
              ["Travelling with children", "Malaysia, Maldives, Sri Lanka", "Direct or short flights, and halal food"],
              ["Business sourcing", "China, Vietnam, Hong Kong", "Visas based on an invitation or trade fair"],
              ["Some travel history and steady income", "Singapore, Japan, South Korea", "Stricter files that carry weight on later applications"],
            ],
          },
        },
        {
          h2: "Arrival Forms You Must File Before Landing",
          paragraphs: ["Malaysia, Thailand, Singapore, Indonesia, the Philippines, Cambodia and the Maldives each ask for a free online form in the last days before arrival. It is separate from the visa."],
          links: [{ label: "Asia digital arrival cards: when and where to file", path: "/digital-arrival-cards-asia/" }],
        },
        {
          h2: "Popular Asia Combinations",
          list: [
            "Malaysia + Singapore + Thailand — the classic first trip, all applied online.",
            "Bali (Indonesia) + Singapore — honeymoon favourite.",
            "Vietnam + Cambodia — Ha Long Bay and Angkor Wat on two e-visas.",
            "Sri Lanka + Maldives — ETA plus visa on arrival, short flights from Colombo.",
            "Japan or South Korea — plan 3–4 weeks for the file and VFS / embassy submission.",
          ],
        },
      ],
      faqs: [
        { question: "Which Asian country is easiest for Pakistanis?", answer: "Sri Lanka (ETA), Cambodia, Vietnam, Malaysia and Thailand all accept online applications; the Maldives gives a visa on arrival." },
        { question: "How long does a Japan visa take from Pakistan?", answer: "Usually 7–10 working days after submission at the Japan Visa Application Centre (VFS Global)." },
      ],
    },
    {
      slug: "africa-visa-from-pakistan",
      kind: "hub",
      title: `Africa Visa from Pakistan ${YEAR} — Kenya, Egypt, Morocco, Safari`,
      h1: "Africa Visas for Pakistani Citizens — East Africa Safaris to North Africa",
      metaDescription: "Kenya eTA, Uganda, Tanzania, Rwanda, Ethiopia, Zambia, Zimbabwe, South Africa, Egypt, Morocco, Tunisia & Seychelles visas for Pakistanis — route & price.",
      intro: [
        "Most East and Southern African countries now issue e-visas or electronic travel authorisations to Pakistanis, which makes a safari trip simpler than many travellers expect. North Africa (Egypt, Morocco, Tunisia) and South Africa need fuller files.",
      ],
      sections: [
        { h2: "Africa Visa Guides", links: countryLinks(africa, { withAgency: true }) },
        {
          h2: "Health Requirements for Africa",
          list: [
            "Yellow fever vaccination is required by several countries, especially if you transit a yellow-fever country — carry the certificate.",
            "Polio vaccination certificate (required by Pakistan for outbound travel).",
            "Malaria prevention advice for safari regions — consult your doctor before travel.",
          ],
        },
        {
          h2: "East Africa Tourist Visa",
          paragraphs: ["Kenya, Uganda and Rwanda offer a joint East Africa Tourist Visa valid for 90 days, applied for in advance. It suits multi-country safaris; for one country, the individual e-visa or eTA is simpler."],
        },
      ],
      faqs: [
        { question: "Which African countries give Pakistanis an e-visa?", answer: "Kenya (eTA), Uganda, Tanzania, Ethiopia, Zambia, Zimbabwe and Morocco accept online applications; Rwanda issues visas on arrival and Seychelles needs only a Travel Authorisation." },
        { question: "Is a South Africa visa difficult for Pakistanis?", answer: "South Africa requires a full visitor's visa file submitted through VFS Global, with strong financial and employment documents." },
      ],
    },
    {
      slug: "uk-ireland-and-non-schengen-europe-visa",
      kind: "hub",
      title: "UK, Ireland & Non-Schengen Europe Visa for Pakistanis",
      h1: "UK, Ireland, Türkiye and Non-Schengen Europe — Visas for Pakistanis",
      metaDescription: "UK visitor visa, Ireland, Cyprus, Türkiye, Georgia, Serbia, Albania and Russia for Pakistani passport holders — which need a visa and which accept yours.",
      intro: [
        "Not all of Europe is Schengen. The UK, Ireland and Cyprus issue their own visas; Türkiye, Georgia, Belarus and the Balkan states have their own rules — and several of them accept a visa you may already hold.",
      ],
      sections: [
        { h2: "Non-Schengen Europe Visa Guides", links: countryLinks(europeNon, { withAgency: true }) },
        {
          h2: "UK and Ireland Are Separate",
          paragraphs: ["A UK visitor visa does not allow Pakistani citizens to enter Ireland, and an Irish visa does not allow entry to the UK. Plan separate applications if your trip covers both."],
        },
        { h2: "Applying for Schengen Instead?", paragraphs: ["For France, Germany, Italy, Spain and the other 25 Schengen countries, see our Schengen visa file processing pages."] },
      ],
      faqs: [
        { question: "Is Türkiye in Schengen?", answer: "No. Türkiye issues its own visa — a sticker visa through the visa centre, or a conditional e-visa if you hold a valid US, UK, Schengen or Irish visa." },
        { question: "Is Cyprus in Schengen?", answer: "Cyprus is an EU member but not yet in Schengen. It issues a national visa, and generally accepts valid multiple-entry Schengen visas for short stays." },
      ],
      related: [{ label: "Schengen visa file processing", path: "/schengen-visa-file-processing/" }],
    },
    {
      slug: "usa-canada-australia-visa-from-pakistan",
      kind: "hub",
      title: `USA, Canada & Australia Visit Visa from Pakistan ${YEAR}`,
      h1: "USA, Canada, Australia, New Zealand & the Americas — Visit Visas for Pakistanis",
      metaDescription: "USA B1/B2, Canada visitor visa, Australia subclass 600, New Zealand, Mexico and Brazil visas for Pakistanis — file processing, fees and refusal reasons.",
      intro: [
        "Long-haul visit visas are the most document-sensitive applications Pakistanis make. The decision rests on credibility — natural finances, real ties to Pakistan, a believable purpose and a consistent file.",
      ],
      sections: [
        { h2: "Country Guides", links: countryLinks(western, { withAgency: true }) },
        {
          h2: "What Decides These Applications",
          list: [
            "Bank history that matches your declared income — sudden deposits raise questions.",
            "Employment or business evidence and approved leave.",
            "Family ties and property in Pakistan.",
            "Previous travel, especially to the UK, Schengen or other developed countries.",
            "A purpose and itinerary that make sense for your profile.",
          ],
        },
        { h2: "Our Role", paragraphs: ["We prepare the online forms (DS-160, IRCC, ImmiAccount, Immigration NZ), write the cover letter, review your financial documents, book biometrics and prepare you for interviews. " + workNote] },
      ],
      faqs: [
        { question: "What is the US visa fee in Pakistan?", answer: "The US B1/B2 MRV fee is US$185, paid before booking the interview. Our file processing charge is separate." },
        { question: "Can I visit Mexico with my US visa?", answer: "Yes — a valid US visa lets Pakistani passport holders enter Mexico for tourism without a Mexican visa." },
      ],
    },
    {
      slug: "easiest-visa-countries-for-pakistani",
      kind: "hub",
      title: `Easiest Visa Countries for Pakistani Passport ${YEAR}`,
      h1: `Easiest Countries to Get a Visa from Pakistan (${YEAR})`,
      metaDescription: `The easiest visas for Pakistanis in ${YEAR}: visa on arrival, ETA and quick e-visa countries ranked by process, with stay and O.S price. Ideal for a first trip.`,
      intro: [
        "\"Easiest\" means three things: you can apply online or on arrival, the document list is short, and the decision is quick. These destinations meet all three for most Pakistani travellers — a good place to start building a travel history before applying for the UK, Schengen or USA.",
      ],
      sections: [
        { h2: "Easiest Visas for Pakistanis — Ranked", links: countryLinks(easiest) },
        {
          h2: "Why Travel History Matters",
          paragraphs: ["Embassies for the UK, Schengen, USA and Canada look at where you have travelled before. A few well-documented trips to Asia, the Gulf or Central Asia — returning on time each time — make later applications noticeably stronger."],
        },
      ],
      faqs: [
        { question: "Which is the easiest visa for a Pakistani passport?", answer: "The Maldives (visa on arrival), Sri Lanka (ETA), Azerbaijan, Cambodia and Vietnam (e-visas) are among the simplest." },
        { question: "Which Schengen country is easiest for Pakistanis?", answer: "No Schengen country is 'easy' — apply to the country where you will spend the most nights, with a complete, consistent file. Choosing a country just because it seems easier is a refusal risk." },
      ],
    },
    {
      slug: "cheapest-countries-to-visit-from-pakistan",
      kind: "hub",
      title: `Cheapest Countries to Visit from Pakistan ${YEAR} — Budget Trips`,
      h1: "Cheapest Countries to Visit from Pakistan",
      metaDescription: "Budget-friendly destinations for Pakistanis: low visa cost, short flights and affordable hotels — Sri Lanka, Azerbaijan, Vietnam, Thailand, Nepal & more.",
      intro: [
        "A cheap trip depends on more than the visa price: the flight from Pakistan, daily costs on the ground and the exchange rate all matter. These destinations combine a low-cost visa route with affordable hotels, food and transport.",
      ],
      sections: [
        { h2: "Budget Destinations for Pakistanis", links: countryLinks(cheapest) },
        {
          h2: "How to Keep the Trip Cheap",
          list: [
            "Book flights 6–8 weeks ahead and avoid Eid and school-holiday peaks.",
            "Compare one-stop routes via Dubai, Doha, Sharjah or Istanbul.",
            "Travel in shoulder season (spring and autumn).",
            "Use a debit card with low foreign-transaction fees and carry some US dollars.",
          ],
        },
      ],
      faqs: [{ question: "What is the cheapest international trip from Pakistan?", answer: "Sri Lanka, Nepal, Azerbaijan, Uzbekistan and Thailand are consistently the best-value trips, combining online or low-cost visas with affordable daily costs." }],
    },
    {
      slug: "honeymoon-destinations-from-pakistan",
      kind: "hub",
      title: "Best Honeymoon Destinations from Pakistan — Visa & Packages",
      h1: "Best Honeymoon Destinations from Pakistan (with Visa Guides)",
      metaDescription: "Maldives, Bali, Thailand, Türkiye, Georgia, Azerbaijan, Seychelles, Switzerland & Greece — honeymoon destinations for Pakistani couples with visa route & price.",
      intro: [
        "For Pakistani couples the best honeymoon destination balances romance, budget and an easy visa. The Maldives and Seychelles need no advance visa; Bali, Thailand, Malaysia, Azerbaijan and Georgia are applied for online; Türkiye, Switzerland and Greece need a fuller file.",
      ],
      sections: [
        { h2: "Honeymoon Destinations & Visa Routes", links: countryLinks(honeymoon) },
        {
          h2: "Documents for Newly Married Couples",
          list: [
            "Marriage Registration Certificate (NADRA computerised) — needed for joint applications.",
            "Updated CNIC / passport showing marital status where possible.",
            "Joint or individual bank statements with sponsorship letter if one spouse funds the trip.",
            "Matching hotel bookings and return tickets for both travellers.",
          ],
        },
      ],
      faqs: [
        { question: "Which honeymoon destination needs no visa for Pakistanis?", answer: "The Maldives (free visa on arrival) and Seychelles (visitor's permit on arrival with Travel Authorisation)." },
        { question: "Can my spouse's name differ on our documents?", answer: "If the passport hasn't been updated, carry the Marriage Registration Certificate to link the two — embassies and airlines accept it." },
      ],
      related: [{ label: "Holiday packages from Islamabad", path: "/holiday-packages/" }],
    },
  ];
}

// ═══════════════════════════════ SERVICES ═══════════════════════════════
function services() {
  return [
    {
      slug: "hotel-booking",
      kind: "service",
      title: "Hotel Booking for Visa & Travel — Islamabad Travel Agency",
      h1: "Hotel Booking Worldwide — for Visa Files and Holidays",
      metaDescription: "Hotel bookings for visa applications and holidays: embassy-ready reservations, confirmed bookings in Dubai, Turkey, Malaysia, Europe. O.S Travel & Tours, Islamabad.",
      intro: [
        "We book hotels worldwide for two purposes: confirmed stays for your holiday or business trip, and embassy-ready hotel reservations for visa files that need accommodation for every night of the itinerary.",
      ],
      sections: [
        {
          h2: "Hotel Reservations for Visa Applications",
          paragraphs: ["Schengen, UK, Japan and many other embassies want to see accommodation for every night. We prepare reservations that match your itinerary exactly — city by city, date by date — and convert them to paid bookings once the visa is issued, so you don't pay for hotels before the decision."],
        },
        {
          h2: "Holiday & Business Hotel Bookings",
          list: ["Dubai, Doha, Muscat and Bahrain city hotels", "Istanbul, Cappadocia and Antalya", "Kuala Lumpur, Bangkok, Bali and Singapore", "Baku, Tbilisi and Tashkent", "Makkah and Madinah (with Umrah packages)", "European city hotels for Schengen trips"],
        },
        {
          h2: "Why Book Through Us",
          list: ["Hotel and flight dates checked against your visa", "One point of contact on WhatsApp for changes", "Family rooms, connecting rooms and accessibility requests handled", "Corporate rates and invoices for company travel"],
        },
        {
          h2: "How a Hotel Booking Works",
          ordered: [
            "Send the city, dates, number of guests and rooms, and your budget or preferred area on WhatsApp.",
            "We send two or three options with the room type, meal plan, cancellation rule and distance to the places you will visit.",
            "For a visa file we issue a reservation for every night of the itinerary; for a holiday we confirm the booking once you choose.",
            "The voucher reaches you by email and WhatsApp, with the hotel's address and phone number for immigration and taxi drivers.",
          ],
        },
        {
          h2: "Choosing the Right Hotel",
          table: [
            { label: "Umrah (Makkah)", value: "Distance to the Haram matters most; shuttle hotels are cheaper but add travel time for each prayer" },
            { label: "Dubai", value: "Deira and Bur Dubai suit shopping and budget stays; Marina and Downtown cost more" },
            { label: "Kuala Lumpur", value: "Bukit Bintang is central; KLCC is close to the towers and malls" },
            { label: "Istanbul", value: "Sultanahmet for the old city; Taksim for nightlife and shopping" },
            { label: "Schengen city trips", value: "Stay near a metro line; the reservation must match the cities in your itinerary" },
          ],
        },
        {
          h2: "Cancellations and Changes",
          paragraphs: ["Refundable rates cost a little more but can be cancelled until a set date; non-refundable rates are cheaper but cannot be changed. If your visa is still pending, we book refundable rates or keep the reservation unpaid until the decision."],
        },
      ],
      faqs: [
        { question: "Do embassies accept hotel reservations instead of paid bookings?", answer: "Most embassies accept a confirmed reservation for the application. Some immigration desks on arrival — the UAE, Maldives, Seychelles — want a confirmed booking, which we provide." },
        { question: "Can you book hotels without a visa application?", answer: "Yes. We book hotels for holidays, business trips and Umrah whether or not you need a visa." },
        { question: "Can you book Makkah and Madinah hotels on their own?", answer: "Yes. We book Haram-area and shuttle hotels for travellers who arrange their own Umrah visa and flights, or as part of our Umrah packages." },
        { question: "Do I pay for the hotel before my visa is approved?", answer: "Not for a visa reservation. We hold the booking for the application and confirm and pay for it only after the visa is issued, where the hotel allows it." },
      ],
      related: [{ label: "Flight reservation for visa", path: "/flight-reservation-for-visa/" }, { label: "Air ticketing", path: "/air-ticketing/" }],
    },
    {
      slug: "flight-reservation-for-visa",
      kind: "service",
      title: "Flight Reservation for Visa Application — Verifiable Itinerary",
      h1: "Flight Reservation (Itinerary) for Visa Applications",
      metaDescription: "Verifiable flight reservations for Schengen, UK, USA, Canada and other visa applications — real PNR itinerary, no full ticket payment before your visa. Islamabad.",
      intro: [
        "Most embassies ask for a flight reservation, not a paid ticket. We issue genuine airline reservations with a real booking reference (PNR) that matches your itinerary, so you don't risk the full fare before your visa is decided.",
        "We do not sell fake or edited tickets — they are a common reason for refusal and can lead to a ban. Every reservation we issue is a real booking in the airline system.",
      ],
      sections: [
        {
          h2: "What You Get",
          list: ["A real reservation with a PNR you can check on the airline's website", "Dates matching your cover letter, insurance and hotel bookings", "Return or onward journey as the embassy requires", "Conversion to a paid ticket after the visa — often at the same fare when timing allows"],
        },
        {
          h2: "Which Visas Need a Flight Reservation",
          table: [
            { label: "Schengen", value: "Round-trip reservation matching the itinerary" },
            { label: "UK / USA / Canada", value: "Not mandatory, but a planned itinerary helps — book tickets after the visa" },
            { label: "Japan, Korea, China", value: "Return reservation usually requested" },
            { label: "E-visas (Malaysia, Azerbaijan, Sri Lanka…)", value: "Return reservation often uploaded with the application" },
            { label: "UAE, Maldives, Seychelles", value: "Confirmed return ticket checked at arrival" },
          ],
        },
        {
          h2: "How to Get a Flight Reservation for Your Visa",
          ordered: [
            "Send your passport bio-page, travel dates and the cities in your itinerary on WhatsApp.",
            "We hold a real reservation on an airline that flies the route and send the itinerary with its PNR.",
            "You check the PNR on the airline's website before using it in the visa file.",
            "After the visa decision we either issue the paid ticket or let the reservation lapse — no ticket cost if the visa is refused.",
          ],
        },
        {
          h2: "Keep Every Date in the File Consistent",
          list: [
            "The flight dates must match the cover letter, hotel bookings and travel insurance.",
            "For Schengen, the first entry should be into the country you apply to, or the one where you spend the most nights.",
            "Leave a little margin: if the appointment is far away, we time or reissue the reservation so it is still valid when the embassy checks it.",
          ],
        },
      ],
      faqs: [
        { question: "Is a dummy ticket legal for a visa?", answer: "A genuine reservation held in the airline system is accepted by embassies. Fake or edited ticket PDFs are not — embassies verify PNRs, and fraud leads to refusal and possible bans." },
        { question: "How long is a flight reservation valid?", answer: "It depends on the airline and fare; we time the reservation around your appointment date and extend or reissue it if needed." },
        { question: "Can I get a flight reservation without applying through you?", answer: "Yes. We issue reservations for travellers who prepare their own visa file, as long as the dates and names match the passport." },
      ],
      related: [{ label: "Air ticketing", path: "/air-ticketing/" }, { label: "Hotel booking", path: "/hotel-booking/" }],
    },
    {
      slug: "embassy-appointment-booking",
      kind: "service",
      title: "Embassy & VFS Appointment Booking in Pakistan — Visa Desk",
      h1: "Embassy, VFS & Visa-Centre Appointment Booking",
      metaDescription: "We book embassy, VFS Global, BLS and TLScontact visa appointments for Schengen, UK, Japan, Turkey and more — file ready before your slot. Islamabad, Lahore, Karachi.",
      intro: [
        "Appointment slots for Schengen countries, the UK, Japan and Türkiye open in batches and fill quickly, especially from March to August. We monitor the official booking systems, book the earliest suitable slot, and make sure your file is complete before the appointment date.",
      ],
      sections: [
        {
          h2: "Appointments We Book",
          list: ["Schengen embassies and their visa centres (VFS Global, BLS International, TLScontact)", "UK visa application centres (VFS) — Islamabad, Lahore, Karachi, Mirpur", "Japan Visa Application Centre — Islamabad, Lahore, Karachi", "Türkiye visa centre appointments", "US visa interview scheduling after DS-160 and MRV payment", "Canada and Australia biometrics"],
        },
        {
          h2: "How It Works",
          ordered: ["Share your passport details, travel dates and preferred city.", "We assess the file first — there is no point booking a slot you can't prepare for.", "We book the appointment on the official system in your name.", "You receive the confirmation, document checklist and a briefing before you attend."],
        },
        {
          h2: "We Never Sell Slots",
          paragraphs: ["Appointments are booked in your name on the official systems at the official fee. Be careful with anyone selling 'guaranteed' or resold appointment slots — embassies cancel them."],
        },
        {
          h2: "Prepare Before You Book",
          list: [
            "A passport valid for at least three months after the trip (six months for most non-Schengen countries), with blank pages.",
            "Bank statements for the last six months, showing regular income rather than a sudden deposit.",
            "Leave or employment letter, or business registration and tax documents.",
            "Travel dates you can keep — changing an appointment often means waiting for a new slot.",
          ],
        },
        {
          h2: "On the Day of the Appointment",
          list: [
            "Arrive 15 minutes early with the printed confirmation and your original passport.",
            "Carry originals and copies of every document in the order of the checklist.",
            "Phones are usually kept at the entrance; bring printed copies of anything you need.",
            "Biometrics take a few minutes; for an interview, answer briefly and consistently with your file.",
          ],
        },
      ],
      faqs: [
        { question: "Can you get an earlier embassy appointment?", answer: "We monitor official systems for released slots and cancellations, but no one can create extra appointments. Starting early is the best way to get a good date." },
        { question: "Do I attend the appointment myself?", answer: "Yes. Biometrics and interviews are in person. We prepare the file and brief you beforehand." },
      ],
      related: [{ label: "Schengen visa file processing", path: "/schengen-visa-file-processing/" }],
    },
    {
      slug: "visa-refusal-reapplication",
      kind: "service",
      title: "Visa Refused? Refusal Review & Reapplication Help in Pakistan",
      h1: "Visa Refusal Review & Reapplication",
      metaDescription: "Schengen, UK, Canada or other visa refused? We review the refusal letter, fix the weak points and prepare a stronger reapplication. Honest advice, Islamabad.",
      intro: [
        "A visa refusal is not the end — but reapplying with the same file usually gets the same result. We read your refusal letter, identify exactly which ground was used, and tell you honestly whether a fresh application, an appeal or waiting is the better choice.",
      ],
      sections: [
        {
          h2: "Most Common Refusal Grounds for Pakistanis",
          table: [
            { label: "Purpose not justified", value: "Itinerary, invitation or business purpose unclear or inconsistent" },
            { label: "Insufficient funds", value: "Balance too low, or sudden unexplained deposits" },
            { label: "Intention to return doubted", value: "Weak employment, family or property ties to Pakistan" },
            { label: "Unreliable documents", value: "Statements, letters or bookings that couldn't be verified" },
            { label: "Previous immigration history", value: "Overstays or past refusals not declared" },
            { label: "No travel history", value: "Fresh passport applying for USA, UK or Schengen with no earlier trips" },
            { label: "Missing tax or salary proof", value: "No salary slips / NOC for employees, or no NTN and paid FBR returns for business owners" },
            { label: "Deported or passport blocked", value: "Earlier deportation, blacklisting or a passport blocked in Pakistan" },
          ],
          links: [{ label: "Why visas get rejected for Pakistanis — Asian vs USA, UK & Schengen", path: "/visa-rejection-reasons-pakistan/" }],
        },
        {
          h2: "Our Refusal Review",
          ordered: ["Read the refusal letter and your previous file side by side.", "Explain each refusal ground in plain language.", "Plan what new evidence fixes it — and how long you may need to wait.", "Prepare the new application with a cover letter that addresses the refusal directly."],
        },
        { h2: "Always Declare Previous Refusals", paragraphs: ["Embassies share data. Hiding a previous refusal on a new form is treated as deception and can lead to a multi-year ban — a far bigger problem than the original refusal."] },
      ],
      faqs: [
        { question: "How soon can I reapply after a Schengen refusal?", answer: "You can reapply at any time, but only when you can fix the reason for refusal. Reapplying immediately with the same documents rarely works." },
        { question: "Does a refusal affect other visas?", answer: "You must declare it on future applications. A single refusal followed by a well-documented successful application is not a lasting problem." },
      ],
    },
    {
      slug: "family-visit-visa",
      kind: "service",
      title: "Family Visit Visa from Pakistan — UK, Schengen, Canada, Gulf",
      h1: "Family Visit Visas — Visiting Relatives Abroad",
      metaDescription: "Family visit visa help for Pakistanis visiting children, siblings or parents in the UK, Europe, Canada, USA, Australia and the Gulf — invitation & sponsor documents.",
      intro: [
        "Visiting family abroad needs documents from two people: you and your host. Most refusals happen because the host's documents are missing or don't match the applicant's story. We give both of you a clear checklist and prepare the file so the two sides line up.",
      ],
      sections: [
        {
          h2: "Documents from Your Host Abroad",
          list: ["Invitation letter with relationship, dates and who pays for what", "Copy of host's passport and residence permit / visa / citizenship", "Proof of address (tenancy, council tax, utility bill)", "Host's bank statements and employment letter if they sponsor the trip", "Birth / family registration certificate proving the relationship"],
        },
        {
          h2: "Documents from You in Pakistan",
          list: ["Passport, CNIC and Family Registration Certificate (FRC)", "Your own bank statement and income evidence", "Employment / business / pension documents", "Property documents and family ties in Pakistan", "Previous passports with travel history"],
        },
        { h2: "Popular Family Visit Destinations", links: countryLinks(byKeys(["uk", "canada", "usa", "australia", "germany", "italy", "dubai-uae", "saudi-arabia", "qatar"])) },
      ],
      faqs: [
        { question: "Can my son in the UK sponsor my visa?", answer: "Yes. Your son can provide an invitation and fund the trip; you should still show your own ties to Pakistan and, where possible, some of your own funds." },
        { question: "Do parents need to attend an interview?", answer: "Interviews are standard for the USA. Most other countries decide on documents and biometrics only." },
      ],
    },
    {
      slug: "business-visit-visa",
      kind: "service",
      title: "Business Visa from Pakistan — Trade Fairs & Meetings Abroad",
      h1: "Business Visit Visas for Pakistani Companies & Exporters",
      metaDescription: "Business visit visas for Pakistani exporters & professionals: trade fairs, client meetings and conferences in Europe, China, UAE, USA. Invitation & company docs. Islamabad.",
      intro: [
        "Pakistani exporters, manufacturers and professionals travel abroad for trade fairs, supplier visits and client meetings. Business-visit files are judged on the company as much as the person, so the paperwork from both sides has to be consistent.",
        workNote,
      ],
      sections: [
        {
          h2: "Business Visa Documents",
          list: ["Invitation letter from the foreign company or event organiser", "Your company's cover letter on letterhead, naming who pays", "Company registration (SECP / chamber of commerce / NTN)", "Company and personal bank statements, tax returns", "Trade-fair registration or meeting agenda", "Evidence of previous trade (invoices, export documents) where available"],
        },
        { h2: "Business Destinations", links: countryLinks(byKeys(["china", "germany", "dubai-uae", "turkey", "usa", "uk", "italy", "france", "netherlands", "japan"])) },
        { h2: "Corporate Accounts", paragraphs: ["Companies sending staff abroad regularly can open a corporate account for visa files, tickets, hotels and insurance with consolidated invoices. See our corporate travel page."] },
      ],
      faqs: [
        { question: "What is the difference between a business visa and a work visa?", answer: "A business visa covers meetings, trade fairs and negotiations — no paid work in the country. A work visa allows employment. We process business visits only." },
        { question: "Can I attend a trade fair on a tourist visa?", answer: "Attending as a business visitor should be on a business-purpose visa. Applying with the right purpose avoids problems at the border." },
      ],
      related: [{ label: "Corporate travel management", path: "/corporate-travel/" }],
    },
    {
      slug: "holiday-packages",
      kind: "service",
      title: `Holiday Packages from Pakistan ${YEAR} — Visa, Flights & Hotels`,
      h1: "Holiday Packages from Islamabad — Visa, Flights & Hotels Together",
      metaDescription: `Custom holiday packages from Pakistan ${YEAR}: Dubai, Turkey, Malaysia, Thailand, Bali, Baku, Georgia, Maldives — visa, flights and hotels in one quote.`,
      intro: [
        "We build holiday packages around your dates, budget and travel style — the visa, return flights, hotels and travel insurance in one quote, with one team to call if anything changes.",
      ],
      sections: [
        { h2: "Popular Holiday Destinations", links: countryLinks(byKeys(["dubai-uae", "turkey", "malaysia", "thailand", "indonesia", "azerbaijan", "georgia", "maldives", "sri-lanka", "uzbekistan", "singapore", "egypt"])) },
        {
          h2: "What's in a Package",
          list: ["Visa application (where needed)", "Return flights from Islamabad, Lahore, Karachi, Peshawar, Multan or Sialkot", "Hotels chosen for location and family needs", "Travel insurance", "Optional airport transfers and tours"],
        },
        { h2: "Family & Group Trips", paragraphs: ["Families with children, elderly parents or larger groups get rooms, seats and transfers planned together. Tell us who is travelling and we'll suggest the destinations whose visa route suits every passport in the group."] },
      ],
      faqs: [{ question: "How early should I book a holiday package?", answer: "Six to eight weeks ahead for e-visa destinations; two to three months for Schengen, UK or Japan trips because of appointments." }],
      related: [{ label: "Honeymoon destinations", path: "/honeymoon-destinations-from-pakistan/" }],
    },
    {
      slug: "corporate-travel",
      kind: "service",
      title: "Corporate Travel Management Islamabad — Visas, Tickets, Hotels",
      h1: "Corporate Travel Management for Pakistani Companies",
      metaDescription: "Corporate travel management in Islamabad: staff visas, air tickets, hotels and insurance on one account with monthly invoicing and 24/7 WhatsApp support.",
      intro: [
        "O.S Travel & Tours manages business travel for companies, NGOs and organisations in Islamabad and Rawalpindi — staff visas, air tickets, hotels and insurance handled by one account team with consolidated billing.",
      ],
      sections: [
        {
          h2: "What We Manage",
          list: ["Business-visit visa files for staff", "Air tickets on all major airlines — changes and re-issues handled", "Hotel bookings with corporate rates", "Travel insurance for every trip", "Delegation and conference travel", "Monthly statements and invoices for finance teams"],
        },
        {
          h2: "Why Companies Use Us",
          list: ["One WhatsApp group for your travel coordinators", "Visa files prepared to a consistent company standard", "Faster turnaround for repeat travellers", "DTS-licensed agency with a physical office in Blue Area"],
        },
      ],
      faqs: [{ question: "Do you offer credit terms to companies?", answer: "Corporate accounts with monthly invoicing are available after a short onboarding. Contact us with your company details." }],
      related: [{ label: "Business visit visas", path: "/business-visit-visa/" }, { label: "Air ticketing", path: "/air-ticketing/" }],
    },
  ];
}

// ═══════════════════════════════ CITIES ═══════════════════════════════
// Distances / drive times to our Blue Area office are approximate.
const CITIES = [
  {
    slug: "rawalpindi", name: "Rawalpindi",
    reach: "About 15–20 km from our Blue Area office — around 30–40 minutes by car, or take the Metro Bus from Saddar along the Murree Road corridor towards Blue Area.",
    centres: ["All embassies in Islamabad's Diplomatic Enclave are a short drive away", "VFS Global and other visa centres in Islamabad serve Rawalpindi residents", "Islamabad International Airport for departures"],
    angle: "Rawalpindi clients can walk in for a face-to-face file review the same day, and many drop off and collect passports in person.",
    popular: ["uk", "dubai-uae", "saudi-arabia", "malaysia", "turkey", "azerbaijan"],
  },
  {
    slug: "lahore", name: "Lahore",
    reach: "Around 375 km via the M-2 motorway (about 4–5 hours), or a one-hour flight — but most Lahore clients never need to travel: documents are shared on WhatsApp and passports move by courier.",
    centres: ["UK visa application centre (VFS Global), Lahore", "Japan Visa Application Centre (VFS Global), Lahore", "Consulate General of China, Lahore", "Consulate of Iran, Lahore"],
    angle: "We prepare the file remotely and book your appointment at the Lahore visa centre where one exists, so you only attend biometrics in your own city.",
    popular: ["uk", "usa", "canada", "france", "italy", "thailand"],
  },
  {
    slug: "karachi", name: "Karachi",
    reach: "Around 1,400 km away (about a 2-hour flight). Karachi clients work with us entirely remotely — WhatsApp, email and courier.",
    centres: ["U.S. Consulate General Karachi (visa interviews)", "UK visa application centre (VFS Global), Karachi", "Japan Visa Application Centre (VFS Global), Karachi", "Consulates of China, Iran and Singapore in Karachi"],
    angle: "Where Karachi has its own consulate or visa centre we book your appointment there; for embassies that only accept files in Islamabad, we submit through our authorised channels.",
    popular: ["usa", "uk", "malaysia", "singapore", "dubai-uae", "thailand"],
  },
  {
    slug: "peshawar", name: "Peshawar",
    reach: "Around 180 km via the M-1 motorway — about 2–2.5 hours to Blue Area, Islamabad.",
    centres: ["Consulate of Iran, Peshawar (Ziyarat and tourist visas)", "Islamabad embassies and visa centres within a day trip", "Bacha Khan International Airport for Gulf and Saudi flights"],
    angle: "Peshawar clients often combine a single visit to Islamabad for biometrics with remote file preparation — we schedule everything so one trip is enough.",
    popular: ["saudi-arabia", "dubai-uae", "iran", "malaysia", "turkey", "uk"],
  },
  {
    slug: "faisalabad", name: "Faisalabad",
    reach: "Around 300 km — roughly 3.5–4 hours via the M-4 and M-2 motorways. Most clients apply remotely.",
    centres: ["Lahore visa centres (VFS Global) about 2 hours away", "Islamabad embassies for Schengen and Asian visas", "Faisalabad International Airport for Gulf flights"],
    angle: "Faisalabad's textile and garment exporters travel for trade fairs in Germany, France, Türkiye and China — we specialise in company-backed business-visit files.",
    popular: ["germany", "china", "turkey", "france", "dubai-uae", "italy"],
  },
  {
    slug: "multan", name: "Multan",
    reach: "Around 540 km — 5.5–6 hours via the M-4 and M-2, or a short flight. Multan clients apply with us remotely.",
    centres: ["Multan International Airport for Gulf and Saudi flights", "Lahore visa centres for UK and Japan biometrics", "Islamabad embassies for Asian and Schengen files"],
    angle: "Multan has strong family links to the Gulf and Saudi Arabia — we arrange Umrah packages, Gulf visit visas and flights from Multan airport.",
    popular: ["saudi-arabia", "dubai-uae", "qatar", "oman", "malaysia", "uk"],
  },
  {
    slug: "sialkot", name: "Sialkot",
    reach: "Around 250 km — about 3.5 hours via the motorway network. Documents and passports move by courier.",
    centres: ["Sialkot International Airport for Gulf connections", "Lahore visa centres around 2 hours away", "Islamabad embassies for Schengen, China and Asia files"],
    angle: "Sialkot's sports-goods, surgical-instrument and leather exporters travel to trade fairs in Germany, the USA and China — business-visit files with company documents are our focus here.",
    popular: ["germany", "usa", "china", "uk", "dubai-uae", "netherlands"],
  },
  {
    slug: "gujranwala", name: "Gujranwala",
    reach: "Around 220 km — about 3–3.5 hours to Islamabad via the GT Road and motorway.",
    centres: ["Lahore visa centres about 1.5 hours away", "Islamabad embassies and visa centres", "Allama Iqbal International Airport, Lahore, and Sialkot airport for departures"],
    angle: "Gujranwala families have strong links to the UK, Italy, Spain and Greece — family-visit files with hosts' documents are the most common applications we prepare.",
    popular: ["uk", "italy", "spain", "greece", "dubai-uae", "malaysia"],
  },
  {
    slug: "quetta", name: "Quetta",
    reach: "Around 900 km away — about a 1.5-hour flight to Islamabad. Quetta clients work with us remotely.",
    centres: ["Consulate of Iran, Quetta (Ziyarat and tourist visas)", "Quetta International Airport for Gulf flights", "Islamabad embassies via our authorised submission channels"],
    angle: "Quetta is the gateway for road travel to Iran via Taftan, and many clients travel for Ziyarat — we prepare Iranian visa files and book flights to Mashhad.",
    popular: ["iran", "iraq", "saudi-arabia", "dubai-uae", "turkey", "malaysia"],
  },
  {
    slug: "mirpur-ajk", name: "Mirpur (AJK)",
    reach: "Around 130 km — roughly 2.5 hours by road to Blue Area, Islamabad.",
    centres: ["UK visa application centre (VFS Global), Mirpur", "Islamabad embassies and visa centres", "Islamabad International Airport for UK flights"],
    angle: "Mirpur has one of the largest British-Pakistani communities, so UK family-visit visas are our main service for Mirpur clients — and biometrics can be given at the Mirpur VFS centre.",
    popular: ["uk", "ireland", "usa", "canada", "dubai-uae", "saudi-arabia"],
  },
];

function cities() {
  return CITIES.map((c) => ({
    slug: `visa-services-in-${c.slug}`,
    kind: "city",
    title: `Visa Services in ${c.name} — Visa Agent for ${c.name} Clients`,
    h1: `Visa Services for ${c.name} — O.S Travel & Tours`,
    metaDescription: `Visa agent for ${c.name} clients: visit, tourist, family & business visas, Schengen files, air tickets and Umrah — handled from our Islamabad office by WhatsApp & courier.`,
    intro: [
      `O.S Travel & Tours serves clients in ${c.name} from our licensed head office in Blue Area, Islamabad. We don't have a branch in ${c.name} — instead, our visa desk prepares your file remotely, books your appointment, and keeps you updated on WhatsApp until your passport is back.`,
      c.angle,
    ],
    sections: [
      { h2: `Getting to Our Office from ${c.name}`, paragraphs: [c.reach] },
      { h2: `Visa Centres & Consulates for ${c.name} Residents`, list: c.centres },
      { h2: `Most Requested Visas from ${c.name}`, links: countryLinks(byKeys(c.popular)) },
      { h2: `Start Your Application from ${c.name}`, paragraphs: [`Send your passport bio-page, CNIC and travel plan on WhatsApp ${WA}. We reply with a checklist and price for your destination; originals are couriered only when an embassy needs them. ${contactPara}`] },
    ],
    faqs: [
      { question: `Do you have an office in ${c.name}?`, answer: `No — our only office is in Blue Area, Islamabad. ${c.name} clients apply remotely, and you are always welcome to visit us.` },
      { question: `Where do ${c.name} residents give biometrics?`, answer: `${c.centres[0]}. We book the nearest available centre for your destination and tell you exactly what to bring.` },
      { question: `Which visas do ${c.name} clients apply for most?`, answer: `${byKeys(c.popular).map((e) => e.name).join(", ")}. ${workNote}` },
    ],
    image: IMG,
  }));
}

export const articles = [...hubs(), ...rejectionPages(), ...rejectionPagesUrdu(), ...asiaExtraPages(), ...pilgrimagePages(), ...umrahPagesUrdu(), ...umrahPackagePages(), ...services(), ...cities()].map((a) => ({
  image: IMG,
  related: [],
  ...a,
  path: `/${a.slug}/`,
}));

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));

export const articleSections = {
  hub: { label: "Visa Guides by Region", crumb: "Visa Guides", crumbPath: "/visa-guides/" },
  pilgrimage: { label: "Hajj & Umrah", crumb: "Umrah & Hajj", crumbPath: "/umrah-packages/" },
  service: { label: "Travel Services", crumb: "Services", crumbPath: "/visa/" },
  city: { label: "Cities We Serve", crumb: "Branches", crumbPath: "/branches/" },
};
