import { useRef } from "react";
import { BIO, INSTAGRAM_TREINADOR, PHOTOS, TITULOS } from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { Arrow, Instagram } from "../ui/Icons";
import Img from "../ui/Img";
import Magnetic from "../ui/Magnetic";
import "./Treinador.css";
import { asset } from "../../lib/asset";

const RING = "LIDERANÇA & MESTRIA • MUAY THAI • TEAM CAMPOS • ";

export default function Treinador() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);

    // Image reveal: máscara sobe + zoom out, depois parallax interno
    gsap
      .timeline({ scrollTrigger: { trigger: q(".coach__frame")[0], start: "top 80%", once: true } })
      .fromTo(q(".coach__frame"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" })
      .from(q(".coach__frame img"), { scale: 1.5, duration: 2, ease: "expo.out" }, 0.3)
      .from(q(".coach__block"), { scaleY: 0, duration: 1.4, ease: "expo.inOut" }, 0);

    gsap.to(q(".coach__frame-inner"), {
      yPercent: desktop ? -12 : -6,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });

    // anel de texto gira com a rolagem
    gsap.to(q(".coach__ring svg"), {
      rotate: 360,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
    });

    revealText(q(".coach__name")[0], { type: "chars", stagger: 0.03 });
    q(".coach__bio p").forEach((p) => revealText(p, { type: "lines", stagger: 0.08 }));

    // contadores das estatísticas
    q("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => (el.textContent = String(Math.round(obj.v))),
      });
    });
    gsap.from(q(".coach__stat"), {
      y: 60,
      opacity: 0,
      stagger: 0.12,
      duration: 1.2,
      scrollTrigger: { trigger: q(".coach__stats")[0], start: "top 88%", once: true },
    });

    // títulos: linhas desenham e conteúdo sobe em sequência
    gsap
      .timeline({ scrollTrigger: { trigger: q(".coach__titles")[0], start: "top 85%", once: true } })
      .from(q(".coach__title-row"), { "--line": 0, duration: 1.2, stagger: 0.08, ease: "expo.inOut" })
      .from(q(".coach__title-row > *"), { yPercent: 100, opacity: 0, duration: 0.9, stagger: 0.03 }, 0.2);
  });

  return (
    <section ref={root} id="treinador" className="section coach" aria-labelledby="coach-title">
      <div className="container coach__grid">
        <div className="coach__visual">
          <div className="coach__sticky">
            <div className="coach__block" aria-hidden="true" />
            <div className="coach__frame media">
              <div className="coach__frame-inner">
                <Img photo={PHOTOS.treinador} sizes="(min-width: 900px) 42vw, 92vw" />
              </div>
            </div>
            <div className="coach__ring" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path id="coach-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text>
                  <textPath href="#coach-ring">{RING + RING.slice(0, 12)}</textPath>
                </text>
              </svg>
              <img src={asset("/img/logo-96.webp")} width={96} height={118} alt="" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="coach__content">
          <span className="kicker">Liderança &amp; Mestria</span>
          <h2 id="coach-title" className="coach__name display">
            Guilherme <br />
            <span className="red">Campos</span>
          </h2>

          <div className="coach__bio">
            {BIO.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="coach__stats">
            <div className="coach__stat">
              <span className="mono">Total de Lutas</span>
              <strong className="display">
                <span data-count="41">41</span> Lutas
              </strong>
            </div>
            <div className="coach__stat coach__stat--red">
              <span className="mono">Cartel Profissional</span>
              <strong className="display" aria-label="32 vitórias, 8 derrotas, 1 empate">
                <span data-count="32">32</span>
                <i>-</i>
                <span data-count="8">8</span>
                <i>-</i>
                <span data-count="1">1</span>
              </strong>
            </div>
          </div>

          <div className="coach__titles">
            <h3 className="mono coach__titles-head">Títulos &amp; Conquistas</h3>
            <ul>
              {TITULOS.map((t, i) => (
                <li key={t.title} className="coach__title-row">
                  <span className="coach__title-n mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="coach__title-t">{t.title}</span>
                  <span className="coach__title-d mono">{t.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="coach__actions">
            <Magnetic>
              <a href={WA.experimental()} target="_blank" rel="noopener noreferrer" className="btn btn--red">
                <span data-magnetic-inner>Agende uma experiência</span>
                <Arrow />
              </a>
            </Magnetic>
            <a href={INSTAGRAM_TREINADOR.url} target="_blank" rel="noopener noreferrer" className="coach__ig ulink mono">
              <Instagram /> {INSTAGRAM_TREINADOR.handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
