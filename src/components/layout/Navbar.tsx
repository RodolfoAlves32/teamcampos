import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { INSTAGRAM_ACADEMIA, NAV_LINKS, PHONE_DISPLAY } from "../../data/content";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";
import { scrollToTarget, startScroll, stopScroll } from "../../lib/scroll";
import { WA } from "../../lib/whatsapp";
import { Instagram, WhatsApp } from "../ui/Icons";
import Magnetic from "../ui/Magnetic";
import Roll from "../ui/Roll";
import "./Navbar.css";
import { asset } from "../../lib/asset";

export default function Navbar({ ready }: { ready: boolean }) {
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Ocultar ao descer / mostrar ao subir, barra de progresso e seção ativa
  useLayoutEffect(() => {
    if (!ready) return;
    const triggers: ScrollTrigger[] = [];
    const show = gsap.quickTo(nav.current!, "yPercent", { duration: 0.6, ease: "expo.out" });

    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setScrolled(y > 60);
          if (!prefersReducedMotion()) show(self.direction === 1 && y > 400 ? -120 : 0);
          if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
        },
      }),
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && setActive(id),
        }),
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, [ready]);

  // Menu mobile em tela cheia
  const firstRun = useRef(true);
  useLayoutEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (open) {
      stopScroll();
      document.documentElement.classList.add("menu-open");
      if (prefersReducedMotion()) {
        gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)", visibility: "visible" });
        return;
      }
      const tl = gsap.timeline();
      tl.set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(el.querySelectorAll(".menu__link span"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.35")
        .fromTo(el.querySelectorAll(".menu__foot > *"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6 }, "-=0.6");
      return () => {
        tl.kill();
      };
    } else {
      document.documentElement.classList.remove("menu-open");
      startScroll();
      if (prefersReducedMotion()) {
        gsap.set(el, { visibility: "hidden" });
        return;
      }
      gsap.to(el, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.7,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { visibility: "hidden" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    // espera o menu fechar e o scroll ser liberado
    setTimeout(() => scrollToTarget(id, 0), wasOpen ? 450 : 0);
  };

  return (
    <>
      <header ref={nav} className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="nav__progress" ref={progress} />
        <div className="nav__inner">
          <a href="#inicio" className="nav__brand" onClick={(e) => go(e, "inicio")} aria-label="Team Campos — início">
            <img src={asset("/img/logo-96.webp")} width={96} height={118} alt="" className="nav__crest" />
            <span className="nav__word display">Team Campos</span>
            <span className="nav__tag mono">Muay Thai</span>
          </a>

          <nav className="nav__links" aria-label="Principal">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                className={`nav__link ${active === l.id ? "is-active" : ""}`}
                aria-current={active === l.id ? "true" : undefined}
              >
                <span className="visually-hidden">{l.label}</span>
                <Roll text={l.label} />
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <Magnetic strength={0.3} className="nav__cta-wrap">
              <a href={WA.geral()} target="_blank" rel="noopener noreferrer" className="btn btn--red nav__cta">
                <WhatsApp />
                <span data-magnetic-inner>Fale conosco</span>
              </a>
            </Magnetic>
            <button
              className="nav__burger"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="menu" ref={menu} className="menu" aria-hidden={!open} data-lenis-prevent>
        <nav className="menu__links" aria-label="Menu">
          {NAV_LINKS.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="menu__link display" tabIndex={open ? 0 : -1}>
              <span>
                <small className="mono">{String(i + 1).padStart(2, "0")}</small>
                {l.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={WA.geral()} target="_blank" rel="noopener noreferrer" className="btn btn--wa" tabIndex={open ? 0 : -1}>
            <WhatsApp /> WhatsApp {PHONE_DISPLAY}
          </a>
          <div className="menu__meta mono">
            <a href={INSTAGRAM_ACADEMIA.url} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              <Instagram /> {INSTAGRAM_ACADEMIA.handle}
            </a>
            <span>Passa Quatro / MG</span>
          </div>
        </div>
      </div>
    </>
  );
}
