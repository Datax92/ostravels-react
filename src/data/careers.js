// /careers/ — O.S Travel & Tours Training Academy (kind "career").
// Course facts come from the academy's own poster (December 2026). Start
// date, entry rules, certificate and job terms were confirmed by the owner, 22 December 2026.
// Update START when a new batch is announced.
const START = "1 January 2027";
const PHONES = ["0333-5542877", "0337-8518460"];
const URL = "https://ostravels.com/careers/";

const VISA_TOPICS = ["Visa consultancy", "Visa documentation", "Application process", "Client consultancy", "Case handling", "File preparation"];
const TICKET_TOPICS = ["Sabre GDS training", "Flight reservations", "PNR and ticketing", "Fare calculation", "Reissue and refund"];

const course = (name, description, workload, teaches) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name,
  description,
  url: URL,
  teaches,
  provider: { "@type": "Organization", name: "O.S Travel & Tours", url: "https://ostravels.com" },
  hasCourseInstance: {
    "@type": "CourseInstance",
    startDate: "2027-01-01",
    courseMode: "Onsite",
    courseWorkload: workload,
    location: { "@type": "Place", name: "O.S Travel & Tours", address: "Aaly Plaza, Fazal-e-Haq Road, Blue Area, Islamabad, Pakistan" },
  },
});
// Workload per week: 2 hours x 5 days.
const WEEKLY = "PT10H";

export const careerPages = () => [
  {
    slug: "careers",
    kind: "career",
    title: "Visa Consultant & Air Ticketing Course Islamabad | Careers",
    h1: "Careers & Training Academy: Visa Consultant and Airline Ticketing Courses",
    metaDescription: "Visa Consultant (3 months) and Airline Ticketing with Sabre (2 months) courses in Blue Area, Islamabad. New batch 1 January 2027. Call 0333-5542877.",
    intro: [
      "Learn the travel trade inside a working travel agency. The OS Travel & Tours Training Academy runs two practical courses in Blue Area, Islamabad: Visa Consultant and Airline Ticketing Officer.",
      `Classes are two hours a day, five days a week, and are open to men and women. The new batch starts on ${START}.`,
    ],
    sections: [
      {
        h2: "Compare the Two Courses",
        compare: {
          head: ["", "Visa Consultant", "Airline Ticketing Officer"],
          rows: [
            ["Length", "3 months", "2 months"],
            ["Class time", "2 hours daily, 5 days a week", "2 hours daily, 5 days a week"],
            ["Main skill", "Preparing and handling visa files", "Booking and ticketing on Sabre GDS"],
            ["Suits you if", "You like advising people and checking documents", "You like working on a computer and with numbers"],
            ["Next batch", START, START],
            ["Entry", "FSc (intermediate) or graduate, computer literate", "FSc (intermediate) or graduate, computer literate"],
            ["Certificate", "Yes", "Yes"],
            ["Fee", "On request", "On request"],
          ],
        },
      },
      {
        h2: "Visa Consultant Course (3 Months)",
        paragraphs: ["A visa consultant finds out what a client needs, checks the documents and prepares the file for the embassy or visa centre. The course covers:"],
        list: VISA_TOPICS,
      },
      {
        h2: "Airline Ticketing Officer Course (2 Months)",
        paragraphs: ["A ticketing officer searches fares, makes the booking (the PNR), issues the ticket and handles changes. Sabre is one of the main booking systems used by travel agencies. The course covers:"],
        list: TICKET_TOPICS,
      },
      {
        h2: "How the Training Works",
        list: ["Batch-wise training", "Practical sessions with expert trainers", "Skills used in day-to-day agency work", "Career support", "Male and female students both eligible"],
      },
      {
        h2: "Who Can Apply",
        list: ["Graduates, or at least FSc (intermediate)", "Computer literate: comfortable with typing, email and the internet", "Men and women"],
      },
      {
        h2: "Certificate",
        paragraphs: ["Students who complete a course receive a certificate from O.S Travel & Tours, an IATA and DTS approved travel agency. The certificate is issued by our academy; it is not an IATA diploma."],
      },
      {
        h2: "Guaranteed Job for the Best Performers",
        paragraphs: ["The best-performing students of each batch are guaranteed a job. Other students get career support. Ask the admission desk how performance is judged and what the job terms are before you enrol."],
      },
      {
        h2: "How to Join",
        ordered: [
          `Call or WhatsApp ${PHONES[0]}, or call ${PHONES[1]}.`,
          `Tell us which course you want and ask for the fee. The new batch starts on ${START}.`,
          "Visit the office in Aaly Plaza, Fazal-e-Haq Road, Blue Area, before you enrol.",
        ],
      },
      {
        h2: "Looking for a Job With Us?",
        paragraphs: [`If you already have visa or ticketing experience, send your CV on WhatsApp to ${PHONES[0]} and ask about current openings.`],
      },
    ],
    faqs: [
      { question: "How long are the visa consultant and ticketing courses?", answer: "The Visa Consultant course takes 3 months and the Airline Ticketing Officer course takes 2 months. Both run 2 hours a day, 5 days a week." },
      { question: "What is the course fee?", answer: `The fee is given on request. Call or WhatsApp ${PHONES[0]}, or call ${PHONES[1]}.` },
      { question: "When does the next batch start?", answer: `The new batch starts on ${START}. Contact us before then to reserve a place.` },
      { question: "What qualification do I need?", answer: "You should be a graduate or have at least FSc (intermediate), and be computer literate." },
      { question: "Will I get a certificate?", answer: "Yes. O.S Travel & Tours, an IATA and DTS approved travel agency, issues a certificate when you complete the course." },
      { question: "Is a job guaranteed?", answer: "A job is guaranteed for the best-performing students of each batch. Other students get career support." },
      { question: "Which ticketing system will I learn?", answer: "Sabre GDS, including flight reservations, PNR and ticketing, fare calculation, reissue and refund." },
      { question: "Can women join the courses?", answer: "Yes. Both courses are open to male and female students." },
      { question: "Where are the classes held?", answer: "At the O.S Travel & Tours office in Aaly Plaza, Fazal-e-Haq Road, Blue Area, Islamabad." },
    ],
    related: [
      { label: "About O.S Travel & Tours", path: "/about/" },
      { label: "Our office in Blue Area", path: "/branches/islamabad-blue-area/" },
      { label: "Licences and registration", path: "/about/registrations-and-licenses/" },
      { label: "Air ticketing", path: "/air-ticketing/" },
    ],
    side: {
      title: "Fee & Admission",
      whatsappText: "Hi O.S Travel, I want to join a training course. Please send me the fee for the batch starting on 1 January.",
      whatsappLabel: PHONES[0],
      phone: PHONES[1],
    },
    schema: [
      course("Visa Consultant Course", "Three-month practical course in visa consultancy, documentation, case handling and file preparation in Islamabad.", WEEKLY, VISA_TOPICS),
      course("Airline Ticketing Officer Course", "Two-month practical course in Sabre GDS, reservations, ticketing, fares, reissue and refund in Islamabad.", WEEKLY, TICKET_TOPICS),
    ],
  },
];
