import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="notfound container">
      <p className="eyebrow">Error 404</p>
      <h1 className="display notfound__title">Lost in the drop</h1>
      <p className="notfound__text">
        The page you are looking for has moved, sold out, or never existed. Let us get you back on track.
      </p>
      <div className="soon__actions">
        <Link to="/" className="btn">
          Back to home
        </Link>
        <Link to="/shop" className="btn btn--outline">
          Shop the collection
        </Link>
      </div>
    </section>
  );
}