import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { site } from "../data/site";
import SEO from "../components/SEO";
import TravelCard from "../components/TravelCard";
import FileProcCard from "../components/FileProcCard";
import DropboxCard from "../components/DropboxCard";
import { baseKeywords } from "../data/baseKeywords";
import CountrySearch from "../components/CountrySearch";
import FacebookFeed from "../components/FacebookFeed";
import { osPrices, formatPrice } from "../data/pricing";
import { countryMeta } from "../data/fileProcessingMeta";
import { fileMenuIndex } from "../data/menuIndex.generated";
import { tools, toolPath } from "../data/tools";

// Hero slides live in /public/img/hero/ with stable URLs so the prerendered
// homepage can preload slide 1 (the LCP image) before any JavaScript runs.
// Slides 2 & 3 are mounted only after first paint. Keep in sync with
// scripts/prerender.js (HERO_* constants).
const heroSrcSet = (n) => [640, 768, 1024, 1600].map((w) => `/img/hero/hero-${n}-${w}.webp ${w}w`).join(", ");
// Natural sizes of the three banners (they have different aspect ratios).
const HERO_DIMS = [[1600, 572], [1600, 860], [1600, 815]];
const HERO_SIZES = "(min-width: 1024px) 560px, 92vw";
const heroSlides = [1, 2, 3].map((n) => ({
  src: `/img/hero/hero-${n}-1024.webp`,
  srcSet: heroSrcSet(n),
  bg: `/img/hero/hero-${n}-640.webp`,
  w: HERO_DIMS[n - 1][0],
  h: HERO_DIMS[n - 1][1],
  alt: [
    "O.S Travel & Tours — 6 continents and 50 countries, your journey begins here",
    "Solo or group travel for young and senior travellers — O.S Travel & Tours",
    "Your journey, our passion — holiday packages by O.S Travel & Tours",
  ][n - 1],
}));
const AUTOPLAY_MS = 6000;

const quickLinks = [
  { to: "/visa/dubai-uae-visa/", label: "Dubai Visa" },
  { to: "/visa/malaysia-visa/", label: "Malaysia" },
  { to: "/visa/thailand-visa/", label: "Thailand" },
  { to: "/schengen-visa-file-processing/", label: "Schengen" },
  { to: "/schengen-visa-file-processing/united-kingdom-uk-visa/", label: "UK Visa" },
  { to: "/umrah-packages/", label: "Umrah" },
];

const trustPoints = [
  { icon: "ri-shield-check-fill", text: "Govt. DTS licensed" },
  { icon: "ri-verified-badge-line", text: "Embassy drop-box agent" },
  { icon: "ri-map-pin-line", text: "Blue Area, Islamabad" },
];

const services = [
  { icon: "ri-passport-fill", title: "Visa Services", desc: "Complete assistance with visa application, document preparation and submission." },
  { icon: "ri-flight-takeoff-fill", title: "Air Ticketing", desc: "Domestic and international flight ticket booking for your trips." },
  { icon: "ri-hotel-fill", title: "Hotel Booking", desc: "Reliable hotel reservations at your destination, handled for you." },
  { icon: "ri-shield-check-fill", title: "Travel Insurance", desc: "Insurance coverage to keep you protected throughout your journey." },
  { icon: "ri-file-list-3-fill", title: "Visa File Processing", desc: "Full file preparation and processing for Schengen and other visas." },
  { icon: "ri-bank-fill", title: "Bank Accounts", desc: "Guidance and support related to bank account requirements for travel." },
];

