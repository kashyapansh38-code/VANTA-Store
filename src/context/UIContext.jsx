import { createContext, useContext, useEffect, useMemo, useState } from "react";

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const anyOverlayOpen = cartOpen || searchOpen || menuOpen || Boolean(quickViewProduct);

  // Lock page scroll while any overlay is open
  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyOverlayOpen]);

  // Escape closes everything
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
        setMenuOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Actions never change, so components can safely use them in effects
  const actions = useMemo(
    () => ({
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      openMenu: () => setMenuOpen(true),
      closeMenu: () => setMenuOpen(false),
      closeAll: () => {
        setCartOpen(false);
        setSearchOpen(false);
        setMenuOpen(false);
        setQuickViewProduct(null);
      },
    }),
    []
  );

  const value = useMemo(
    () => ({ cartOpen, quickViewProduct, searchOpen, menuOpen, ...actions }),
    [cartOpen, quickViewProduct, searchOpen, menuOpen, actions]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}