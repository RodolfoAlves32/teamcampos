import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;

/** Inicia o Lenis sincronizado ao ticker do GSAP / ScrollTrigger. */
export function initSmoothScroll() {
  if (lenis) return lenis;
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    respectReducedMotion: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function tick(time: number) {
  lenis?.raf(time * 1000);
}

export function destroySmoothScroll() {
  gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

export function stopScroll() {
  lenis?.stop();
  document.documentElement.classList.add("is-locked");
}

export function startScroll() {
  lenis?.start();
  document.documentElement.classList.remove("is-locked");
}

/** Rola suavemente até uma seção (id) ou posição. */
export function scrollToTarget(target: string | number | HTMLElement, offset = 0) {
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (el === null) return;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement | number, { offset, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else if (typeof el === "number") {
    window.scrollTo({ top: el, behavior: "smooth" });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
