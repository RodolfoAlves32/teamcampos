import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

gsap.defaults({ ease: "expo.out", duration: 1.1 });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const EASE_INOUT = "expo.inOut";

/** Media queries usadas por todas as animações. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 900px)",
  mobile: "(max-width: 899px)",
  fine: "(hover: hover) and (pointer: fine)",
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(MQ.reduce).matches;

export interface MotionConditions {
  desktop: boolean;
  fine: boolean;
}

/**
 * Executa animações GSAP dentro de um `gsap.matchMedia` com escopo no elemento.
 * Só roda quando o usuário NÃO pediu movimento reduzido; tudo é revertido
 * automaticamente na desmontagem ou quando as media queries mudam.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (c: MotionConditions) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    mm.add({ motion: MQ.motion, desktop: MQ.desktop, fine: MQ.fine }, (ctx) => {
      const { motion, desktop, fine } = ctx.conditions as Record<string, boolean>;
      if (!motion) return;
      return setup({ desktop, fine });
    });
    return () => mm.revert();
  }, deps);
}

/** Dá folga vertical às máscaras para não cortar acentos (Á, Ê) e cedilha (Ç). */
export function markMasks(split: SplitText) {
  split.masks.forEach((m) => m.classList.add("split-mask"));
}

/**
 * Revelação de texto por caracteres/palavras/linhas com máscara,
 * disparada quando o elemento entra na viewport.
 */
export function revealText(
  el: Element | null,
  opts: { type?: "chars" | "words" | "lines"; stagger?: number; start?: string; delay?: number; duration?: number } = {},
) {
  if (!el) return;
  const type = opts.type ?? "chars";
  const splitType = type === "chars" ? "chars,words" : type === "words" ? "words" : "lines";
  SplitText.create(el, {
    type: splitType,
    mask: type,
    autoSplit: true,
    onSplit(self) {
      markMasks(self);
      const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
      return gsap.from(targets, {
        yPercent: 110,
        rotate: type === "lines" ? 0 : 6,
        duration: opts.duration ?? (type === "lines" ? 1.1 : 1),
        delay: opts.delay ?? 0,
        stagger: opts.stagger ?? (type === "chars" ? 0.025 : type === "words" ? 0.06 : 0.1),
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: opts.start ?? "top 85%", once: true },
      });
    },
  });
}
