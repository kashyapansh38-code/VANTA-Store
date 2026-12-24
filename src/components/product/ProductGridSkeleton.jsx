export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <>
      <p className="sr-only" role="status">
        Loading products
      </p>
      <ul className="pgrid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="pskel">
            <div className="pskel__media" />
            <div className="pskel__line pskel__line--lg" />
            <div className="pskel__line" />
          </li>
        ))}
      </ul>
    </>
  );
}