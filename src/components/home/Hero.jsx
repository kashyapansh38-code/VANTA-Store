import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import SmartImage from "../ui/SmartImage";
import Magnetic from "../ui/Magnetic";
import useParallax from "../../hooks/useParallax";

const scrollToFeatured = () => {
  document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
};

export default function Hero() {
  const imageRef = useParallax(0.25);
  const shapesRef = useParallax(0.45);
  const word = "VANTA STREETWEAR VANTA STREETWEAR VANTA STREETWEAR ";

  return (
    <section className="hero" aria-label="VANTA introduction">
      <div className="hero__bg">
        <div className="hero__parallax" ref={imageRef}>
          <SmartImage
            src="/images/hero.jpg"
            alt="Model wearing VANTA oversized streetwear"
            loading="eager"
            fallback={false}
          />
        </div>
        <div className="hero__shade" />
      </div>

      <div className="hero__shapes" ref={shapesRef} aria-hidden="true">
        <span className="hero__shape hero__shape--1" />
        <span className="hero__shape hero__shape--2" />
      </div>

      <div className="hero__word" aria-hidden="true">
        <span>{word}</span>
        <span>{word}</span>
      </div>

      <div className="container hero__content">
        <p className="eyebrow hero__fade" style={{ "--d": "0.1s" }}>
          Drop 001 · Nocturne Collection
        </p>

        <h1 className="display hero__title" aria-label="Wear your identity.">
          <span className="hero__line" aria-hidden="true">
            <span style={{ "--d": "0.2s" }}>Wear</span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <span style={{ "--d": "0.32s" }}>Your</span>
          </span>
          <span className="hero__line hero__line--outline" aria-hidden="true">
            <span style={{ "--d": "0.44s" }}>Identity.</span>
          </span>
        </h1>

        <p className="hero__sub hero__fade" style={{ "--d": "0.75s" }}>
          Redefining everyday streetwear.
        </p>

        <div className="hero__actions hero__fade" style={{ "--d": "0.9s" }}>
          <Magnetic>
            <Link to="/shop" className="btn">
              Shop Collection
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/new-arrivals" className="btn btn--outline">
              Explore New Drop
            </Link>
          </Magnetic>
        </div>
      </div>

      <Link to="/new-arrivals" className="hero__badge" aria-label="Explore the new drop">
        <svg className="hero__badge-ring" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="hero-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text>
            <textPath href="#hero-circle" textLength="286" lengthAdjust="spacing">
              LIMITED DROP • 001 • VANTA •&nbsp;
            </textPath>
          </text>
        </svg>
        <ArrowUpRight size={26} className="hero__badge-icon" aria-hidden="true" />
      </Link>

      <button type="button" className="hero__scroll" onClick={scrollToFeatured}>
        <span>Scroll</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    </section>
  );
}