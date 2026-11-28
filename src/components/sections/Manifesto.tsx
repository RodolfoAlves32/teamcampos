import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useMotion } from "../../lib/gsap";
import Marquee from "../ui/Marquee";
import "./Manifesto.css";
import { asset } from "../../lib/asset";

/**
 * Word Scroll: o manifesto da academia é "aceso" palavra por palavra
 * enquanto a seção fica fixa na tela.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, ({ desktop }) => {
    const text = root.current!.querySelector(".manifesto__text")!;
    const end = desktop ? "+=160%" : "+=120%";
    ScrollTrigger.create({ trigger: ".manifesto__pin", start: "top top", end, pin: true });
    SplitText.create(text, {
      type: "words",
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.words,
          { opacity: 0.1 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: ".manifesto__pin",
              start: "top top",
              end,
              scrub: 0.6,
            },
          },
        );
      },
    });

    gsap.from(".manifesto__crest", {
      rotate: -25,
      scale: 0.7,
      opacity: 0,
      scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 10%", scrub: 1 },
    });
  });

  return (
    <section ref={root} className="manifesto" aria-labelledby="manifesto-title">
      <Marquee
        variant="red"
        items={["Muay Thai", "Tradição e respeito", "Máximo rendimento", "Evolução constante", "Passa Quatro / MG"]}
      />
      <div className="manifesto__pin">
        <div className="container manifesto__inner">
          <div className="manifesto__head">
            <img src={asset("/img/logo-256.webp")} width={256} height={315} alt="" className="manifesto__crest" loading="lazy" />
            <span id="manifesto-title" className="kicker">Team Campos</span>
          </div>
          <p className="manifesto__text">
            Centro de treinamento especializado em <em>Muay Thai tradicional</em>. Foco em <em>disciplina</em>,
            condicionamento de alto rendimento e <em>autodefesa</em> sob a liderança do treinador{" "}
            <em>Guilherme Campos</em>.
          </p>
        </div>
      </div>
    </section>
  );
}
