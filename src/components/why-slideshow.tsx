import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type SlideshowItem = {
  src: string;
  alt: string;
};

const SLIDE_INTERVAL_MS = 3000;

export function WhySlideshow({ slides }: { slides: readonly SlideshowItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, slides.length]);

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-lift lg:aspect-[4/5] lg:rounded-t-full lg:rounded-b-[2rem]">
        {slides.map((slide, i) => {
          const isActive = i === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              loading={i === 0 ? "lazy" : "eager"}
              width={1152}
              height={1440}
              aria-hidden={!isActive}
              className={cn(
                "img-zoom absolute inset-0 size-full object-cover transition-opacity duration-700 motion-reduce:transition-none group-hover:scale-[1.04]",
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0",
              )}
            />
          );
        })}
      </div>

      {slides.length > 1 && (
        <div
          className="mt-4 grid grid-cols-3 gap-3"
          role="group"
          aria-label="Why Quickupp Softech gallery"
        >
          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Show image ${i + 1}: ${slide.alt}`}
                aria-pressed={isActive}
                className={cn(
                  "group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
                  isActive
                    ? "scale-[1.03] shadow-soft ring-2 ring-primary"
                    : "opacity-70 hover:opacity-100",
                )}
              >
                <img
                  src={slide.src}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
