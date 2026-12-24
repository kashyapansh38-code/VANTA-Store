import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Reveal from "../ui/Reveal";
import SmartImage from "../ui/SmartImage";

const PILLARS = [
  ["01", "Heavyweight", "Dense, soft fabrics that hold their shape wash after wash."],
  ["02", "Limited", "Small runs, numbered pieces. When it is gone, it is gone."],
  ["03", "Intentional", "Every seam, drop and proportion is decided, never defaulted."],
];

export default function BrandStory({ showLink = false }) {
  return (
    <section className="section section--light story">
      <div className="container story__grid">
        <Reveal className="story__media">
          <div className="story__frame media">
            <SmartImage src="/images/story.jpg" alt="VANTA studio and garments" />
          </div>
          <p className="story__caption">Made for the ones who do not blend in</p>
        </Reveal>

        <div className="story__text">
          <Reveal>
            <p className="eyebrow">Our philosophy</p>
            <h2 className="display story__statement">
              We do not follow trends. We build uniforms for individuals.
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="story__copy">
              VANTA started with a simple frustration: streetwear that looked bold on the rack and fell apart after a
              few wears. We design differently. We start with fabric, obsess over fit, and release in small drops so
              every piece feels considered.
            </p>
            <p className="story__copy">
              The result is clothing that is minimal in language and loud in presence: oversized, premium and made to
              be lived in.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="story__pillars">
              {PILLARS.map(([num, title, text]) => (
                <li key={num}>
                  <span>{num}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {showLink && (
            <Reveal delay={260}>
              <Link to="/about" className="link-arrow">
                Read our story <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}