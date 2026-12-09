# Padaria Três Fornadas: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar todo o conteúdo e a arte da Struxent pela marca fictícia Padaria Três Fornadas, mantendo o layout e as animações do Renan.

**Architecture:** Toda a troca de conteúdo passa por `src/config/site.ts`, mais um helper de WhatsApp e um bloco `demo`. As figurinhas são SVG desenhados à mão com os mesmos papéis e caixas de visualização. As fotos vêm do Unsplash, são recortadas com `rembg` e convertidas com `sharp`, ambos fora do projeto.

**Tech Stack:** Vue 3, TypeScript, Vite, Tailwind 4. Ferramentas fora do projeto: Node `sharp` e Python `rembg`.

**Spec:** `docs/superpowers/specs/2026-12-09-padaria-conteudo-proprio-design.md`

## Global Constraints

- Base `8fd20b4` (branch `original-renan`). Branch `feat/padaria-conteudo-proprio`. Sem push na main. PR para a main com assignee `arthurlanz`.
- Texto do site em português correto e completo.
- `grep -rniE "sunday|crumb|struxent|framer" src public index.html` sem resultados. Só `CREDITOS.md` cita o Unsplash.
- Nenhum arquivo de `public/assets/` idêntico ao de `8fd20b4`.
- Imagens em WebP: hero com no máximo 1600 px, produtos com no máximo 800 px, total de `public/` abaixo de 3 MB.
- WhatsApp da vitrine: `5547999518848`. Mensagem demo: "Oi! Vi o modelo de site de padaria e quero um assim para o meu negócio."
- `og:url` `https://padaria-template.pages.dev/`. `public/og.png` com 1200×630.
- `package.json` `name: padaria-template`, sem dependências novas.
- Lighthouse mobile ≥ 90, conferido em 390 px e 1366 px.

## Review Focus

- Sem o bloco `demo`: os links de WhatsApp precisam usar a mensagem de pedido normal, sem a faixa.
- Com `contact.whatsapp` vazio: os CTAs de pedido não podem virar `https://wa.me/?text=`; voltam para `/#ordering-section`.
- Com `contact.maps` ou `contact.instagram` vazios: o `WaveButton` já esconde o botão (`v-if="!href"`). Conferir que nada quebra.
- Newsletter sem `links.newsletter`: o formulário some (hoje mostra "indisponível").
- Recortes ruins: produto sem recorte limpo usa foto emoldurada, conferida visualmente em 390 px.

---

### Task 1: Marca, metadados e infraestrutura

**Files:** `package.json`, `index.html`, `src/main.ts`, `.gitignore`, `public/_redirects`, `public/favicon.svg`, `public/assets/images/logo.svg`

- [ ] `package.json`: `name` vira `padaria-template`.
- [ ] `.gitignore`: tirar `docs/reverse-engineering/`.
- [ ] `public/_redirects`: `/* /index.html 200`.
- [ ] Logo novo em SVG: palavra "Três Fornadas" em letra arredondada e grossa, com três pãezinhos em arco. Cor via `currentColor` se o header usar `mask`/`img`; conferir como o `SiteHeader` renderiza o logo.
- [ ] Favicon `public/favicon.svg`: pãozinho francês sobre círculo azul.
- [ ] `index.html`: título, description, `theme-color`, og:title, og:description, og:image `https://padaria-template.pages.dev/og.png`, og:url, og:type, og:locale `pt_BR`, `twitter:card` `summary_large_image`, favicon.
- [ ] `src/main.ts`: `meta.title` das rotas como "Padaria Três Fornadas | Pães, cucas e café em Joinville", "… | Cardápio" e "… | Nossa padaria". O fallback é `site.brand.name`.
- [ ] `npm run build` passa. Commit `feat: marca Três Fornadas e metadados`.

### Task 2: Config, textos, WhatsApp e faixa demo

**Files:** `src/config/site.ts`, `src/components/DemoBanner.vue` (novo), `src/App.vue`, `src/pages/*.vue`, `src/components/SiteFooter.vue`, `src/components/SharedSections.vue`

**Interfaces:**
- `SiteConfig.demo?: { message: string; whatsappMessage: string }`
- `SiteConfig.contact: { email; phone; whatsapp; instagram; maps; address }`
- `SiteConfig.links.newsletter: string` (vazio esconde o formulário)
- `whatsappLink(text?: string): string` em `site.ts`. Retorna `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(demo?.whatsappMessage ?? text ?? orderMessage)}`. Se `whatsapp` estiver vazio, retorna `/#ordering-section`.

