import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ExampleBadge, ProductImage } from "../brand/ProductImage";
import { FavoriteButton } from "../brand/CherryIcon";
import { useBatchReveal } from "../motion/Reveal";
import { formatBRL } from "../../lib/format";
import type { Product } from "../../types/catalog";

const categoryLabel: Record<Product["category"], string> = {
  roupas: "Roupas",
  acessorios: "Acessórios",
  maquiagem: "Maquiagem",
  cosmeticos: "Cosméticos",
  calcados: "Calçados",
};

function optionSummary(product: Product): string | null {
  const sizeOpt = product.options.find((o) => o.key === "tamanho");
  if (sizeOpt && sizeOpt.values.length > 1) {
    return `Tam. ${sizeOpt.values[0].value}–${sizeOpt.values[sizeOpt.values.length - 1].value}`;
  }
  const volOpt = product.options.find((o) => o.key === "volume");
  if (volOpt && volOpt.values.length > 0) {
    return volOpt.values.map((v) => v.value).join(" · ");
  }
  const shadeOpt = product.options.find((o) => o.key === "tom");
  if (shadeOpt && shadeOpt.values.length > 1) {
    return `${shadeOpt.values.length} tons`;
  }
  return null;
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [activeSwatchIdx, setActiveSwatchIdx] = useState<number | null>(null);
  const swatches = product.options.find((o) => o.key === "cor" || o.key === "tom")?.values.filter((v) => v.swatch) ?? [];
  const activeSwatch = activeSwatchIdx !== null ? swatches[activeSwatchIdx] : undefined;
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const soldOut = totalStock === 0;
  const lowStock = !soldOut && totalStock <= 4;
  const summary = optionSummary(product);

  const previewImage = activeSwatch?.swatch
    ? {
        ...product.images[0],
        tint: activeSwatch.swatch,
        alt: `${product.images[0].alt} — variação ${activeSwatch.value}`,
      }
    : product.images[0];

  return (
    <li
      data-reveal=""
      className="group relative flex flex-col border border-[var(--line-light)] bg-white p-3 transition-colors duration-200 hover:border-wine/45 focus-within:border-wine"
    >
      <Link
        to={`/produto/${product.slug}`}
        className="flex flex-1 flex-col"
        data-testid={`product-card-${product.id}`}
      >
        <div className="relative overflow-hidden bg-cream-2">
          <div className="product-card-image-motion">
            <ProductImage image={previewImage} priority={priority} />
          </div>
          {product.isExample && <ExampleBadge className="absolute left-2.5 top-2.5" />}
          {activeSwatch && (
            <span className="badge-pill absolute bottom-2.5 right-2.5 border-[var(--line-light)] bg-[#FAF7F2]/95 text-ink">
              <span
                className="h-2 w-2 rounded-full border border-ink/20"
                style={{ backgroundColor: activeSwatch.swatch }}
                aria-hidden="true"
              />
              {activeSwatch.value}
            </span>
          )}
          {soldOut && (
            <span className="absolute inset-x-0 bottom-0 bg-ink/85 py-1.5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-cream">
              Esgotado
            </span>
          )}
          {lowStock && (
            <span className="badge-pill absolute bottom-2.5 left-2.5 border-gold/40 bg-[#22000F]/90 text-blossom">
              Últimas unidades
            </span>
          )}
        </div>

        <div className="mt-3.5 flex flex-1 flex-col justify-between gap-3">
          <div>
            <p className="text-[0.64rem] uppercase tracking-[0.2em] text-ink-muted">
              {categoryLabel[product.category]}
              {product.gender && product.gender !== "unissex" ? ` · ${product.gender}` : ""}
            </p>
            <h3 className="mt-1 line-clamp-2 font-serif text-lg leading-snug text-ink md:text-xl">
              {product.name}
            </h3>
          </div>

          <div className="flex items-baseline justify-between gap-2 border-t border-[var(--line-light)] pt-2.5">
            <span className="tabular-nums font-serif text-lg font-normal text-ink" data-testid={`product-price-${product.id}`}>
              {formatBRL(product.price)}
            </span>
            {summary && <span className="text-[0.68rem] text-ink-muted">{summary}</span>}
          </div>
        </div>
      </Link>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        {swatches.length > 0 ? (
          <ul className="flex flex-wrap items-center gap-1.5" aria-label={`Pré-visualizar variações de ${product.name}`}>
            {swatches.slice(0, 5).map((s, idx) => {
              const selected = activeSwatchIdx === idx;
              return (
                <li key={s.value}>
                  <button
                    type="button"
                    onClick={() => setActiveSwatchIdx((prev) => (prev === idx ? null : idx))}
                    aria-pressed={selected}
                    aria-label={`Pré-visualizar ${s.value}`}
                    title={`Pré-visualizar ${s.value}`}
                    data-testid={`card-swatch-${product.id}-${s.value}`}
                    className={`grid h-5 w-5 place-items-center rounded-full border transition-transform duration-150 ${
                      selected ? "scale-110 border-wine ring-1 ring-wine ring-offset-1" : "border-[var(--line-light)] hover:scale-105"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: s.swatch }} />
                  </button>
                </li>
              );
            })}
            {swatches.length > 5 && <li className="text-[0.65rem] text-ink-muted">+{swatches.length - 5}</li>}
          </ul>
        ) : (
          <span />
        )}

        <Link
          to={`/produto/${product.slug}`}
          className="inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.16em] text-cherry transition-transform duration-150 group-hover:translate-x-0.5"
        >
          Ver opções <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      <FavoriteButton productId={product.id} name={product.name} className="absolute right-5 top-5 z-10" />
    </li>
  );
}

export function ProductGrid({
  products,
  emptyMessage,
  emptyHint,
  children,
  animate = false,
}: {
  products: Product[];
  emptyMessage?: string;
  emptyHint?: string;
  children?: React.ReactNode;
  animate?: boolean;
}) {
  const ref = useBatchReveal<HTMLUListElement>(animate ? products.length : 0);
  if (products.length === 0) {
    return (
      <div className="border border-dashed border-[var(--line-light)] bg-white/60 px-6 py-16 text-center" data-testid="product-grid-empty">
        <p className="font-serif text-2xl text-ink">{emptyMessage ?? "Nenhuma peça encontrada."}</p>
        <p className="mt-2 text-sm text-ink-muted">{emptyHint ?? "Tente limpar os filtros ou buscar por outro termo."}</p>
        {children}
      </div>
    );
  }
  return (
    <ul ref={ref} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" data-testid="product-grid">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < 2} />
      ))}
    </ul>
  );
}