import { Link } from "react-router-dom";
import { Reveal } from "../motion/Reveal";

const steps = [
  {
    num: "01",
    title: "Escolha e separe",
    text: "Navegue por categoria, filtre por tamanho, cor ou tom, favorite o que gostar e adicione à sacola. Tudo fica salvo neste navegador.",
  },
  {
    num: "02",
    title: "Confira entrega e pagamento",
    text: "Revise os prazos de frete de exemplo e simule o preenchimento dos seus dados. Pix e cartão pelo Mercado Pago entram na Fase 2.",
  },
  {
    num: "03",
    title: "Receba e troque se precisar",
    text: "A política detalhada da loja será publicada antes das vendas começarem, respeitando os 7 dias de arrependimento do CDC.",
  },
];

export function HowToBuy() {
  return (
    <section id="como-comprar" className="theme-wine-ambient relative grain" aria-labelledby="como-comprar-title" data-testid="how-to-buy">
      <div className="container-x py-20 md:py-28">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-blossom">Experiência de compra</p>
            <h2 id="como-comprar-title" className="display mt-2 text-4xl sm:text-5xl">
              Como funciona na Cherry Vibes
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/75">
            Simples como pedir um drink: escolha, separe e acompanhe a evolução da loja. Dúvidas?{" "}
            <Link to="/contato" className="link-underline text-blossom">
              Fale com a gente
            </Link>
            .
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.num}
              delay={i * 0.08}
              className="flex flex-col justify-between border border-[var(--line-dark)] bg-wine-soft/25 p-6 md:p-8"
            >
              <div>
                <span className="tabular-nums font-serif text-3xl font-light text-gold">{s.num}</span>
                <h3 className="mt-4 font-serif text-2xl font-light text-cream">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">{s.text}</p>
              </div>
              <div className="mt-6 h-px w-10 bg-gold/40" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
