import Reveal from "../components/ui/Reveal";
import BrandStory from "../components/home/BrandStory";
import Newsletter from "../components/home/Newsletter";

const VALUES = [
  ["Quality first", "We choose the fabric before we draw the garment."],
  ["Small batches", "Limited runs keep every piece special and every drop honest."],
  ["Own your look", "Our silhouettes are a starting point. You make them yours."],
];

export default function AboutPage() {
  return (
    <>
      <section className="about-head container">
        <Reveal>
          <p className="eyebrow">About VANTA</p>
          <h1 className="display about-head__title">Wear your identity.</h1>
          <p className="about-head__text">
            VANTA is a premium streetwear label built around heavyweight fabrics, oversized silhouettes and limited
            drops.
          </p>
        </Reveal>
      </section>

      <BrandStory />

      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <h2 className="display section-title">What we stand for</h2>
          </Reveal>
          <ul className="values">
            {VALUES.map(([title, text], i) => (
              <li key={title}>
                <Reveal delay={i * 100}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Newsletter />
    </>
  );
}