import { useRef, type CSSProperties } from "react";
import { TIMELINE, TRAJETORIA_INTRO } from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { useLightbox } from "../ui/Lightbox";
import Img from "../ui/Img";
import "./Trajetoria.css";

/**
 * Linha do tempo em rolagem horizontal (desktop): a seção fica fixa e os
 * capítulos deslizam lateralmente, com parallax interno nas fotos e anos.
 * Em telas menores vira uma sequência vertical com revelações.
 */
export default function Trajetoria() {
  const root = useRef<HTMLElement>(null);
  const openLightbox = useLightbox();
  const photos = TIMELINE.flatMap((t) => (t.photo ? [t.photo] : []));

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);
    const track = q(".traj__track")[0] as HTMLElement;

    if (desktop) {
      const distance = () => track.scrollWidth - window.innerWidth;
      const scroller = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: q(".traj__pin")[0],
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // barra de progresso
      gsap.fromTo(q(".traj__progress-bar"), { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: q(".traj__pin")[0], start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      });

      // parallax dentro da rolagem horizontal
      q(".traj__card").forEach((card) => {
        const year = card.querySelector(".traj__year");
        const img = card.querySelector(".traj__media img");
        const body = card.querySelectorAll(".traj__body > *");
        const st = { trigger: card, containerAnimation: scroller, start: "left right", end: "right left", scrub: true };
        if (year) gsap.fromTo(year, { xPercent: 30 }, { xPercent: -30, ease: "none", scrollTrigger: st });
        if (img) gsap.fromTo(img, { xPercent: -12, scale: 1.25 }, { xPercent: 12, scale: 1.25, ease: "none", scrollTrigger: st });
        gsap.from(body, {
          y: 50,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          scrollTrigger: { trigger: card, containerAnimation: scroller, start: "left 75%", toggleActions: "play none none reverse" },
        });
        const media = card.querySelector(".traj__media");
        if (media)
          gsap.fromTo(media, { clipPath: "inset(0% 100% 0% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: scroller, start: "left 95%", end: "left 35%", scrub: true },
          });
      });
    } else {
      q(".traj__card").forEach((card) => {
        const media = card.querySelector(".traj__media");
        if (media)
          gsap.fromTo(media, { clipPath: "inset(0% 0% 100% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: media, start: "top 85%", once: true },
          });
        gsap.from(card.querySelectorAll(".traj__body > *, .traj__year"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: card, start: "top 80%", once: true },
        });
      });
    }

    revealText(q(".traj__title")[0], { type: "chars" });
  });

  return (
    <section ref={root} id="trajetoria" className="traj" aria-labelledby="traj-title">
      <div className="traj__pin">
        <div className="traj__track">
          <header className="traj__intro">
            <span className="kicker">A Jornada</span>
            <h2 id="traj-title" className="traj__title display">
              Trajetória <br />
              no <span className="red">Muay Thai</span>
            </h2>
            <p className="lead">{TRAJETORIA_INTRO}</p>
            <span className="traj__hint mono" aria-hidden="true">
              Role <i>→</i>
            </span>
          </header>

          {TIMELINE.map((t, i) => (
            <article key={t.titulo} className={`traj__card ${t.photo ? "" : "traj__card--type"}`}>
              <div className="traj__year display outline" aria-hidden="true">
                {t.ano}
              </div>
              {t.photo ? (
                <button
                  className="traj__media media"
                  onClick={() => openLightbox(photos, photos.indexOf(t.photo!))}
                  data-cursor="Ampliar"
                  aria-label={`Ampliar foto: ${t.photo.alt}`}
                  style={t.focus ? ({ "--focus": t.focus } as CSSProperties) : undefined}
                >
                  <Img photo={t.photo} sizes="(min-width: 900px) 34vw, 90vw" />
                </button>
              ) : (
                <div className="traj__mark display" aria-hidden="true">
                  {t.mark}
                </div>
              )}
              <div className="traj__body">
                <span className="traj__idx mono">
                  {String(i + 1).padStart(2, "0")} — {t.ano}
                </span>
                <h3 className="traj__h display">{t.titulo}</h3>
                <p>{t.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="traj__progress" aria-hidden="true">
          <div className="traj__progress-bar" />
        </div>
      </div>
    </section>
  );
}
