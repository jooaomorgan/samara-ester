import { useQuery } from "@tanstack/react-query";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Sheet, SheetContent, SheetTitle } from "../components/ui/sheet";
import { PageIntro } from "../components/layout/PageIntro";
import { ProductGrid } from "../components/catalog/ProductCard";
import { FilterPanel, SortSelect } from "../components/catalog/FilterPanel";
import { useCatalogFilters } from "../components/catalog/useCatalogFilters";
import { formatBRL } from "../lib/format";
import { catalogService, isValidCategory } from "../services/catalog";

const categoryShortcuts = [
  ["Roupas", "/roupas"],
  ["Maquiagem", "/maquiagem"],
  ["Cosméticos", "/cosmeticos"],
  ["Acessórios", "/acessorios"],
] as const;

export default function CategoryPage() {
  const { categoria } = useParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { filters, set, toggleIn, activeCount, clear } = useCatalogFilters();
  const slug = isValidCategory(categoria) ? categoria : undefined;

  const { data: category } = useQuery({ queryKey: ["category", slug], queryFn: () => catalogService.getCategory(slug!), enabled: !!slug });
  const { data: facets } = useQuery({ queryKey: ["facets", slug], queryFn: () => catalogService.getFacets(slug), enabled: !!slug });
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", slug, filters],
    queryFn: () => catalogService.listProducts({ ...filters, category: slug }),
    enabled: !!slug,
  });

  if (!slug) return <Navigate to="/404" replace />;
  if (!category || !facets) return null;

  const showCatalogControls = facets.priceRange[1] > 0;
  const panel = showCatalogControls ? <FilterPanel facets={facets} showGender={category.hasGenderFilter} /> : null;

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.gender) activeChips.push({ label: `Para: ${filters.gender}`, onRemove: () => set("genero", undefined) });
  filters.tamanho?.forEach((v) => activeChips.push({ label: `Tam. ${v}`, onRemove: () => toggleIn("tamanho", v) }));
  filters.cor?.forEach((v) => activeChips.push({ label: `Cor: ${v}`, onRemove: () => toggleIn("cor", v) }));
  filters.tom?.forEach((v) => activeChips.push({ label: `Tom: ${v}`, onRemove: () => toggleIn("tom", v) }));
  if (filters.maxPrice !== undefined) {
    activeChips.push({ label: `Até ${formatBRL(filters.maxPrice)}`, onRemove: () => set("max", undefined) });
  }

  return (
    <>
      <Seo title={category.name} description={`${category.name} na Cherry Vibes: ${category.tagline.toLowerCase()}. Filtre por tamanho, cor, tom e preço.`} />
      <PageIntro eyebrow="Área da loja" title={category.name} lead={category.tagline} />

      <section className="bg-cream">
        <div className={`container-x py-10 lg:py-16 ${showCatalogControls ? "grid gap-10 lg:grid-cols-[260px_1fr]" : ""}`}>
          {showCatalogControls && <aside className="hidden lg:block" aria-label="Filtros">{panel}</aside>}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line-light)] pb-4">
              <p className="tabular-nums text-sm text-ink-muted" data-testid="results-count" aria-live="polite">
                {isLoading ? "Carregando…" : !showCatalogControls ? "Catálogo em preparação" : `${products.length} ${products.length === 1 ? "peça" : "peças"}`}
              </p>
              {showCatalogControls && (
                <div className="flex items-center gap-3">
                  <SortSelect />
                  <button
                    type="button"
                    onClick={() => setFiltersOpen(true)}
                    className="btn btn-ghost-dark min-h-11 px-4 text-[0.7rem] lg:hidden"
                    data-testid="filters-open-button"
                  >
                    <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} /> Filtrar{activeCount ? ` (${activeCount})` : ""}
                  </button>
                </div>
              )}
            </div>

            {activeChips.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filtros ativos">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onRemove}
                    className="badge-pill bg-white text-ink transition-colors duration-150 hover:border-cherry hover:text-cherry"
                  >
                    {chip.label} <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clear}
                  className="ml-1 text-xs uppercase tracking-[0.14em] text-cherry hover:underline"
                >
                  Limpar tudo
                </button>
              </div>
            )}

            <div className="mt-8">
              <ProductGrid
                products={products}
                emptyMessage={slug === "calcados" ? "Nossa seleção de calçados está em preparação." : "Nenhuma peça com esses filtros."}
                emptyHint={
                  slug === "calcados"
                    ? "Nenhum produto foi publicado para compra ainda. Explore as outras áreas já disponíveis abaixo."
                    : undefined
                }
              >
                {activeCount > 0 && (
                  <button type="button" onClick={clear} className="btn btn-ink mt-6" data-testid="empty-clear-filters">
                    Limpar filtros
                  </button>
                )}
                {slug === "calcados" && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {categoryShortcuts.map(([label, href]) => (
                      <Link key={href} to={href} className="btn btn-ghost-dark min-h-10 px-4 text-xs">
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </ProductGrid>
            </div>
          </div>
        </div>
      </section>

      {showCatalogControls && (
        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetContent side="bottom" className="max-h-[88svh] overflow-y-auto bg-cream px-6 pb-8 text-ink" data-testid="filters-sheet">
            <SheetTitle className="font-serif text-2xl font-light">Filtrar</SheetTitle>
            <div className="mt-4">{panel}</div>
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-ink mt-6 w-full" data-testid="filters-apply-button">
              Ver {products.length} {products.length === 1 ? "peça" : "peças"}
            </button>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
}
