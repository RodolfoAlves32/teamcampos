import { useRef } from "react";
import { gsap, ScrollTrigger, useMotion } from "../../lib/gsap";
import "./Marquee.css";

interface MarqueeProps {
  items: string[];
  /** 1 = esquerda, -1 = direita */
  direction?: 1 | -1;
  speed?: number;
  variant?: "red" | "dark" | "outline";
  className?: string;
}

/**
 * Faixa de texto infinita que acelera e inverte com a velocidade/direção do scroll.
 */
export default function Marquee({ items, direction = 1, speed = 3.2, variant = "dark", className = "" }: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    const setX = gsap.quickSetter(track.current!, "xPercent");
    const setSkew = gsap.quickSetter(track.current!, "skewX", "deg");
    const wrap = gsap.utils.wrap(-50, 0);
    let x = 0;
    let dir = direction;
    let boost = 0;
    let skew = 0;
    let inView = false;

    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (inView = self.isActive),
      onUpdate: (self) => {
        dir = (self.direction * direction) as 1 | -1;
        const v = self.getVelocity();
        boost = gsap.utils.clamp(0, 14, Math.abs(v) / 300);
        skew = gsap.utils.clamp(-8, 8, v / -250);
      },
    });

    const tick = (_t: number, dt: number) => {
      if (!inView) return;
      x -= ((speed + boost) * dir * dt) / 1000;
      setX(wrap(x));
      boost *= 0.93;
      skew *= 0.9;
      setSkew(skew);
    };
    gsap.ticker.add(tick);
    return () => {
      st.kill();
      gsap.ticker.remove(tick);
    };
  });

  const group = (hidden: boolean) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="marquee__item">
          {t}
          <svg className="marquee__star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className={`marquee marquee--${variant} ${className}`}>
      <div ref={track} className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
