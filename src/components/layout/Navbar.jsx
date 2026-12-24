import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";

import AnnouncementBar from "./AnnouncementBar";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useUI } from "../../context/UIContext";
import { NAV_LINKS } from "../../utils/constants";

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const { openCart, openSearch, openMenu, menuOpen } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent only at the very top of the home page
  const solid = scrolled || !isHome;

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <AnnouncementBar />

      <nav className={`navbar ${solid ? "is-solid" : ""}`} aria-label="Main navigation">
        <div className="container navbar__inner">
          <div className="navbar__left">
            <button
              type="button"
              className="icon-btn nav-toggle"
              onClick={openMenu}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>

            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <Link to="/" className="logo" aria-label="VANTA home">
            VANTA
          </Link>

          <div className="navbar__right">
            <button type="button" className="icon-btn" onClick={openSearch} aria-label="Search products">
              <Search size={20} />
            </button>

            <Link to="/account" className="icon-btn icon-btn--account" aria-label="Account">
              <User size={20} />
            </Link>

            <Link
              to="/wishlist"
              className="icon-btn icon-btn--wish"
              aria-label={`Wishlist, ${wishCount} ${wishCount === 1 ? "item" : "items"}`}
            >
              <Heart size={20} />
              {wishCount > 0 && (
                <span key={wishCount} className="badge">
                  {wishCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="icon-btn"
              onClick={openCart}
              aria-label={`Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag size={20} />
              {count > 0 && (
                <span key={count} className="badge">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}