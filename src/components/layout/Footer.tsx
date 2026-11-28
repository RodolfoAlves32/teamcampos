import { useRef, type MouseEvent } from "react";
import { ADDRESS, INSTAGRAM_ACADEMIA, INSTAGRAM_TREINADOR, MAP_LINK, NAV_LINKS, PHONE_DISPLAY, SLOGAN } from "../../data/content";
import { gsap, useMotion } from "../../lib/gsap";
import { scrollToTarget } from "../../lib/scroll";
import { WA } from "../../lib/whatsapp";
import { ArrowUp, Instagram, WhatsApp } from "../ui/Icons";
import Magnetic from "../ui/Magnetic";
import "./Footer.css";
import { asset } from "../../lib/asset";

const BIG = "TEAM CAMPOS";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    // Conteúdo surge "por baixo" da última seção
    gsap.from(".footer__inner", {
      yPercent: -35,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
    });
    // Letras gigantes sobem em sequência controlada pelo scroll
    gsap.from(".footer__big-char", {
      yPercent: 100,
      ease: "power3.out",
      stagger: 0.04,
      scrollTrigger: { trigger: ".footer__big", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
    });
  });

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <footer id="rodape" ref={root} className="footer">
      <div className="footer__inner">
        <div className="container footer__grid">
          <div className="footer__brand">
            <img src={asset("/img/logo-256.webp")} width={256} height={315} alt="Brasão Team Campos" className="footer__crest" loading="lazy" />
            <p>{SLOGAN}</p>
            <div className="footer__social">
              <a href={INSTAGRAM_ACADEMIA.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${INSTAGRAM_ACADEMIA.handle}`}>
                <Instagram />
              </a>
              <a href={WA.geral()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsApp />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__title mono">Navegação</h3>
            <ul className="footer__list">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="ulink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__title mono">Redes</h3>
            <ul className="footer__list">
              <li>
                <a href={INSTAGRAM_ACADEMIA.url} target="_blank" rel="noopener noreferrer" className="ulink">
                  {INSTAGRAM_ACADEMIA.handle}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_TREINADOR.url} target="_blank" rel="noopener noreferrer" className="ulink">
                  {INSTAGRAM_TREINADOR.handle}
                </a>
              </li>
              <li>
                <a href={WA.geral()} target="_blank" rel="noopener noreferrer" className="ulink">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__title mono">Localização</h3>
            <ul className="footer__list">
              <li>
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ulink">
                  {ADDRESS}
                </a>
              </li>
              <li>
                <a href={WA.geral()} target="_blank" rel="noopener noreferrer" className="ulink footer__phone">
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__big display" aria-hidden="true">
          {BIG.split("").map((c, i) => (
            <span key={i} className="footer__big-mask">
              <span className="footer__big-char">{c === " " ? " " : c}</span>
            </span>
          ))}
        </div>

        <div className="container footer__bottom mono">
          <p>© 2025 Team Campos Muay Thai — Todos os direitos reservados.</p>
          <Magnetic strength={0.4}>
            <button className="footer__top" onClick={() => scrollToTarget(0)} aria-label="Voltar ao topo">
              <span data-magnetic-inner>
                <ArrowUp />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
