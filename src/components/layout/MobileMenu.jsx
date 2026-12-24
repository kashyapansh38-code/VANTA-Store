import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";

import { useUI } from "../../context/UIContext";
import { NAV_LINKS, SOCIAL_LINKS } from "../../utils/constants";

export default function MobileMenu() {
  const { menuOpen, closeMenu, openSearch } = useUI();

  const handleSearch = () => {
    closeMenu();
    openSearch();
  };

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!menuOpen}
    >
      <div className="mobile-menu__top">
        <Link to="/" className="logo" onClick={closeMenu} aria-label="VANTA home">
          VANTA
        </Link>
        <button type="button" className="icon-btn" onClick={closeMenu} aria-label="Close menu">
          <X size={24} />
        </button>
      </div>

      <nav className="mobile-menu__nav" aria-label="Mobile navigation">
        <ul>
          {NAV_LINKS.map((link, i) => (
            <li key={link.to} className="mobile-menu__item" style={{ "--i": i }}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) => `mobile-menu__link display ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mobile-menu__bottom">
        <div className="mobile-menu__actions">
          <button type="button" className="mobile-menu__small" onClick={handleSearch}>
            Search
          </button>
          <Link to="/wishlist" className="mobile-menu__small" onClick={closeMenu}>
            Wishlist
          </Link>
          <Link to="/account" className="mobile-menu__small" onClick={closeMenu}>
            Account
          </Link>
        </div>
        <ul className="mobile-menu__social">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}