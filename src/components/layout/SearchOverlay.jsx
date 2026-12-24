import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";

import { categories, products } from "../../data/products";
import { useUI } from "../../context/UIContext";
import { formatINR } from "../../utils/format";
import SmartImage from "../ui/SmartImage";

const MAX_RESULTS = 6;

const SUGGESTIONS = [
  { label: "Hoodies", to: "/shop?category=hoodies" },
  { label: "Oversized Tees", to: "/shop?category=tshirts" },
  { label: "Graphic Tees", to: "/shop?category=graphic" },
  { label: "Baggy Fits", to: "/shop?category=baggy" },
  { label: "New Arrivals", to: "/new-arrivals" },
];

const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? "";

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");

  // Clear the box and focus it each time the overlay opens
  useEffect(() => {
    if (!searchOpen) return;
    setQuery("");
    const t = setTimeout(() => inputRef.current?.focus(), 200);
    return () => clearTimeout(t);
  }, [searchOpen]);

  const trimmed = query.trim();

  const results = useMemo(() => {
    if (!trimmed) return [];
    const terms = trimmed.toLowerCase().split(/\s+/);
    return products.filter((p) => {
      const haystack = [
        p.name,
        categoryLabel(p.category),
        p.description,
        p.colors.map((c) => c.name).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [trimmed]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmed) return;
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    closeSearch();
  };

  return (
    <div
      className={`search ${searchOpen ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      aria-hidden={!searchOpen}
    >
      <div className="container search__inner">
        <div className="search__top">
          <span className="eyebrow">Search VANTA</span>
          <button type="button" className="icon-btn" onClick={closeSearch} aria-label="Close search">
            <X size={24} />
          </button>
        </div>

        <form className="search__form" onSubmit={handleSubmit} role="search">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <Search size={26} aria-hidden="true" />
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            className="search__input display"
            placeholder="Search hoodies, tees, baggy..."
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="search__body">
          {!trimmed && (
            <div>
              <p className="search__label">Popular searches</p>
              <ul className="search__chips">
                {SUGGESTIONS.map((s) => (
                  <li key={s.label}>
                    <Link to={s.to} className="chip" onClick={closeSearch}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {trimmed && (
            <div aria-live="polite">
              <p className="search__label">
                {results.length === 0
                  ? `No results for "${trimmed}"`
                  : `${results.length} ${results.length === 1 ? "result" : "results"}`}
              </p>

              {results.length === 0 && (
                <p className="search__empty">Try a different word, like "hoodie", "black" or "cargo".</p>
              )}

              <ul className="search__results">
                {results.slice(0, MAX_RESULTS).map((p) => (
                  <li key={p.id}>
                    <Link to={`/product/${p.slug}`} className="search-result" onClick={closeSearch}>
                      <span className="search-result__img media">
                        <SmartImage src={p.images[0]} alt="" />
                      </span>
                      <span className="search-result__info">
                        <span className="search-result__name">{p.name}</span>
                        <span className="search-result__cat">{categoryLabel(p.category)}</span>
                      </span>
                      <span className="search-result__price">{formatINR(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              {results.length > MAX_RESULTS && (
                <button type="button" className="btn btn--outline search__all" onClick={handleSubmit}>
                  View all {results.length} results <ArrowRight size={16} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}