import { useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { WhatsApp } from "../ui/Icons";
import "./FloatingWhatsApp.css";

/** Botão fixo de WhatsApp que surge depois do hero. */
export default function FloatingWhatsApp({ ready }: { ready: boolean }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (!ready) return;
    const hero = document.getElementById("inicio");
    const footer = document.getElementById("rodape");
    const st = ScrollTrigger.create({
      trigger: hero,
      start: "bottom 60%",
      endTrigger: footer ?? undefined,
      end: "top bottom",
      onToggle: (self) => setVisible(self.isActive),
    });
    return () => st.kill();
  }, [ready]);

  return (
    <a
      ref={ref}
      href={WA.geral()}
      target="_blank"
      rel="noopener noreferrer"
      className={`fwa ${visible ? "is-visible" : ""}`}
      aria-label="Conversar no WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <span className="fwa__ping" aria-hidden="true" />
      <WhatsApp className="fwa__icon" />
      <span className="fwa__label mono">Fale conosco</span>
    </a>
  );
}
