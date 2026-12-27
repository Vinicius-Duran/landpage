import type { ReactNode } from "react";
import type { TESTIMONIALS } from "../testimonials";

/** Seções comuns às páginas de criação (loja virtual e sites/landing pages). Estilo em criacao.css. */

export function Steps({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <section>
      <div className="wrap">
        <h2>{title}</h2>
        <ol className="lv-steps">
          {steps.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Included({ title, lead, groups }: { title: string; lead: string; groups: [string, string[]][] }) {
  return (
    <section className="lv-amber">
      <div className="wrap lv-split">
        <div>
          <h2>{title}</h2>
          <p className="lead">{lead}</p>
        </div>
        <dl className="lv-included">
          {groups.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              {items.map((i) => (
                <dd key={i}>{i}</dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Quotes({ title, quotes }: { title: string; quotes: typeof TESTIMONIALS }) {
  return (
    <section>
      <div className="wrap">
        <h2>{title}</h2>
        <div className="lv-quotes">
          {quotes.map((t) => (
            <figure key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <b>{t.name}</b>
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items, whatsappHref }: { items: [string, ReactNode][]; whatsappHref: string }) {
  return (
    <section className="problem">
      <div className="wrap lv-split">
        <div>
          <h2>Perguntas que todo mundo faz.</h2>
          <p className="lead">
            Ficou outra dúvida?{" "}
            <a className="lv-link" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Pergunta pra Viviane no WhatsApp
            </a>
          </p>
        </div>
        <div className="lv-faq">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
