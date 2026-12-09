# Fotos, molduras e rotas em português: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar as molduras por recortes (com prato) onde der, harmonizar as molduras que sobrarem, deixar as rotas em português com 404 própria e fechar o `pnpm-lock.yaml` solto.

**Architecture:** Tudo continua em `src/config/site.ts` (produtos, ordem do carrossel, links, textos da 404). O recorte é feito fora do projeto com `rembg` (Python, offline, scratchpad do job) e só o `.webp` final entra em `public/assets/images`. As rotas antigas redirecionam no router e em `public/_redirects`.

**Tech Stack:** Vue 3, vue-router 4, TypeScript, Vite, Tailwind 4. Ferramentas fora do projeto: `rembg` (já instalado no Python 3.14), Node `sharp`, `npx lighthouse`.

**Spec:** não há documento. A spec é o pedido do usuário nesta sessão (7 itens), resumido em "Global Constraints". Base anterior: `docs/superpowers/specs/2026-12-09-padaria-conteudo-proprio-design.md`.

## Global Constraints

- Branch `fix/fotos-e-rotas`, saindo da `main`. Commits pequenos. PR para a `main` com assignee `arthurlanz`. **Sem deploy.** Mostrar o resultado da verificação ao usuário **antes** de abrir o PR.
- Texto do site sempre em português correto e completo (acentos, pontuação, sem frases cortadas).
- Visual guiado por `frontend-design:frontend-design`. Layout do Renan intacto: só mexer no que o pedido cita.
- Recortes das cucas (banana e uva), do bolo de fubá e do misto **mantêm o prato**, como já está no sonho e no quibe.
- Moldura só onde o recorte não resolve: suco (vidro) e talvez o pão francês.
- Molduras que ficarem: mesma inclinação e sombra parecida com a dos recortes, cerca de 10% menores, e nunca duas lado a lado (carrossel e cardápio).
- Carrossel "Os que somem primeiro" começa com um recorte (coxinha ou pão de queijo).
- Rotas: `/menu` → `/cardapio`, `/our-bakery` → `/nossa-padaria`, com redirecionamento das antigas. Todos os links atualizados. 404 com a cara do site e botão para a home.
- `pnpm-lock.yaml`: commitar só se for o lock certo do projeto; senão, apagar.
- Fotos novas: crédito (ID, autor, URL) em `public/assets/images/CREDITOS.md`. Imagens em WebP qualidade 78, produto com 800 px; `du -sh public` < 3 MB.
- Verificação: `pnpm build` e `pnpm typecheck` (equivale a `vue-tsc --noEmit`), Lighthouse mobile ≥ 90 e screenshots em 390 e 1366 px das 3 páginas.

## Review Focus

- Acesso direto a `/menu` e `/our-bakery` (recarregando a página, não só clicando): vai para a rota nova sem tela em branco. Teste: `curl -sI` no preview acha o redirect 301 do `_redirects`; no `vite dev`, o router redireciona.
- Rota inexistente com barra final ou hash (`/cardapio/`, `/xyz#a`): cai na 404, e `/cardapio/` ainda abre o cardápio.
- Título da aba na 404 e nas rotas novas: nunca "undefined" nem o texto antigo.
- Recorte que perdeu parte do prato ou deixou borda de fundo: não entra; o produto fica emoldurado e a decisão é registrada.
- Moldura vizinha de moldura quando a categoria do cardápio está filtrada ou quando o carrossel dá a volta (último → primeiro).

---

### Task 1: Rotas em português, redirecionamentos e links

**Files:**
- Modify: `src/main.ts:26-29`, `src/config/site.ts:111-112`, `public/_redirects`, `README.md:42`

**Interfaces:**
- Produces: `site.links.menu === '/cardapio'` e `site.links.bakery === '/nossa-padaria'`. Os componentes já leem esses dois campos, então não ganham links fixos.

- [ ] **Step 1:** Em `src/main.ts`, trocar os `path` para `/cardapio` e `/nossa-padaria` e adicionar `{ path: '/menu', redirect: '/cardapio' }` e `{ path: '/our-bakery', redirect: '/nossa-padaria' }`, preservando `hash` e `query` (`redirect: to => ({ path: '/cardapio', hash: to.hash, query: to.query })`).
- [ ] **Step 2:** Em `src/config/site.ts`, `links.menu: '/cardapio'` e `links.bakery: '/nossa-padaria'`. Rodar `grep -rn "/menu\|our-bakery" src index.html README.md public`: só pode sobrar o redirect e o README.
- [ ] **Step 3:** `public/_redirects` fica com `/menu /cardapio 301`, `/our-bakery /nossa-padaria 301` e a linha final `/* /index.html 200`. Atualizar a frase do `README.md:42` com as rotas novas e a explicação dos redirecionamentos.
- [ ] **Step 4:** Verificar. `pnpm build` passa. Com `pnpm dev`, `/menu` termina em `/cardapio` e `/our-bakery#x` termina em `/nossa-padaria#x`. O clique no header, no rodapé e nos botões da home leva às rotas novas.
- [ ] **Step 5:** Commit `feat: rotas em português com redirecionamento das antigas`.

