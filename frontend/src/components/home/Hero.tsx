import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { CherryBranch } from "../brand/CherryBranch";
import { SplitLines } from "../motion/Reveal";

const HERO_IMAGE = "https://images.unsplash.com/photo-1760497925673-d2f56ed4d8f9?crop=entropy&cs=srgb&fm=jpg&q=80&w=1400";

const quickAreas = [
  ["Roupas", "/roupas"],
  ["Maquiagem", "/maquiagem"],
  ["Cosméticos", "/cosmeticos"],
  ["Acessórios", "/acessorios"],
  ["Calçados", "/calcados"],
] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  return (
    <section
      ref={ref}
      className="theme-wine-ambient relative grain min-h-[calc(100svh-100px)] overflow-hidden"
      data-testid="hero-section"
    >
      <CherryBranch className="pointer-events-none absolute -right-10 -top-6 w-[min(80vw,560px)] text-cream/60 md:-right-4 md:top-0" />

      <div className="container-x relative grid min-h-[calc(100svh-100px)] grid-cols-1 items-center gap-10 pb-12 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge-pill badge-pill-dark border-gold/35 text-blossom">
              Curadoria Noturna
            </span>
            <p className="eyebrow text-blossom/90">
              Moda e beleza<span className="hidden sm:inline"> · Feminino e masculino</span>
            </p>
          </div>

          <h1 className="display mt-5 text-[clamp(3.2rem,9.5vw,9rem)] text-cream lg:mt-6" data-testid="hero-title">
            <SplitLines
              lines={[
                "A noite",
                <>
                  pede <em className="font-light italic text-blossom">cereja</em>.
                </>,
              ]}
              delay={0.12}
            />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-cream/80 md:mt-7 md:text-lg"
          >
            Roupas femininas e masculinas, acessórios, maquiagem e cosméticos escolhidos para brilhar à meia-luz.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
            className="mt-8 flex flex-wrap gap-3 md:mt-9"
          >
            <Link to="/#novidades" className="btn btn-cherry" data-testid="hero-cta-novidades">
              Ver novidades <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/roupas" className="btn btn-ghost-light" data-testid="hero-cta-roupas">
              Explorar roupas
            </Link>
          </motion.div>

          <nav aria-label="Atalhos de categorias" className="mt-8 border-t border-[var(--line-dark)] pt-5">
            <ul className="flex flex-wrap gap-2">
              {quickAreas.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="badge-pill badge-pill-dark transition-colors duration-150 hover:border-blossom/60 hover:text-blossom"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.figure
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0 round 999px 999px 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 0 0)" }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative mx-auto w-[min(78vw,340px)] lg:col-span-5 lg:w-full lg:max-w-[430px] lg:justify-self-end"
        >
          <div className="clip-arch relative aspect-[3/4] overflow-hidden border border-gold/25 bg-wine-soft shadow-[0_24px_60px_-20px_rgba(12,0,5,0.85)]">
            <motion.img
              src={HERO_IMAGE}
              alt="Modelo em vestido escuro, iluminada por um foco de luz quente em estúdio"
              width={900}
              height={1200}
              fetchPriority="high"
              decoding="async"
              style={{ y: imgY, scale: 1.15 }}
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,transparent_38%,var(--wine-deep)_100%)] opacity-60" />
            <span className="badge-pill badge-pill-dark pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap border-gold/30 text-[0.56rem] text-cream/85">
              Vitrine Fase 1 · Editorial
            </span>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
