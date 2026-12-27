import { gsap } from "gsap";
import { useLayoutEffect, useRef, type ReactNode } from "react";

type Props = {
  /** Descrição da ilustração pra leitor de tela. */
  label: string;
  /** A mesma marcação serve ao rascunho e à versão pronta, então as duas camadas sempre se alinham. */
  screen: ReactNode;
  /** Celular sobreposto, que entra no fim. */
  phone: ReactNode;
};

/** O rascunho em papel vira página pronta. Sem JS ou com movimento reduzido, fica a versão pronta. */
export default function SketchReveal({ label, screen, phone }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ delay: 0.5 })
        .fromTo(
          ".lv-done",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power3.inOut" }
        )
        .from(".lv-phone", { y: 36, opacity: 0, duration: 0.7, ease: "power4.out" }, "-=0.35");
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="lv-mock" ref={root} role="img" aria-label={label}>
      <div className="lv-screen">
        <div className="sketch">{screen}</div>
        <div className="lv-done">{screen}</div>
      </div>
      <div className="lv-phone">{phone}</div>
    </div>
  );
}
