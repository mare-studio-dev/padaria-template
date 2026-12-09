# padaria-template

Modelo de site para padaria e confeitaria. Vue 3 + TypeScript + Vite + Tailwind 4.

Demonstração: Padaria Três Fornadas (fictícia), com faixa de aviso de demonstração.

## Adaptar para um cliente

1. Gere um repositório novo a partir deste modelo (`cliente-<nome>`, privado).
2. Troque o conteúdo em `src/config/site.ts`: marca, cores (`tema`), contato e WhatsApp, fornadas, horários, cardápio, encomendas, sobre e dúvidas.
3. Apague o bloco `demonstracao` do config. Sem ele, os botões de WhatsApp mandam as mensagens do próprio config.
4. Fotos são opcionais: coloque em `public/fotos/` e preencha `foto` no produto ou em `sobre`. Sem foto, aparece um desenho da categoria.
5. Troque `public/og.png` (1200×630), o `index.html` (título, descrição, Open Graph) e o `public/favicon.svg`.

## Comandos

```bash
npm install
npm run dev
npm run build   # checa tipos e gera dist/
```

Deploy: Cloudflare Pages (`npx wrangler pages deploy dist --project-name <projeto>`). O `public/_redirects` faz as rotas do Vue funcionarem.

## Créditos

Layout, textos e ilustrações (selo, saquinho de pão, ícones) feitos por nós. Fontes: Bricolage Grotesque e Instrument Sans (SIL Open Font License, via Fontsource).
