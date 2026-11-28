import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, MQ } from "../../lib/gsap";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Envolve um botão/link e o atrai suavemente em direção ao cursor.
 * O conteúdo interno (.magnetic__inner) se move um pouco mais, criando profundidade.
 * Desativado em telas touch e com prefers-reduced-motion.
 */
export default function Magnetic({ children, strength = 0.35, className = "" }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MQ.fine} and ${MQ.motion}`, () => {
      const target = el.firstElementChild as HTMLElement | null;
      if (!target) return;
      const xTo = gsap.quickTo(target, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(target, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const inner = target.querySelector<HTMLElement>("[data-magnetic-inner]");
      const ixTo = inner ? gsap.quickTo(inner, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" }) : null;
      const iyTo = inner ? gsap.quickTo(inner, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" }) : null;

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        ixTo?.(dx * strength * 0.45);
        iyTo?.(dy * strength * 0.45);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
        ixTo?.(0);
        iyTo?.(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, [strength]);

  return (
    <span ref={ref} className={`magnetic ${className}`}>
      {children}
    </span>
  );
}
