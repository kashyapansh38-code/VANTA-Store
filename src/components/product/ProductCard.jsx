import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Heart, X } from "lucide-react";

import SmartImage from "../ui/SmartImage";
import { SIZES } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useUI } from "../../context/UIContext";
import { useWishlist } from "../../context/WishlistContext";
import { formatINR } from "../../utils/format";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart, openQuickView } = useUI();
  const wishlist = useWishlist();

  const [picking, setPicking] = useState(false);
  const [colorName, setColorName] = useState(product.colors[0].name);

  const wished = wishlist.has(product.id);
  const url = `/product/${product.slug}`;

  const handleSize = (size) => {
    addItem(product, { size, color: colorName, qty: 1 });
    showToast(`${product.name} (${size}) added to bag`);
    setPicking(false);
    openCart();
  };

  const handleWish = () => {
    wishlist.toggle(product.id);
    showToast(wished ? "Removed from wishlist" : "Saved to wishlist");
  };

  return (
    <article className="pcard">
      <div className="pcard__media media">
        <Link to={url} className="pcard__link" aria-label={`View ${product.name}`} tabIndex={-1}>
          <SmartImage className="pcard__img" src={product.images[0]} alt={product.name} />
          <SmartImage
            className="pcard__img pcard__img--alt"
            src={product.images[1]}
            alt=""
            fallback={false}
          />
        </Link>

        {product.badge && (
          <span className={`pcard__badge pcard__badge--${product.badge.toLowerCase()}`}>{product.badge}</span>
        )}

        <button
          type="button"
          className={`pcard__wish ${wished ? "is-active" : ""}`}
          onClick={handleWish}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </button>

        <div className="pcard__actions">
          <button type="button" className="pcard__qv" onClick={() => openQuickView(product)}>
            <Eye size={16} aria-hidden="true" /> Quick View
          </button>
        </div>

        <div
          className={`pcard__sizes ${picking ? "is-open" : ""}`}
          role="group"
          aria-label={`Choose a size for ${product.name}`}
          onKeyDown={(e) => e.key === "Escape" && setPicking(false)}
        >
          <div className="pcard__sizes-head">
            <span>Select size</span>
            <button type="button" onClick={() => setPicking(false)} aria-label="Close size picker">
              <X size={16} />
            </button>
          </div>
          <div className="pcard__sizes-grid">
            {SIZES.map((size) => (
              <button key={size} type="button" onClick={() => handleSize(size)}>
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pcard__info">
        <div className="pcard__row">
          <h3 className="pcard__name">
            <Link to={url}>{product.name}</Link>
          </h3>
          <p className="pcard__price">{formatINR(product.price)}</p>
        </div>

        <div className="pcard__colors" role="group" aria-label="Available colors">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              className={`swatch ${colorName === c.name ? "is-selected" : ""}`}
              style={{ background: c.hex }}
              onClick={() => setColorName(c.name)}
              aria-label={`Color ${c.name}`}
              aria-pressed={colorName === c.name}
              title={c.name}
            />
          ))}
          <span className="pcard__colorname">{colorName}</span>
        </div>

        <button type="button" className="btn pcard__add" onClick={() => setPicking(true)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}