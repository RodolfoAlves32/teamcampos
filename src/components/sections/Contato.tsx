import { useRef, useState, type FormEvent } from "react";
import {
  ADDRESS,
  ATENDIMENTO,
  INSTAGRAM_ACADEMIA,
  INSTAGRAM_TREINADOR,
  MAP_EMBED,
  MAP_LINK,
  PHONE_DISPLAY,
  PHOTOS,
} from "../../data/content";
import { gsap, revealText, useMotion } from "../../lib/gsap";
import { WA } from "../../lib/whatsapp";
import { Arrow, Clock, Instagram, Pin, WhatsApp } from "../ui/Icons";
import Img from "../ui/Img";
import Magnetic from "../ui/Magnetic";
import "./Contato.css";

const ASSUNTOS = ["Aula Experimental", "Aulas Particulares (Personal)", "Mensalidades e Planos", "Dúvidas Gerais"];

export default function Contato() {
  const root = useRef<HTMLElement>(null);
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState(ASSUNTOS[0]);
  const [mensagem, setMensagem] = useState("");
  const [sent, setSent] = useState(false);

  const items = [
    { icon: <Pin />, label: "Endereço", value: ADDRESS, href: MAP_LINK },
    { icon: <WhatsApp />, label: "WhatsApp", value: PHONE_DISPLAY, href: WA.geral() },
    { icon: <Instagram />, label: "Instagram do treinador", value: INSTAGRAM_TREINADOR.handle, href: INSTAGRAM_TREINADOR.url },
    { icon: <Instagram />, label: "Instagram da academia", value: INSTAGRAM_ACADEMIA.handle, href: INSTAGRAM_ACADEMIA.url },
    { icon: <Clock />, label: "Atendimento", value: ATENDIMENTO },
  ];

  useMotion(root, ({ desktop }) => {
    const q = gsap.utils.selector(root);
    revealText(q(".ct__title")[0], { type: "chars", stagger: 0.02 });

    gsap
      .timeline({ scrollTrigger: { trigger: q(".ct__list")[0], start: "top 85%", once: true } })
      .from(q(".ct__item"), { "--line": 0, duration: 1.2, stagger: 0.08, ease: "expo.inOut" })
      .from(q(".ct__item > *"), { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.03 }, 0.2);

    gsap.fromTo(
      q(".ct__map"),
      { clipPath: "inset(10% 10% 10% 10% round 40px)" },
      { clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "none", scrollTrigger: { trigger: q(".ct__map")[0], start: "top bottom", end: "top 30%", scrub: true } },
    );

    // faixa do WhatsApp: fundo cresce e o atleta entra em parallax
    const band = q(".ct__band")[0];
    gsap.fromTo(band, { clipPath: "inset(0% 8% 0% 8% round 40px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 28px)",
      ease: "none",
      scrollTrigger: { trigger: band, start: "top bottom", end: "top 40%", scrub: true },
    });
    gsap.fromTo(q(".ct__band-img"), { yPercent: 30, xPercent: desktop ? 10 : 0 }, {
      yPercent: -6,
      xPercent: 0,
      ease: "none",
      scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: true },
    });

    gsap.from(q(".ct__form-wrap > *"), {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
      scrollTrigger: { trigger: q(".ct__form-wrap")[0], start: "top 80%", once: true },
    });
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const url = WA.treinador(nome.trim(), assunto, mensagem.trim());
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.click();
    setSent(true);
  };

  return (
    <section ref={root} id="contato" className="section ct" aria-labelledby="ct-title">
      <div className="container">
        <header className="ct__head">
          <span className="kicker">Visite-nos</span>
          <h2 id="ct-title" className="ct__title display">
            Contato <span className="red">&amp;</span> <br />
            Localização
          </h2>
        </header>

        <div className="ct__grid">
          <ul className="ct__list">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="ct__icon">{it.icon}</span>
                  <span className="ct__label mono">{it.label}</span>
                  <span className="ct__value">{it.value}</span>
                  {it.href && <Arrow className="ct__arrow" />}
                </>
              );
              return (
                <li key={it.label}>
                  {it.href ? (
                    <a className="ct__item" href={it.href} target="_blank" rel="noopener noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div className="ct__item">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="ct__map-wrap">
            <div className="ct__map">
              <iframe
                src={MAP_EMBED}
                title="Mapa — Team Campos Muay Thai"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen={false}
              />
            </div>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ct__map-link mono ulink">
              Abrir no Google Maps ↗
            </a>
          </div>
        </div>

        <div className="ct__band">
          <div className="ct__band-text">
            <span className="ct__band-dot" aria-hidden="true" />
            <h3 className="display">Fale conosco no WhatsApp</h3>
            <p className="mono">Matrículas, horários &amp; personal fight</p>
            <Magnetic>
              <a href={WA.geral()} target="_blank" rel="noopener noreferrer" className="btn ct__band-btn">
                <WhatsApp />
                <span data-magnetic-inner>Conversar agora</span>
                <Arrow />
              </a>
            </Magnetic>
          </div>
          <div className="ct__band-img" aria-hidden="true">
            <Img photo={PHOTOS.gui1} sizes="(min-width: 900px) 40vw, 80vw" alt="" />
          </div>
        </div>

        <div className="ct__form-wrap">
          <div className="ct__form-info">
            <span className="kicker">Fale com o treinador</span>
            <h3 className="ct__form-title display">Agende uma experiência</h3>
            <p>
              Tire suas dúvidas sobre treinos particulares (Personal), horários, mensalidades ou agende sua aula experimental gratuita!
            </p>
            <a href={INSTAGRAM_ACADEMIA.url} target="_blank" rel="noopener noreferrer" className="ct__ig mono">
              <span>
                <Instagram />
              </span>
              {INSTAGRAM_ACADEMIA.handle}
            </a>
          </div>

          <form className="ct__form" onSubmit={submit}>
            <label className="ct__field">
              <span className="mono">Seu nome</span>
              <input type="text" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" autoComplete="name" />
            </label>
            <label className="ct__field">
              <span className="mono">Assunto</span>
              <select value={assunto} onChange={(e) => setAssunto(e.target.value)}>
                {ASSUNTOS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
            <label className="ct__field">
              <span className="mono">Mensagem</span>
              <textarea required rows={4} value={mensagem} onChange={(e) => setMensagem(e.target.value)} placeholder="Escreva sua mensagem..." />
            </label>
            <button type="submit" className="btn btn--red ct__submit">
              <WhatsApp /> Enviar e conversar no WhatsApp
            </button>
            <p className="ct__sent mono" role="status" aria-live="polite">
              {sent ? "Abrindo o WhatsApp com sua mensagem..." : ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
