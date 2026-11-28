import { useMemo, useRef } from "react";
import { ATENDIMENTO, GRADE } from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { Arrow, Clock, WhatsApp } from "../ui/Icons";
import Magnetic from "../ui/Magnetic";
import "./Horarios.css";

/**
 * Grade em formato de "quadro de luta": cada dia é uma linha larga.
 * O dia atual é destacado automaticamente e cada aula abre o WhatsApp
 * com a mensagem de agendamento já preenchida.
 */
export default function Horarios() {
  const root = useRef<HTMLElement>(null);
  const today = useMemo(() => new Date().getDay(), []);

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);
    revealText(q(".hor__title")[0], { type: "chars" });

    gsap.from(q(".hor__big"), {
      xPercent: desktop ? 25 : 10,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });

    q(".hor__row").forEach((row) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
        .from(row, { "--line": 0, duration: 1.2, ease: "expo.inOut" })
        .from(row.querySelector(".hor__day"), { yPercent: 100, opacity: 0, duration: 1 }, 0.15)
        .from(row.querySelectorAll(".hor__class"), { y: 30, opacity: 0, stagger: 0.07, duration: 0.9 }, 0.25);
    });

    gsap.from(q(".hor__aside > *"), {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      scrollTrigger: { trigger: q(".hor__aside")[0], start: "top 85%", once: true },
    });
  });

  return (
    <section ref={root} id="horarios" className="section hor" aria-labelledby="hor-title">
      <div className="hor__big display outline" aria-hidden="true">
        Treine conosco — Treine conosco
      </div>

      <div className="container">
        <div className="hor__head">
          <div>
            <span className="kicker">Treine Conosco</span>
            <h2 id="hor-title" className="hor__title display">
              Grade de <span className="red">Horários</span>
            </h2>
          </div>
          <div className="hor__legend mono" aria-label="Legenda">
            <span className="hor__chip hor__chip--Adulto">Adulto</span>
            <span className="hor__chip hor__chip--Kids">Kids</span>
          </div>
        </div>

        <ol className="hor__list">
          {GRADE.map((d) => {
            const isToday = d.weekday === today;
            return (
              <li key={d.dia} className={`hor__row ${isToday ? "is-today" : ""}`}>
                <div className="hor__day-wrap">
                  <h3 className="hor__day display">
                    <span className="hor__abbr">{d.abrev}</span>
                    <span className="hor__full">{d.dia}</span>
                  </h3>
                  {isToday && <span className="hor__today mono">Hoje</span>}
                </div>
                <ul className="hor__classes">
                  {d.aulas.map((a) => (
                    <li key={a.hora}>
                      <a
                        className={`hor__class hor__class--${a.tipo}`}
                        href={WA.aula(d.dia, a.hora, a.atividade)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Agendar"
                        aria-label={`Agendar ${a.atividade} (${a.tipo}) na ${d.dia} às ${a.hora} pelo WhatsApp`}
                      >
                        <span className="hor__time mono">{a.hora}</span>
                        <span className="hor__act">{a.atividade}</span>
                        <span className={`hor__chip hor__chip--${a.tipo} mono`}>{a.tipo}</span>
                        <Arrow className="hor__go" />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="hor__aside">
          <div className="hor__info">
            <Clock />
            <div>
              <span className="mono">Atendimento</span>
              <p>{ATENDIMENTO}</p>
            </div>
          </div>
          <Magnetic>
            <a href={WA.personal()} target="_blank" rel="noopener noreferrer" className="btn btn--red hor__personal">
              <span className="hor__ping" aria-hidden="true" />
              <span data-magnetic-inner>Personal Fight — Agendar</span>
              <Arrow />
            </a>
          </Magnetic>
          <a href={WA.experimental()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <WhatsApp /> Aula experimental gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
