// src/components/Carousel.jsx
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ children, step = 240, className = "" }) {
  const ref = useRef(null);

  const scroll = (dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <div className={`relative ${className}`}>
      <div ref={ref} className="flex gap-3 overflow-hidden" style={{ scrollBehavior: "smooth" }}>
        {children}
      </div>

      <button
        aria-label="قبلی"
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90  text-black rounded-full p-1 shadow-md"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        aria-label="بعدی"
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 text-black rounded-full p-1 shadow-md"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
