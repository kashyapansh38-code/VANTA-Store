const WORDS = ["Oversized", "Heavyweight", "Limited drops", "Made to be worn loud", "Streetwear"];

export default function TickerStrip({ variant = "dark" }) {
  const items = [...WORDS, ...WORDS];

  return (
    <div className={`ticker ticker--${variant}`} aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((group) => (
          <div className="ticker__group" key={group}>
            {items.map((word, i) => (
              <span className="ticker__item" key={`${group}-${i}`}>
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}