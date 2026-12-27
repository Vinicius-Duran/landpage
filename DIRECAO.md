# Direção visual — páginas Loja virtual e Sites & landing pages

Evolução do site existente, não troca de identidade. Paleta, fonte (Inter) e botões são os do site.

**Refero:** fora do ar em 2026-12-27 (`NO_SUBSCRIPTION`). O autor autorizou seguir só com o 21st.dev
na página de loja virtual e, na sequência, pediu a página de sites separada; ela seguiu a mesma pesquisa.

## Referências (21st.dev)

| Decisão | Referência |
|---|---|
| Hero em duas colunas, com o produto do trabalho à direita | [WooCommerce](https://21st.dev/community/sites?site=woocommerce.com&section=02-section) |
| Loja em tela grande com celular sobreposto | [Swell](https://21st.dev/community/sites?site=www.swell.is&section=02-section) |
| Etapas ligadas por uma linha | [How It Works Timeline](https://21st.dev/@olewandowski1/components/how-it-works-2) |
| Perguntas com título à esquerda e lista à direita | [Hotjar](https://21st.dev/community/sites?site=contentsquare.com&section=08-section) |
| Faixa de oferta acima do hero | [Recurly](https://21st.dev/community/sites?site=recurly.com&section=01-section) |
| Banner de preço em bloco de cor cheia | [Adapty](https://21st.dev/community/sites?site=adapty.io&section=07-section) |
| Desenho ao lado da explicação (anatomia da landing page) | [Umami](https://21st.dev/community/sites?site=umami.is&section=09-section) |

## Escolhas

- **Paleta:** `#17130f` (hero, seção "o que está incluso" e CTA final), `#ffffff`, `#faf7f3`, laranja `#F96232` (botões, promoção e detalhes). Vem da marca.
- **Tipografia:** Inter, já usada no site. Ênfase por peso e cor.
- **Assinatura:** no hero, um rascunho em papel vira página pronta ("tirar do papel"). É a única animação da página (GSAP, `clip-path`/`transform`/`opacity`); sem JS ou com movimento reduzido aparece a versão pronta.
- **Sem degradê decorativo** e sem grade de cards iguais.

## No que difere

As outras páginas de serviço usam foto escura no topo e cards de ícone. Estas usam uma
ilustração que se monta, o "antes e depois" do problema (loja) e a anatomia da página com o banner de preço (sites). Do gospnews (portal de notícias,
grade editorial) não reaproveita paleta nem hero.
