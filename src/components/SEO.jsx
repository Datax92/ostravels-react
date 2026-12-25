import { useEffect } from "react";
import { brandTitle, clampDescription } from "../data/seoText";
// ===============================================================================
// ==== EDIT YOUR LIVE DOMAIN HERE (used for canonical + og:url + og:image) ====
const SITE_URL = "https://ostravels.com";
const SITE_NAME = "O.S Travel & Tours";
const DEFAULT_IMAGE = `${SITE_URL}/img/og-cover.jpg`;
const ORG_REF = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, "name": SITE_NAME, "url": `${SITE_URL}/`, "logo": { "@type": "ImageObject", "url": `${SITE_URL}/favicon/logo.png`, "width": 1536, "height": 1024 } };
// ===============================================================================

function setMetaTag(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkTag(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(id, data) {
  if (!data) return;
  let el = document.head.querySelector(`script[data-seo-id="${id}"]`);
  if (!el) {
    el = document.createElement("script");
    el.setAttribute("type", "application/ld+json");
    el.setAttribute("data-seo-id", id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data, null, 2);
}

/**
 * Drop <SEO .../> at the top of any page component.
 *
 * <SEO
 *   title="Malaysia Visa"
 *   description="Best Malaysia visa services for Pakistani citizens..."
 *   keywords={["Best Malaysia Visa Services", "Malaysia Visa Islamabad", ...]}
 *   image={country.image}
 *   path="/visa/malaysia-visa/"
 *   type="website"        // or "article"
 *   breadcrumbs={[{ name: "Home", url: "/" }, { name: "Visa", url: "/visa/" }, { name: "Malaysia" }]}
 *   datePublished="2025-01-01"  // for article type
 *   dateModified="2025-06-01"   // for article type
 *   noindex={false}
 * />
 */
export default function SEO({
  title,
  description,
  keywords = [],
  image = DEFAULT_IMAGE,
  path = "/",
  type = "website",
  breadcrumbs = null,
  datePublished = null,
  dateModified = null,
  noindex = false,
  lang = "en",
  hreflang = null,
}) {
  useEffect(() => {
    // Shared rules with the prerenderer (src/data/seoText.js): brand is added
    // only when it fits, so the keyword part of the title is never cut.
    const fullTitle = brandTitle(title);
    description = clampDescription(description);
    document.title = fullTitle;

    // Ensure canonical always uses trailing slash
    const canonicalUrl = `${SITE_URL}${path.endsWith("/") ? path : path + "/"}`;
    const keywordString = Array.isArray(keywords) ? keywords.join(", ") : keywords;
    const ogImage = image || DEFAULT_IMAGE;

    // ── Primary meta tags ──────────────────────────────────────────────────────
    setMetaTag("name", "description", description);
    setMetaTag("name", "keywords", keywordString);
    setMetaTag("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");
    setMetaTag("name", "author", SITE_NAME);
    setLinkTag("canonical", canonicalUrl);

    // ── Geo / Location tags ────────────────────────────────────────────────────
    setMetaTag("name", "geo.region", "PK-IS");
    setMetaTag("name", "geo.placename", "Islamabad, Pakistan");
    setMetaTag("name", "geo.position", "33.7178;73.0734");
    setMetaTag("name", "ICBM", "33.7178, 73.0734");

    // ── Open Graph ────────────────────────────────────────────────────────────
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", ogImage);
    setMetaTag("property", "og:image:width", "1200");
    setMetaTag("property", "og:image:height", "630");
    setMetaTag("property", "og:image:alt", fullTitle);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:type", type === "article" ? "article" : "website");
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("property", "og:locale", lang === "ur" ? "ur_PK" : "en_PK");

    // ── Language: <html lang> (RTL is set on the page content only) and hreflang alternates ─────────────────────
    document.documentElement.lang = lang;
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (hreflang) {
      const alts = [...Object.entries(hreflang), ["x-default", hreflang.en]];
      for (const [code, href] of alts) {
        const el = document.createElement("link");
        el.setAttribute("rel", "alternate");
        el.setAttribute("hreflang", code);
        el.setAttribute("href", `${SITE_URL}${href}`);
        document.head.appendChild(el);
      }
    }
    if (type === "article" && datePublished) {
      setMetaTag("property", "article:published_time", datePublished);
      setMetaTag("property", "article:modified_time", dateModified || datePublished);
      setMetaTag("property", "article:author", SITE_NAME);
      setMetaTag("property", "article:section", "Travel & Visa");
    }

    // ── Twitter Card ──────────────────────────────────────────────────────────
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:site", "@ostravels");
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", ogImage);
    setMetaTag("name", "twitter:image:alt", fullTitle);

    // ── JSON-LD: BreadcrumbList ───────────────────────────────────────────────
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          ...(crumb.url ? { "item": `${SITE_URL}${crumb.url}` } : {}),
        })),
      };
      setJsonLd("breadcrumbs", breadcrumbSchema);
    } else {
      // Remove old breadcrumb LD if no breadcrumbs
      const old = document.head.querySelector('script[data-seo-id="breadcrumbs"]');
      if (old) old.remove();
    }

    // ── JSON-LD: WebPage ──────────────────────────────────────────────────────
    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": type === "article" ? "Article" : "WebPage",
      "name": fullTitle,
      "description": description,
      "url": canonicalUrl,
      "image": ogImage,
      "isPartOf": { "@type": "WebSite", "@id": `${SITE_URL}/#website`, "url": `${SITE_URL}/`, "name": SITE_NAME },
      "publisher": ORG_REF,
      ...(type === "article" && datePublished ? {
        "datePublished": datePublished,
        "dateModified": dateModified || datePublished,
        "author": ORG_REF,
      } : {}),
    };
    setJsonLd("webpage", webPageSchema);

  }, [title, description, keywords, image, path, type, breadcrumbs, datePublished, dateModified, noindex, lang, JSON.stringify(hreflang)]);

  return null;
}
