import { useQuery } from "@tanstack/react-query";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Minus, Plus, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Seo } from "../components/Seo";
import { ExampleBadge, ProductImage } from "../components/brand/ProductImage";
import { FavoriteButton } from "../components/brand/CherryIcon";
import { ProductGrid } from "../components/catalog/ProductCard";
import { VariantSelector, findVariant } from "../components/product/VariantSelector";
import { ProductDetails } from "../components/product/ProductDetails";
import { Reveal } from "../components/motion/Reveal";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../components/ui/sheet";
import { useCart } from "../store/cart";
import { adminService, catalogService } from "../services/catalog";
import { formatBRL, variantLabel } from "../lib/format";
import type { OptionKey, Product } from "../types/catalog";

const categoryName: Record<Product["category"], string> = {
  roupas: "Roupas",
  acessorios: "Acessórios",
  maquiagem: "Maquiagem",
  cosmeticos: "Cosméticos",
  calcados: "Calçados",
};

function ProductView({ product }: { product: Product }) {
  const reduce = useReducedMotion();
  const { add } = useCart();
  const [selection, setSelection] = useState<Partial<Record<OptionKey, string>>>(() =>
    product.options.length === 1 && product.options[0].values.length === 1
      ? { [product.options[0].key]: product.options[0].values[0].value }
      : {},
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const { data: related = [] } = useQuery({ queryKey: ["related", product.id], queryFn: () => catalogService.listRelated(product) });
  const { data: shippingRules = [] } = useQuery({ queryKey: ["shipping-rules"], queryFn: adminService.listShippingRules });

  const swatchOption = product.options.find((o) => o.key === "cor" || o.key === "tom");
  const selectedSwatch = swatchOption
    ? swatchOption.values.find((v) => v.value === selection[swatchOption.key])
    : undefined;
  const activeBaseImage = product.images[activeImageIndex] ?? product.images[0];
  const displayImage = selectedSwatch?.swatch
    ? {
        ...activeBaseImage,
        tint: selectedSwatch.swatch,
        alt: `${activeBaseImage.alt} — ${selectedSwatch.value}`,
      }
    : activeBaseImage;

  const variant = findVariant(product, selection);
  const missing = product.options.filter((o) => !selection[o.key]).map((o) => o.label.toLowerCase());
  const maxStock = variant ? Math.max(1, variant.stock) : 10;

  const handleAdd = () => {
    if (!variant) {
      setError(`Escolha ${missing.join(" e ")} antes de adicionar.`);
      const el = document.getElementById("seletor-variacao");
      el?.scrollIntoView({ behavior: "auto", block: "center" });
      return;
    }
    if (variant.stock === 0) {
      setError("Essa combinação está esgotada. Tente outra opção.");
      return;
    }
    setError(null);
    add(product.id, variant.id, Math.min(quantity, variant.stock));
    setJustAdded(true);
    toast.success("Adicionado à sacola", { description: `${quantity}× ${product.name}` });
  };

  return (
    <>
      <Seo
        title={product.name}
        description={product.description}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          category: categoryName[product.category],
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            price: product.price,
            availability: variant && variant.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
          },
        }}
      />

      <article className="bg-cream pb-24 lg:pb-0">
        <div className="container-x py-6 md:py-12">
          <nav aria-label="Você está em" className="text-xs text-ink-muted">
            <ol className="flex flex-wrap gap-2">
              <li><Link to="/" className="link-underline">Início</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to={`/${product.category}`} className="link-underline" data-testid="breadcrumb-category">{categoryName[product.category]}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7" data-testid="product-gallery">
              <motion.div
                key={`${activeImageIndex}-${selectedSwatch?.value ?? "base"}`}
                initial={reduce ? false : { opacity: 0.72 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.28 }}
                className="surface-elevated relative overflow-hidden bg-cream-2"
              >
                <ProductImage
                  image={displayImage}
                  priority
                  sizes="(min-width: 1024px) 54vw, 100vw"
                />
                {product.isExample && <ExampleBadge className="absolute left-4 top-4" />}
                {selectedSwatch && (
                  <span
                    className="badge-pill absolute bottom-4 right-4 border-[var(--line-light)] bg-[#FAF7F2]/95 text-ink shadow-sm"
                    data-testid="gallery-active-swatch"
                  >
                    {selectedSwatch.swatch && (
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-ink/20"
                        style={{ backgroundColor: selectedSwatch.swatch }}
                        aria-hidden="true"
                      />
                    )}
                    {selectedSwatch.value}
                  </span>
                )}
              </motion.div>

              {product.images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5" role="group" aria-label="Miniaturas da galeria">
                  {product.images.map((img, i) => {
                    const isCurrent = i === activeImageIndex;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveImageIndex(i)}
                        aria-label={`Ver ângulo ${i + 1} de ${product.images.length}`}
                        aria-current={isCurrent ? "true" : undefined}
                        className={`relative overflow-hidden border bg-cream-2 transition-all duration-150 ${
                          isCurrent
                            ? "border-wine ring-1 ring-wine"
                            : "border-[var(--line-light)] opacity-70 hover:opacity-100"
                        }`}
                      >
                        <ProductImage image={img} showLabel={false} sizes="140px" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-cherry">
                  {categoryName[product.category]}
                  {product.gender ? ` · ${product.gender}` : ""}
                </p>

                <h1 className="display mt-3 text-4xl sm:text-5xl" data-testid="product-title">
                  {product.name}
                </h1>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line-light)] pb-4">
                  <p className="tabular-nums font-serif text-3xl text-ink" data-testid="product-price">
                    {formatBRL(product.price)}
                  </p>
                  <span className="text-xs text-ink-muted">Pix e cartão (Mercado Pago) na Fase 2</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink-muted md:text-base">{product.description}</p>

                <div id="seletor-variacao" className="mt-7">
                  <VariantSelector
                    product={product}
                    selection={selection}
                    onOpenSizeGuide={() => setSizeGuideOpen(true)}
                    onChange={(k, v) => {
                      setError(null);
                      setJustAdded(false);
                      setQuantity(1);
                      setSelection((s) => ({ ...s, [k]: v }));
                    }}
                  />
                </div>

                <p className="tabular-nums mt-6 text-xs text-ink-muted" aria-live="polite" data-testid="stock-status">
                  {variant
                    ? variant.stock > 0
                      ? `${variant.stock} em estoque (dado de exemplo) · SKU ${variant.sku}`
                      : "Esgotado nesta combinação"
                    : "Escolha as opções acima para ver a disponibilidade"}
                </p>

                {error && (
                  <p role="alert" className="mt-3 border-l-2 border-cherry bg-white/80 py-2 pl-3 text-sm text-cherry" data-testid="add-to-cart-error">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-stretch gap-3">
                  <div className="inline-flex items-center border border-[var(--line-light)] bg-white">
                    <button
                      type="button"
                      className="grid h-12 w-11 place-items-center text-ink hover:bg-cream-2 disabled:opacity-40"
                      aria-label="Diminuir quantidade"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular-nums w-9 text-center text-sm" aria-label="Quantidade">{quantity}</span>
                    <button
                      type="button"
                      className="grid h-12 w-11 place-items-center text-ink hover:bg-cream-2 disabled:opacity-40"
                      aria-label="Aumentar quantidade"
                      disabled={variant ? quantity >= maxStock : false}
                      onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <motion.button
                    type="button"
                    onClick={handleAdd}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="btn btn-cherry min-w-[180px] flex-1"
                    data-testid="add-to-cart-button"
                  >
                    {justAdded ? "Na sacola ✓" : "Adicionar à sacola"}
                  </motion.button>

                  <FavoriteButton productId={product.id} name={product.name} className="h-12 w-12" />
                </div>

                {justAdded && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-cherry/30 bg-white p-3.5 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-ink">
                      <Check className="h-4 w-4 text-cherry" /> Peça salva na sacola
                    </span>
                    <div className="flex gap-3">
                      <Link to="/carrinho" className="link-underline text-ink">Ver sacola</Link>
                      <Link to="/checkout" className="link-underline font-medium text-cherry">Ir para o checkout</Link>
                    </div>
                  </div>
                )}

                {shippingRules.length > 0 && (
                  <div className="mt-8 border border-[var(--line-light)] bg-white p-4 text-xs">
                    <div className="flex items-center gap-2 font-medium uppercase tracking-[0.16em] text-ink">
                      <Truck className="h-4 w-4 text-cherry" aria-hidden="true" />
                      <span>Prazos e entrega (referência Fase 1)</span>
                    </div>
                    <ul className="mt-3 space-y-2 border-t border-[var(--line-light)] pt-3">
                      {shippingRules.map((r) => (
                        <li key={r.id} className="flex items-baseline justify-between gap-2 text-ink-muted">
                          <span>
                            <strong className="font-normal text-ink">{r.label}</strong> ({r.deadlineDays})
                          </span>
                          <span className="tabular-nums whitespace-nowrap">
                            {formatBRL(r.price)}
                            {r.freeAbove ? ` · grátis ≥ ${formatBRL(r.freeAbove)}` : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8">
                  <ProductDetails product={product} />
                </div>

                <div className="mt-6 space-y-2 text-xs text-ink-muted">
                  <p className="flex items-center gap-2">
                    <RefreshCw className="h-3.5 w-3.5 shrink-0 text-cherry" aria-hidden="true" />
                    <span>
                      Trocas e devoluções previstas conforme CDC (até 7 dias).{" "}
                      <Link to="/trocas-e-devolucoes" className="link-underline text-ink">
                        Ler estrutura da política
                      </Link>
                      .
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cherry" aria-hidden="true" />
                    <span>Produto de exemplo para montagem da loja. Nenhuma cobrança é feita na Fase 1.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line-light)] bg-[#FAF7F2]/96 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(28,18,23,0.22)] lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="tabular-nums font-serif text-xl leading-none text-ink">{formatBRL(product.price)}</p>
            <p className="mt-1 truncate text-[0.7rem] text-ink-muted">
              {variant ? variantLabel(variant) : "Escolha as opções"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn btn-cherry min-h-11 px-5 text-[0.72rem]"
            data-testid="sticky-add-to-cart-button"
          >
            {justAdded ? "Na sacola ✓" : "Adicionar"}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-cream-2" aria-labelledby="relacionados-title">
          <div className="container-x py-16 md:py-24">
            <Reveal>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow text-cherry">Complete o look · Curadoria cruzada</p>
                  <h2 id="relacionados-title" className="display mt-2 text-3xl sm:text-4xl">
                    Combina com
                  </h2>
                </div>
                <p className="max-w-md text-xs text-ink-muted sm:text-right">
                  Sugestões que unem peças da mesma categoria e complementos de acessórios ou beleza para a mesma ocasião.
                </p>
              </div>
            </Reveal>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}

      <Sheet open={sizeGuideOpen} onOpenChange={setSizeGuideOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto bg-cream text-ink sm:max-w-md" data-testid="size-guide-sheet">
          <SheetTitle className="font-serif text-2xl font-light">Guia de medidas (referência)</SheetTitle>
          <SheetDescription className="text-xs text-ink-muted">
            Tabela padrão brasileira de referência (cm). As medidas exatas de cada peça real serão confirmadas pela loja na Fase 2.
          </SheetDescription>

          <div className="mt-6 space-y-6 text-xs">
            <div>
              <p className="eyebrow text-cherry">Moda Feminina</p>
              <table className="mt-2 w-full border-collapse border border-[var(--line-light)] bg-white tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--line-light)] bg-cream-2 text-left">
                    <th className="p-2.5 font-medium">Tam.</th>
                    <th className="p-2.5 font-medium">Busto</th>
                    <th className="p-2.5 font-medium">Cintura</th>
                    <th className="p-2.5 font-medium">Quadril</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line-light)]">
                  {[
                    ["PP (36)", "80–84", "62–66", "88–92"],
                    ["P (38)", "86–90", "68–72", "94–98"],
                    ["M (40)", "92–96", "74–78", "100–104"],
                    ["G (42)", "98–104", "80–86", "106–112"],
                    ["GG (44)", "106–112", "88–94", "114–120"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, idx) => (
                        <td key={idx} className={`p-2.5 ${idx === 0 ? "font-medium" : "text-ink-muted"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <p className="eyebrow text-cherry">Moda Masculina & Alfaiataria</p>
              <table className="mt-2 w-full border-collapse border border-[var(--line-light)] bg-white tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--line-light)] bg-cream-2 text-left">
                    <th className="p-2.5 font-medium">Tam.</th>
                    <th className="p-2.5 font-medium">Tórax</th>
                    <th className="p-2.5 font-medium">Cintura</th>
                    <th className="p-2.5 font-medium">Calça</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line-light)]">
                  {[
                    ["P", "90–96", "76–82", "38–40"],
                    ["M", "98–104", "84–90", "40–42"],
                    ["G", "106–112", "92–98", "42–44"],
                    ["GG", "114–120", "100–106", "44–46"],
                    ["XG", "122–128", "108–114", "46–48"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, idx) => (
                        <td key={idx} className={`p-2.5 ${idx === 0 ? "font-medium" : "text-ink-muted"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export default function ProductPage() {
  const { slug = "" } = useParams();
  const { data: product, isLoading } = useQuery({ queryKey: ["product", slug], queryFn: () => catalogService.getProduct(slug) });
  if (isLoading) return <div className="container-x py-24 text-sm text-ink-muted">Carregando…</div>;
  if (!product) return <Navigate to="/404" replace />;
  return <ProductView key={product.id} product={product} />;
}
