import { useEffect, useRef, useState } from "react";
import { CherryIcon } from "../brand/CherryIcon";

const words = [
  "Cherry Vibes",
  "Moda feminina e masculina",
  "Maquiagem",
  "Cosméticos",
  "Acessórios",
  "Calçados",
  "Noite de coquetel",
];

export function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const row = [...words, ...words];

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="theme-dark overflow-hidden border-y border-[var(--line-dark)] bg-wine-deep py-5"
      aria-hidden="true"
      data-testid="brand-marquee"
    >
      <div className="marquee-track gap-10" data-paused={inView ? "false" : "true"}>
        {row.map((w, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-10 whitespace-nowrap font-serif text-2xl font-light tracking-[0.06em] text-cream/85 md:text-3xl"
          >
            {w}
            <CherryIcon className="h-4 w-4 text-cherry" filled />
          </span>
        ))}
      </div>
    </div>
  );
}
