import { CheckCircle2, Clock, Mail, MessageCircle, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageIntro } from "../components/layout/PageIntro";
import { CherryBranch } from "../components/brand/CherryBranch";

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-cream">
      <div className="container-x max-w-4xl space-y-6 py-14 text-base leading-relaxed text-ink md:py-20 [&_h2]:display [&_h2]:mt-10 [&_h2]:text-3xl [&_p]:text-ink-muted">
        {children}
      </div>
    </section>
  );
}

function Provisional() {
  return (
    <div className="surface-elevated border-l-2 border-l-cherry px-5 py-4 text-sm" data-testid="provisional-notice">
      <p className="text-ink-muted">
        <strong className="font-medium text-ink">Texto provisório da Fase 1.</strong> Esta página apresenta a estrutura base e será revisada com os dados finais da loja antes da abertura das vendas reais na Fase 2.
      </p>
    </div>
  );
}

export function AboutPage() {
  const pillars = [
    {
      title: "Curadoria autoral",
      text: "Seleção enxuta de moda feminina, masculina, acessórios, maquiagem e cosméticos escolhidos peça a peça.",
    },
    {
      title: "Moda e beleza juntas",
      text: "Pensado para montar o visual inteiro no mesmo lugar — do corte do tecido ao acabamento do batom.",
    },
    {
      title: "Transparência desde o dia 1",
      text: "Nenhuma promessa fabricada: peças de exemplo claramente sinalizadas e zero cobrança nesta fase.",
    },
  ];

  return (
    <>
      <Seo
        title="Sobre"
        description="Cherry Vibes é uma loja de moda feminina e masculina, acessórios, maquiagem, cosméticos e calçados com clima de noite de coquetel."
      />
      <PageIntro
        eyebrow="A marca"
        title="Noite de coquetel, todos os dias"
        lead="Cherry Vibes nasce da ideia de que vestir e se maquiar pode ter o mesmo clima de uma noite bem acompanhada: leve, marcante e com identidade própria."
      />
      <Prose>
        <Provisional />
        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          {pillars.map((item) => (
            <div key={item.title} className="surface-elevated p-5">
              <Sparkles className="h-4 w-4 text-cherry" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <h2>O que vendemos</h2>
        <p>
          Roupas femininas e masculinas, acessórios, maquiagem, cosméticos e calçados. As peças reais serão selecionadas e fotografadas uma a uma pela dona da loja na Fase 2.
        </p>
        <h2>Quem somos</h2>
        <p>
          A história da marca, a cidade de origem e o rosto por trás da Cherry Vibes serão publicados diretamente pela fundadora antes da ativação do checkout.
        </p>
      </Prose>
    </>
  );
}

export function ExchangesPage() {
  const steps = [
    {
      step: "01",
      title: "Arrependimento em até 7 dias",
      text: "Conforme o Código de Defesa do Consumidor (Art. 49), compras online podem ser devolvidas em até 7 dias corridos após o recebimento.",
    },
    {
      step: "02",
      title: "Integridade da peça ou frasco",
      text: "Roupas e acessórios sem uso, com etiqueta original fixada. Maquiagem e cosméticos exclusivamente lacrados, por segurança e higiene.",
    },
    {
      step: "03",
      title: "Solicitação objetiva",
      text: "Basta informar o número do pedido no canal oficial de atendimento assim que a loja iniciar as vendas reais na Fase 2.",
    },
  ];

  return (
    <>
      <Seo title="Trocas e devoluções" description="Como funcionarão trocas e devoluções na Cherry Vibes." />
      <PageIntro
        eyebrow="Ajuda e direitos"
        title="Trocas e devoluções"
        lead="Resumo claro de prazos e condições previstos para quando a operação comercial iniciar."
      />
      <Prose>
        <Provisional />
        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="surface-elevated p-5">
              <span className="tabular-nums text-xs uppercase tracking-[0.2em] text-cherry">Passo {s.step}</span>
              <h3 className="mt-2 font-serif text-xl text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <h2>Prazo para troca e devolução</h2>
        <p>
          O prazo mínimo garantido é de 7 dias corridos a partir da entrega para desistência da compra online, além dos prazos complementares que a loja definir para troca de tamanho ou cor.
        </p>
        <h2>Condições por categoria</h2>
        <p>
          Peças de vestuário e acessórios precisam estar sem indícios de uso ou lavagem, acompanhados de etiqueta. Cosméticos e itens de maquiagem só participam de troca/devolução com lacre intacto ou em caso de avaria no transporte.
        </p>
        <h2>Como solicitar</h2>
        <p>
          Pelo e-mail ou WhatsApp oficial da loja (que serão informados na página de Contato), enviando o código do pedido.
        </p>
      </Prose>
    </>
  );
}

export function PrivacyPage() {
  const guarantees = [
    {
      icon: CheckCircle2,
      title: "Sem cadastro nesta vitrine",
      text: "Na Fase 1, nenhum dado pessoal é coletado em servidores. Sacola e favoritos permanecem só no armazenamento local (localStorage) do seu navegador.",
    },
    {
      icon: ShieldCheck,
      title: "Compromisso LGPD na Fase 2",
      text: "Quando pagamentos e entregas forem ativados, todos os dados terão finalidade explícita, base legal clara e canal para acesso, correção ou exclusão.",
    },
  ];

  return (
    <>
      <Seo title="Privacidade e LGPD" description="Como a Cherry Vibes trata dados pessoais, conforme a LGPD." />
      <PageIntro
        eyebrow="Transparência"
        title="Privacidade e LGPD"
        lead="Nesta fase demonstrativa, não há cadastro, pedidos, pagamentos ou envio de mensagens. Seus favoritos e sua sacola ficam apenas no seu navegador."
      />
      <Prose>
        <Provisional />
        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          {guarantees.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface-elevated p-5">
              <Icon className="h-4 w-4 text-cherry" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
        <h2>O que fica no seu aparelho</h2>
        <p>
          Favoritos e itens da sacola são guardados no armazenamento local do navegador e podem ser apagados por você a qualquer momento nas configurações do próprio navegador.
        </p>
        <h2>Recursos de terceiros</h2>
        <p>
          A vitrine carrega fontes pelo Google Fonts e imagens editoriais pelo Unsplash e Pexels. Ao solicitar esses arquivos, seu navegador compartilha dados técnicos de conexão (como IP e user-agent) conforme as políticas de privacidade desses provedores.
        </p>
        <h2>O que virá na Fase 2</h2>
        <p>
          Dados de cadastro, endereço de entrega e pagamento serão tratados sob a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), com publicação completa da política final e contato do encarregado de dados pela loja.
        </p>
      </Prose>
    </>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <Seo title="Contato" description="Fale com a Cherry Vibes." />
      <PageIntro
        eyebrow="Fale com a gente"
        title="Contato"
        lead="Os canais oficiais (WhatsApp, e-mail e redes sociais) e o envio do formulário serão conectados na Fase 2."
      />
      <section className="bg-cream">
        <div className="container-x grid gap-10 py-14 md:grid-cols-12 md:py-20">
          <div className="surface-elevated p-6 md:col-span-7 md:p-8">
            <h2 className="font-serif text-2xl font-light text-ink">Enviar uma mensagem</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Prévia da interface de atendimento. Nenhuma mensagem é transmitida durante a Fase 1.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-6 space-y-5"
              data-testid="contact-form"
            >
              {[
                ["nome", "Nome", "text"],
                ["email", "E-mail", "email"],
              ].map(([name, label, type]) => (
                <div key={name}>
                  <label htmlFor={`c-${name}`} className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">
                    {label}
                  </label>
                  <input id={`c-${name}`} name={name} type={type} required className="field" data-testid={`contact-${name}`} />
                </div>
              ))}
              <div>
                <label htmlFor="c-mensagem" className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Mensagem
                </label>
                <textarea id="c-mensagem" name="mensagem" required rows={5} className="field py-3" data-testid="contact-message" />
              </div>
              <button type="submit" className="btn btn-ink" data-testid="contact-submit">
                Enviar mensagem
              </button>
              {sent && (
                <p role="status" className="border-l-2 border-cherry bg-cream-2/60 py-2 pl-3 text-sm text-ink-muted" data-testid="contact-pending-notice">
                  O envio de mensagens será ativado na Fase 2. Nada foi enviado agora.
                </p>
              )}
            </form>
          </div>

          <aside className="relative flex flex-col justify-between gap-6 md:col-span-5">
            <div className="surface-elevated space-y-5 p-6 md:p-8">
              <p className="eyebrow text-cherry">Canais previstos · Fase 2</p>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-ink">WhatsApp da loja</p>
                    <p className="text-ink-muted">Será divulgado no lançamento oficial para dúvidas de tamanho, tons e trocas.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-ink">E-mail de atendimento & LGPD</p>
                    <p className="text-ink-muted">Canal dedicado para pós-venda e solicitações de privacidade.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-ink">Dúvidas sobre trocas</p>
                    <p className="text-ink-muted">
                      Consulte antecipadamente a{" "}
                      <Link to="/trocas-e-devolucoes" className="link-underline text-ink">
                        estrutura de trocas e devoluções
                      </Link>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="surface-elevated relative hidden overflow-hidden p-6 md:block">
              <div className="relative z-10 flex items-center gap-3">
                <RefreshCw className="h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-ink-muted">
                  Loja em fase de montagem: nenhuma informação pessoal digitada aqui é armazenada ou enviada.
                </p>
              </div>
              <CherryBranch className="pointer-events-none absolute -bottom-10 -right-8 w-52 text-wine/15" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  const shortcuts = [
    ["Roupas", "/roupas"],
    ["Acessórios", "/acessorios"],
    ["Maquiagem", "/maquiagem"],
    ["Cosméticos", "/cosmeticos"],
  ] as const;

  return (
    <>
      <Seo title="Página não encontrada" description="Essa página não existe." noIndex />
      <section className="theme-wine-ambient relative grain min-h-[70svh] overflow-hidden" data-testid="not-found-page">
        <CherryBranch className="pointer-events-none absolute -right-10 -top-6 w-[min(80vw,520px)] text-cream/50" />
        <div className="container-x relative flex min-h-[70svh] flex-col justify-center py-20">
          <p className="eyebrow text-blossom">Erro 404</p>
          <h1 className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">Essa taça está vazia.</h1>
          <p className="mt-6 max-w-md text-cream/75">
            A página que você procurou não existe ou mudou de lugar. Volte ao início ou explore uma das categorias abaixo.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-cherry" data-testid="not-found-home-link">
              Voltar ao início
            </Link>
            <Link to="/busca" className="btn btn-ghost-light" data-testid="not-found-search-link">
              Buscar uma peça
            </Link>
          </div>
          <nav aria-label="Categorias sugeridas" className="mt-10 border-t border-[var(--line-dark)] pt-5">
            <ul className="flex flex-wrap gap-2">
              {shortcuts.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="badge-pill badge-pill-dark transition-colors duration-150 hover:border-blossom/60 hover:text-blossom"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}