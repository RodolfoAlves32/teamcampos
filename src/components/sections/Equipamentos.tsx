import { useLayoutEffect, useRef, useState } from "react";
import { EQUIPAMENTOS } from "../../data/content";
import { gsap, prefersReducedMotion, revealText, ScrollTrigger, useMotion } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { Arrow, Plus, WhatsApp } from "../ui/Icons";
import Magnetic from "../ui/Magnetic";
import "./Equipamentos.css";

/**
 * Equipamentos em lista tipográfica: cada linha abre a descrição e
 * leva direto ao WhatsApp para consultar disponibilidade e valor.
 */
export default function Equipamentos() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const first = useRef(true);

  // Acordeão animado
  useLayoutEffect(() => {
    const panels = root.current!.querySelectorAll<HTMLElement>(".eqp__panel");
    const instant = first.current || prefersReducedMotion();
    first.current = false;
    panels.forEach((panel) => {
      const isOpen = panel.dataset.slug === open;
      if (instant) {
        gsap.set(panel, { height: isOpen ? "auto" : 0 });
        return;
      }
      gsap.to(panel, {
        height: isOpen ? "auto" : 0,
        duration: isOpen ? 0.9 : 0.6,
        ease: "expo.inOut",
        overwrite: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
      if (isOpen) {
        gsap.fromTo(panel.querySelectorAll(".eqp__inner > *"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.8, delay: 0.25 });
      }
    });
  }, [open]);

  useMotion(root, () => {
    const q = gsap.utils.selector(root);
    revealText(q(".eqp__lead")[0], { type: "lines" });

    // título preenche como uma barra de progresso
    gsap.fromTo(
      q(".eqp__title"),
      { backgroundPositionX: "100%" },
      { backgroundPositionX: "0%", ease: "none", scrollTrigger: { trigger: q(".eqp__title")[0], start: "top 85%", end: "bottom 35%", scrub: true } },
    );

    gsap.from(q(".eqp__note > *"), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      scrollTrigger: { trigger: q(".eqp__note")[0], start: "top 90%", once: true },
    });

    q(".eqp__row").forEach((row) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 92%", once: true } })
        .from(row, { "--line": 0, duration: 1.2, ease: "expo.inOut" })
        .from(row.querySelectorAll(".eqp__n, .eqp__name, .eqp__cat, .eqp__plus, .eqp__wa"), { yPercent: 110, opacity: 0, stagger: 0.05, duration: 0.9 }, 0.15);
    });
  });

  return (
    <section ref={root} id="equipamentos" className="section eqp" aria-labelledby="eqp-title">
      <div className="container">
        <header className="eqp__head-block">
          <span className="kicker">Equipe-se</span>
          <h2 id="eqp-title" className="eqp__title display">
            Equipamentos
          </h2>
          <div className="eqp__intro">
            <p className="eqp__lead lead">
              Equipamentos selecionados para quem leva o treino a sério. Alta durabilidade, proteção máxima e design exclusivo da Team Campos.
            </p>
            <div className="eqp__note">
              <p className="mono">Disponibilidade e valores direto no WhatsApp</p>
              <Magnetic>
                <a href={WA.equipamentos()} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
                  <WhatsApp />
                  <span data-magnetic-inner>Consultar equipamentos</span>
                  <Arrow />
                </a>
              </Magnetic>
            </div>
          </div>
        </header>

        <ol className="eqp__list">
          {EQUIPAMENTOS.map((e, i) => {
            const isOpen = open === e.slug;
            const panelId = `eqp-${e.slug}`;
            return (
              <li key={e.slug} className={`eqp__row ${isOpen ? "is-open" : ""}`}>
                <div className="eqp__head">
                  <button
                    className="eqp__toggle"
                    onClick={() => setOpen(isOpen ? null : e.slug)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    data-cursor={isOpen ? "Fechar" : "Detalhes"}
                  >
                    <span className="eqp__mask">
                      <span className="eqp__n mono">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="eqp__mask eqp__mask--name">
                      <span className="eqp__name display">{e.nome}</span>
                    </span>
                    <span className="eqp__mask">
                      <span className="eqp__cat mono">{e.categoria}</span>
                    </span>
                    <span className="eqp__mask">
                      <span className="eqp__plus" aria-hidden="true">
                        <Plus />
                      </span>
                    </span>
                  </button>
                  <span className="eqp__mask">
                    <a
                      className="eqp__wa"
                      href={WA.equipamento(e)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="WhatsApp"
                      aria-label={`Consultar ${e.nome} no WhatsApp`}
                    >
                      <WhatsApp />
                      <span className="mono">Consultar</span>
                    </a>
                  </span>
                </div>

                <div id={panelId} className="eqp__panel" data-slug={e.slug} inert={!isOpen}>
                  <div className="eqp__inner">
                    <p className="eqp__desc">{e.descricao}</p>
                    <div className="eqp__sizes">
                      <span className="mono">{e.varianteLabel}</span>
                      <div>
                        {e.variantes.map((v) => (
                          <span key={v} className="eqp__size mono">
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>
                    <a href={WA.equipamento(e)} target="_blank" rel="noopener noreferrer" className="btn btn--wa eqp__cta">
                      <WhatsApp /> Consultar disponibilidade e valor
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="eqp__foot mono">* Retirada em mãos na recepção da academia.</p>
      </div>
    </section>
  );
}
