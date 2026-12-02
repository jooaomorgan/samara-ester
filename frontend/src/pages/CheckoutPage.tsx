import { useQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageIntro } from "../components/layout/PageIntro";
import { ProductImage } from "../components/brand/ProductImage";
import { useCartLines } from "../hooks/useCartLines";
import { adminService } from "../services/catalog";
import { formatBRL, variantLabel } from "../lib/format";

const fields = [
  { name: "nome", label: "Nome completo", auto: "name", type: "text", inputMode: "text" as const, placeholder: "Como consta no pedido" },
  { name: "email", label: "E-mail", auto: "email", type: "email", inputMode: "email" as const, placeholder: "nome@exemplo.com" },
  { name: "telefone", label: "Celular (WhatsApp)", auto: "tel", type: "tel", inputMode: "tel" as const, placeholder: "(00) 00000-0000" },
  { name: "cep", label: "CEP", auto: "postal-code", type: "text", inputMode: "numeric" as const, placeholder: "00000-000" },
  { name: "endereco", label: "Endereço", auto: "address-line1", type: "text", inputMode: "text" as const, placeholder: "Rua, avenida ou logradouro" },
  { name: "numero", label: "Número e complemento", auto: "address-line2", type: "text", inputMode: "text" as const, placeholder: "Ex.: 120, apto 42" },
  { name: "cidade", label: "Cidade", auto: "address-level2", type: "text", inputMode: "text" as const, placeholder: "Sua cidade" },
  { name: "estado", label: "Estado (UF)", auto: "address-level1", type: "text", inputMode: "text" as const, placeholder: "SP" },
] as const;

type FieldName = (typeof fields)[number]["name"];

const southSoutheastStates = new Set(["SP", "RJ", "MG", "ES", "PR", "SC", "RS"]);

function formatCep(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (!d.length) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(values: Record<FieldName, string>) {
  const errors: Partial<Record<FieldName, string>> = {};
  fields.forEach((f) => {
    if (!values[f.name].trim()) errors[f.name] = "Preencha este campo.";
  });
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Digite um e-mail válido, como nome@exemplo.com.";
  }
  if (values.cep && !/^\d{5}-?\d{3}$/.test(values.cep)) {
    errors.cep = "Use o formato 00000-000.";
  }
  if (values.estado && !/^[A-Za-z]{2}$/.test(values.estado.trim())) {
    errors.estado = "Use a sigla, como SP ou RJ.";
  }
  return errors;
}

