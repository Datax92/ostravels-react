import { Link } from "react-router-dom";

// internal-link card used on Home "Authorized Visa Drop Boxes" section —
// routes to the respective country's visa page
export default function DropboxCard({ country, img, flag, accent, href }) {
  return (
    <Link
      to={href}
      className="dropbox-card"
      style={{ "--accent": accent }}
    >
      <img
        src={img}
        alt={`Best ${country} authorized visa drop box agent — O.S Travel & Tours Islamabad`}
        className="dropbox-card__bg"
        loading="lazy"
        decoding="async"
        width="480"
        height="600"
      />
      <div className="dropbox-card__overlay" />

      <div className="dropbox-card__content">
        <h3 className="dropbox-card__title">
          {country}
        <img
          src={flag}
          alt={`${country} flag — Best ${country} visa drop box agent Islamabad`}
          className="dropbox-card__flag"
          loading="lazy"
          decoding="async"
          width="28"
          height="28"
        />
        </h3>
        <p className="dropbox-card__stats">Authorized Drop Box Agent — Verified</p>

        <div className="dropbox-card__btn">
          <span>View {country} Visa</span>
          <i className="ri-arrow-right-line dropbox-card__arrow-icon"></i>
        </div>
      </div>
    </Link>
  );
}