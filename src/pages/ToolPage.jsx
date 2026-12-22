import { Link } from "react-router-dom";
import { tools, toolBySlug, toolPath, toolsHub } from "../data/tools";
import SEO from "../components/SEO";
import FAQAccordion from "../components/FAQAccordion";
import NotFound from "./NotFound";
import FeeCalculator from "../components/tools/FeeCalculator";
import SchengenCalculator from "../components/tools/SchengenCalculator";
import DocumentChecklist from "../components/tools/DocumentChecklist";
import VisaFinder from "../components/tools/VisaFinder";
import ApplyByPlanner from "../components/tools/ApplyByPlanner";
import UmrahCalculator from "../components/tools/UmrahCalculator";
import CurrencyConverter from "../components/tools/CurrencyConverter";

// Widgets ship with the page (no second lazy load) so nothing shifts in.
const WIDGETS = {
  "visa-fee-calculator": FeeCalculator,
  "schengen-90-180-calculator": SchengenCalculator,
  "visa-document-checklist": DocumentChecklist,
  "visa-finder-pakistani-passport": VisaFinder,
  "visa-apply-by-date-planner": ApplyByPlanner,
  "umrah-cost-calculator": UmrahCalculator,
  "currency-converter": CurrencyConverter,
};

function Breadcrumb({ current }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <ol className="breadcrumb__list">
        <li><Link to="/">Home</Link></li>
        <li>/</li>
        {current ? (
          <>
            <li><Link to="/tools/">Travel Tools</Link></li>
            <li>/</li>
            <li aria-current="page">{current}</li>
          </>
        ) : (
          <li aria-current="page">Travel Tools</li>
        )}
      </ol>
    </nav>
  );
}

export function ToolCards({ exclude }) {
  return (
    <ul className="tools__grid">
      {tools.filter((t) => t.slug !== exclude).map((t) => (
        <li key={t.slug}>
          <Link to={toolPath(t.slug)} className="tools__card">
            <span className="tools__icon"><i className={t.icon}></i></span>
            <span className="tools__name">{t.title}</span>
            <span className="tools__short">{t.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ToolsIndex() {
  return (
    <>
      <SEO
        title={toolsHub.title}
        description={toolsHub.metaDescription}
        path="/tools/"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Travel Tools" }]}
      />
      <div className="page__header">
        <div className="section__container">
          <h1>{toolsHub.h1}</h1>
          <Breadcrumb />
        </div>
      </div>
      <section className="section__container">
        <p className="section__description">{toolsHub.intro}</p>
        <ToolCards />
      </section>
    </>
  );
}

export default function ToolPage({ slug }) {
  const t = toolBySlug[slug];
  const Widget = WIDGETS[slug];
  if (!t || !Widget) return <NotFound />;

  return (
    <>
      <SEO
        title={t.title}
        description={t.metaDescription}
        path={toolPath(t.slug)}
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Travel Tools", url: "/tools/" }, { name: t.h1 }]}
      />
      <div className="page__header">
        <div className="section__container">
          <h1>{t.h1}</h1>
          <Breadcrumb current={t.h1} />
        </div>
      </div>

      <section className="section__container tool__page">
        <p className="landing__lead">{t.intro[0]}</p>
        <Widget />

        <div className="tool__text">
          {t.intro.slice(1).map((p) => <p key={p}>{p}</p>)}
          <h2>How to Use the {t.title.replace(/ for Pakistani.*$/, "")}</h2>
          <ol className="tool__steps">
            {t.how.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <FAQAccordion items={t.faqs} id={`tool-${t.slug}`} />
          <h2>More Free Travel Tools</h2>
          <ToolCards exclude={t.slug} />
        </div>
      </section>
    </>
  );
}
