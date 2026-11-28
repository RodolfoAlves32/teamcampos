import { useRef } from "react";
import { ATLETAS, SEMINARIOS_INTRO } from "../../data/content";
import { gsap, revealText, ScrollTrigger, useMotion } from "../../lib/gsap";
import Img from "../ui/Img";
import { useLightbox } from "../ui/Lightbox";
import "./Seminarios.css";

/**
 * Cards empilhados: cada atleta fica fixo enquanto o próximo desliza por cima;
 * o card anterior recua (escala + escurece), criando profundidade.
 */
export default function Seminarios() {
  const root = useRef<HTMLElement>(null);
  const openLightbox = useLightbox();
  const photos = ATLETAS.map((a) => a.photo);

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);
    revealText(q(".sem__title")[0], { type: "words", stagger: 0.05 });
    revealText(q(".sem__head .lead")[0], { type: "lines" });

    const cards = q(".sem__card");
    const navH = 76;
    cards.forEach((card, i) => {
      const inner = card.querySelector(".sem__card-inner");
      if (desktop && i < cards.length - 1) {
        ScrollTrigger.create({
          trigger: card,
          start: `top top+=${navH + i * 22}`,
          endTrigger: cards[cards.length - 1],
          end: `top top+=${navH + (cards.length - 1) * 22}`,
          pin: true,
          pinSpacing: false,
        });
        gsap.to(inner, {
          scale: 0.92,
          filter: "brightness(0.35)",
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: `top top+=${navH + (i + 1) * 22}`, scrub: true },
        });
      }
      gsap.from(card.querySelector(".sem__photo img"), {
        scale: 1.35,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true },
      });
      gsap.from(card.querySelectorAll(".sem__info > *"), {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: card, start: "top 60%", once: true },
      });
    });
  });

  return (
    <section ref={root} id="seminarios" className="section sem" aria-labelledby="sem-title">
      <div className="container sem__head">
        <span className="kicker">Evolução e Inspiração</span>
        <h2 id="sem-title" className="sem__title display">
          Seminários com atletas do <span className="red">UFC</span> e grandes nomes da luta
        </h2>
        <p className="lead">{SEMINARIOS_INTRO}</p>
      </div>

      <div className="container sem__stack">
        {ATLETAS.map((a, i) => (
          <article key={a.name} className="sem__card">
            <div className="sem__card-inner">
              <button
                className="sem__photo media"
                onClick={() => openLightbox(photos, i)}
                data-cursor="Ampliar"
                aria-label={`Ampliar foto: ${a.photo.alt}`}
              >
                <Img photo={a.photo} sizes="(min-width: 900px) 40vw, 90vw" />
                <span className="sem__tag mono">{a.tag}</span>
              </button>
              <div className="sem__info">
                <span className="sem__count mono">
                  {String(i + 1).padStart(2, "0")} / {String(ATLETAS.length).padStart(2, "0")}
                </span>
                <span className="sem__spec mono">{a.specialty}</span>
                <h3 className="sem__name display">{a.name}</h3>
                <p>{a.description}</p>
                <div className="sem__foot mono">
                  <span>Masterclass de combate</span>
                  <span>Certificado oficial</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
