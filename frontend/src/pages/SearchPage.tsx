import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageIntro } from "../components/layout/PageIntro";
import { ProductGrid } from "../components/catalog/ProductCard";
import { SortSelect } from "../components/catalog/FilterPanel";
import { useCatalogFilters } from "../components/catalog/useCatalogFilters";
import { catalogService } from "../services/catalog";

const quickTerms = ["Vestido", "Blazer", "Batom", "Sérum", "Bolsa", "Perfume"] as const;

export default function SearchPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const q = params.get("q")?.trim() ?? "";
  const [term, setTerm] = useState(q);
  const { filters } = useCatalogFilters();
  const { data: products = [] } = useQuery({ queryKey: ["search", filters], queryFn: () => catalogService.listProducts(filters) });

  useEffect(() => {
    setTerm(q);
  }, [q]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = term.trim();
    navigate(cleaned ? `/busca?q=${encodeURIComponent(cleaned)}` : "/busca");
  };

  return (
    <>
      <Seo title={q ? `Busca por “${q}”` : "Todas as peças"} description="Busque roupas, acessórios, maquiagem, cosméticos e calçados na Cherry Vibes." noIndex />
      <PageIntro eyebrow="Busca" title={q ? `“${q}”` : "Todas as peças"} lead={`${products.length} ${products.length === 1 ? "resultado" : "resultados"}`} />

      <section className="bg-cream">
        <div className="container-x py-10 md:py-16">
          <div className="flex flex-col gap-4 border-b border-[var(--line-light)] pb-6 md:flex-row md:items-center md:justify-between">
            <form onSubmit={onSubmit} role="search" className="flex w-full max-w-md gap-2">
              <label htmlFor="search-page-input" className="sr-only">Refinar busca</label>
              <div className="relative flex-1">
                <input
                  id="search-page-input"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder="Buscar por nome, categoria ou descrição…"
                  className="field pr-10"
                />
                {term && (
                  <button
                    type="button"
                    onClick={() => {
                      setTerm("");
                      navigate("/busca");
                    }}
                    aria-label="Limpar termo de busca"
                    className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-ink-muted hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-ink px-4" aria-label="Buscar">
                <Search className="h-4 w-4" />
              </button>
            </form>
            <SortSelect />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-ink-muted">Termos populares:</span>
            {quickTerms.map((item) => (
              <Link
                key={item}
                to={`/busca?q=${encodeURIComponent(item)}`}
                className={`badge-pill bg-white text-ink transition-colors duration-150 hover:border-cherry hover:text-cherry ${
                  q.toLowerCase() === item.toLowerCase() ? "border-cherry text-cherry" : ""
                }`}
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <ProductGrid products={products} emptyMessage={`Nada encontrado para “${q}”.`}>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Link to="/busca" className="btn btn-ink min-h-10 px-4 text-xs">Ver todas as peças</Link>
                <Link to="/roupas" className="btn btn-ghost-dark min-h-10 px-4 text-xs">Explorar roupas</Link>
                <Link to="/maquiagem" className="btn btn-ghost-dark min-h-10 px-4 text-xs">Explorar maquiagem</Link>
              </div>
            </ProductGrid>
          </div>
        </div>
      </section>
    </>
  );
}
