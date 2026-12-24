import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import "../styles/shop.css";
import Reveal from "../components/ui/Reveal";
import SmartImage from "../components/ui/SmartImage";
import { categories, products } from "../data/products";

const newest = products.find((p) => p.isNew);

const tiles = [
  {
    id: "drop",
    to: "/new-arrivals",
    label: "Drop 001",
    count: products.filter((p) => p.isNew).length,
    image: newest?.images[0],
    featured: true,
  },
  ...categories
    .filter((c) => c.id !== "all")
    .map((c) => {
      const items = products.filter((p) => p.category === c.id);
      return {
        id: c.id,
        to: `/shop?category=${c.id}`,
        label: c.label,
        count: items.length,
        image: items[0]?.images[0],
      };
    }),
];

export default function CollectionsPage() {
  return (
    <>
      <section className="shop-head container">
        <p className="eyebrow">Browse by style</p>
        <h1 className="display shop-head__title">Collections</h1>
        <p className="shop-head__text">Find your fit. Every silhouette, in one place.</p>
      </section>

      <section className="container collections" aria-label="Collections">
        <ul className="cgrid">
          {tiles.map((tile, i) => (
            <li key={tile.id}>
              <Reveal delay={(i % 3) * 90}>
                <Link to={tile.to} className="ctile">
                  <SmartImage src={tile.image} alt="" />
                  <span className="ctile__text">
                    <span className="ctile__count">
                      {tile.count} {tile.count === 1 ? "piece" : "pieces"}
                    </span>
                    <span className="ctile__title display">{tile.label}</span>
                    <span className="ctile__go" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}