const featuredVisaCards = [
  {
    slug: "malaysia-visa",
    name: "Malaysia",
    location: "Islamabad, Pakistan • Malaysia Embassy",
    overview: "eVisa or sticker visa for Pakistani travelers. Tourism or business, valid up to 30 days stay.",
    price: 15000,
    pricePeriod: "PKR / eVisa",
    img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=60&w=480&auto=format&fit=crop",
  },
  {
    slug: "singapore-visa",
    name: "Singapore",
    location: "Islamabad, Pakistan • ICA Authorized Agent",
    overview: "Online eVisa via ICA authorized agent. Fast, secure, reference number within 24 hours.",
    price: 18000,
    pricePeriod: "PKR / Visa",
    img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=60&w=480&auto=format&fit=crop",
  },
  {
    slug: "thailand-visa",
    name: "Thailand",
    location: "Islamabad, Pakistan • Thailand Embassy",
    overview: "Tourist visa processing, embassy authorized. Return ticket & hotel booking arranged for you.",
    price: 15000,
    pricePeriod: "PKR / Visa",
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=60&w=480&auto=format&fit=crop",
  },
  {
    slug: "turkey-visa",
    name: "Turkey",
    location: "Islamabad, Pakistan • Turkish Embassy",
    overview: "eVisa & sticker visa support for tourism or business. Fast document review and submission.",
    price: 16000,
    pricePeriod: "PKR / Visa",
    img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=60&w=480&auto=format&fit=crop",
  },
  {
    slug: "hongkong-visa",
    name: "Hong Kong",
    location: "Islamabad, Pakistan • HK Consulate",
    overview: "Visa processing for business & tourism visits. Full document prep and submission handled.",
    price: 17000,
    pricePeriod: "PKR / Visa",
    img: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?q=60&w=480&auto=format&fit=crop",
  },
  {
    slug: "saudi-arabia-visa",
    name: "Saudi Arabia",
    location: "Islamabad, Pakistan • Saudi Embassy",
    overview: "Visit, Umrah & business visa support with complete documentation assistance.",
    price: 20000,
    pricePeriod: "PKR / Visa",
    img: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=60&w=480&auto=format&fit=crop",
  },
];

const dropboxCountries = [
  {
    code: "my",
    country: "Malaysia",
    img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=60&w=480&auto=format&fit=crop",
    flag: "https://hatscripts.github.io/circle-flags/flags/my.svg",
    accent: "#d6291e",
    href: "/visa/malaysia-visa/",
  },
  {
    code: "th",
    country: "Thailand",
    img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=60&w=480&auto=format&fit=crop",
    flag: "https://hatscripts.github.io/circle-flags/flags/th.svg",
    accent: "#1e63d6",
    href: "/visa/thailand-visa/",
  },
  {
    code: "id",
    country: "Indonesia",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=60&w=480&auto=format&fit=crop",
    flag: "https://hatscripts.github.io/circle-flags/flags/id.svg",
    accent: "#d6291e",
    href: "/visa/indonesia-visa/",
  },
  {
    code: "vn",
    country: "Vietnam",
    img: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=60&w=480&auto=format&fit=crop",
    flag: "https://hatscripts.github.io/circle-flags/flags/vn.svg",
    accent: "#c9c515",
    href: "/visa/vietnam-visa/",
  },
];

// Featured cards always show the current price from pricing.js.
function withLivePrice(card) {
  const entry = osPrices[card.slug];
  if (!entry) return card;
  return { ...card, price: entry.price, pricePeriod: `${entry.currency} / ${entry.options && !entry.singlePrice ? "From" : "Visa"}` };
}

// File-processing cards built from the shared country metadata.
const SHORT = { "United Kingdom (UK)": "United Kingdom", "United States (USA)": "United States" };
function fileCard(slug) {
  const meta = countryMeta[slug];
  const name = fileMenuIndex.find((c) => c.slug === slug)?.name || slug;
  const entry = osPrices[slug];
  return {
    slug,
    country: SHORT[name] || name,
    img: meta.img.replace("w=1200", "w=500"),
    flag: `https://hatscripts.github.io/circle-flags/flags/${meta.flag}.svg`,
    accent: meta.accent,
    gradient: `linear-gradient(145deg, ${meta.accent}66 0%, ${meta.accent}33 50%, rgba(255,255,255,0.12) 100%)`,
    price: entry ? formatPrice(entry.price, entry.currency) : null,
  };
}

