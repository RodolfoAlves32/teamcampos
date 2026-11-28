import { useLayoutEffect, useRef } from "react";
import { gsap, MQ } from "../../lib/gsap";
import "./Cursor.css";

/**
 * Cursor customizado (apenas desktop com mouse).
 * Elementos com [data-cursor="Texto"] expandem o anel e mostram o rótulo.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.fine} and ${MQ.motion}`, () => {
      document.documentElement.classList.add("has-cursor");
      const d = dot.current!;
      const r = ring.current!;
      gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
      const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
      const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
      const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
      const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });
      let visible = false;
      let current: Element | null = null;

      const move = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.set([d, r], { x: e.clientX, y: e.clientY });
          gsap.to([d, r], { opacity: 1, duration: 0.3 });
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);

        const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role='button'], input, select, textarea, label");
        if (t === current) return;
        current = t ?? null;
        const text = t?.getAttribute("data-cursor");
        if (t && text) {
          label.current!.textContent = text;
          r.classList.add("is-label");
          r.classList.remove("is-hover");
          d.classList.add("is-hidden");
        } else if (t) {
          r.classList.add("is-hover");
          r.classList.remove("is-label");
          d.classList.remove("is-hidden");
        } else {
          r.classList.remove("is-hover", "is-label");
          d.classList.remove("is-hidden");
        }
      };
      const leave = () => {
        visible = false;
        gsap.to([d, r], { opacity: 0, duration: 0.3 });
      };
      const down = () => r.classList.add("is-down");
      const up = () => r.classList.remove("is-down");

      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      return () => {
        document.documentElement.classList.remove("has-cursor");
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
        window.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor__ring">
        <span ref={label} className="cursor__label" />
      </div>
      <div ref={dot} className="cursor__dot" />
    </div>
  );
}
