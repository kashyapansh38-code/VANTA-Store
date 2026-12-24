import { Link } from "react-router-dom";

import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";
import SmartImage from "../ui/SmartImage";
import useParallax from "../../hooks/useParallax";
import { products } from "../../data/products";
import { formatINR } from "../../utils/format";

const POINTS = [
  ["01", "420 GSM heavyweight fleece built to last"],
  ["02", "Limited run, numbered pieces, no restocks"],
  ["03", "Oversized drop-shoulder silhouettes"],
];

export default function NewDrop() {
  const imageRef = useParallax(0.08, true);
  const featured = products.find((p) => p.slug === "nocturne-hoodie");

  return (
    <section className="section section--dark drop">
      <div className="container drop__grid">
        <Reveal className="drop__media">
          <div className="drop__frame">
            <div className="drop__parallax" ref={imageRef}>
              <SmartImage src="/images/new-drop.jpg" alt="VANTA Drop 001 editorial photo" />
            </div>
          </div>

          {featured && (
            <Link to={`/product/${featured.slug}`} className="drop__tag">
              <span className="drop__tag-label">Featured piece</span>
              <strong>{featured.name}</strong>
              <span>{formatINR(featured.price)}</span>
            </Link>
          )}
        </Reveal>

        <div className="drop__text">
          <Reveal>
            <p className="eyebrow">Drop 001 · Now live</p>
            <h2 className="display drop__title">The new generation of streetwear.</h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="drop__copy">
              Sharper cuts. Heavier fabrics. A collection built for the ones who set the tone instead of following it.
              Once a piece sells out, it is gone for good.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="drop__points">
              {POINTS.map(([num, text]) => (
                <li key={num}>
                  <span>{num}</span>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={280}>
            <Magnetic>
              <Link to="/new-arrivals" className="btn">
                Explore the drop
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}