import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, Minus, Plus, RotateCcw, Truck } from "lucide-react";

import "../styles/shop.css";
import NotFound from "./NotFound";
import Reveal from "../components/ui/Reveal";
import SmartImage from "../components/ui/SmartImage";
import ProductCard from "../components/product/ProductCard";
import { categories, getProductBySlug, getRelatedProducts, SIZES } from "../data/products";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useUI } from "../context/UIContext";
import { useWishlist } from "../context/WishlistContext";
import { formatINR } from "../utils/format";
import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD } from "../utils/constants";

const MAX_QTY = 10;

function ProductDetail({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart } = useUI();
  const wishlist = useWishlist();

  const [imageIndex, setImageIndex] = useState(0);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const wished = wishlist.has(product.id);
  const categoryLabel = categories.find((c) => c.id === product.category)?.label ?? "";
  const related = getRelatedProducts(product, 4);

  useEffect(() => {
    document.title = `${product.name} | VANTA`;
    return () => {
      document.title = "VANTA | Wear Your Identity";
    };
  }, [product.name]);

  const handleZoom = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--zx", `${((e.clientX - box.left) / box.width) * 100}%`);
    e.currentTarget.style.setProperty("--zy", `${((e.clientY - box.top) / box.height) * 100}%`);
  };

  const handleAdd = () => {
    if (!size) {
      setError(true);
      setShakeKey((k) => k + 1);
      return;
    }
    addItem(product, { size, color, qty });
    showToast(`${product.name} (${size}) added to bag`);
    openCart();
  };

  return (
    <>
      <article className="pd container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to={`/shop?category=${product.category}`}>{categoryLabel}</Link>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="pd__grid">
          <div className="pd__gallery">
            <div className="pd__thumbs">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`pd__thumb media ${i === imageIndex ? "is-active" : ""}`}
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1} of ${product.images.length}`}
                  aria-pressed={i === imageIndex}
                >
                  <SmartImage src={src} alt="" />
                </button>
              ))}
            </div>

            <div className="pd__main media" onMouseMove={handleZoom}>
              <SmartImage key={imageIndex} src={product.images[imageIndex]} alt={product.name} loading="eager" />
              {product.badge && <span className="pcard__badge">{product.badge}</span>}
            </div>
          </div>

          <div className="pd__info">
            <p className="eyebrow">{categoryLabel}</p>
            <h1 className="display pd__name">{product.name}</h1>
            <p className="pd__price">{formatINR(product.price)}</p>
            <p className="pd__desc">{product.description}</p>

            <div className="qv__field">
              <p className="qv__label">
                Color: <strong>{color}</strong>
              </p>
              <div className="qv__colors" role="group" aria-label="Choose a color">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`swatch swatch--lg ${color === c.name ? "is-selected" : ""}`}
                    style={{ background: c.hex }}
                    onClick={() => setColor(c.name)}
                    aria-label={`Color ${c.name}`}
                    aria-pressed={color === c.name}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="qv__field">
              <p className="qv__label">
                Size: <strong>{size ?? "Select a size"}</strong>
              </p>
              <div
                key={shakeKey}
                className={`qv__sizes ${error ? "has-error" : ""}`}
                role="radiogroup"
                aria-label="Choose a size"
              >
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={size === s}
                    className={`size-btn ${size === s ? "is-selected" : ""}`}
                    onClick={() => {
                      setSize(s);
                      setError(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {error && (
                <p className="qv__error" role="alert">
                  Please select a size to continue.
                </p>
              )}
            </div>

            <div className="qv__field">
              <p className="qv__label">Quantity</p>
              <div className="qty" role="group" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                  disabled={qty >= MAX_QTY}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="qv__cta">
              <button type="button" className="btn btn--block" onClick={handleAdd}>
                Add to Cart · {formatINR(product.price * qty)}
              </button>
              <button
                type="button"
                className={`qv__wish ${wished ? "is-active" : ""}`}
                onClick={() => {
                  wishlist.toggle(product.id);
                  showToast(wished ? "Removed from wishlist" : "Saved to wishlist");
                }}
                aria-pressed={wished}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={20} fill={wished ? "currentColor" : "none"} />
              </button>
            </div>

            <ul className="pd__perks">
              <li>
                <Truck size={18} aria-hidden="true" /> Free shipping above {formatINR(FREE_SHIPPING_THRESHOLD)}
              </li>
              <li>
                <RotateCcw size={18} aria-hidden="true" /> Easy 7-day returns and size exchanges
              </li>
            </ul>

            <div className="pd__accordion">
              <details open>
                <summary>Product information</summary>
                <ul>
                  {product.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </details>
              <details>
                <summary>Shipping and returns</summary>
                <p>
                  Orders ship within 48 hours and arrive in 3 to 7 business days across India. Shipping is free above{" "}
                  {formatINR(FREE_SHIPPING_THRESHOLD)}, otherwise a flat {formatINR(FLAT_SHIPPING)} applies. Unworn
                  items with tags can be returned or exchanged within 7 days of delivery.
                </p>
              </details>
              <details>
                <summary>Fit and care</summary>
                <p>
                  Cut oversized for a relaxed fit: take your usual size, or size down once for a closer fit. Wash cold,
                  inside out, and dry in the shade to keep the fabric and print looking sharp.
                </p>
              </details>
            </div>
          </div>
        </div>
      </article>

      <section className="related container" aria-labelledby="related-title">
        <Reveal>
          <h2 id="related-title" className="display section-title">
            You may also like
          </h2>
        </Reveal>
        <ul className="pgrid">
          {related.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) return <NotFound />;
  // key resets size, color and quantity when the product changes
  return <ProductDetail key={product.id} product={product} />;
}