### Task 2: Página 404

**Files:**
- Create: `src/pages/NotFoundPage.vue`
- Modify: `src/main.ts` (rota curinga), `src/config/site.ts` (tipo `SiteConfig` e bloco `notFound`), `src/pages.css` (estilo, se faltar)

**Interfaces:**
- Consumes: `SiteHeader`, `SiteFooter`, `WaveButton` (props `href`, `tone`), `themeStyle`, `site.links.home`.
- Produces: `site.notFound: { title: string[]; description: string; button: string; imageAlt: string }`. Rota `{ path: '/:pathMatch(.*)*', component: NotFoundPage, meta: { title: 'Padaria Três Fornadas | Página não encontrada' } }`, por último na lista.

- [ ] **Step 1:** Em `site.ts`, adicionar `notFound` com textos em português completo, por exemplo título `['Essa fornada', 'não existe.']`, descrição "O endereço que você abriu não está na nossa vitrine. Volte para o início e escolha um pão fresquinho." e botão "Voltar para o início".
- [ ] **Step 2:** `NotFoundPage.vue` usa o mesmo esqueleto de `BakeryPage.vue` (fundo azul do `InteriorHero`, um adesivo próprio, título grande, `WaveButton` para `site.links.home`, rodapé normal). Seguir o visual de `frontend-design:frontend-design`: nada de caixa genérica de erro.
- [ ] **Step 3:** Registrar a rota curinga como última. Confirmar que `/xyz`, `/cardapio/abc` e `/our-bakery/x` abrem a 404 e que o botão leva a `/`. Conferir 390 e 1366 px.
- [ ] **Step 4:** `pnpm build` passa. Commit `feat: página 404 com a cara do site`.

### Task 3: Recorte com prato (cucas, bolo de fubá, misto)

**Files:**
- Modify: `public/assets/images/product-cuca-banana.webp`, `product-cuca-uva.webp`, `product-bolo-fuba.webp`, `product-misto-quente.webp`, `src/config/site.ts` (remover `framed: true` só dos que passarem), `public/assets/images/CREDITOS.md` (coluna "Tratamento")
- Fora do repo: scratchpad `$CLAUDE_JOB_DIR/tmp/recorte/` com as originais e o script `cut.py`.

**Interfaces:**
- Produces: WebP com canal alfa, 800 px de largura, contornando produto **e prato**, no mesmo enquadramento do sonho e do quibe.

- [ ] **Step 1:** Baixar as originais pelo ID do `CREDITOS.md` (`KY7QgARIEXU`, `tWgCeZA6jUE`, `2RHpEtc42Hs`, `PDdE0qWG0yQ`) com `?w=1600`, para o scratchpad. Cada pasta de trabalho fica fora do repo.
- [ ] **Step 2:** Script `cut.py` com `rembg.remove(img, session=new_session("isnet-general-use"), alpha_matting=True)`. Se o prato sair junto da máscara, ótimo. Se o modelo comer o prato, juntar a máscara do `rembg` com o prato (elipse achada por limiar de cor/GrabCut) antes de aplicar o alfa. Cortar no bounding box e salvar em 800 px de largura.
- [ ] **Step 3:** Olhar cada recorte sobre o azul do card (`product-backdrop.webp`) e sobre branco: sem franja clara, sem prato cortado, sem buraco. Aprovado vira WebP qualidade 78 em `public/assets/images`. Reprovado continua emoldurado, com o motivo anotado no commit.
- [ ] **Step 4:** Remover `framed: true` de cada produto aprovado em `site.ts`. Atualizar o `CREDITOS.md` ("moldura" vira "recorte com prato").
- [ ] **Step 5:** `pnpm build` passa; conferir os cards no `pnpm dev` (home e cardápio). Um commit por produto: `fix: recorte com prato da cuca de banana`, e assim por diante.

### Task 4: Suco com fundo claro

**Files:**
- Modify: `public/assets/images/product-suco-laranja.webp`, `public/assets/images/CREDITOS.md`

