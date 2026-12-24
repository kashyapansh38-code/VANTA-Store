import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";

import "../styles/shop.css";
import { categories, products } from "../data/products";
import ProductCard from "../components/product/ProductCard";
import ProductGridSkeleton from "../components/product/ProductGridSkeleton";
import useInitialLoad from "../hooks/useInitialLoad";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "new", label: "New Arrivals" },
  { id: "bestseller", label: "Bestsellers" },
];

const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? "";

export default function ShopPage({ preset }) {
  const [params, setParams] = useSearchParams();
  const loading = useInitialLoad(650);
  const isNewPage = preset === "new";

  // Read and validate values from the URL
  const category = categories.some((c) => c.id === params.get("category")) ? params.get("category") : "all";
  const sort = SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "featured";
  const filterParam = FILTERS.some((f) => f.id === params.get("filter")) ? params.get("filter") : "all";
  const filter = isNewPage ? "new" : filterParam;
  const q = params.get("q") ?? "";

  const update = (patch, replace = false) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const isDefault = !value || value === "all" || (key === "sort" && value === "featured");
      if (isDefault) next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace });
  };

  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);

    const list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (filter === "new" && !p.isNew) return false;
      if (filter === "bestseller" && !p.isBestseller) return false;
      if (terms.length === 0) return true;

      const haystack = [p.name, categoryLabel(p.category), p.description, p.colors.map((c) => c.name).join(" ")]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [q, category, filter, sort]);

  const hasActiveFilters =
    category !== "all" || q.trim() !== "" || sort !== "featured" || (!isNewPage && filter !== "all");

  const clearAll = () => setParams({}, { replace: true });

  return (
    <>
      <section className="shop-head container">
        <p className="eyebrow">{isNewPage ? "Drop 001" : "The collection"}</p>
        <h1 className="display shop-head__title">{isNewPage ? "New Arrivals" : "Shop"}</h1>
        <p className="shop-head__text">
          {isNewPage
            ? "Fresh off the studio floor. The latest pieces, in limited numbers."
            : "Oversized tees, heavyweight hoodies and baggy fits. Built to be worn loud."}
        </p>
      </section>

      <div className="container shop">
        <div className="shop-bar">
          <div className="search-field" role="search">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <Search size={18} className="search-field__icon" aria-hidden="true" />
            <input
              id="shop-search"
              type="search"
              placeholder="Search products"
              autoComplete="off"
              value={q}
              onChange={(e) => update({ q: e.target.value }, true)}
            />
            {q && (
              <button
                type="button"
                className="search-field__clear"
                onClick={() => update({ q: "" }, true)}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="sort">
            <label htmlFor="shop-sort">Sort by</label>
            <select id="shop-sort" value={sort} onChange={(e) => update({ sort: e.target.value })}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filters">
          <div className="filter-row" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${category === c.id ? "is-active" : ""}`}
                aria-pressed={category === c.id}
                onClick={() => update({ category: c.id })}
              >
                {c.label}
              </button>
            ))}
          </div>

          {!isNewPage && (
            <div className="filter-row" role="group" aria-label="Filter by collection">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`chip ${filter === f.id ? "is-active" : ""}`}
                  aria-pressed={filter === f.id}
                  onClick={() => update({ filter: f.id })}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="shop-meta">
          <p aria-live="polite">
            {loading ? "Loading..." : `${results.length} ${results.length === 1 ? "product" : "products"}`}
            {!loading && q.trim() && <> for "{q.trim()}"</>}
          </p>
          {hasActiveFilters && (
            <button type="button" className="text-btn" onClick={clearAll}>
              Clear all
            </button>
          )}
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : results.length === 0 ? (
          <div className="shop-empty">
            <h2 className="display">No matches</h2>
            <p>We could not find anything that fits those filters. Try a different search or clear the filters.</p>
            <button type="button" className="btn" onClick={clearAll}>
              Clear all filters
            </button>
          </div>
        ) : (
          <ul className="pgrid pgrid--shop">
            {results.map((product, i) => (
              <li key={product.id} style={{ "--i": i }}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}