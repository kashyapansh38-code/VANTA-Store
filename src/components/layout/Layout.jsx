import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import "../../styles/layout.css";
import "../../styles/pages.css";
import "../../styles/product.css";
import "../../styles/home.css";

import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import QuickViewModal from "../product/QuickViewModal";
import { useUI } from "../../context/UIContext";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Layout() {
  const { pathname } = useLocation();
  const { closeAll, cartOpen, searchOpen, menuOpen, quickViewProduct } = useUI();
  const isHome = pathname === "/";
  const overlayOpen = cartOpen || searchOpen || menuOpen || Boolean(quickViewProduct);
  const lastFocus = useRef(null);

  // On every page change: close overlays and jump to the top
  useEffect(() => {
    closeAll();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, closeAll]);

  // Remember the button that opened an overlay, and give focus back on close
  useEffect(() => {
    if (overlayOpen) {
      lastFocus.current = document.activeElement;
      return;
    }
    const el = lastFocus.current;
    if (el && document.contains(el) && typeof el.focus === "function") el.focus();
    lastFocus.current = null;
  }, [overlayOpen, pathname]);

  // Keep Tab inside the open dialog
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "Tab") return;
      const dialog = document.querySelector('[role="dialog"][aria-hidden="false"]');
      if (!dialog) return;

      const nodes = [...dialog.querySelectorAll(FOCUSABLE)].filter((n) => n.getClientRects().length > 0);
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (!dialog.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />
      <MobileMenu />
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />

      <main id="main" key={pathname} className={`page ${isHome ? "page--home" : "page--offset"}`}>
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}