import { useEffect, useRef } from "react";

/**
 * Moves an element slower than the page scroll.
 * - relative = false: based on page scroll (good for the hero)
 * - relative = true: based on the element's position in the viewport
 * Does nothing if the visitor prefers reduced motion.
 */
export default function useParallax(speed = 0.2, relative = false) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const offset = () => {
      if (relative) {
        const box = el.parentElement.getBoundingClientRect();
        return (box.top + box.height / 2 - window.innerHeight / 2) * -speed;
      }
      return window.scrollY * speed;
    };

    const update = () => {
      frame = 0;
      el.style.transform = `translate3d(0, ${offset().toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed, relative]);

  return ref;
}