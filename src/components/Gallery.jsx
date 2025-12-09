import React, { useRef, useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Gallery({ gallery }) {
  const { setTheme } = useTheme();
  const containerRef = useRef();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Update theme based on currently visible card
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollLeft = containerRef.current.scrollLeft;
      const width = containerRef.current.offsetWidth;
      const index = Math.round(scrollLeft / width);
      if (index !== currentIndex) {
        setCurrentIndex(index);
        setTheme(gallery[index].theme);
      }
    };
    const refCurrent = containerRef.current;
    refCurrent.addEventListener("scroll", handleScroll);
    return () => refCurrent.removeEventListener("scroll", handleScroll);
  }, [gallery, currentIndex, setTheme]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex overflow-x-auto scroll-snap-x snap-x snap-mandatory scrollbar-hide"
    >
      {gallery.map((card, index) => (
        <section
          key={index}
          className="shrink-0 w-full h-full snap-start relative flex items-center justify-center"
        >
          {/* Glass full-screen background */}
          <div
            className="
              absolute inset-8 bg-white/5 backdrop-blur-xl
              border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.35)]
              rounded-lg
            "
          ></div>

          {/* Card content centered */}
          <div className="relative z-10 text-center px-8 md:px-16">
            <h2 className="title mb-6 text-4xl md:text-6xl">{card.title}</h2>
            <p className="paragraph max-w-2xl mx-auto text-lg md:text-xl">
              {card.text}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}
