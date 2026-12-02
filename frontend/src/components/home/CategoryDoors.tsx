import { ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../motion/Reveal";
import { MOTION_OK, gsap } from "../../lib/motion";
import { CherryBranch } from "../brand/CherryBranch";
import type { Category } from "../../types/catalog";

export function CategoryDoors({ categories }: { categories: Category[] }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!categories.length) return;
    const ctx = gsap.context((self) => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          self.selector!("[data-door]"),
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            ease: "premium",
            stagger: 0.08,
            scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [categories.length]);

  return (
    <section ref={ref} className="bg-cream" aria-labelledby="areas-title" data-testid="category-doors">
      <div className="container-x py-16 md:py-24">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-cherry">Áreas da vitrine</p>
            <h2 id="areas-title" className="display mt-2 text-4xl sm:text-5xl">
              Encontre seu próximo detalhe
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink-muted">
            Moda feminina e masculina, beleza e calçados para acompanhar o seu plano de hoje.
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/${c.slug}`}
                data-door=""
                className="group relative block overflow-hidden border border-[var(--line-light)] bg-wine transition-colors duration-200 hover:border-cherry"
                data-testid={`category-door-${c.slug}`}
              >
                {c.image ? (
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    width={600}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="category-door-image aspect-[4/5] w-full object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={c.imageAlt}
                    className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(ellipse_at_80%_20%,var(--wine-soft),var(--wine-deep)_72%)]"
                  >
                    <CherryBranch aria-hidden="true" className="absolute -right-[18%] top-[8%] h-[90%] w-[120%] text-blossom/60" />
                    <span className="badge-pill badge-pill-dark absolute left-4 top-4 border-gold/40 text-blossom">
                      Em preparação
                    </span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,0,9,0.92)_0%,rgba(22,0,9,0.42)_48%,transparent_100%)]" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-5 text-cream">
                  <div>
                    <h3 className="font-serif text-2xl font-light md:text-[1.75rem]">{c.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-cream/80">{c.tagline}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-blossom transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