- [ ] Reescrever todos os textos conforme a spec (seção "Textos principais"). Os textos secundários seguem a mesma voz.
- [ ] Produtos: tabela da spec. Usar `price(v)`; pão francês com `${price(19.9)}/kg`. Ids em kebab-case em português (`pao-frances`, `cuca-banana`…). Imagem `image('product-<id>.webp')`.
- [ ] `InteriorHero`: o produto do menu deixa de ser `'tomato-toastie'` e passa a ser `'misto-quente'`.
- [ ] `links.order`, `ordering.cards[1].href` e o botão do FAQ usam `whatsappLink(...)` com mensagens próprias. `WaveButton` recebe `external` nesses links.
- [ ] `DemoBanner.vue`: renderiza `site.demo.message` numa faixa fina no topo, quando `site.demo` existe. Montado em `App.vue`, `MenuPage.vue` e `BakeryPage.vue`, antes do `SiteHeader`. Conferir se o header é `position: fixed`; se for, a faixa entra no fluxo sem sobrepor o header.
- [ ] Footer: some o bloco de newsletter quando `links.newsletter` está vazio. Remover o rótulo `newsletterUnavailable`. Adicionar o endereço e os horários (`footer.hours`).
- [ ] Alt texts das imagens fixas no template (`App.vue:156,179,242`, `BakeryPage.vue:87`) vão para o config ou são reescritos.
- [ ] `npm run build`, mais grep por "Sunday|Crumb" em `src`. Commit `feat: textos, produtos, WhatsApp e faixa demo`.

### Task 3: Figurinhas e ornamentos

**Files:** `public/assets/stickers/*`, `src/assets/product-ribbon-*.svg`, `src/style.css` (só caminhos), `src/config/site.ts` (`decorations`)

- [ ] Redesenhar cada SVG mantendo o `viewBox` original (128×128 nas figurinhas; fitas, botões, borda e scallop com o mesmo tamanho). Estilo: contorno marinho grosso (`#102a56`, 6–7 px), borda branca de adesivo, cores da paleta, mais o laranja-pão `#e7a54b`.
- [ ] Mapa de nomes: `crumb-club` → `selo-clube-fornada`; `sticker-4230726868` → `sonho-sticker`; `croissant-sticker` → `cuca-sticker`; `pretzel-sticker` → `pao-queijo-sticker`; `ticker-cookie` → `pao-frances-sticker`; `bag-sticker`, `rolling-pin-sticker`, `ticker-coffee` e `ticker-butter` mantêm o nome com arte nova; `bread-illustration` → `trigo-illustration`.
- [ ] Fitas: nova curva (onda dupla) com a mesma faixa ocupada nos `viewBox`. Botões: onda com 7 cristas. `hero-edge` e `scallop`: novo recorte de onda.
- [ ] Footer deco (`footer-*.webp`): geradas por `sharp` a partir das figurinhas novas, rasterizadas em PNG→WebP com 400 px.
- [ ] Conferir as figurinhas em 1366 px e 390 px no `npm run dev`. Commit `feat: figurinhas e ornamentos próprios`.

### Task 4: Fotos

**Files:** `public/assets/images/*`, `public/assets/images/CREDITOS.md`, `src/config/site.ts`, `src/style.css:1454`

- [ ] Escolher as fotos no Unsplash (`unsplash.com/napi/search/photos?query=`). Baixar com `?w=1600` (hero) ou `?w=1200`. Registrar ID, autor e URL no `CREDITOS.md`.
- [ ] Recortar com `rembg` o hero, o loaf da página "Nossa padaria" e os produtos. Recorte ruim vira foto emoldurada: classe `product-card--photo` com `object-fit: cover` e `border-radius`, sem fundo.
- [ ] Fundos (`hero-background`, `interior-hero-background`, `product-backdrop`) gerados por nós com `sharp` (azul com grão sutil e tábua de madeira desenhada).
- [ ] Converter com `sharp`: WebP qualidade 78; hero com 1600 px, produtos com 800 px e o resto com 1200 px. Apagar todos os arquivos antigos.
- [ ] `du -sh public` < 3 MB. Commit `feat: fotos do Unsplash e fundos próprios`.

### Task 5: OG, README e verificação

- [ ] `public/og.png` com 1200×630: fundo azul do hero, recorte do produto, logo e frase. Gerado com `sharp` a partir de um SVG composto.
- [ ] README: o que é, como rodar, como adaptar a um cliente (config, fotos, `CREDITOS.md`, apagar o `demo`, número de WhatsApp, OG) e o deploy no Cloudflare Pages.
- [ ] `npm run build` sem erro.
- [ ] Grep da restrição global sem resultados.
- [ ] `git diff --stat 8fd20b4 -- public/assets`, mais a comparação de hashes de cada arquivo restante.
- [ ] Lighthouse mobile ≥ 90 (`npx lighthouse` contra `npm run preview`). Screenshots em 390 px e 1366 px.
- [ ] Commit, push da branch e PR para a main com assignee `arthurlanz`.