export default function CheckoutPage() {
  const { lines, subtotal } = useCartLines();
  const { data: rules = [] } = useQuery({ queryKey: ["shipping-rules"], queryFn: adminService.listShippingRules });
  const [values, setValues] = useState<Record<FieldName, string>>(
    () => Object.fromEntries(fields.map((f) => [f.name, ""])) as Record<FieldName, string>,
  );
  const [blurred, setBlurred] = useState<Partial<Record<FieldName, boolean>>>({});
  const [touched, setTouched] = useState(false);
  const [shipping, setShipping] = useState<string>("");
  const [payment, setPayment] = useState<"pix" | "cartao">("pix");

  const errors = validate(values);
  const rule = rules.find((r) => r.id === shipping);
  const shippingPrice = rule ? (rule.freeAbove && subtotal >= rule.freeAbove ? 0 : rule.price) : 0;
  const formComplete = Object.keys(errors).length === 0 && !!rule && lines.length > 0;
  const ufUpper = values.estado.trim().toUpperCase();
  const suggestedRuleId =
    ufUpper.length === 2 ? (southSoutheastStates.has(ufUpper) ? "sh-02" : "sh-03") : null;

  const handleFieldChange = (name: FieldName, raw: string) => {
    let next = raw;
    if (name === "cep") next = formatCep(raw);
    else if (name === "telefone") next = formatPhone(raw);
    else if (name === "estado") next = raw.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 2);
    setValues((v) => ({ ...v, [name]: next }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
  };

  return (
    <>
      <Seo title="Checkout" description="Finalize sua compra na Cherry Vibes." noIndex />
      <PageIntro
        eyebrow="Etapa final"
        title="Checkout"
        lead="Preencha seus dados e escolha a entrega. O pagamento com Pix e cartão (Mercado Pago) será ativado na próxima fase."
      />

      <section className="bg-cream">
        <div className="container-x py-10 md:py-16">
          {lines.length === 0 ? (
            <div className="surface-elevated mx-auto max-w-lg px-6 py-14 text-center" data-testid="checkout-empty">
              <p className="font-serif text-2xl">Sua sacola está vazia.</p>
              <Link to="/" className="btn btn-ink mt-6" data-testid="checkout-empty-cta">Voltar para a vitrine</Link>
            </div>
          ) : (
            <>
              <ol className="mb-10 grid grid-cols-3 gap-2 border-b border-[var(--line-light)] pb-5 text-xs uppercase tracking-[0.16em]" aria-label="Etapas do pedido">
                <li className="text-ink-muted">
                  <Link to="/carrinho" className="link-underline">1. Sacola</Link>
                </li>
                <li className="font-medium text-cherry">2. Dados e Entrega</li>
                <li className="text-right text-ink-muted">3. Pagamento (Fase 2)</li>
              </ol>

              <form onSubmit={onSubmit} noValidate className="grid gap-12 lg:grid-cols-[1fr_420px]" data-testid="checkout-form">
                <div className="space-y-12">
                  <fieldset>
                    <legend className="display text-3xl">Seus dados e entrega</legend>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      {fields.map((f) => {
                        const err = touched || blurred[f.name] ? errors[f.name] : undefined;
                        return (
                          <div key={f.name} className={f.name === "endereco" || f.name === "nome" ? "sm:col-span-2" : ""}>
                            <label htmlFor={`f-${f.name}`} className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">
                              {f.label}
                            </label>
                            <input
                              id={`f-${f.name}`}
                              name={f.name}
                              type={f.type}
                              inputMode={f.inputMode}
                              autoComplete={f.auto}
                              placeholder={f.placeholder}
                              maxLength={f.name === "estado" ? 2 : undefined}
                              value={values[f.name]}
                              onChange={(e) => handleFieldChange(f.name, e.target.value)}
                              onBlur={() => setBlurred((b) => ({ ...b, [f.name]: true }))}
                              aria-invalid={!!err}
                              aria-describedby={err ? `e-${f.name}` : undefined}
                              className="field"
                              data-testid={`checkout-${f.name}`}
                            />
                            {err && (
                              <p id={`e-${f.name}`} className="mt-1 text-xs text-cherry" data-testid={`checkout-error-${f.name}`}>
                                {err}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="display text-3xl">Frete</legend>
                    <p className="mt-2 text-xs text-ink-muted">Valores e faixas de exemplo. O cálculo real por CEP entra na Fase 2.</p>
                    <div className="mt-5 space-y-2.5">
                      {rules.map((r) => {
                        const isFree = !!(r.freeAbove && subtotal >= r.freeAbove);
                        const isSuggested = suggestedRuleId === r.id;
                        return (
                          <label
                            key={r.id}
                            className={`flex cursor-pointer items-center gap-4 border p-4 transition-colors duration-150 ${
                              shipping === r.id ? "border-wine bg-white" : "border-[var(--line-light)] bg-white/70 hover:border-wine/50"
                            }`}
                          >
                            <input
                              type="radio"
                              name="frete"
                              value={r.id}
                              checked={shipping === r.id}
                              onChange={() => setShipping(r.id)}
                              className="h-4 w-4 accent-[var(--cherry)]"
                              data-testid={`shipping-${r.id}`}
                            />
                            <span className="flex-1">
                              <span className="flex flex-wrap items-center gap-2 text-sm">
                                <span>{r.label}</span>
                                {isSuggested && (
                                  <span className="badge-pill border-cherry/30 bg-blossom/25 text-cherry">
                                    Sugerido para {ufUpper}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-xs text-ink-muted">
                                {r.regions} · {r.deadlineDays}
                              </span>
                            </span>
                            <span className="tabular-nums text-sm font-medium">
                              {isFree ? "Grátis" : formatBRL(r.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {touched && !rule && (
                      <p className="mt-2 text-xs text-cherry" data-testid="checkout-error-frete">
                        Escolha uma opção de frete.
                      </p>
                    )}
                  </fieldset>

                  <fieldset>
                    <legend className="display text-3xl">Pagamento</legend>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {([
                        ["pix", "Pix", "Aprovação na hora na Fase 2"],
                        ["cartao", "Cartão de crédito", "Parcelamento a definir pela loja"],
                      ] as const).map(([value, label, desc]) => (
                        <label
                          key={value}
                          className={`flex cursor-pointer items-center gap-4 border p-4 transition-colors duration-150 ${
                            payment === value ? "border-wine bg-white" : "border-[var(--line-light)] bg-white/70 hover:border-wine/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="pagamento"
                            value={value}
                            checked={payment === value}
                            onChange={() => setPayment(value)}
                            className="h-4 w-4 accent-[var(--cherry)]"
                            data-testid={`payment-${value}`}
                          />
                          <span>
                            <span className="block text-sm font-normal">{label}</span>
                            <span className="block text-xs text-ink-muted">{desc}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <aside className="surface-elevated h-fit p-6 lg:sticky lg:top-28" data-testid="order-summary">
                  <h2 className="font-serif text-2xl font-light">Resumo do pedido</h2>
                  <ul className="mt-5 divide-y divide-[var(--line-light)] text-sm">
                    {lines.map((l) => (
                      <li key={l.variantId} className="flex items-center gap-3 py-3">
                        <div className="w-12 shrink-0 border border-[var(--line-light)]">
                          <ProductImage image={l.product.images[0]} sizes="48px" showLabel={false} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate">{l.quantity}× {l.product.name}</p>
                          <p className="text-xs text-ink-muted">{variantLabel(l.variant)}</p>
                        </div>
                        <span className="tabular-nums whitespace-nowrap">{formatBRL(l.product.price * l.quantity)}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-4 space-y-2 border-t border-[var(--line-light)] pt-4 text-sm tabular-nums">
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Subtotal</dt>
                      <dd>{formatBRL(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Frete</dt>
                      <dd data-testid="summary-shipping">{rule ? (shippingPrice === 0 ? "Grátis" : formatBRL(shippingPrice)) : "escolha acima"}</dd>
                    </div>
                    <div className="flex justify-between border-t border-[var(--line-light)] pt-3 font-serif text-2xl">
                      <dt>Total</dt>
                      <dd data-testid="summary-total">{formatBRL(subtotal + shippingPrice)}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 border border-dashed border-cherry/50 bg-cream p-4 text-xs leading-relaxed text-ink-muted" role="status" data-testid="payment-pending-notice">
                    <strong className="block text-ink">Pagamento ainda não ativado.</strong>
                    A conclusão do pedido e a cobrança via Mercado Pago ({payment === "pix" ? "Pix" : "cartão"}) ficam disponíveis quando o pagamento for ativado, na Fase 2. Nenhum pedido é criado agora.
                  </div>

                  <button type="submit" className="btn btn-ghost-dark mt-4 w-full" data-testid="checkout-validate-button">
                    Conferir dados
                  </button>
                  {touched && (
                    <p className="mt-2 text-xs" aria-live="polite" data-testid="checkout-validation-result">
                      {formComplete ? "Dados completos. Falta só o pagamento ser ativado." : "Revise os campos destacados acima."}
                    </p>
                  )}

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    aria-describedby="pagamento-indisponivel"
                    className="btn btn-cherry mt-3 w-full"
                    data-testid="checkout-pay-button"
                  >
                    Pagar com Mercado Pago
                  </button>
                  <p id="pagamento-indisponivel" className="mt-2 flex items-center justify-center gap-1.5 text-center text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-cherry" aria-hidden="true" />
                    Disponível quando o pagamento for ativado
                  </p>
                </aside>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
