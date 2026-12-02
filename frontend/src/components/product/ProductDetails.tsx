import type { Product } from "../../types/catalog";

const labels: Record<keyof Product["details"], string> = {
  material: "Material",
  cuidados: "Cuidados",
  pesoOuVolume: "Peso ou volume",
  ingredientes: "Ingredientes",
  modoDeUso: "Modo de uso",
  validade: "Validade",
  lote: "Lote",
};

export function ProductDetails({ product }: { product: Product }) {
  const entries = (Object.keys(labels) as (keyof Product["details"])[]).filter((k) => product.details[k]);
  if (entries.length === 0) return null;

  return (
    <div className="surface-elevated p-5 md:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line-light)] pb-3">
        <h2 className="eyebrow text-cherry">Especificações & Cuidados</h2>
        <span className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted">Ficha técnica</span>
      </div>
      <dl className="divide-y divide-[var(--line-light)]" data-testid="product-details">
        {entries.map((k) => (
          <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-6">
            <dt className="text-xs uppercase tracking-[0.18em] text-ink-muted">{labels[k]}</dt>
            <dd className="text-sm leading-relaxed text-ink">{product.details[k]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}