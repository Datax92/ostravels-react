import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";
import { visaMenuIndex, fileMenuIndex } from "../data/menuIndex.generated";
import { tools, toolPath } from "../data/tools";
import logo from "../assets/logo.webp";

// ── Menu data ──────────────────────────────────────────────────────────────
const byName = (a, b) => a.name.localeCompare(b.name);
const groupBy = (list, field, order) =>
  order.map((title) => ({ title, items: list.filter((c) => c[field] === title).sort(byName) })).filter((g) => g.items.length);

const VISA_GROUPS = groupBy(
  visaMenuIndex.map((c) => ({ ...c, to: `/visa/${c.slug}/` })),
  "region",
  ["Asia", "Middle East & Central Asia", "Africa", "Europe & Americas"]
);
const FILE_GROUPS = groupBy(
  fileMenuIndex.map((c) => ({ ...c, to: `/schengen-visa-file-processing/${c.slug}/` })),
  "group",
  ["Schengen", "UK, USA & More", "Asia"]
);

const POPULAR_VISAS = [
  { to: "/visa/dubai-uae-visa/", label: "Dubai (UAE) Visa" },
  { to: "/visa/malaysia-visa/", label: "Malaysia Visa" },
  { to: "/visa/thailand-visa/", label: "Thailand Visa" },
  { to: "/visa/saudi-arabia-visa/", label: "Saudi Arabia Visa" },
  { to: "/visa/azerbaijan-visa/", label: "Azerbaijan Visa" },
];

const SERVICES = [
  { to: "/travel-assistant/", icon: "ri-sparkling-2-fill", label: "Your Own Travel Assistant", note: "Ask about visas, Umrah & tickets" },
  { to: "/air-ticketing/", icon: "ri-flight-takeoff-line", label: "Air Ticketing", note: "Domestic & international flights" },
  { to: "/umrah-packages/", icon: "ri-moon-clear-line", label: "Umrah Packages 2027", note: "15, 21 & 28 days, hotels & prices" },
  { to: "/15-days-umrah-package/", icon: "ri-moon-clear-line", label: "15 Days Umrah Package", note: "Hotels, dates & prices" },
  { to: "/21-days-umrah-package/", icon: "ri-moon-clear-line", label: "21 Days Umrah Package", note: "January & Ramadan" },
  { to: "/ramadan-umrah-packages/", icon: "ri-moon-clear-line", label: "Ramadan Umrah 2027", note: "Dates, deadlines & costs" },
  { to: "/hajj-packages/", icon: "ri-government-line", label: "Hajj 2027", note: "Government & private schemes" },
  { to: "/hotel-booking/", icon: "ri-hotel-line", label: "Hotel Booking", note: "Confirmed stays worldwide" },
  { to: "/travel-insurance/", icon: "ri-shield-check-line", label: "Travel Insurance", note: "Schengen-compliant cover" },
  { to: "/embassy-appointment-booking/", icon: "ri-calendar-check-line", label: "Embassy Appointments", note: "VFS & embassy slots" },
  { to: "/flight-reservation-for-visa/", icon: "ri-file-list-3-line", label: "Flight Reservation for Visa", note: "Verifiable itineraries" },
];

const COMPANY = [
  { to: "/about/", icon: "ri-building-line", label: "About Us", note: "10+ years in Islamabad" },
  { to: "/branches/islamabad-blue-area/", icon: "ri-map-pin-line", label: "Our Office", note: "Blue Area, Islamabad" },
  { to: "/reviews/", icon: "ri-star-line", label: "Client Reviews", note: "What travellers say" },
  { to: "/about/registrations-and-licenses/", icon: "ri-government-line", label: "Licenses & DTS", note: "DTS ID-1878 — verify our registration" },
  { to: "/contact/", icon: "ri-customer-service-2-line", label: "Contact Us", note: "Call, WhatsApp or visit" },
];

const TOOL_LINKS = tools.map((t) => ({ to: toolPath(t.slug), icon: t.icon, label: t.title.replace(/ for Pakistani.*$/, ""), note: t.short }));

// Top-level items. `mega` menus are country lists; `list` menus are icon cards.
const MENUS = [
  { id: "visa", label: "Visas", mega: VISA_GROUPS, popular: POPULAR_VISAS, all: { to: "/visa/", label: "All visa services" } },
  { id: "file", label: "File Processing", mega: FILE_GROUPS, all: { to: "/schengen-visa-file-processing/", label: "All file processing" } },
  { id: "services", label: "Services", list: SERVICES },
  { id: "tools", label: "Tools", list: TOOL_LINKS, all: { to: "/tools/", label: "All travel tools" } },
  { id: "blog", label: "Blog", to: "/blog/" },
  { id: "company", label: "About", list: COMPANY },
];

