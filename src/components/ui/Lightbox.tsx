import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Photo } from "../../data/content";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { startScroll, stopScroll } from "../../lib/scroll";
import { Arrow, Close } from "./Icons";
import Img from "./Img";
import "./Lightbox.css";

interface LightboxState {
  photos: Photo[];
  index: number;
}

const Ctx = createContext<(photos: Photo[], index?: number) => void>(() => {});
export const useLightbox = () => useContext(Ctx);

/** Visualizador de fotos em tela cheia, compartilhado por todas as galerias. */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState | null>(null);
  const open = useCallback((photos: Photo[], index = 0) => setState({ photos, index }), []);
  return (
    <Ctx.Provider value={open}>
      {children}
      {state && <Lightbox state={state} setState={setState} />}
    </Ctx.Provider>
  );
}

function Lightbox({ state, setState }: { state: LightboxState; setState: (s: LightboxState | null) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const { photos, index } = state;
  const photo = photos[index];

  const close = useCallback(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return setState(null);
    gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut", onComplete: () => setState(null) });
  }, [setState]);

  const go = useCallback(
    (d: number) => setState({ photos, index: (index + d + photos.length) % photos.length }),
    [photos, index, setState],
  );

  useLayoutEffect(() => {
    lastFocus.current = document.activeElement;
    stopScroll();
    closeBtn.current?.focus();
    if (!prefersReducedMotion()) {
      gsap.fromTo(root.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" });
    }
    return () => {
      startScroll();
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(".lightbox__img img", { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "expo.out" });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  return (
    <div ref={root} className="lightbox" role="dialog" aria-modal="true" aria-label={photo.alt} data-lenis-prevent>
      <button className="lightbox__backdrop" aria-label="Fechar" onClick={close} tabIndex={-1} />
      <figure className="lightbox__fig">
        <div className="lightbox__img">
          <Img photo={photo} sizes="90vw" eager key={photo.name} />
        </div>
        <figcaption className="lightbox__cap">
          <span className="mono">{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          <span>{photo.alt}</span>
        </figcaption>
      </figure>
      <button ref={closeBtn} className="lightbox__close" onClick={close} aria-label="Fechar imagem">
        <Close />
      </button>
      {photos.length > 1 && (
        <div className="lightbox__nav">
          <button onClick={() => go(-1)} aria-label="Imagem anterior">
            <Arrow style={{ transform: "rotate(180deg)" }} />
          </button>
          <button onClick={() => go(1)} aria-label="Próxima imagem">
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
