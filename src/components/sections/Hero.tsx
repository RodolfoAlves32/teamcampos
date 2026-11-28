import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { HERO_PANELS, PHOTOS } from "../../data/content";
import { gsap, markMasks, MQ, SplitText } from "../../lib/gsap";
import { scrollToTarget } from "../../lib/scroll";
import { ArrowDown } from "../ui/Icons";
import Img from "../ui/Img";
import Magnetic from "../ui/Magnetic";
import "./Hero.css";

// O loader dispara "tc:reveal" uma única vez; guardamos para remontagens.
let revealed = false;
if (typeof window !== "undefined") window.addEventListener("tc:reveal", () => (revealed = true), { once: true });
const isRevealed = () => revealed;

/**
 * Hero pinado: a foto encolhe para um quadro, os títulos se afastam em parallax
 * e as três frases-chave trocam conforme a rolagem (narrativa em 3 atos).
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);

    mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (ctx) => {
      const { motion, desktop } = ctx.conditions as Record<string, boolean>;
      if (!motion) return;

      /* ---------- Intro (após o loader) ---------- */
      const splits = gsap.utils.toArray<HTMLElement>(".hero__line").map((line) =>
        SplitText.create(line, { type: "chars", mask: "chars", onSplit: markMasks }),
      );
      const intro = gsap.timeline({ paused: true });
      intro
        .from(".hero__media", { scale: 1.35, duration: 2.2, ease: "expo.out" }, 0)
        .from(".hero__media img", { filter: "brightness(0.2)", duration: 2, ease: "power2.out" }, 0)
        .from(splits[0].chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.04, ease: "expo.out" }, 0.25)
        .from(splits[1].chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.04, ease: "expo.out" }, 0.45)
        .from(".hero__top > *", { y: -20, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.8)
        .from(".hero__panel.is-first > *", { yPercent: 100, opacity: 0, stagger: 0.08, duration: 1 }, 0.9)
        .from(".hero__cta", { scale: 0, rotate: -90, duration: 1.2, ease: "expo.out" }, 1)
        .from(".hero__scroll", { opacity: 0, y: 20, duration: 0.8 }, 1.2);

      const play = () => intro.play();
      if (isRevealed()) intro.progress(1);
      else window.addEventListener("tc:reveal", play, { once: true });

      /* ---------- Scroll: pin + 3 atos ---------- */
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: desktop ? "+=180%" : "+=130%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      tl.to(".hero__media", { clipPath: desktop ? "inset(9% 7% 9% 7% round 28px)" : "inset(12% 5% 18% 5% round 20px)", duration: 3 }, 0)
        .to(".hero__media img", { scale: 1.18, yPercent: 4, duration: 3 }, 0)
        .to(".hero__line--a", { xPercent: desktop ? -22 : -12, duration: 3 }, 0)
        .to(".hero__line--b", { xPercent: desktop ? 22 : 12, duration: 3 }, 0)
        .to(".hero__title", { yPercent: desktop ? 6 : 4, duration: 3 }, 0)
        .to(".hero__shade", { opacity: 0.25, duration: 3 }, 0)
        .to(".hero__scroll", { opacity: 0, duration: 0.4 }, 0);

      // troca das frases (painéis) 01 → 02 → 03
      const panels = gsap.utils.toArray<HTMLElement>(".hero__panel");
      panels.forEach((p, i) => {
        if (i === 0) return;
        const prev = panels[i - 1];
        tl.to(prev.children, { yPercent: -100, opacity: 0, stagger: 0.05, duration: 0.35 }, i * 1)
          .fromTo(p.children, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.35 }, i * 1 + 0.2)
          .to(".hero__counter-track", { yPercent: -(100 / panels.length) * i, duration: 0.4, ease: "power2.inOut" }, i * 1 + 0.1);
      });

      return () => {
        window.removeEventListener("tc:reveal", play);
        splits.forEach((s) => s.revert());
      };
    });

    return () => mm.revert();
  }, []);

  const toContato = (e: MouseEvent) => {
    e.preventDefault();
    scrollToTarget("contato");
  };

  return (
    <section ref={root} id="inicio" className="hero" aria-label="Início">
      <div className="hero__media">
        <Img photo={PHOTOS.hero} eager sizes="100vw" />
        <div className="hero__shade" />
      </div>

      <div className="hero__top mono">
        <span>Muay Thai tradicional</span>
        <span className="hero__top-mid">Passa Quatro / MG</span>
        <span>Guilherme Campos</span>
      </div>

      <h1 className="hero__title display">
        <span className="visually-hidden">Team Campos Muay Thai — </span>
        <span className="hero__line hero__line--a">Arte. Força.</span>
        <span className="hero__line hero__line--b red">Disciplina.</span>
      </h1>

      <div className="hero__bottom">
        <div className="hero__panels">
          {HERO_PANELS.map((p, i) => (
            <div key={p.tagline} className={`hero__panel ${i === 0 ? "is-first" : ""}`}>
              <span className="hero__tagline mono">{p.tagline}</span>
              <p className="hero__desc">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="hero__counter mono" aria-hidden="true">
          <span className="hero__counter-win">
            <span className="hero__counter-track">
              {HERO_PANELS.map((_, i) => (
                <span key={i}>0{i + 1}</span>
              ))}
            </span>
          </span>
          <span>/ 0{HERO_PANELS.length}</span>
        </div>

        <Magnetic strength={0.45}>
          <a href="#contato" onClick={toContato} className="hero__cta display" data-cursor="Lutar">
            <span data-magnetic-inner>Lutar</span>
          </a>
        </Magnetic>
      </div>

      <div className="hero__scroll mono" aria-hidden="true">
        <ArrowDown /> Role
      </div>
    </section>
  );
}
