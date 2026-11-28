import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp";
import Footer from "./components/layout/Footer";
import Loader from "./components/layout/Loader";
import Navbar from "./components/layout/Navbar";
import Equipamentos from "./components/sections/Equipamentos";
import Contato from "./components/sections/Contato";
import Equipe from "./components/sections/Equipe";
import Experiencia from "./components/sections/Experiencia";
import Hero from "./components/sections/Hero";
import Horarios from "./components/sections/Horarios";
import Manifesto from "./components/sections/Manifesto";
import Seminarios from "./components/sections/Seminarios";
import Trajetoria from "./components/sections/Trajetoria";
import Treinador from "./components/sections/Treinador";
import Cursor from "./components/ui/Cursor";
import { LightboxProvider } from "./components/ui/Lightbox";
import Marquee from "./components/ui/Marquee";
import { ScrollTrigger } from "./lib/gsap";
import { destroySmoothScroll, initSmoothScroll, scrollToTarget, startScroll, stopScroll } from "./lib/scroll";

export default function App() {
  const [ready, setReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);

  // Lenis + trava de rolagem enquanto o loader está na tela
  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    initSmoothScroll();
    stopScroll();
    return () => destroySmoothScroll();
  }, []);

  const onLoaderDone = useCallback(() => {
    setReady(true);
    setLoaderGone(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    startScroll();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // links com âncora (ex.: /#contato)
    const hash = window.location.hash.slice(1);
    if (hash) setTimeout(() => scrollToTarget(hash), 200);

    // recalcula após imagens tardias carregarem
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, [ready]);

  return (
    <LightboxProvider>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      {!loaderGone && <Loader onDone={onLoaderDone} />}
      <Cursor />
      <Navbar ready={ready} />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <Treinador />
        <Trajetoria />
        <Experiencia />
        <Marquee variant="outline" direction={-1} items={["Tradição", "Disciplina", "Força", "Arte", "Respeito"]} />
        <Seminarios />
        <Horarios />
        <Equipamentos />
        <Equipe />
        <Contato />
      </main>
      <Footer />
      <FloatingWhatsApp ready={ready} />
      <div className="grain" aria-hidden="true" />
    </LightboxProvider>
  );
}
