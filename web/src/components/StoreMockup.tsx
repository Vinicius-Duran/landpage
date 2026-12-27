import SketchReveal from "./SketchReveal";

const PRODUCTS = [
  {
    name: "Bolsa tiracolo",
    price: "R$ 189,90",
    art: (
      <>
        <path d="M34 46C34 20 66 20 66 46" fill="none" stroke="#8a4a2b" strokeWidth="5" />
        <path d="M22 44h56l6 40a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z" fill="#c9713f" />
        <path d="M20 44h60l-5 22a6 6 0 0 1-6 5H31a6 6 0 0 1-6-5z" fill="#a9582f" />
        <circle cx="50" cy="69" r="4" fill="#f6d9b8" />
      </>
    ),
  },
  {
    name: "Vaso cerâmica",
    price: "R$ 94,90",
    art: (
      <>
        <path d="M50 42C48 28 40 20 32 16M50 42C51 26 58 16 68 12" fill="none" stroke="#6d7a4c" strokeWidth="3" />
        <ellipse cx="31" cy="17" rx="8" ry="5" fill="#8b9a62" transform="rotate(28 31 17)" />
        <ellipse cx="68" cy="14" rx="9" ry="5" fill="#8b9a62" transform="rotate(-30 68 14)" />
        <path d="M41 40h18v8c14 6 18 16 18 24 0 10-8 18-18 18H41c-10 0-18-8-18-18 0-8 4-18 18-24z" fill="#efe0cd" />
        <path d="M24 66h52M23 74h54" stroke="#d2b795" strokeWidth="3" />
      </>
    ),
  },
  {
    name: "Caneca artesanal",
    price: "R$ 59,90",
    art: (
      <>
        <path d="M68 44h8a12 12 0 0 1 0 26h-8" fill="none" stroke="#3d342c" strokeWidth="6" />
        <path d="M24 34h46v42a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12z" fill="#54483d" />
        <path d="M24 34h46v14c-8 6-14-3-22 2s-16 3-24-2z" fill="#f3b27a" />
      </>
    ),
  },
];

const screen = (
  <div className="lv-store">
    <div className="lv-store-bar">
      <b>Sua marca</b>
      <span>Novidades</span>
      <span>Coleção</span>
      <svg viewBox="0 0 24 24">
        <path d="M3 4h2.5l2 11h10l2-8H6.5" />
        <circle cx="9" cy="19" r="1.5" />
        <circle cx="16" cy="19" r="1.5" />
      </svg>
    </div>
    <div className="lv-store-banner">
      <strong>Feito à mão, entregue na sua casa</strong>
      <i>Comprar agora</i>
    </div>
    <div className="lv-store-grid">
      {PRODUCTS.map((p) => (
        <div key={p.name}>
          <div className="ph">
            <svg viewBox="0 0 100 100">{p.art}</svg>
          </div>
          <span>{p.name}</span>
          <b>{p.price}</b>
        </div>
      ))}
    </div>
  </div>
);

export default function StoreMockup() {
  return (
    <SketchReveal
      label="Ilustração: o rascunho de uma loja virtual se transforma na loja pronta, com pagamento por Pix no celular"
      screen={screen}
      phone={
        <>
          <strong>Finalizar compra</strong>
          <div className="row">
            <span>Bolsa tiracolo</span>
            <b>R$ 189,90</b>
          </div>
          <div className="pay on">Pix</div>
          <div className="pay">Cartão de crédito</div>
          <div className="go">Pagar com Pix</div>
        </>
      }
    />
  );
}
