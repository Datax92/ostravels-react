import { Link } from "react-router-dom";
import { countryByKey, guidePath, agencyPath, consultantPath } from "../data/countryDirectory";
import { consultantContent } from "../data/consultantContent";
import { guideContent, agencyContent } from "../data/landingContent";
import { site } from "../data/site";
import { baseKeywords } from "../data/seoKeywords";
import SEO from "../components/SEO";
import FAQAccordion from "../components/FAQAccordion";
import ServiceSchema from "../components/ServiceSchema";
import ContentSections from "../components/ContentSections";
import NotFound from "./NotFound";

// Renders both keyword landing pages:
//   type="guide"  → /{key}-visa-for-pakistani/
//   type="agency" → /best-travel-agency-for-{key}-visa/
//   type="consultant" → /{key}-visa-consultant-in-islamabad/
export default function CountryLanding({ type, countryKey }) {
  const entry = countryByKey[countryKey];
  if (!entry) return <NotFound />;

  const c = type === "agency" ? agencyContent(entry) : type === "consultant" ? consultantContent(entry) : guideContent(entry);
  const path = type === "agency" ? agencyPath(entry.key) : type === "consultant" ? consultantPath(entry.key) : guidePath(entry.key);
  const n = entry.name;

  const keywords = type === "consultant"
    ? [
        `${n} Visa Consultant in Islamabad`,
        `${n} Visa Consultant in Pakistan`,
        `${n} Visit Visa Consultant`,
        `${n} Visa Consultancy Islamabad`,
        `${n} Visa Advice Pakistan`,
        ...baseKeywords,
      ]
    : type === "agency"
    ? [
        `Best Travel Agent for ${n} Visa`,
        `Best Travel Agency for ${n} Visa`,
        `${n} Visa Agent in Pakistan`,
        `${n} Visa Agent Islamabad`,
        `Best ${n} Visa Agent in Pakistan`,
        `${n} Visa Service Islamabad`,
        ...baseKeywords,
      ]
    : [
        `${n} Visa for Pakistani`,
        `${n} Visa for Pakistani Citizens`,
        `${n} Visa Requirements for Pakistani`,
        `${n} Visa Fee in Pakistan`,
        `${n} Visa from Pakistan`,
        `${n} Visit Visa Pakistan`,
        ...baseKeywords,
      ];

  const waText = encodeURIComponent(`Hi O.S Travel, I want to apply for a ${n} visa. Please share the requirements and price.`);

  return (
    <>
      <SEO
        title={c.title}
        description={c.metaDescription}
        keywords={keywords}
        image={entry.image}
        path={path}
        breadcrumbs={[
          { name: "Home", url: "/" },
          type === "consultant"
            ? { name: "Visa Consultants", url: "/visa-consultant-in-islamabad/" }
            : { name: "Visa Guides", url: "/visa-guides/" },
          { name: c.h1 },
        ]}
      />
      <ServiceSchema
        id={`landing-${type}-${entry.key}`}
        name={`${n} Visa Services for Pakistani Citizens`}
        description={c.metaDescription}
        url={`https://ostravels.com${path}`}
      />

      <div className="country__hero">
        <img
          src={entry.image}
          alt={`${n} visa for Pakistani citizens — O.S Travel & Tours Islamabad`}
          width="1200"
          height="500"
          fetchPriority="high"
          decoding="async"
        />
        <div className="country__hero-overlay" />
        <div className="country__hero-content">
          <h1>{c.h1}</h1>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol className="breadcrumb__list">
              <li><Link to="/">Home</Link></li>
              <li>/</li>
              <li>{type === "consultant"
                ? <Link to="/visa-consultant-in-islamabad/">Visa Consultants</Link>
                : <Link to="/visa-guides/">Visa Guides</Link>}</li>
              <li>/</li>
              <li aria-current="page">{n}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="country__content">
        <section className="section__container">
          <div className="detail__grid">
            <article className="detail__main landing__body">
              {c.intro.map((p, i) => <p key={i} className={i === 0 ? "landing__lead" : undefined}>{p}</p>)}

              <ContentSections sections={c.sections} />

              {type === "agency" && (
                <section>
                  <h2>What Our Clients Say</h2>
                  <div className="landing__quotes">
                    {site.testimonials.map((t) => (
                      <blockquote key={t.name}>
                        <p>“{t.quote}”</p>
                        <cite>— {t.name}</cite>
                      </blockquote>
                    ))}
                  </div>
                  <Link to="/reviews/" className="landing__more">Read all client reviews →</Link>
                </section>
              )}

              {c.official && (
                <div className="official__box">
                  <h3><i className="ri-government-line"></i> Official Source</h3>
                  <p>
                    Requirements are checked against the official portal. Rules and fees can change without notice, so always confirm before travel:
                  </p>
                  <a href={c.official.url} target="_blank" rel="noopener noreferrer nofollow">
                    {c.official.label} <i className="ri-external-link-line"></i>
                  </a>
                </div>
              )}

              <FAQAccordion items={c.faqs} id={`landing-${type}-${entry.key}`} />

              {c.related?.length > 0 && (
                <section>
                  <h2>Related Pages</h2>
                  <ul className="req__list">
                    {[c.crossLink, ...c.related].map((l) => (
                      <li key={l.path}><i className="ri-arrow-right-circle-fill"></i> <Link to={l.path}>{l.label}</Link></li>
                    ))}
                  </ul>
                </section>
              )}
            </article>

            <aside className="detail__side">
              <h2 className="side__title">{n} Visa</h2>
              {entry.data.facts.filter((f) => f.highlight).map((f) => (
                <div className="stat stat--price" key={f.label}>
                  <span>{f.label}</span>
                  <span>{f.value}</span>
                </div>
              ))}
              <div className="side__actions">
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <i className="ri-whatsapp-fill"></i> Apply on WhatsApp
                </a>
                <Link to={entry.servicePath} className="btn">
                  {n} Visa Service Details
                </Link>
                <Link to={c.crossLink.path} className="side__link">
                  {c.crossLink.label} →
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
