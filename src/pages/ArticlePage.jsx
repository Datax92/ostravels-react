import { Link } from "react-router-dom";
import { articleBySlug, articleSections } from "../data/articles";
import { site } from "../data/site";
import SEO from "../components/SEO";
import FAQAccordion from "../components/FAQAccordion";
import ServiceSchema from "../components/ServiceSchema";
import ContentSections from "../components/ContentSections";
import NotFound from "./NotFound";

// Hub, service and city pages — /{slug}/ — see src/data/articles.js.
export default function ArticlePage({ slug }) {
  const a = articleBySlug[slug];
  if (!a) return <NotFound />;
  const sec = articleSections[a.kind];
  const waText = encodeURIComponent(`Hi O.S Travel, I'm reading "${a.h1}" and would like some help.`);

  return (
    <>
      <SEO
        title={a.title}
        description={a.metaDescription}
        image={a.image}
        path={a.path}
        breadcrumbs={[{ name: "Home", url: "/" }, { name: sec.crumb, url: sec.crumbPath }, { name: a.h1 }]}
      />
      {a.kind === "service" && (
        <ServiceSchema id={`article-${a.slug}`} name={a.h1} description={a.metaDescription} url={`https://ostravels.com${a.path}`} />
      )}

      <div className="page__header">
        <div className="section__container">
          <h1>{a.h1}</h1>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol className="breadcrumb__list">
              <li><Link to="/">Home</Link></li>
              <li>/</li>
              <li><Link to={sec.crumbPath}>{sec.crumb}</Link></li>
              <li>/</li>
              <li aria-current="page">{a.h1}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="country__content">
        <section className="section__container">
          <div className="detail__grid">
            <article className="detail__main landing__body">
              {a.intro.map((p, i) => <p key={i} className={i === 0 ? "landing__lead" : undefined}>{p}</p>)}
              <ContentSections sections={a.sections} />
              <FAQAccordion items={a.faqs} id={`article-${a.slug}`} />
              {a.related.length > 0 && (
                <section>
                  <h2>Related Pages</h2>
                  <ul className="req__list">
                    {a.related.map((l) => (
                      <li key={l.path}><i className="ri-arrow-right-circle-fill"></i> <Link to={l.path}>{l.label}</Link></li>
                    ))}
                  </ul>
                </section>
              )}
            </article>

            <aside className="detail__side">
              <h2 className="side__title">Talk to Our Visa Desk</h2>
              <p>{site.address}</p>
              <div className="side__actions">
                <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
                  <i className="ri-whatsapp-fill"></i> WhatsApp {site.phones[2]}
                </a>
                <a href={`tel:${site.phones[0].replace(/-/g, "")}`} className="btn">
                  <i className="ri-phone-fill"></i> Call {site.phones[0]}
                </a>
                <Link to="/visa-guides/" className="side__link">Visa price list →</Link>
                <Link to="/contact/" className="side__link">Contact & office hours →</Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
