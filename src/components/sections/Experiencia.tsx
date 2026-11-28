import { useRef } from "react";
import { EXPERIENCIAS, EXPERIENCIA_INTRO } from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { Pin } from "../ui/Icons";
import Img from "../ui/Img";
import { useLightbox } from "../ui/Lightbox";
import "./Experiencia.css";

/** Máscaras de entrada diferentes para cada foto da colagem. */
const CLIPS = [
  "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
  "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
  "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
];
const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

export default function Experiencia() {
  const root = useRef<HTMLElement>(null);
  const openLightbox = useLightbox();

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);
    revealText(q(".xp__title")[0], { type: "chars", stagger: 0.02 });
    revealText(q(".xp__head .lead")[0], { type: "lines" });

    q(".xp__chapter").forEach((ch, ci) => {
      // nome do país atravessa a tela conforme a rolagem
      gsap.fromTo(
        ch.querySelector(".xp__country"),
        { xPercent: ci % 2 ? -30 : 10 },
        { xPercent: ci % 2 ? 10 : -30, ease: "none", scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true } },
      );

      ch.querySelectorAll<HTMLElement>(".xp__shot").forEach((shot, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: shot, start: "top 88%", once: true } })
          .fromTo(shot, { clipPath: CLIPS[i % CLIPS.length] }, { clipPath: FULL, duration: 1.5, ease: "expo.inOut", delay: i * 0.12 })
          .from(shot.querySelector("img"), { scale: 1.6, duration: 1.8, ease: "expo.out" }, "-=1.1");

        // parallax com velocidades distintas
        const speed = Number(shot.dataset.speed ?? 0);
        if (speed && desktop) {
          gsap.to(shot.parentElement, {
            yPercent: speed * -10,
            ease: "none",
            scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });

      gsap.from(ch.querySelectorAll(".xp__text > *"), {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        scrollTrigger: { trigger: ch.querySelector(".xp__text"), start: "top 80%", once: true },
      });
    });
  });

  return (
    <section ref={root} id="experiencia" className="section xp" aria-labelledby="xp-title">
      <div className="container xp__head">
        <span className="kicker">Conexão Global</span>
        <h2 id="xp-title" className="xp__title display">
          Experiência <br />
          <span className="outline">Internacional</span>
        </h2>
        <p className="lead">{EXPERIENCIA_INTRO}</p>
      </div>

      {EXPERIENCIAS.map((xp, ci) => (
        <div key={xp.id} className={`xp__chapter xp__chapter--${xp.id}`}>
          <div className="xp__country display" aria-hidden="true">
            {xp.country} <span className="outline">{xp.country}</span>
          </div>

          <div className="container xp__grid">
            <div className="xp__collage">
              {xp.photos.map((p, i) => (
                <div key={p.name} className={`xp__slot xp__slot--${i}`}>
                  <button
                    className="xp__shot media"
                    data-speed={[0, 1.6, 0.8][i]}
                    data-cursor="Ampliar"
                    onClick={() => openLightbox(xp.photos, i)}
                    aria-label={`Ampliar foto: ${p.alt}`}
                  >
                    <Img photo={p} sizes={i === 0 ? "(min-width: 900px) 40vw, 90vw" : "(min-width: 900px) 20vw, 45vw"} />
                  </button>
                </div>
              ))}
              <span className="xp__loc mono">
                <Pin /> {xp.location}
              </span>
            </div>

            <div className="xp__text">
              <span className="xp__num display outline" aria-hidden="true">
                0{ci + 1}
              </span>
              <span className="kicker">{xp.kicker}</span>
              <h3 className="xp__h display">{xp.title}</h3>
              <p>{xp.desc}</p>
              <div className="xp__meta mono">
                {xp.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
