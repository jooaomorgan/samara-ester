import { ShieldCheck, Sparkles, RefreshCw, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "../brand/Logo";

const columns = [
  {
    title: "Loja",
    links: [
      ["Roupas", "/roupas"],
      ["Acessórios", "/acessorios"],
      ["Maquiagem", "/maquiagem"],
      ["Cosméticos", "/cosmeticos"],
      ["Calçados", "/calcados"],
    ],
  },
  {
    title: "Ajuda",
    links: [
      ["Como comprar", "/#como-comprar"],
      ["Trocas e devoluções", "/trocas-e-devolucoes"],
      ["Contato", "/contato"],
      ["Favoritos", "/favoritos"],
    ],
  },
  {
    title: "Cherry Vibes",
    links: [
      ["Sobre", "/sobre"],
      ["Privacidade e LGPD", "/privacidade"],
      ["Painel da loja", "/admin"],
    ],
  },
];

const pillars = [
  { icon: Sparkles, title: "Curadoria noturna", text: "Moda feminina e masculina, beleza e acessórios escolhidos peça a peça." },
  { icon: RefreshCw, title: "Direito de arrependimento", text: "Trocas e devoluções alinhadas ao CDC (até 7 dias após recebimento)." },
  { icon: ShieldCheck, title: "Privacidade local", text: "Favoritos e sacola ficam salvos no seu navegador na Fase 1." },
  { icon: CreditCard, title: "Pagamento Fase 2", text: "Pix e cartão via Mercado Pago entram em operação na próxima etapa." },
];

export function Footer() {
  return (
    <footer className="theme-dark relative grain overflow-hidden border-t border-[var(--line-dark)]" data-testid="site-footer">
      <div className="border-b border-[var(--line-dark)] bg-wine-deep/70">
        <ul className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-cream">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-cream/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:py-20">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 text-sm leading-relaxed text-cream/75">
            Moda, beleza e calçados escolhidos para brilhar à meia-luz. Loja em fase de montagem; os produtos exibidos são peças de exemplo.
          </p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow text-cream/60">{col.title}</h2>
            <ul className="mt-5 space-y-2.5">
              {col.links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="link-underline inline-block py-1.5 text-sm text-cream/90 hover:text-cream"
                    data-testid={`footer-link-${href.replace(/[^a-z]/g, "") || "home"}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-[var(--line-dark)] py-6 text-xs text-cream/55 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Cherry Vibes. Dados legais (CNPJ, endereço) serão informados pela loja.</p>
        <p>Pagamento com Pix e cartão via Mercado Pago será ativado na próxima fase.</p>
      </div>
    </footer>
  );
}
