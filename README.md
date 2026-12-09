# Modelo de site para padaria · Maré Studio

Site de padaria em Vue 3, TypeScript, Vite e Tailwind 4, com três páginas: início, cardápio e "Nossa padaria". A demonstração usa a **Padaria Três Fornadas**, uma padaria fictícia de Joinville (SC).

- Demonstração: https://padaria-template.pages.dev/
- Pedidos e encomendas: todos os botões abrem o WhatsApp com uma mensagem pronta.
- Conteúdo central: todo texto, produto, preço, contato e caminho de imagem fica em `src/config/site.ts`.

## Rodar localmente

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # checa os tipos e gera dist/
```

## Adaptar para um cliente

1. **Apague a faixa de demonstração.** Em `src/config/site.ts`, troque o valor do bloco `const demo: SiteConfig['demo'] = { ... }` por `undefined`, mantendo a anotação de tipo: `const demo: SiteConfig['demo'] = undefined`. A faixa do topo some, e os links de WhatsApp voltam a usar as mensagens de pedido da própria padaria.
2. **Marca.** Ajuste `brandName` e `brand.footerWord` (a palavra gigante do rodapé, que diminui sozinha quando é longa). Troque `public/assets/images/logo.svg` (logo branco, proporção larga) e `public/favicon.svg`.
3. **Contato.** Preencha `contact`: `whatsapp` só com números (`55` + DDD + número), `phone`, `email`, `instagram` (URL completa) e `maps` (link do Google Maps). Campos vazios somem do site. Sem WhatsApp, os botões de pedido levam para a seção de pedidos (`#ordering-section`).
4. **Mensagens do WhatsApp.** Edite `orderMessage` (pedido) e `partyMessage` (encomendas grandes).
5. **Endereço e horários.** Ajuste `visit` (endereço, bairro, horários) e `footer.hours`.
6. **Textos.** Reescreva `hero`, `story`, `bestSellers`, `ordering`, `faq`, `gallery`, `menu` e `bakery` com a voz da padaria. Os títulos do hero precisam ser curtos (até 10 caracteres por palavra) para caber em três linhas.
7. **Produtos.** Cada item em `products` tem `id`, `category` (`bread`, `pastries`, `savory` ou `drinks`), `name`, `price`, `description` e `image`. Use `price(12.9)` para formatar em reais. `bestSellers.products` escolhe os destaques da página inicial, e `menu.heroProduct` define o produto do topo do cardápio.
8. **Fotos.** Substitua os arquivos em `public/assets/images/` mantendo os nomes, ou mude os caminhos no config.
   - Hero e produtos funcionam melhor com PNG ou WebP recortado (fundo transparente) em tela 3:2, por exemplo 800 × 533 px.
   - Sem recorte, marque o produto com `framed: true`, e a foto aparece numa moldura.
   - Use WebP, com no máximo 1600 px no hero e 800 px nos produtos.
   - Atualize `public/assets/images/CREDITOS.md` com a origem das fotos novas.
9. **Cores.** A paleta fica em `site.theme`. O fundo azul do hero (`hero-background.webp`) acompanha a cor `blue`.
10. **Open Graph.** Troque `public/og.png` (1200 × 630) e as tags `og:*` e `twitter:*` do `index.html` (título, descrição e URL do domínio do cliente). Ajuste também os títulos das rotas em `src/main.ts`.
11. **Newsletter, política e termos.** Ficam escondidos enquanto `links.newsletter`, `links.privacy` e `links.terms` estiverem vazios.

## Publicar no Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist --project-name <nome-do-projeto>
```

O arquivo `public/_redirects` faz as rotas `/cardapio` e `/nossa-padaria` funcionarem ao recarregar a página (`/* /index.html 200`) e redireciona os endereços antigos `/menu` e `/our-bakery` com 301. O router também redireciona os dois, para o caso de o site rodar fora do Cloudflare Pages.

## Créditos

- Código base (componentes e animações): Renan de Lima Pereira, Maré Studio.
- Fontes Inter e Lilita One, sob a licença SIL Open Font License.
- Fotos do Unsplash: veja `public/assets/images/CREDITOS.md`. Logo, figurinhas e ilustrações foram feitos para este projeto.
