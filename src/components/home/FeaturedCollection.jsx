import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Reveal from "../ui/Reveal";
import ProductCard from "../product/ProductCard";
import { products } from "../../data/products";

const FEATURED_IDS = [2, 1, 6, 9]; // hoodie, tee, hoodie, tee

const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

export default function FeaturedCollection() {
  return (
    <section className="section section--light" id="featured">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Featured collection</p>
            <h2 className="display section-title">Essentials, reimagined</h2>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/shop" className="link-arrow">
              Shop all <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <ul className="pgrid">
          {featured.map((product, i) => (
            <li key={product.id}>
              <Reveal delay={i * 90}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}