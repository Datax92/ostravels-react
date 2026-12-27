import SEO from "../components/SEO";
import { golfPage, golfHtml } from "../data/golfPackage";

const breadcrumbs = [{ name: "Home", url: "/" }, { name: "Islamabad Golf Tour Package" }];
const markup = { __html: golfHtml };

// Previous / next buttons of the photo sliders.
function onClick(e) {
  const btn = e.target.closest("[data-golf-go]");
  if (!btn) return;
  const box = e.currentTarget.querySelector(`[data-golf-box="${btn.dataset.golfGo}"]`);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  box?.scrollBy({ left: Number(btn.dataset.golfDir) * box.clientWidth, behavior: still ? "auto" : "smooth" });
}

export default function GolfPackage() {
  return (
    <>
      <SEO
        title={golfPage.title}
        description={golfPage.description}
        image={golfPage.image}
        path={golfPage.path}
        breadcrumbs={breadcrumbs}
      />
      <div onClick={onClick} dangerouslySetInnerHTML={markup} />
    </>
  );
}
