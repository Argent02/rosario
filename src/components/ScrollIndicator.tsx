"use client";

import { useState, useEffect } from "react";

export default function ScrollIndicator() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Start fading at 80px, fully gone by 200px
      const fadeStart = 80;
      const fadeEnd = 200;
      const newOpacity = scrollY < fadeStart ? 1 : Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
      setOpacity(newOpacity);
    };

    handleScroll(); // Set initial state
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (opacity <= 0) return null;

  return (
    <div
      className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 md:gap-2 pointer-events-none transition-opacity duration-300"
      style={{ opacity }}
      aria-hidden
    >
      <span className="text-cream/30 text-[10px] md:text-xs uppercase tracking-widest">
        Scroll
      </span>
      <div className="w-px h-6 md:h-8 bg-gradient-to-b from-cream/30 to-transparent" />
    </div>
  );
}
