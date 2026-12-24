export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span aria-hidden="true">VANTA</span>
      <p className="sr-only">Loading page</p>
    </div>
  );
}