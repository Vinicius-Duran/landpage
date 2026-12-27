import SketchReveal from "./SketchReveal";

const screen = (
  <div className="lv-store">
    <div className="lv-store-bar">
      <b>Estúdio Leve</b>
    </div>
    <div className="lv-lp-top">
      <div>
        <strong>Sua primeira aula de pilates é por nossa conta</strong>
        <span>Turmas pequenas, de manhã e à noite.</span>
      </div>
      <div className="lv-lp-form">
        <em>Seu nome</em>
        <em>Seu WhatsApp</em>
        <i>Quero minha aula</i>
      </div>
    </div>
    <div className="lv-lp-row">
      {["Aula acompanhada", "Horário flexível", "Perto de você"].map((t) => (
        <div key={t}>
          <svg viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" />
          </svg>
          <b>{t}</b>
        </div>
      ))}
    </div>
  </div>
);

export default function LandingMockup() {
  return (
    <SketchReveal
      label="Ilustração: o rascunho de uma landing page se transforma na página pronta, e um novo contato chega no WhatsApp"
      screen={screen}
      phone={
        <>
          <strong>Novo contato</strong>
          <div className="msg">Oi! Vi o anúncio e quero agendar minha aula.</div>
          <div className="msg me">Oi, Júlia! Qual horário fica melhor pra você?</div>
          <div className="msg">De manhã :)</div>
        </>
      }
    />
  );
}
