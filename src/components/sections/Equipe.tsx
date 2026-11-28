import { useRef } from "react";
import { PHOTOS } from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { Arrow } from "../ui/Icons";
import Img from "../ui/Img";
import Magnetic from "../ui/Magnetic";
import "./Equipe.css";

const SHOTS = [PHOTOS.equipe2, PHOTOS.equipe1, PHOTOS.equipe3];

/**
 * Desktop: a seção fica fixa; a foto central cresce até ocupar a tela inteira
 * enquanto as laterais se afastam. Mobile: galeria vertical com revelações.
 */
export default function Equipe() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, ({ desktop }) => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    revealText(q(".eq__title")[0], { type: "words", stagger: 0.06 });

    if (desktop) {
      el.classList.add("eq--stage");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q(".eq__stage")[0], start: "top top", end: "+=140%", pin: true, scrub: 0.8, anticipatePin: 1 },
      });
      tl.fromTo(q(".eq__photo--1"), { clipPath: "inset(16% 20% 16% 54% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
        .fromTo(q(".eq__photo--1 img"), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .to(q(".eq__photo--0"), { xPercent: -160, yPercent: 30, rotate: -14, opacity: 0, duration: 0.8 }, 0)
        .to(q(".eq__photo--2"), { xPercent: 160, yPercent: -30, rotate: 14, opacity: 0, duration: 0.8 }, 0)
        .fromTo(q(".eq__shade"), { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0.3)
        .fromTo(q(".eq__photo--1 figcaption"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, 0.8);
      return () => el.classList.remove("eq--stage");
    }

    q(".eq__photo").forEach((ph, i) => {
      gsap
        .timeline({ scrollTrigger: { trigger: ph, start: "top 85%", once: true } })
        .fromTo(ph, { clipPath: "inset(100% 0% 0% 0% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.4, ease: "expo.inOut", delay: i * 0.05 })
        .from(ph.querySelector("img"), { scale: 1.4, duration: 1.6, ease: "expo.out" }, "-=1");
    });
  });

  return (
    <section ref={root} id="equipe" className="eq" aria-labelledby="eq-title">
      <div className="eq__stage">
        <div className="eq__photos">
          {SHOTS.map((p, i) => (
            <figure key={p.name} className={`eq__photo eq__photo--${i} media`}>
              <Img photo={p} sizes={i === 1 ? "100vw" : "(min-width: 900px) 18vw, 90vw"} />
              <figcaption>
                <span className="mono">Conexão e respeito</span>
                {p.alt}
              </figcaption>
            </figure>
          ))}
          <div className="eq__shade" aria-hidden="true" />
        </div>

        <div className="container eq__intro">
          <span className="kicker">Família Team Campos</span>
          <h2 id="eq-title" className="eq__title display">
            Venha fazer parte do <span className="red">time</span>
          </h2>
          <p className="lead">
            Faça parte de uma equipe que treina com dedicação, disciplina e espírito de família. Seja iniciante ou experiente, aqui você
            encontra um ambiente preparado para evoluir no seu ritmo.
          </p>
          <div className="eq__cta">
            <Magnetic>
              <a href={WA.experimental()} target="_blank" rel="noopener noreferrer" className="btn btn--red">
                <span data-magnetic-inner>Quero fazer parte</span>
                <Arrow />
              </a>
            </Magnetic>
            <span className="mono eq__note">* Primeira aula experimental gratuita</span>
          </div>
        </div>
      </div>
    </section>
  );
}
