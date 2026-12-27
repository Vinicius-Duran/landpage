/** Landing page de exemplo. Os números (contador do CSS) batem com a lista ao lado. */
export default function LandingExample() {
  return (
    <figure className="lv-demo">
      <div
        className="lv-demo-page"
        role="img"
        aria-label="Exemplo de landing page de uma confeitaria, com as cinco partes numeradas: título, oferta, motivos pra confiar, botão e medição"
      >
        <div className="blk top">
          <strong>O bolo da sua festa, do jeito que você imaginou</strong>
          <svg viewBox="0 0 160 150">
            <ellipse cx="80" cy="138" rx="70" ry="8" fill="#e9b48f" />
            <path d="M28 88h104v40a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8z" fill="#8a4a2b" />
            <path d="M28 84h104v18c-9 9-17 9-26 0-9 9-17 9-26 0-9 9-17 9-26 0-9 9-17 9-26 0z" fill="#fff7ee" />
            <path d="M46 50h68v34H46z" fill="#c9713f" />
            <path d="M46 46h68v14c-6 7-11 7-17 0-6 7-11 7-17 0-6 7-11 7-17 0-6 7-11 7-17 0z" fill="#fff7ee" />
            <path d="M80 24v22" stroke="#F96232" strokeWidth="6" strokeLinecap="round" />
            <path d="M80 6c7 8 6 14 0 14s-7-6 0-14z" fill="#F29B30" />
            <circle cx="60" cy="44" r="6" fill="#d8412f" />
            <circle cx="100" cy="44" r="6" fill="#d8412f" />
          </svg>
        </div>
        <div className="blk offer">
          <span>Bolo de festa pra 20 pessoas</span>
          <b>R$ 180</b>
        </div>
        <div className="blk proof">
          <p>“Ficou lindo e chegou na hora da festa. Todo mundo pediu o contato!”</p>
          <span>Renata, aniversário da filha</span>
        </div>
        <div className="blk">
          <div className="cta">Encomendar pelo WhatsApp</div>
        </div>
        <div className="blk track">
          <span>Novo contato</span>
          <b>Veio do anúncio “Bolo de festa”</b>
        </div>
      </div>
      <figcaption>Página de exemplo, criada só pra ilustrar.</figcaption>
    </figure>
  );
}