const CLOSE_DELAY = 180;
const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi O.S Travel & Tours, I would like to inquire about visa and travel services.")}`;
const telLink = `tel:${site.phones[0].replace(/-/g, "")}`;

// Is the current page inside this menu? (for the active underline)
function isActive(menu, pathname) {
  if (menu.to) return pathname.startsWith(menu.to);
  if (menu.id === "visa") return pathname.startsWith("/visa/") || pathname.startsWith("/visa-guides");
  if (menu.id === "file") return pathname.startsWith("/schengen-visa-file-processing");
  if (menu.id === "tools") return pathname.startsWith("/tools");
  return (menu.list || []).some((l) => pathname.startsWith(l.to));
}

// ── Panels ─────────────────────────────────────────────────────────────────
function MegaPanel({ menu, onNavigate }) {
  return (
    <div className="snav__mega">
      <div className="snav__mega-cols">
        {menu.mega.map((g) => (
          <div key={g.title} className={`snav__col ${g.items.length > 12 ? "snav__col--wide" : ""}`}>
            <p className="snav__col-title">{g.title}</p>
            <ul className={g.items.length > 12 ? "snav__list snav__list--2" : "snav__list"}>
              {g.items.map((c) => (
                <li key={c.slug}><Link to={c.to} onClick={onNavigate}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="snav__mega-side">
        {menu.popular && (
          <>
            <p className="snav__col-title">Most requested</p>
            <ul className="snav__list">
              {menu.popular.map((p) => (
                <li key={p.to}><Link to={p.to} onClick={onNavigate}><i className="ri-fire-line"></i> {p.label}</Link></li>
              ))}
            </ul>
          </>
        )}
        <div className="snav__side-links">
          <Link to={menu.all.to} onClick={onNavigate} className="snav__all">{menu.all.label} <i className="ri-arrow-right-line"></i></Link>
          {menu.id === "visa" && <Link to="/visa-guides/" onClick={onNavigate}>Visa price list</Link>}
          {menu.id === "visa" && <Link to="/visa-consultant-in-islamabad/" onClick={onNavigate}>Visa consultants by country</Link>}
          <Link to="/tools/visa-finder-pakistani-passport/" onClick={onNavigate}>Visa finder tool</Link>
          {menu.id === "file" && <Link to="/tools/schengen-90-180-calculator/" onClick={onNavigate}>Schengen 90/180 calculator</Link>}
        </div>
      </div>
    </div>
  );
}

function ListPanel({ menu, onNavigate }) {
  return (
    <div className="snav__drop">
      <ul className="snav__cards">
        {menu.list.map((l) => (
          <li key={l.to}>
            <Link to={l.to} onClick={onNavigate} className="snav__card">
              <span className="snav__card-icon"><i className={l.icon}></i></span>
              <span>
                <span className="snav__card-label">{l.label}</span>
                <span className="snav__card-note">{l.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {menu.all && (
        <Link to={menu.all.to} onClick={onNavigate} className="snav__all snav__all--foot">{menu.all.label} <i className="ri-arrow-right-line"></i></Link>
      )}
    </div>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────
export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(null); // desktop dropdown id
  const [drawer, setDrawer] = useState(false); // mobile drawer
  const [section, setSection] = useState(null); // open accordion in the drawer
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const navRef = useRef(null);
  const drawerBtn = useRef(null);

  // Dropdown panels hold ~90 links; mount them once the browser is idle (or on first use).
  const [menusReady, setMenusReady] = useState(false);
  useEffect(() => {
    const ready = () => setMenusReady(true);
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(ready, { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(ready, 2500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything when the page changes.
  useEffect(() => {
    setOpen(null);
    setDrawer(false);
    setSection(null);
  }, [pathname]);

  // Esc closes; click outside closes the desktop dropdown.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (drawer) { setDrawer(false); drawerBtn.current?.focus(); }
      setOpen(null);
    };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [drawer]);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const openNow = (id) => { clearTimeout(closeTimer.current); setMenusReady(true); setOpen(id); };
  const closeSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY); };
  const closeAll = () => { setOpen(null); setDrawer(false); };

  return (
    <>
    <header ref={navRef} className={`snav ${scrolled ? "snav--scrolled" : ""}`}>
      <div className="snav__bar">
        <Link to="/" className="snav__logo" aria-label="O.S Travel & Tours — home">
          <img src={logo} alt="" width="150" height="100" fetchPriority="high" decoding="async" />
          <span className="snav__brand">
            <span className="snav__brand-name">O.S Travel <span>&amp; Tours</span></span>
            <span className="snav__brand-tag">Govt. licensed · Islamabad</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <nav className="snav__menu" aria-label="Main">
          <ul className="snav__items">
            {MENUS.map((m) => {
              const active = isActive(m, pathname);
              if (m.to) {
                return (
                  <li key={m.id}>
                    <Link to={m.to} className={`snav__link ${active ? "is-active" : ""}`} aria-current={active ? "page" : undefined}>{m.label}</Link>
                  </li>
                );
              }
              const isOpen = open === m.id;
              return (
                <li
                  key={m.id}
                  className={`snav__item ${m.mega ? "snav__item--mega" : ""}`}
                  onMouseEnter={() => openNow(m.id)}
                  onMouseLeave={closeSoon}
                >
                  <button
                    type="button"
                    className={`snav__link ${active ? "is-active" : ""} ${isOpen ? "is-open" : ""}`}
                    aria-expanded={isOpen}
                    aria-controls={`snav-panel-${m.id}`}
                    onClick={() => (isOpen ? setOpen(null) : openNow(m.id))}
                  >
                    {m.label} <i className="ri-arrow-down-s-line snav__caret" aria-hidden="true"></i>
                  </button>
                  <div id={`snav-panel-${m.id}`} className={`snav__panel ${isOpen ? "is-open" : ""}`} hidden={!isOpen && !menusReady}>
                    {(menusReady || isOpen) && (m.mega ? <MegaPanel menu={m} onNavigate={closeAll} /> : <ListPanel menu={m} onNavigate={closeAll} />)}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="snav__actions">
          <a href={telLink} className="snav__call" aria-label={`Call ${site.phones[0]}`}>
            <i className="ri-phone-line" aria-hidden="true"></i>
            <span className="snav__call-text"><small>Call us</small>{site.phones[0]}</span>
          </a>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="snav__cta" aria-label="WhatsApp us">
            <i className="ri-whatsapp-line" aria-hidden="true"></i> <span>WhatsApp</span>
          </a>
          <button
            ref={drawerBtn}
            type="button"
            className="snav__burger"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            aria-controls="snav-drawer"
            onClick={() => setDrawer((d) => !d)}
          >
            <span className="snav__burger-lines" aria-hidden="true"><span></span><span></span><span></span></span>
          </button>
        </div>
      </div>
    </header>

      {/* Mobile drawer — outside the sticky header so it layers above everything */}
      <div className={`snav__overlay ${drawer ? "is-open" : ""}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <div id="snav-drawer" className={`snav__drawer ${drawer ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!drawer || undefined}>
        <div className="snav__drawer-head">
          <span className="snav__brand-name">O.S Travel <span>&amp; Tours</span></span>
          <button type="button" className="snav__close" aria-label="Close menu" onClick={() => setDrawer(false)}>
            <i className="ri-close-line" aria-hidden="true"></i>
          </button>
        </div>

        <nav className="snav__drawer-body" aria-label="Mobile">
          <Link to="/" className="snav__m-link" onClick={closeAll}><i className="ri-home-5-line" aria-hidden="true"></i> Home</Link>
          {MENUS.map((m) => {
            if (m.to) {
              return <Link key={m.id} to={m.to} className="snav__m-link" onClick={closeAll}><i className="ri-article-line" aria-hidden="true"></i> {m.label}</Link>;
            }
            const isOpen = section === m.id;
            return (
              <div key={m.id} className={`snav__acc ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="snav__m-link snav__acc-btn"
                  aria-expanded={isOpen}
                  aria-controls={`snav-acc-${m.id}`}
                  onClick={() => setSection(isOpen ? null : m.id)}
                >
                  {m.label} <i className="ri-arrow-down-s-line snav__caret" aria-hidden="true"></i>
                </button>
                {isOpen && (
                  <div id={`snav-acc-${m.id}`} className="snav__acc-body">
                    {m.all && <Link to={m.all.to} onClick={closeAll} className="snav__all">{m.all.label} <i className="ri-arrow-right-line"></i></Link>}
                    {m.mega
                      ? m.mega.map((g) => (
                          <div key={g.title} className="snav__acc-group">
                            <p className="snav__col-title">{g.title}</p>
                            <ul className="snav__list snav__list--2">
                              {g.items.map((c) => <li key={c.slug}><Link to={c.to} onClick={closeAll}>{c.name}</Link></li>)}
                            </ul>
                          </div>
                        ))
                      : (
                        <ul className="snav__list">
                          {m.list.map((l) => (
                            <li key={l.to}><Link to={l.to} onClick={closeAll}><i className={l.icon} aria-hidden="true"></i> {l.label}</Link></li>
                          ))}
                        </ul>
                      )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="snav__drawer-foot">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="snav__cta snav__cta--block">
            <i className="ri-whatsapp-line" aria-hidden="true"></i> Chat on WhatsApp
          </a>
          <a href={telLink} className="snav__ghost">
            <i className="ri-phone-line" aria-hidden="true"></i> Call {site.phones[0]}
          </a>
          <p className="snav__drawer-note">{site.address}</p>
        </div>
      </div>
    </>
  );
}
