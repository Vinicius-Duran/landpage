import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Faq, Included, Quotes, Steps } from "../components/CreationSections";
import DarkFinal from "../components/DarkFinal";
import LandingMockup from "../components/LandingMockup";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { whatsapp } from "../constants";
import { usePageMeta } from "../lib/usePageMeta";
import "../styles/service.css";
import "../styles/criacao.css";
import { TESTIMONIALS } from "../testimonials";

const WA = whatsapp("Oi Viviane! Quero criar um site ou landing page.");
const WA_SITE = whatsapp("Oi Viviane! Quero criar um site institucional.");
const WA_LANDING = whatsapp("Oi Viviane! Quero criar uma landing page.");
const WA_PROMO = whatsapp("Oi Viviane! Quero aproveitar a promoção de fim de ano: landing page por R$ 500.");

/** Quando a promoção acabar, troque pra false: somem a faixa, o banner e o preço nas perguntas. */
const PROMO_ON = true;

const FORMATS: { name: string; forWho: string; text: string; when: string[]; cta: string; href: string; art: ReactNode }[] = [
  {
    name: "Landing page",
    forWho: "Uma página, um objetivo",
    text: "Página de campanha feita pra converter quem clicou no seu anúncio em contato ou venda.",
    when: ["Você vai anunciar no Google ou no Instagram", "Vai lançar um produto, curso ou evento", "Quer captar contatos no WhatsApp"],
    cta: "Quero uma landing page",
    href: WA_LANDING,
    art: (
      <>
        <path d="M40 24h80M54 36h52M46 48h68" />
        <rect className="f" x="52" y="62" width="56" height="18" rx="9" />
        <path d="M58 94h44" />
      </>
    ),
  },
  {
    name: "Site institucional",
    forWho: "A sua empresa apresentada por inteiro",
    text: "Um site que passa credibilidade e transforma o visitante em contato, com a cara da sua marca.",
    when: ["O cliente pesquisa a sua empresa antes de fechar", "Você tem vários serviços pra explicar", "Quer ser achado no Google"],
    cta: "Quero um site",
    href: WA_SITE,
    art: (
      <>
        <path d="M10 26h140M20 18h22M104 18h36M10 46h56M10 58h44M10 70h50" />
        <rect className="f" x="84" y="38" width="66" height="40" rx="4" />
        <path d="M10 92h38M60 92h38M110 92h40" />
      </>
    ),
  },
];

const ANATOMY = [
  ["Título que continua o anúncio", "Quem clicou encontra na hora o que foi prometido e continua na página."],
  ["Uma oferta só", "Sem menu e sem distração. A página inteira leva pra mesma ação."],
  ["Motivos pra confiar", "Benefícios claros e depoimentos de quem já comprou, antes de pedir o contato."],
  ["Botão que ninguém perde", "WhatsApp ou formulário curto, fácil de tocar no celular."],
  ["Medição instalada", "Tag de conversão pra você saber qual anúncio trouxe cada contato."],
];

const STEPS: [string, string][] = [
  ["Conversa", "Você conta a sua ideia no WhatsApp e a gente te diz se o caminho é site ou landing page."],
  ["Layout", "A gente cria o visual e os banners no padrão da sua marca."],
  ["Montagem", "Página pronta pra celular e computador, com a medição instalada."],
  ["Testes e página no ar", "Ajustes finais, domínio configurado e tudo pronto pra receber visita."],
];

const INCLUDED: [string, string[]][] = [
  ["Visual", ["Layout com a cara da sua marca", "Banners", "Versão pra celular"]],
  ["Estrutura", ["Domínio próprio", "E-mail profissional", "Carregamento rápido"]],
  ["Google", ["Otimização pro Google (SEO)", "Analytics instalado"]],
  ["Anúncios", ["Tag de conversão", "Integração com anúncios e e-mail marketing"]],
];

const FAQ: [string, ReactNode][] = [
  [
    "Site ou landing page: qual eu preciso?",
    "Se você vai anunciar ou divulgar uma oferta, landing page. Se quer apresentar a empresa e os serviços, site. Na dúvida, conta a sua ideia no WhatsApp e a gente te indica.",
  ],
  [
    "Quanto custa?",
    PROMO_ON
      ? "Na promoção de fim de ano, a landing page sai por R$ 500. O valor do site depende do número de páginas e do que ele precisa fazer. Chama no WhatsApp e a gente conversa sobre o seu caso."
      : "Depende do número de páginas e do que o projeto precisa fazer. Chama no WhatsApp e a gente conversa sobre o seu caso.",
  ],
  [
    "Funciona bem no celular?",
    "Funciona. A página é pensada pro celular desde o layout, com botão fácil de tocar e carregamento rápido.",
  ],
  [
    "Vocês também fazem os anúncios da landing page?",
    <>
      Sim. A gente cuida do <Link to="/servico-trafego-pago">tráfego pago</Link> no Google e no Meta, e a página já sai
      com a medição pronta pra isso.
    </>,
  ],
  [
    "E se eu quiser vender produtos direto pelo site?",
    <>
      Aí o caminho é uma <Link to="/servico-loja-virtual">loja virtual</Link>, com carrinho, pagamento e entrega.
    </>,
  ],
];