const schengenCards = [
  "france-visa", "germany-visa", "italy-visa", "spain-visa", "netherlands-visa", "switzerland-visa",
  "belgium-visa", "portugal-visa", "greece-visa", "austria-visa", "poland-visa", "czech-republic-visa",
  "hungary-visa", "denmark-visa", "sweden-visa", "norway-visa",
].filter((s) => countryMeta[s]).map(fileCard);

const westernCards = [
  "united-kingdom-uk-visa", "united-states-usa-visa", "canada-visa", "australia-visa", "new-zealand-visa",
].map(fileCard);

function HomeStar({ filled }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ display: "inline-block" }}>
      <path fill={filled ? "#f5a623" : "#d9d9d9"} d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function HomeAvatar({ src, name }) {
  const [errored, setErrored] = useState(false);
  const initial = (name || "G")[0].toUpperCase();
  const hue =
    (Array.from(name || "G").reduce((acc, c) => acc + c.charCodeAt(0), 0) * 37) % 360;
  const bg = `hsl(${hue},55%,58%)`;

  if (!src || errored) {
    return (
      <div
        aria-hidden="true"
        style={{
          width: 44, height: 44, borderRadius: "50%", background: bg,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: "1.1rem", color: "#fff", flexShrink: 0,
        }}
      >
        {initial}
      </div>
    );
  }
  return (
    <img
      src={src} alt={name} onError={() => setErrored(true)}
      width="44" height="44" loading="lazy" decoding="async"
      style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
    />
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  // FIX 3: Lazy-load reviews — start empty, populate after first render
  const [homeReviews, setHomeReviews] = useState([]);

  const CARDS = 3;
  const totalSlides = Math.ceil(homeReviews.length / CARDS);

  // Slides 2 & 3 are only mounted after first paint, then autoplay starts.
  const [slidesReady, setSlidesReady] = useState(false);
  useEffect(() => {
    const ready = setTimeout(() => setSlidesReady(true), 2500);
    return () => clearTimeout(ready);
  }, []);
  // Autoplay pauses while the visitor hovers/focuses the hero, when the tab is
  // hidden, and never runs for people who prefer reduced motion.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!slidesReady || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!document.hidden) setSlide((i) => (i + 1) % heroSlides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [slidesReady, paused]);

  // Load reviews after initial paint (deferred)
  useEffect(() => {
    // Use requestIdleCallback when available to avoid blocking paint
    const load = () => {
      import("../data/reviews.json").then((mod) => {
        const data = mod.default || mod;
        const filtered = (data.reviews || []).filter((r) => r.text?.trim()).slice(0, 12);
        setHomeReviews(filtered);
      });
    };
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(load, { timeout: 2000 });
      return () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(load, 200);
      return () => clearTimeout(id);
    }
  }, []);

  const goTo = (i) => { setSlidesReady(true); setSlide((i + heroSlides.length) % heroSlides.length); };
  const prevReview = () => setReviewIdx((i) => (i - 1 + totalSlides) % totalSlides);
  const nextReview = () => setReviewIdx((i) => (i + 1) % totalSlides);
  const visibleReviews = homeReviews.slice(reviewIdx * CARDS, reviewIdx * CARDS + CARDS);

  // FIX 4: Lazy-load ImageAutoSlider — it's below the fold
  const [ImageAutoSlider, setImageAutoSlider] = useState(null);
  useEffect(() => {
    const id = setTimeout(() => {
      import("../components/ImageAutoSlider").then((m) => setImageAutoSlider(() => m.default));
    }, 1500);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <SEO
        title="Best Travel Agency in Islamabad, Pakistan"
        description="O.S Travel & Tours — visa services, Umrah, air ticketing, hotel booking & travel insurance in Islamabad. Apply for Malaysia, Singapore, Thailand & more visas today."
        keywords={[
          "Best Malaysia Visa Services ",
          "Best Singapore Visa Services",
          "Best Thailand Visa Services",
          "Best Saudi Arabia Visa Services",
          "Best Hong Kong Visa Services",
          "Best Turkey Visa Services",
          "Best Umrah Visa Services Islamabad",
          "Best Schengen Visa File Processing",
          ...baseKeywords,
        ]}
        path="/"
        breadcrumbs={[
          { name: "Home" },
        ]}
      />
      <header
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Background: the current slide, blurred and darkened */}
        <div className="hero__bg" aria-hidden="true">
          {heroSlides.map((h, i) =>
            i === 0 || slidesReady ? (
              <img
                key={h.src}
                src={h.bg}
                alt=""
                className={`hero__bg-img ${i === slide ? "active" : ""}`}
                decoding="async"
                width="640"
                height="360"
              />
            ) : null
          )}
          <div className="hero__shade" />
        </div>

        <div className="hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow"><i className="ri-shield-check-fill"></i> Government licensed · {site.stats[0].value} years · {site.stats[1].value} travellers</p>
            <h1>Best Travel Agency in Islamabad, Pakistan &mdash; <span className="hero__accent">Visa Services &amp; Air Ticketing</span></h1>
            <p className="hero__lead">
              Visit visas for 80+ countries, Schengen &amp; UK file processing, Umrah packages, flights and travel insurance &mdash; handled by one trusted team in Blue Area.
            </p>
            <CountrySearch variant="hero" placeholder="Search a country, e.g. Dubai…" />
            <div className="hero__quick" aria-label="Popular visas">
              <span>Popular:</span>
              {quickLinks.map((q) => <Link key={q.to} to={q.to}>{q.label}</Link>)}
            </div>
            <div className="hero__ctas">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi O.S Travel & Tours, I would like to inquire about visa services and air ticketing.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__btn hero__btn--wa"
              >
                <i className="ri-whatsapp-fill"></i> WhatsApp Us Now
              </a>
              <Link to="/contact/" className="hero__btn hero__btn--ghost">
                Book Office Consultation
              </Link>
            </div>
          </div>

          {/* Foreground: the slides shown sharp and uncropped */}
          <div className="hero__media">
            <div className="hero__frame" aria-roledescription="carousel" aria-label="O.S Travel & Tours highlights">
              {heroSlides.map((h, i) =>
                i === 0 || slidesReady ? (
                  <img
                    key={h.src}
                    src={h.src}
                    srcSet={h.srcSet}
                    sizes={HERO_SIZES}
                    alt={h.alt}
                    aria-hidden={i !== slide}
                    className={`hero__slide ${i === slide ? "active" : ""}`}
                    fetchPriority={i === 0 ? "high" : "low"}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    width={h.w}
                    height={h.h}
                  />
                ) : null
              )}
            </div>
            <div className="hero__controls">
              <button type="button" className="hero__arrow" onClick={() => goTo(slide - 1)} aria-label="Previous slide">
                <i className="ri-arrow-left-s-line"></i>
              </button>
              {heroSlides.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  className={`hero__dot ${i === slide ? "active" : ""}`}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === slide}
                  onClick={() => goTo(i)}
                />
              ))}
              <button type="button" className="hero__arrow" onClick={() => goTo(slide + 1)} aria-label="Next slide">
                <i className="ri-arrow-right-s-line"></i>
              </button>
            </div>
          </div>
        </div>

        <ul className="hero__trust">
          {trustPoints.map((t) => <li key={t.text}><i className={t.icon}></i> {t.text}</li>)}
        </ul>
      </header>

      <div className="home__content">
        <section className="section__container" style={{ background: "var(--extra-light)" }}>
          <h2 className="section__header">Visa Services</h2>
          <p className="section__description">Popular visa destinations we help clients with</p>
          <div className="card__grid visa__grid">
            {featuredVisaCards.map((c) => (
              <TravelCard key={c.slug} {...withLivePrice(c)} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/visa/" className="btn">Explore All Visa Services</Link>
          </div>
        </section>

        <section className="section__container">
          <h2 className="section__header">Europe &amp; Schengen Visa File Processing</h2>
          <p className="section__description">
            One Schengen visa covers 29 European countries — complete file preparation for {formatPrice(osPrices["france-visa"].price)} (embassy fee separate)
          </p>
          <div className="dropbox__grid dropbox__grid--compact">
            {schengenCards.map((c) => (
              <FileProcCard key={c.slug} {...c} />
            ))}
          </div>
        </section>

        <section className="section__container">
          <h2 className="section__header">UK, USA, Canada, Australia &amp; New Zealand</h2>
          <p className="section__description">Visa file processing for the world's most in-demand destinations</p>
          <div className="dropbox__grid dropbox__grid--compact">
            {westernCards.map((c) => (
              <FileProcCard key={c.slug} {...c} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/schengen-visa-file-processing/" className="btn">Explore All File Processing</Link>
          </div>
        </section>

        <section className="section__container">
          <h2 className="section__header">Authorized Visa Drop Boxes</h2>
          <p className="section__description">
            O.S Travel & Tours is a verified, embassy-authorized visa drop box agent for Malaysia, Thailand, Indonesia and Vietnam — submit your documents through a trusted, officially recognized channel
          </p>
          <div className="dropbox__grid dropbox__grid--authorized">
            {dropboxCountries.map((d) => (
              <DropboxCard key={d.code} {...d} />
            ))}
          </div>
        </section>

        <section className="section__container" aria-labelledby="golf-title">
          <h2 className="section__header" id="golf-title">Islamabad Golf Tour Package</h2>
          <p className="section__description">
            Visiting Pakistan? Play three golf courses in six days, with hotel, private car and city tour arranged for you
          </p>
          <Link to="/islamabad-golf-tour-package/" className="golf-card">
            <div className="golf-card__photos">
              <img
                src="/img/golf/golfer-swing.webp"
                alt="Golfer finishing his swing in front of a clubhouse"
                className="golf-card__img golf-card__img--golfer"
                loading="lazy"
                decoding="async"
                width="768"
                height="1024"
              />
              <img
                src="/img/golf/margalla-greens-fairway.webp"
                alt="Margalla Greens golf course in Islamabad with Faisal Mosque behind"
                className="golf-card__img"
                loading="lazy"
                decoding="async"
                width="640"
                height="479"
              />
            </div>
            <div className="golf-card__body">
              <p className="golf-card__price"><b>$900</b> per person, minimum 2 people</p>
              <ul className="golf-card__list">
                <li><i className="ri-checkbox-circle-fill"></i> 6 days, 5 nights in a five-star hotel</li>
                <li><i className="ri-checkbox-circle-fill"></i> 18 holes each at Margalla Greens, Islamabad Club and DHA Pine Hills</li>
                <li><i className="ri-checkbox-circle-fill"></i> Airport pick-up, private car and full-day city tour</li>
              </ul>
              <span className="btn golf-card__btn">View Golf Package <i className="ri-arrow-right-line"></i></span>
            </div>
          </Link>
        </section>

        <section className="section__container">
          <h2 className="section__header">Our Services</h2>
          <p className="section__description">
            Everything you need for a smooth journey, in one place
          </p>
          <div className="card__grid">
            {services.map((s) => (
              <div className="service__card" key={s.title}>
                <span><i className={s.icon}></i></span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FIX 4: Only render ImageAutoSlider once loaded (below fold) */}
        {ImageAutoSlider && (
          <section className="section__container">
            <ImageAutoSlider />
          </section>
        )}

        <section className="section__container banner__container">
          {site.stats.map((s) => (
            <div className="banner__card" key={s.label}>
              <h4>{s.value}</h4>
              <p>{s.label}</p>
            </div>
          ))}
        </section>

        <section className="section__container" aria-labelledby="tools-title">
          <h2 className="section__header" id="tools-title">Free Travel Tools</h2>
          <p className="section__description">
            Plan before you apply — check visa costs, documents, Schengen days and the latest safe date to apply.
          </p>
          <ul className="tools__grid">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link to={toolPath(t.slug)} className="tools__card">
                  <span className="tools__icon"><i className={t.icon}></i></span>
                  <span className="tools__name">{t.title}</span>
                  <span className="tools__short">{t.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section__container network" aria-labelledby="network-title">
          <h2 className="section__header" id="network-title">Our Network of Travel Websites</h2>
          <p className="section__description">
            O.S Travel &amp; Tours is part of a group of Pakistani travel and visa websites — one team, specialised help for every trip.
          </p>
          <div className="network__grid">
            {site.partners.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener" className="network__card">
                <span className="network__icon"><i className="ri-global-line"></i></span>
                <span className="network__name">{new URL(p.url).hostname.replace(/^www\./, "")} <i className="ri-arrow-right-up-line"></i></span>
                <span className="network__note">{p.note}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="section__container fbsection">
          <div className="fbsection__text">
            <h2 className="section__header">Follow Us on Facebook</h2>
            <p className="section__description">
              Daily visa updates, embassy news, Umrah departures and client visa approvals — join 32,000+ travellers
              following O.S Travel &amp; Tours. Scroll the feed to see our latest posts.
            </p>
            <ul className="fbsection__points">
              <li><i className="ri-checkbox-circle-fill"></i> Latest visa approvals &amp; client stories</li>
              <li><i className="ri-checkbox-circle-fill"></i> Embassy rule &amp; fee changes as they happen</li>
              <li><i className="ri-checkbox-circle-fill"></i> Special fares, Umrah &amp; tour packages</li>
            </ul>
          </div>
          <FacebookFeed />
        </section>

        <section className="section__container">
          <h2 className="section__header">What Our Clients Say</h2>
          <p className="section__description">Real feedback from travellers we've assisted</p>

          {homeReviews.length > 0 ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={prevReview}
                aria-label="Previous reviews"
                className="reviews__arrow reviews__arrow--prev"
                style={{
                  position: "absolute", left: "-1.5rem", top: "50%",
                  transform: "translateY(-50%)", zIndex: 2,
                  background: "var(--white)", border: "1.5px solid #e5e7eb",
                  borderRadius: "50%", width: 40, height: 40,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  fontSize: "1.1rem", color: "var(--text-dark)", transition: "box-shadow 0.2s",
                }}
              >
                <i className="ri-arrow-left-s-line" />
              </button>

              <div key={reviewIdx} className="testimonial__grid" style={{ animation: "reviewFadeIn 0.35s ease" }}>
                {visibleReviews.map((r, i) => (
                  <div className="testimonial__card" key={i} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <HomeAvatar src={r.avatar} name={r.name} />
                      <div>
                        <p className="name" style={{ marginBottom: 0 }}>{r.name}</p>
                        {r.date && <p style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>{r.date}</p>}
                      </div>
                    </div>
                    <span role="img" aria-label={`${r.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((s) => <HomeStar key={s} filled={s <= (r.rating || 5)} />)}
                    </span>
                    <p className="quote" style={{ marginBottom: 0 }}>"{r.text}"</p>
                  </div>
                ))}
              </div>

              <button
                onClick={nextReview}
                aria-label="Next reviews"
                className="reviews__arrow reviews__arrow--next"
                style={{
                  position: "absolute", right: "-1.5rem", top: "50%",
                  transform: "translateY(-50%)", zIndex: 2,
                  background: "var(--white)", border: "1.5px solid #e5e7eb",
                  borderRadius: "50%", width: 40, height: 40,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  fontSize: "1.1rem", color: "var(--text-dark)", transition: "box-shadow 0.2s",
                }}
              >
                <i className="ri-arrow-right-s-line" />
              </button>
            </div>
          ) : (
            <div style={{ height: "200px" }} aria-hidden="true" />
          )}

          {homeReviews.length > 0 && (
            <div style={{ display: "flex", justifyContent: "center", gap: "0.25rem", marginTop: "1.5rem" }}>
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show review page ${i + 1}`}
                  aria-current={i === reviewIdx}
                  onClick={() => setReviewIdx(i)}
                  className={`reviews__dot ${i === reviewIdx ? "active" : ""}`}
                />
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/reviews/" className="btn">See More Reviews</Link>
          </div>
        </section>
      </div>
    </>
  );
}