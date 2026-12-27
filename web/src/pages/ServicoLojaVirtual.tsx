import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Faq, Included, Quotes, Steps } from "../components/CreationSections";
import DarkFinal from "../components/DarkFinal";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import StoreMockup from "../components/StoreMockup";
import { WA_DIAGNOSTICO, whatsapp } from "../constants";
import { usePageMeta } from "../lib/usePageMeta";
import "../styles/service.css";
import "../styles/criacao.css";
import { TESTIMONIALS } from "../testimonials";

const WA = whatsapp("Oi Viviane! Quero criar minha loja virtual.");

const FIXES = [
  ["Fica pesada e carrega devagar", "Carregamento rápido, principalmente no celular"],
  ["O Google não mostra pra quem procura", "Produtos cadastrados com técnicas de SEO desde o começo"],
  ["Produto sem descrição", "Descrição escrita pra ser achada e pra convencer"],
  ["Checkout complicado", "Checkout simples, com pagamento e entrega já instalados"],
  ["Cada ferramenta de um lado", "E-mail marketing, anúncios e loja conectados"],
];

const STEPS: [string, string][] = [
  ["Conversa", "Você conta a sua ideia no WhatsApp e a gente te mostra o caminho, sem compromisso."],
  ["Plataforma e layout", "A gente escolhe a plataforma ideal pro seu negócio e cria o visual no padrão da sua marca."],
  ["Produtos e integrações", "Cadastro com SEO, meios de pagamento, entrega e contas do Google instalados."],
  ["Testes e loja no ar", "Ajustes finais, testes e otimização. Aí a sua loja abre as portas."],
];

const INCLUDED: [string, string[]][] = [
  ["Estrutura", ["Escolha e configuração da plataforma", "Domínio próprio", "E-mail profissional"]],
  ["Visual", ["Layout das páginas", "Banners", "Identidade visual no padrão da sua marca"]],
  ["Produtos", ["Cadastro dos produtos", "Descrição de cada item", "Otimização pro Google (SEO)"]],
  ["Vendas", ["Meios de pagamento e de entrega", "Analytics, Merchant e tag de conversão", "Integração com anúncios e e-mail marketing"]],
];

const FAQ: [string, ReactNode][] = [
  [
    "Preciso escolher a plataforma antes de falar com vocês?",
    "Não. A gente analisa o seu negócio, indica a plataforma ideal e já faz a configuração.",
  ],
  [
    "Quem cadastra os produtos?",
    "A gente. O cadastro e a descrição já saem com técnicas de SEO, pra sua loja ser achada no Google de forma orgânica.",
  ],
  [
    "Já tenho uma loja, mas ela não vende. E agora?",
    <>
      O primeiro passo é entender onde ela está travando.{" "}
      <a href={WA_DIAGNOSTICO} target="_blank" rel="noopener noreferrer">
        Peça um diagnóstico gratuito
      </a>{" "}
      e a gente te mostra o caminho.
    </>,
  ],
  [
    "Quanto custa e quanto tempo leva?",
    "Depende do projeto: uma loja com muitos produtos pede mais trabalho do que uma com poucos itens. Conta a sua ideia no WhatsApp e a gente conversa sobre o seu caso, sem compromisso.",
  ],
  [
    "Vocês continuam comigo depois que a loja estiver no ar?",
    <>
      Se você quiser, sim. A gente também cuida de <Link to="/servico-trafego-pago">tráfego pago</Link>,{" "}
      <Link to="/servico-email-marketing">e-mail marketing</Link>, <Link to="/servico-seo">SEO</Link> e{" "}
      <Link to="/servico-midia-social">mídia social</Link>.
    </>,
  ],
];

export default function ServicoLojaVirtual() {
  usePageMeta({
    title: "Criação de loja virtual | Meta&Marketing",
    description:
      "Criação de loja virtual do zero: plataforma, layout, cadastro de produtos com SEO, pagamento e entrega. 18 anos de experiência em e-commerce.",
    path: "/servico-loja-virtual",
  });

  return (
    <div className="lv">
      <SiteHeader ctaHref={WA} />
      <main>
        <section className="shero lv-hero">
          <div className="wrap lv-hero-in">
            <div>
              <a className="back" href="/#servicos">
                ‹ Todos os serviços
              </a>
              <h1>
                Uma loja linda não vende sozinha. A gente constrói a sua pra <span className="o">converter</span>.
              </h1>
              <p className="sub">
                A gente cria a sua loja virtual do zero, com layout, produtos, pagamento e entrega, tudo integrado. Feita pra vender e otimizada pro Google, não só pra ficar bonita.
              </p>
              <a className="btn lg" href={WA} target="_blank" rel="noopener noreferrer">
                Quero tirar minha loja do papel
              </a>
            </div>
            <StoreMockup />
          </div>
        </section>

        <section className="problem">
          <div className="wrap">
            <h2>Você tem uma loja. Mas ela foi feita pra vender?</h2>
            <p className="lead">
              Uma loja mal feita é um problema silencioso: o cliente chega pronto pra comprar e desiste no meio do
              caminho. Loja que vende é estrutura, velocidade e cada detalhe pensado.
            </p>
            <table className="lv-fixes">
              <thead>
                <tr>
                  <th scope="col">Loja que perde venda</th>
                  <th scope="col">Loja feita pela gente</th>
                </tr>
              </thead>
              <tbody>
                {FIXES.map(([bad, good]) => (
                  <tr key={bad}>
                    <td>{bad}</td>
                    <td>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {good}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Steps title="Da primeira conversa à loja no ar." steps={STEPS} />
        <Included
          title="Aqui a gente faz tudo, do domínio à primeira venda."
          lead="Você não precisa contratar um pra cada coisa. Isto é o que entra na criação da sua loja."
          groups={INCLUDED}
        />
        <Quotes
          title="Quem já tirou a loja do papel com a gente."
          quotes={TESTIMONIALS.filter((t) => t.role.includes("loja virtual"))}
        />
        <Faq items={FAQ} whatsappHref={WA} />

        <section className="lv-cross">
          <div className="wrap">
            <h2>Não vende produtos? Talvez você precise de um site ou landing page.</h2>
            <Link className="lv-link" to="/servico-sites-landing-pages">
              Conhecer sites e landing pages
            </Link>
          </div>
        </section>

        <DarkFinal
          title="Pronto pra tirar seu projeto do papel?"
          text="Me conta a sua ideia. Em uma conversa a gente já te mostra o caminho pra colocar a sua ideia pra rodar — sem compromisso."
          ctaHref={WA}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
