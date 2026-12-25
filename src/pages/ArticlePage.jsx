import { Link } from "react-router-dom";
import { articleBySlug, articleSections } from "../data/articles";
import { site } from "../data/site";
import SEO from "../components/SEO";
import FAQAccordion from "../components/FAQAccordion";
import ServiceSchema from "../components/ServiceSchema";
import ContentSections from "../components/ContentSections";
import NotFound from "./NotFound";

// Interface text for pages written in another language (a.lang).
const UI = {
  en: {
    home: "Home", faq: "Frequently Asked Questions", faqSub: undefined, related: "Related Pages",
    side: "Talk to Our Visa Desk", whatsapp: "WhatsApp", call: "Call", prices: "Visa price list →", contact: "Contact & office hours →",
    switchTo: { lang: "ur", label: "یہ گائیڈ اردو میں پڑھیں" }, official: "Official source:",
  },
  ur: {
    home: "ہوم", faq: "اکثر پوچھے جانے والے سوالات", faqSub: "عام سوالات کے مختصر جوابات۔", related: "متعلقہ صفحات",
    side: "ہمارے ویزا ڈیسک سے بات کریں", whatsapp: "واٹس ایپ", call: "کال کریں", prices: "ویزا قیمتوں کی فہرست ←", contact: "رابطہ اور دفتری اوقات ←",
    switchTo: { lang: "en", label: "Read this guide in English" }, official: "سرکاری ذریعہ:",
  },
};

// Hub, service and city pages — /{slug}/ — see src/data/articles.js.
export default function ArticlePage({ slug }) {
  const a = articleBySlug[slug];
  if (!a) return <NotFound />;
  const sec = articleSections[a.kind];
  const lang = a.lang || "en";
  const t = UI[lang];
  const rtl = lang === "ur";
  const altPath = a.hreflang?.[t.switchTo.lang];
  const crumb = a.crumb || sec.crumb;
  const phone = a.side?.phone || site.phones[0];
  const waText = encodeURIComponent(
    a.side?.whatsappText ||
      (rtl ? `السلام علیکم، میں نے "${a.h1}" پڑھا ہے، رہنمائی درکار ہے۔` : `Hi O.S Travel, I'm reading "${a.h1}" and would like some help.`)
  );

  return (
    <>
      <SEO
        title={a.title}
        description={a.metaDescription}
        image={a.image}
        path={a.path}
        breadcrumbs={[{ name: t.home, url: "/" }, { name: crumb, url: sec.crumbPath }, { name: a.h1 }]}
        lang={lang}
        hreflang={a.hreflang}
      />
      {(a.kind === "service" || a.kind === "pilgrimage") && (
        <ServiceSchema id={`article-${a.slug}`} name={a.h1} description={a.metaDescription} url={`https://ostravels.com${a.path}`} />
      )}

      {(a.schema || []).map((s) => (
        <script key={s.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <div lang={lang} dir={rtl ? "rtl" : "ltr"} className={rtl ? "is-rtl" : undefined}>
      <div className="page__header">
        <div className="section__container">
          <h1>{a.h1}</h1>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol className="breadcrumb__list">
              <li><Link to="/">{t.home}</Link></li>
              <li>/</li>
              <li><Link to={sec.crumbPath}>{crumb}</Link></li>
              <li>/</li>
              <li aria-current="page">{a.h1}</li>
            </ol>
          </nav>
          {altPath && (
            <p className="lang-switch">
              <Link to={altPath} hrefLang={t.switchTo.lang} lang={t.switchTo.lang} dir={t.switchTo.lang === "ur" ? "rtl" : "ltr"}>
                <i className="ri-translate-2" aria-hidden="true"></i> {t.switchTo.label}
              </Link>
            </p>
          )}
        </div>
      </div>

      <div className="country__content">
        <section className="section__container">
          <div className="detail__grid">
            <article className="detail__main landing__body">
              {a.intro.map((p, i) => <p key={i} className={i === 0 ? "landing__lead" : undefined}>{p}</p>)}
              <ContentSections sections={a.sections} />
              <FAQAccordion items={a.faqs} id={`article-${a.slug}`} title={t.faq} {...(a.faqLead || t.faqSub ? { subtitle: a.faqLead || t.faqSub } : {})} />
              {a.official && (
                <p>
                  {t.official}{" "}
                  <a href={a.official.url} target="_blank" rel="noopener noreferrer nofollow">{a.official.label}</a>
                </p>
              )}
              {a.related.length > 0 && (
                <section>
                  <h2>{t.related}</h2>
                  <ul className="req__list">
                    {a.related.map((l) => (
                      <li key={l.path}><i className="ri-arrow-right-circle-fill"></i> <Link to={l.path}>{l.label}</Link></li>
                    ))}
                  </ul>
                </section>
              )}
            </article>

            <aside className="detail__side">
              <h2 className="side__title">{a.side?.title || t.side}</h2>
              <p>{site.address}</p>
              <div className="side__actions">
                <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
                  <i className="ri-whatsapp-fill"></i> {t.whatsapp} <bdi>{a.side?.whatsappLabel || site.phones[1]}</bdi>
                </a>
                <a href={`tel:${phone.replace(/-/g, "")}`} className="btn">
                  <i className="ri-phone-fill"></i> {t.call} <bdi>{phone}</bdi>
                </a>
                {!a.side && <Link to="/visa-guides/" className="side__link">{t.prices}</Link>}
                <Link to="/contact/" className="side__link">{t.contact}</Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
      </div>
    </>
  );
}
