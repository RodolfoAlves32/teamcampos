import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import "./Loader.css";
import { asset } from "../../lib/asset";

interface LoaderProps {
  onDone: () => void;
}

const WORD = "TEAM CAMPOS";

/** Pré-carrega a imagem do hero e as fontes de exibição. */
function preload() {
  const img = new Image();
  img.src = asset(window.innerWidth > 960 ? "img/hero-1672.webp" : "img/hero-960.webp");
  const imgReady = img.decode ? img.decode().catch(() => {}) : new Promise((r) => (img.onload = r));
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const timeout = new Promise((r) => setTimeout(r, 4000));
  return Promise.race([Promise.all([imgReady, fonts]), timeout]);
}

/**
 * Tela de abertura: contador real de carregamento, letras surgindo da máscara
 * e saída em cortina dupla (preto → vermelho) revelando o hero.
 */
export default function Loader({ onDone }: LoaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current!;
    const reduce = prefersReducedMotion();
    const seen = sessionStorage.getItem("tc-intro") === "1";
    const minDuration = reduce ? 0.2 : seen ? 0.9 : 1.9;
    let cancelled = false;
    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll(".loader__char");
      const prog = { v: 0 };
      const render = () => {
        if (count.current) count.current.textContent = String(Math.round(prog.v)).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${prog.v / 100})`;
      };

      if (!reduce) {
        gsap.from(chars, { yPercent: 115, duration: 1.1, stagger: 0.045, ease: "expo.out", delay: 0.1 });
        gsap.from(".loader__crest", { scale: 0.6, opacity: 0, duration: 1, ease: "expo.out", delay: 0.2 });
      }

      const fill = gsap.to(prog, { v: 86, duration: minDuration, ease: "power2.inOut", onUpdate: render });

      Promise.all([preload(), fill.then()]).then(() => {
        if (cancelled) return;
        const out = gsap.timeline({
          onComplete: () => {
            sessionStorage.setItem("tc-intro", "1");
            onDone();
          },
        });
        out.to(prog, { v: 100, duration: reduce ? 0.1 : 0.45, ease: "power2.out", onUpdate: render });
        if (reduce) {
          out.call(() => window.dispatchEvent(new Event("tc:reveal"))).to(el, { opacity: 0, duration: 0.3 });
          return;
        }
        out
          .to(chars, { yPercent: -115, duration: 0.7, stagger: 0.025, ease: "expo.in" }, "+=0.1")
          .to([".loader__meta", ".loader__crest"], { opacity: 0, duration: 0.4 }, "<")
          .to(".loader__panel--dark", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "-=0.2")
          .to(".loader__panel--red", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "-=0.72")
          .call(() => window.dispatchEvent(new Event("tc:reveal")), [], "-=0.75");
      });
    }, el);
    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [onDone]);

  return (
    <div ref={root} className="loader" aria-live="polite" aria-label="Carregando Team Campos">
      <div className="loader__panel loader__panel--red" />
      <div className="loader__panel loader__panel--dark">
        <img className="loader__crest" src={asset("/img/logo-256.webp")} width={256} height={315} alt="" />
        <div className="loader__word display" aria-hidden="true">
          {WORD.split("").map((c, i) => (
            <span className="loader__mask" key={i}>
              <span className="loader__char">{c === " " ? " " : c}</span>
            </span>
          ))}
        </div>
        <div className="loader__meta mono">
          <span>Muay Thai — Passa Quatro / MG</span>
          <span ref={count} className="loader__count">000</span>
        </div>
        <div className="loader__track">
          <div ref={bar} className="loader__bar" />
        </div>
      </div>
    </div>
  );
}
