# Team Campos Muay Thai — site

Site institucional da Team Campos Muay Thai (Passa Quatro/MG).

**Stack:** React 19 · Vite · TypeScript · GSAP (ScrollTrigger, SplitText) · Lenis · CSS puro.

## Comandos

```bash
npm install          # instala as dependências
npm run dev          # servidor de desenvolvimento em http://localhost:3000
npm run build        # checagem de tipos + build de produção em /dist
npm run preview      # serve o build de produção localmente
npm run optimize:images  # regenera as imagens WebP em /public/img
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos, contatos, horários, equipamentos | `src/data/content.ts` |
| Mensagens automáticas do WhatsApp | `src/lib/whatsapp.ts` |
| Cores, tipografia, botões | `src/styles/global.css` |
| Seções | `src/components/sections/*` |

### Equipamentos

A seção lista os equipamentos (nome, descrição e tamanhos) sem fotos nem preços: cada item
tem um botão que abre o WhatsApp para consultar disponibilidade e valor. Para incluir,
remover ou editar itens, altere `EQUIPAMENTOS` em `src/data/content.ts`.

### Novas fotos do site

Adicione o original em `public/`, inclua uma linha em `scripts/optimize-images.mjs` e rode
`npm run optimize:images`. Depois registre a foto em `PHOTOS` (`src/data/content.ts`).

## Compras e contato

Não há loja, carrinho, pagamento nem painel administrativo. Todos os botões de consulta,
agendamento e contato abrem o WhatsApp **(35) 9996-8446** com uma mensagem pronta
identificando o equipamento, aula ou assunto.

## Deploy

O build (`/dist`) é um site estático e pode ser publicado em qualquer hospedagem estática
(Vercel, Netlify, Cloudflare Pages, etc.).
