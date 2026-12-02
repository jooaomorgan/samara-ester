import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { Logo } from "../brand/Logo";
import { CherryIcon } from "../brand/CherryIcon";
import { ProductImage } from "../brand/ProductImage";
import { useCart } from "../../store/cart";
import { useFavorites } from "../../store/favorites";
import { catalogService } from "../../services/catalog";
import { formatBRL } from "../../lib/format";
import { CartDrawer } from "./CartDrawer";

const nav = [
  ["Roupas", "/roupas"],
  ["Acessórios", "/acessorios"],
  ["Maquiagem", "/maquiagem"],
  ["Cosméticos", "/cosmeticos"],
  ["Calçados", "/calcados"],
] as const;

const quickSuggestions = ["Vestido", "Batom", "Sérum", "Blazer", "Perfume", "Bolsa"] as const;

function Counter({ value, testId }: { value: number; testId: string }) {
  if (!value) return null;
  return (
    <span
      data-testid={testId}
      className="tabular-nums absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-cherry px-1 text-[0.6rem] font-medium text-cream"
    >
      {value}
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileQuery, setMobileQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const favorites = useFavorites();
  const navigate = useNavigate();

  const trimmed = query.trim();
  const { data: instantResults = [] } = useQuery({
    queryKey: ["header-instant-search", trimmed],
    queryFn: () => catalogService.listProducts({ search: trimmed }),
    enabled: searchOpen && trimmed.length >= 2,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setMenuOpen(false);
    navigate(`/busca?q=${encodeURIComponent(q)}`);
  };

  const submitMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = mobileQuery.trim();
    if (!q) return;
    setMenuOpen(false);
    navigate(`/busca?q=${encodeURIComponent(q)}`);
  };

  const iconBtn = "relative grid h-11 w-11 place-items-center text-cream transition-colors duration-200 hover:text-blossom";

  return (
    <header
      className={`theme-dark sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "border-[var(--line-dark)] bg-[var(--wine-glass)] shadow-[0_12px_32px_-12px_rgba(12,0,5,0.7)]"
          : "border-[var(--line-dark)]/40 bg-wine"
      }`}
      data-testid="site-header"
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-cream focus:px-3 focus:py-2 focus:text-wine">
        Pular para o conteúdo
      </a>

      <div className="border-b border-[var(--line-dark)]/70 bg-wine-deep px-4 py-1.5 text-center text-[0.62rem] uppercase tracking-[0.2em] text-cream/75">
        Vitrine Cherry Vibes · Moda feminina e masculina, beleza e acessórios · Fase 1 com peças de exemplo
      </div>

      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" className={iconBtn} onClick={() => setMenuOpen(true)} aria-label="Abrir menu" data-testid="menu-open-button">
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <Logo compact className="lg:hidden" />
        <Logo className="hidden lg:inline-flex" />

        <nav aria-label="Categorias" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {nav.map(([label, href]) => (
              <li key={href}>
                <NavLink
                  to={href}
                  data-testid={`nav-${href.slice(1)}`}
                  className={({ isActive }) =>
                    `link-underline py-2 text-[0.8rem] uppercase tracking-[0.18em] transition-colors duration-150 ${
                      isActive ? "text-blossom after:scale-x-100" : "text-cream/90 hover:text-cream"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-0 sm:gap-1">
          <button
            type="button"
            className={iconBtn}
            onClick={() => setSearchOpen((v) => !v)}
            aria-expanded={searchOpen}
            aria-controls="busca-rapida"
            aria-label="Buscar"
            data-testid="search-toggle-button"
          >
            {searchOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Search className="h-5 w-5" strokeWidth={1.5} />}
          </button>

          <Link to="/favoritos" className={iconBtn} aria-label={`Favoritos, ${favorites.ids.length} itens`} data-testid="favorites-link">
            <CherryIcon filled={favorites.ids.length > 0} />
            <Counter value={favorites.ids.length} testId="favorites-count" />
          </Link>

          <button type="button" className={iconBtn} onClick={() => setCartOpen(true)} aria-label={`Abrir sacola, ${count} itens`} data-testid="cart-open-button">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            <Counter value={count} testId="cart-count" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[var(--line-dark)] bg-wine-deep">
          <form id="busca-rapida" onSubmit={submitSearch} role="search" className="container-x py-4" data-testid="search-form">
            <label htmlFor="busca-input" className="sr-only">Buscar produtos</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  id="busca-input"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por vestido, batom, sérum, blazer…"
                  className="field border-[var(--line-dark)] bg-wine text-cream placeholder:text-cream/45 pr-10"
                  data-testid="search-input"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Limpar busca"
                    className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-cream/70 hover:text-cream"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-cherry" data-testid="search-submit-button">
                Buscar
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[0.65rem] uppercase tracking-[0.18em] text-cream/55">Sugestões:</span>
              {quickSuggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/busca?q=${encodeURIComponent(term)}`);
                  }}
                  className="badge-pill badge-pill-dark transition-colors duration-150 hover:border-blossom/50 hover:text-blossom"
                >
                  {term}
                </button>
              ))}
            </div>

            {trimmed.length >= 2 && (
              <div className="mt-4 border-t border-[var(--line-dark)] pt-4">
                {instantResults.length === 0 ? (
                  <p className="text-xs text-cream/70">Nenhuma peça imediata para “{trimmed}”. Pressione Buscar para ver a página de resultados.</p>
                ) : (
                  <>
                    <div className="mb-3 flex items-center justify-between text-xs text-cream/70">
                      <span>{instantResults.length} {instantResults.length === 1 ? "resultado encontrado" : "resultados encontrados"}</span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 text-blossom hover:underline"
                      >
                        Ver todos <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {instantResults.slice(0, 4).map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/produto/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 border border-[var(--line-dark)] bg-wine/80 p-2.5 transition-colors duration-150 hover:border-blossom/45"
                          >
                            <div className="w-12 shrink-0 overflow-hidden">
                              <ProductImage image={p.images[0]} sizes="48px" showLabel={false} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-serif text-base text-cream">{p.name}</p>
                              <p className="tabular-nums text-xs text-blossom">{formatBRL(p.price)}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      )}

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="theme-dark w-[86vw] max-w-sm border-[var(--line-dark)] p-0" data-testid="mobile-menu">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="flex h-full flex-col overflow-y-auto px-7 py-8">
            <Logo />

            <form onSubmit={submitMobileSearch} role="search" className="mt-8" data-testid="mobile-search-form">
              <label htmlFor="mobile-busca-input" className="sr-only">Buscar produtos</label>
              <div className="flex gap-2">
                <input
                  id="mobile-busca-input"
                  value={mobileQuery}
                  onChange={(e) => setMobileQuery(e.target.value)}
                  placeholder="Buscar peça, tom…"
                  className="field min-h-11 border-[var(--line-dark)] bg-wine-deep text-sm text-cream placeholder:text-cream/45"
                />
                <button type="submit" aria-label="Buscar no menu" className="grid min-h-11 min-w-11 place-items-center border border-[var(--line-dark)] bg-cherry text-cream">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </form>

            <nav aria-label="Categorias" className="mt-8">
              <ul className="space-y-1">
                {nav.map(([label, href]) => (
                  <li key={href}>
                    <NavLink
                      to={href}
                      onClick={() => setMenuOpen(false)}
                      data-testid={`mobile-nav-${href.slice(1)}`}
                      className={({ isActive }) =>
                        `display block py-2.5 text-3xl transition-colors duration-150 ${isActive ? "text-blossom" : "text-cream"}`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 flex gap-2 border-t border-[var(--line-dark)] pt-6">
              <Link
                to="/favoritos"
                onClick={() => setMenuOpen(false)}
                className="btn btn-ghost-light flex-1 px-3 text-[0.7rem]"
              >
                Favoritos ({favorites.ids.length})
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setCartOpen(true);
                }}
                className="btn btn-cherry flex-1 px-3 text-[0.7rem]"
              >
                Sacola ({count})
              </button>
            </div>

            <ul className="mt-auto space-y-2 border-t border-[var(--line-dark)] pt-6 text-sm text-cream/80">
              {[
                ["Sobre a marca", "/sobre"],
                ["Trocas e devoluções", "/trocas-e-devolucoes"],
                ["Privacidade e LGPD", "/privacidade"],
                ["Contato", "/contato"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} onClick={() => setMenuOpen(false)} className="block py-2 hover:text-cream">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </SheetContent>
      </Sheet>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}
