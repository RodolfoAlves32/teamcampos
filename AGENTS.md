# Team Campos — notas para agentes

Site institucional/vitrine em **React 19 + Vite + TypeScript**, animado com **GSAP (ScrollTrigger, SplitText)** e **Lenis**. Não há backend: consultas e contato acontecem pelo WhatsApp.

- Conteúdo (textos, horários, equipamentos, contatos): `src/data/content.ts`
- Links/mensagens do WhatsApp: `src/lib/whatsapp.ts`
- Animações: use o hook `useMotion` de `src/lib/gsap.ts` — ele roda dentro de `gsap.matchMedia`, respeita `prefers-reduced-motion` e reverte tudo na desmontagem. O conteúdo deve ser visível sem JS/animação (anime com `from`, nunca esconda via CSS).
- Não coloque `transition: transform` em elementos que o GSAP anima; use as propriedades `translate`/`rotate`/`scale` no hover.
- Imagens: originais em `/public`; versões WebP em `/public/img` geradas por `npm run optimize:images`.
