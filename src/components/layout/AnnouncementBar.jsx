import { ANNOUNCEMENTS } from "../../utils/constants";

export default function AnnouncementBar() {
  // Messages are repeated so the strip is always wider than the screen
  const group = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div className="announcement" role="region" aria-label="Store announcements">
      <p className="sr-only">{ANNOUNCEMENTS.join(". ")}</p>

      <div className="marquee" aria-hidden="true">
        <ul className="marquee__group">
          {group.map((text, i) => (
            <li className="marquee__item" key={`a-${i}`}>
              {text}
            </li>
          ))}
        </ul>
        <ul className="marquee__group">
          {group.map((text, i) => (
            <li className="marquee__item" key={`b-${i}`}>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}