/** Fogos em traço, só decorativos. */
function Fireworks() {
  const burst = (cx: number, cy: number, r: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const p = (k: number) => `${(cx + Math.cos(a) * r * k).toFixed(1)} ${(cy + Math.sin(a) * r * k).toFixed(1)}`;
      return `M${p(0.38)}L${p(i % 2 ? 0.78 : 1)}`;
    }).join("");
  return (
    <svg className="lv-fire" viewBox="0 0 420 320" aria-hidden="true">
      <path d={burst(250, 130, 120, 20)} stroke="#fff" strokeWidth="5" />
      <path d={burst(92, 226, 66, 14)} stroke="#17130f" strokeWidth="4" />
      <path d={burst(372, 262, 48, 12)} stroke="#ffd9a8" strokeWidth="4" />
    </svg>
  );
}

export default function ServicoSites() {
  usePageMeta({
    title: "Criação de sites e landing pages | Meta&Marketing",
    description:
      "Criação de site institucional e landing page: layout com a cara da sua marca, rápido no celular, otimizado pro Google e com medição pronta pros seus anúncios.",
    path: "/servico-sites-landing-pages",
  });

  return (
    <div className="lv">
      <SiteHeader ctaHref={WA} />
      <main>
        {PROMO_ON && (
          <a className="lv-strip" href="#promocao">
            <span>Promoção de fim de ano:</span> <b>landing page por R$ 500</b> <u>Ver oferta</u>
          </a>
        )}

        <section className="shero lv-hero">
          <div className="wrap lv-hero-in">
            <div>
              <a className="back" href="/#servicos">
                ‹ Todos os serviços
              </a>
              <h1>
                Sites e landing pages que transformam visita em <span className="o">contato</span>.
              </h1>
              <p className="sub">
                A gente cria a sua página do zero: com a cara da sua marca, rápida no celular e pronta pra receber quem vem
                do Google e dos seus anúncios.
              </p>
              <a className="btn lg" href={WA} target="_blank" rel="noopener noreferrer">
                Quero criar minha página
              </a>
            </div>
            <LandingMockup />
          </div>
        </section>

        {PROMO_ON && (
          <section id="promocao" className="lv-promo-sec">
            <div className="wrap">
              <div className="lv-promo">
                <div>
                  <h2>Sua landing page por um preço de fim de ano.</h2>
                  <p>Pra quem quer anunciar, lançar ou captar clientes. Chama no WhatsApp e a gente combina o que entra no seu projeto.</p>
                  <a className="btn lg" href={WA_PROMO} target="_blank" rel="noopener noreferrer">
                    Quero minha landing page por R$ 500
                  </a>
                </div>
                <div className="lv-price">
                  <Fireworks />
                  <p>
                    <span>Landing page por</span>
                    <b>
                      <small>R$</small> 500
                    </b>
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <section>
          <div className="wrap">
            <h2>Site ou landing page: qual é o seu caso?</h2>
            <div className="lv-formats">
              {FORMATS.map((f) => (
                <article key={f.name}>
                  <svg viewBox="0 0 160 112" aria-hidden="true">
                    <rect x="1" y="1" width="158" height="110" rx="8" />
                    {f.art}
                  </svg>
                  <h3>{f.name}</h3>
                  <p className="who">{f.forWho}</p>
                  <p>{f.text}</p>
                  <p className="when">Escolha se:</p>
                  <ul>
                    {f.when.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                  <a href={f.href} target="_blank" rel="noopener noreferrer">
                    {f.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="problem">
          <div className="wrap lv-split lv-anatomy">
            <h2>O que faz uma landing page converter.</h2>
            <svg viewBox="0 0 400 520" aria-hidden="true">
              <rect className="pg" x="1" y="1" width="398" height="518" rx="16" />
              <path d="M70 54h240M70 80h180" strokeWidth="12" />
              <rect className="soft" x="70" y="120" width="290" height="110" rx="10" />
              <path d="M70 268h80M70 286h60M175 268h80M175 286h60M280 268h80M280 286h60" />
              <rect className="soft" x="70" y="312" width="290" height="46" rx="8" />
              <rect className="cta" x="110" y="392" width="210" height="46" rx="10" />
              <path d="M70 490v-14M88 490v-22M106 490v-32" strokeWidth="9" />
              {[67, 175, 300, 415, 474].map((y, i) => (
                <g key={y}>
                  <circle cx="34" cy={y} r="17" />
                  <text x="34" y={y + 6}>
                    {i + 1}
                  </text>
                </g>
              ))}
            </svg>
            <ol>
              {ANATOMY.map(([name, text]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Steps title="Da primeira conversa à página no ar." steps={STEPS} />
        <Included
          title="Você entra com a ideia. O resto é com a gente."
          lead="Do que a gente pode cuidar na criação da sua página. O que entra em cada projeto a gente combina na conversa."
          groups={INCLUDED}
        />
        <Quotes
          title="Quem já fez o site com a gente."
          quotes={TESTIMONIALS.filter((t) => t.role.includes("criação de site")).reverse()}
        />
        <Faq items={FAQ} whatsappHref={WA} />

        <DarkFinal
          eyebrow="Vamos conversar"
          title="Pronto pra tirar seu projeto do papel?"
          text="Me conta a sua ideia. Em uma conversa a gente já te mostra o caminho pra colocar a sua ideia pra rodar — sem compromisso."
          ctaHref={WA}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
