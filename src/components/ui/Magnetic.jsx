import { useRef } from "react";

export default function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);

  const canMove = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (e) => {
    if (!canMove() || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const x = (e.clientX - (box.left + box.width / 2)) * strength;
    const y = (e.clientY - (box.top + box.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </span>
  );
}