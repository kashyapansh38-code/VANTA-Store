import { useEffect, useRef, useState } from "react";

export default function SmartImage({ src, alt, className = "", fallback = true, ...rest }) {
  const [state, setState] = useState({ src, status: src ? "loading" : "error" });
  const imgRef = useRef(null);

  // When `src` changes, reset during render instead of in an effect.
  // An effect could overwrite a "loaded" status for an image that loaded instantly from cache.
  let status = state.status;
  if (state.src !== src) {
    status = src ? "loading" : "error";
    setState({ src, status });
  }

  // Safety net: if the browser already has the image ready, show it right away
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setState((s) => (s.src === src && s.status === "loading" ? { ...s, status: "loaded" } : s));
    }
  }, [src]);

  if (status === "error" && !fallback) return null;

  return (
    <div className={`smart-image ${className}`.trim()} data-status={status}>
      {status !== "error" && (
        <img
          key={src}
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setState((s) => (s.src === src ? { ...s, status: "loaded" } : s))}
          onError={() => setState((s) => (s.src === src ? { ...s, status: "error" } : s))}
          {...rest}
        />
      )}
      {status === "error" && (
        <div className="smart-image__fallback" role="img" aria-label={alt || "Photo coming soon"}>
          <span>VANTA</span>
        </div>
      )}
    </div>
  );
}