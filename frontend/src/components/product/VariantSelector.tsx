import { motion, useReducedMotion } from "framer-motion";
import { Ruler } from "lucide-react";
import type { OptionKey, Product, Variant } from "../../types/catalog";

interface VariantSelectorProps {
  product: Product;
  selection: Partial<Record<OptionKey, string>>;
  onChange: (key: OptionKey, value: string) => void;
  onOpenSizeGuide?: () => void;
}

function isAvailable(product: Product, selection: Partial<Record<OptionKey, string>>, key: OptionKey, value: string) {
  return product.variants.some((v) => {
    if (v.selection[key] !== value || v.stock === 0) return false;
    return Object.entries(selection).every(([k, val]) => k === key || !val || v.selection[k as OptionKey] === val);
  });
}

export function findVariant(product: Product, selection: Partial<Record<OptionKey, string>>): Variant | undefined {
  return product.variants.find((v) => product.options.every((o) => v.selection[o.key] === selection[o.key]));
}

export function VariantSelector({ product, selection, onChange, onOpenSizeGuide }: VariantSelectorProps) {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-7" data-testid="variant-selector">
      {product.options.map((opt) => {
        const isSwatch = opt.key === "tom" || (opt.key === "cor" && opt.values.some((v) => v.swatch));
        const selectedVal = selection[opt.key];

        return (
          <fieldset key={opt.key}>
            <legend className="flex w-full items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted">
              <span className="flex items-center gap-2">
                <span>{opt.label}</span>
                {!selectedVal && (
                  <span className="rounded-full border border-[var(--line-light)] px-2 py-0.5 text-[0.58rem] tracking-[0.14em] text-ink-muted">
                    Obrigatório
                  </span>
                )}
              </span>

              <span className="flex items-center gap-3">
                {selectedVal && (
                  <span className="normal-case tracking-normal font-medium text-ink" data-testid={`selected-${opt.key}`}>
                    {selectedVal}
                  </span>
                )}
                {opt.key === "tamanho" && onOpenSizeGuide && (
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="inline-flex items-center gap-1 normal-case tracking-normal text-cherry hover:underline"
                    data-testid="size-guide-button"
                  >
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" /> Guia de medidas
                  </button>
                )}
              </span>
            </legend>

            <div className={`mt-3 flex flex-wrap ${isSwatch ? "gap-3" : "gap-2"}`}>
              {opt.values.map((val) => {
                const active = selectedVal === val.value;
                const available = isAvailable(product, selection, opt.key, val.value);
                return (
                  <motion.button
                    key={val.value}
                    type="button"
                    whileTap={reduce ? undefined : { scale: 0.94 }}
                    onClick={() => onChange(opt.key, val.value)}
                    aria-pressed={active}
                    aria-label={isSwatch ? `${val.value}${available ? "" : " (esgotado)"}` : undefined}
                    title={isSwatch ? val.value : undefined}
                    data-testid={`option-${opt.key}-${val.value}`}
                    className={
                      isSwatch
                        ? `relative grid h-11 w-11 place-items-center rounded-full border-2 transition-colors duration-150 ${
                            active ? "border-cherry bg-white" : "border-transparent hover:border-[var(--line-light)]"
                          } ${available ? "" : "opacity-40"}`
                        : `min-h-11 min-w-11 border px-4 text-sm transition-colors duration-150 ${
                            active
                              ? "border-wine bg-wine text-cream"
                              : "border-[var(--line-light)] bg-white text-ink hover:border-wine"
                          } ${available ? "" : "text-ink-muted line-through"}`
                    }
                  >
                    {isSwatch ? (
                      <span className="h-7 w-7 rounded-full border border-[var(--line-light)]" style={{ background: val.swatch }} />
                    ) : (
                      val.value
                    )}
                    {isSwatch && !available && <span className="absolute h-px w-9 rotate-45 bg-ink" aria-hidden="true" />}
                  </motion.button>
                );
              })}
            </div>

            {opt.key === "tom" && (
              <p className="mt-3 text-xs text-ink-muted" data-testid="shade-disclaimer">
                A cor pode variar conforme a tela do seu aparelho.
              </p>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}
