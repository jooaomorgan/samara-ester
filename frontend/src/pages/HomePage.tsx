import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Hero } from "../components/home/Hero";
import { CategoryDoors } from "../components/home/CategoryDoors";
import { Marquee } from "../components/home/Marquee";
import { HowToBuy } from "../components/home/HowToBuy";
import { ProductGrid } from "../components/catalog/ProductCard";
import { Reveal } from "../components/motion/Reveal";
import { catalogService } from "../services/catalog";
import type { CategorySlug } from "../types/catalog";

const showcaseTabs: { slug: "todos" | CategorySlug; label: string }[] = [
  { slug: "todos", label: "Todos" },
  { slug: "roupas", label: "Roupas" },
  { slug: "maquiagem", label: "Maquiagem" },
  { slug: "cosmeticos", label: "Cosméticos" },
  { slug: "acessorios", label: "Acessórios" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"todos" | CategorySlug>("todos");

  const { data: categories = [] } = useQuery({ queryKey: ["categories"], queryFn: catalogService.listCategories });
  const { data: arrivals = [] } = useQuery({
    queryKey: ["new-arrivals", activeTab],
    queryFn: () =>
      activeTab === "todos"
        ? catalogService.listNewArrivals(8)
        : catalogService.listProducts({ category: activeTab, sort: "novidades" }).then((items) => items.slice(0, 8)),
  });

  return (
    <>
      <Seo
        title="A noite pede cereja"
        description="Cherry Vibes: moda feminina e masculina, acessórios, maquiagem, cosméticos e calçados. Loja virtual em fase de montagem, com peças de exemplo."
      />
      <Hero />
      <CategoryDoors categories={categories} />
      <Marquee />

      <section id="novidades" className="bg-cream-2" aria-labelledby="novidades-title" data-testid="new-arrivals">
        <div className="container-x py-16 md:py-24">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-cherry">Seleção de exemplo · Fase 1</p>
              <h2 id="novidades-title" className="display mt-2 text-4xl sm:text-5xl">
                Novidades
              </h2>
              <p className="mt-3 max-w-md text-sm text-ink-muted">
                Peças provisórias para testar navegação, variações e sacola enquanto a loja cadastra o catálogo real.
              </p>
            </div>
            <Link to={activeTab === "todos" ? "/busca" : `/${activeTab}`} className="link-underline inline-flex items-center gap-1.5 self-start text-xs uppercase tracking-[0.18em] md:self-auto" data-testid="see-all-link">
              Ver tudo <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--line-light)] pb-4" role="tablist" aria-label="Filtrar novidades por categoria">
            {showcaseTabs.map((t) => {
              const active = activeTab === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(t.slug)}
                  className={`min-h-10 border px-4 text-xs uppercase tracking-[0.16em] transition-colors duration-150 ${
                    active ? "border-wine bg-wine text-cream" : "border-[var(--line-light)] bg-white/70 text-ink hover:border-wine"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            <ProductGrid key={activeTab} products={arrivals} animate={activeTab === "todos"} />
          </div>
        </div>
      </section>

      <HowToBuy />

      <section className="bg-cream" aria-labelledby="ajuda-title">
        <div className="container-x grid gap-6 py-16 md:grid-cols-3 md:gap-8 md:py-24">
          <Reveal>
            <p className="eyebrow text-cherry">Atendimento & políticas</p>
            <h2 id="ajuda-title" className="display mt-2 text-3xl sm:text-4xl">
              Precisa de ajuda?
            </h2>
            <p className="mt-3 text-sm text-ink-muted">Transparência antes de concluir seu pedido.</p>
          </Reveal>
          {[
            ["Trocas e devoluções", "Veja as diretrizes previstas para troca de tamanho, cor e direito de arrependimento (7 dias).", "/trocas-e-devolucoes"],
            ["Contato", "Envie dúvidas sobre peças, medidas ou previsão de abertura da loja.", "/contato"],
          ].map(([title, text, href], i) => (
            <Reveal key={href} delay={0.08 * (i + 1)}>
              <Link
                to={href}
                className="surface-elevated group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:border-cherry"
                data-testid={`help-link-${href.slice(1)}`}
              >
                <div>
                  <h3 className="font-serif text-2xl font-light transition-colors duration-200 group-hover:text-cherry">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-cherry">
                  Acessar <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