- [ ] **Step 1:** Buscar no Unsplash (`unsplash.com/napi/search/photos?query=orange+juice+glass+white+background`) uma foto de copo de suco de laranja com fundo claro e uniforme, sem mãos nem texto. Anotar ID, autor e URL.
- [ ] **Step 2:** Baixar com `?w=1200`, cortar no enquadramento do card e converter para WebP 800 px, qualidade 78. Se o fundo for realmente liso, o `rembg` pode recortar o copo; se o vidro perder a transparência, manter a moldura.
- [ ] **Step 3:** Atualizar `CREDITOS.md` (troca a linha do `kkrXVKK-jhg`) e `du -sh public` < 3 MB.
- [ ] **Step 4:** Commit `fix: foto do suco de laranja com fundo claro`.

### Task 5: Molduras harmonizadas e ordem sem vizinhos emoldurados

**Files:**
- Modify: `src/style.css:2976-2984` (bloco `.product-card--framed`), `src/config/site.ts` (`bestSellers.products`, `menu.products`)

**Interfaces:**
- Consumes: `product.framed` (só deve sobrar no suco e, se o recorte não resolver, no pão francês).
- Produces: regra de ordem — nenhum item com `framed` ao lado de outro com `framed`, nos dois arrays, inclusive na volta do carrossel.

- [ ] **Step 1:** Conferir no `pnpm dev` a inclinação e a sombra reais dos recortes (`.product-card__shadow`) e copiar o mesmo ângulo e a mesma elipse para a moldura. Hoje a moldura tem `rotate(-3deg)`, borda creme e `box-shadow`, e esconde a sombra dos recortes. Registrar o ângulo achado.
- [ ] **Step 2:** Em `.product-card--framed`, aplicar a inclinação igual à dos recortes, mostrar a elipse de `.product-card__shadow` (tirar o `display:none`) e reduzir a imagem a cerca de 90% (`width:90%` ou `scale:.9`, centralizada). Manter a moldura creme.
- [ ] **Step 3:** `bestSellers.products` passa a `[coxinha, paoFrances, cucaBanana, sonho, paoQueijo, cappuccino]` (começa com recorte; só o pão francês fica emoldurado, e o vizinho dele são recortes). Em `menu.products`, conferir a ordem: com só `paoFrances` e `suco` emoldurados, nenhum vira vizinho, mas rodar a verificação do Step 4 mesmo assim.
- [ ] **Step 4:** Verificar a regra com `node --experimental-strip-types -e` sobre um extrato do array, ou por inspeção das listas impressas: para cada array, `framed[i] && framed[i+1]` nunca é verdadeiro, e `framed[last] && framed[0]` também não. O resultado impresso entra no relatório.
- [ ] **Step 5:** Screenshots do carrossel e do cardápio em 390 e 1366 px. Commit `fix: molduras alinhadas aos recortes e ordem sem vizinhos emoldurados`.

### Task 6: `pnpm-lock.yaml`

**Files:**
- Delete ou Create: `pnpm-lock.yaml`

- [ ] **Step 1:** O projeto tem `package-lock.json` e `package.json` sem campo `packageManager`. Se o usuário usa `pnpm` (o pedido manda `pnpm build`), o `pnpm-lock.yaml` é o lock do uso real; confirmar com `pnpm install --frozen-lockfile --lockfile-only` que ele bate com o `package.json`.
- [ ] **Step 2:** Se bater, commitar `pnpm-lock.yaml`, e apagar o `package-lock.json` para não haver dois locks. Se não bater, regenerar com `pnpm install --lockfile-only` e rever a diferença. O README passa a citar `pnpm`.
- [ ] **Step 3:** `pnpm install --frozen-lockfile && pnpm build` passa. Commit `chore: pnpm-lock.yaml como lock do projeto`.

### Task 7: Verificação e relatório (sem PR ainda)

- [ ] **Step 1:** `pnpm typecheck` e `pnpm build` sem erro; `grep -rn "/menu\|our-bakery" src index.html` sem resultados além dos redirects.
- [ ] **Step 2:** `pnpm preview` e `npx lighthouse http://127.0.0.1:4173/{,cardapio,nossa-padaria} --form-factor=mobile --only-categories=performance,accessibility,seo --output=json`. Meta: performance ≥ 90 nas 3 páginas.
- [ ] **Step 3:** Screenshots em 390 e 1366 px de `/`, `/cardapio`, `/nossa-padaria` e da 404 (Claude in Chrome ou `capture_web_screenshot`).
- [ ] **Step 4:** Mostrar ao usuário as notas do Lighthouse, os screenshots e a lista dos produtos que seguem emoldurados, e **esperar a aprovação**. Só depois: `git push -u origin fix/fotos-e-rotas` e `gh pr create --assignee arthurlanz --base main`.
