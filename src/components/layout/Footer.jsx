import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { SOCIAL_LINKS, SUPPORT_EMAIL } from "../../utils/constants";

const SHOP_LINKS = [
  { label: "All Products", to: "/shop" },
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Hoodies", to: "/shop?category=hoodies" },
  { label: "Oversized Tees", to: "/shop?category=tshirts" },
  { label: "Baggy Fits", to: "/shop?category=baggy" },
];

const SUPPORT_LINKS = [
  { label: "Customer Support", to: "/support" },
  { label: "Shipping & Returns", to: "/shipping-returns" },
  { label: "About VANTA", to: "/about" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="logo footer__logo" aria-label="VANTA home">
            VANTA
          </Link>
          <p>Premium streetwear for people who dress with intent. Heavyweight fabrics, bold silhouettes, limited drops.</p>

          <ul className="footer__social" aria-label="Social media">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Shop links">
          <h2 className="footer__title">Shop</h2>
          <ul className="footer__list">
            {SHOP_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer support links">
          <h2 className="footer__title">Support</h2>
          <ul className="footer__list">
            {SUPPORT_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal links">
          <h2 className="footer__title">Legal</h2>
          <ul className="footer__list">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        VANTA
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} VANTA. All rights reserved.</p>
        <p>Demo store built for portfolio purposes.</p>
      </div>
    </footer>
  );
}