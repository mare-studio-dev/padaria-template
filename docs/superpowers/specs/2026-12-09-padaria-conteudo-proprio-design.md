# Padaria Três Fornadas: conteúdo próprio sobre o layout do Renan

## Intenção

O template do Maré Studio (base `8fd20b4`, branch `original-renan`) reproduz o template de Framer "Sunday Crumb", da Struxent. Queremos manter o layout, as animações, os componentes e a qualidade visual do Renan, e trocar tudo o que é conteúdo ou arte de terceiros por material nosso ou de licença livre. O resultado vira o template público `padaria-template` e a demonstração da vitrine.

## Objetivos

- Marca fictícia **Padaria Três Fornadas**, padaria de bairro de Joinville (SC), com logo, selo e figurinhas próprias.
- Todo texto do `src/config/site.ts` reescrito com voz própria. Nenhuma frase traduzida do original.
- Produtos brasileiros com preços realistas em reais.
- Todas as imagens trocadas por fotos do Unsplash (com crédito em `public/assets/images/CREDITOS.md`) ou por desenhos nossos, em WebP, total bem abaixo de 3 MB.
- WhatsApp em todos os CTAs de pedido, faixa de demonstração opcional, contato fictício, Open Graph, favicon, `_redirects` do Cloudflare Pages e README de adaptação.

## Não objetivos

- Mudar layout, animações, composables, Lenis ou a estrutura de componentes.
- Deploy, marcar o repositório como template ou mexer no PR #1 e na sua branch.

## Antiobjetivos

- Qualquer resto da Struxent: nome, frase, arte, foto ou arquivo com hash igual ao de `8fd20b4`.
- Recorte malfeito no hero ou nos produtos.
- Texto do site em português quebrado ou abreviado.

## Abordagens para os recortes (hero e produtos)

1. **`rembg` local** sobre fotos do Unsplash com fundo liso; o que não recortar bem vira foto emoldurada. Mantém o visual do Renan e roda offline. **Escolhida pelo Arthur.**
2. Tudo emoldurado: sem risco, mas muda o visual.
3. Runway: borda melhor, mas envia as fotos a um serviço externo e gasta créditos.

## Decisões

- **Paleta:** mantém azul `#0944ba`, creme, marinho, lima e azul-claro. O fundo do hero passa a ser gerado por nós (azul liso com textura leve), e o produto recortado vai por cima.
- **Ferramentas de imagem:** `sharp` e `rembg` instalados fora do projeto (scratchpad); o `package.json` não ganha dependências.
- **Ids de categoria:** `bread`, `pastries`, `savory` e `drinks`, mais `all` no filtro. Os mais vendidos usam os mesmos ids.
- **Endereço fictício:** Rua do Trigo, 300, Bom Retiro, Joinville (SC). Instagram `@tresfornadas`. WhatsApp e telefone da vitrine: 5547999518848.
- **Horários:** segunda a sexta, das 6h às 20h; sábado, das 6h às 18h; domingo, das 7h às 12h. Fornadas de pão francês às 6h, 11h e 16h.
- **Newsletter, política e termos:** ficam escondidos quando o link está vazio.

## Textos principais (propostos)

- Hero: "Três fornadas," / "todo santo dia." Descrição: "Pão francês saindo às 6h, às 11h e às 16h, cuca de receita de família e café passado na hora, aqui no Bom Retiro."
- História: "O pão sai quente." / "A conversa também." Fala do balcão de bairro, de quem chega cedo e da cuca de sábado.
- Mais vendidos: "O que some primeiro do balcão".
- Como pedir: "Do balcão para a sua mesa". Cartões "Passe no balcão." e "Encomende pelo WhatsApp." (48 horas de antecedência para festas).
- Visita: "Entra, que tá quentinho."
- Dúvidas: "Perguntas de balcão."
- Galeria: "Do forno para o feed."
- Cardápio: "O que tem" / "no balcão hoje."
- Nossa padaria: "Pão de bairro." / "Gente conhecida."; processo "Fermento, forno" / "e madrugada."; visita "Passe amanhã cedo." / "A primeira fornada sai às 6h."
- Rodapé: palavra gigante "FORNADAS"; crédito "© 2026 Padaria Três Fornadas · Modelo Maré Studio".
- Selo (substitui o "Crumb Club"): "Clube da Fornada", com três pães em arco.

## Produtos

| Categoria | Produto | Preço |
|---|---|---|
| Pães | Pão francês | R$ 19,90/kg |
| Pães | Pão de milho | R$ 13,90 |
| Pães | Pão caseiro | R$ 15,90 |
| Pães | Pão integral com sementes | R$ 17,90 |
| Doces | Cuca de banana | R$ 32,00 |
| Doces | Cuca de uva | R$ 34,00 |
| Doces | Sonho de creme | R$ 7,50 |
| Doces | Bolo de fubá | R$ 28,00 |
| Doces | Rosca de coco | R$ 22,00 |
| Salgados | Pão de queijo (6 unidades) | R$ 12,00 |
| Salgados | Coxinha de frango | R$ 8,50 |
| Salgados | Esfiha de carne | R$ 7,50 |
| Salgados | Misto quente na chapa | R$ 12,90 |
| Bebidas | Café passado | R$ 5,00 |
| Bebidas | Cappuccino | R$ 9,00 |
| Bebidas | Suco de laranja | R$ 10,00 |

Mais vendidos: pão francês, cuca de banana, coxinha, sonho, pão de queijo e cappuccino. A lista final depende das fotos que o Unsplash tiver; trocas pontuais ficam a critério do builder, sempre com produto brasileiro e preço realista.

## Figurinhas (traçado novo, estilo adesivo de contorno grosso)

Selo "Clube da Fornada", sacola de pão, pão de forma, xícara de café, cuca, rolo de massa, sonho, pão de queijo, manteiga, ilustração de fundo da galeria, cinco ícones do cardápio, botões ondulados (azul e lima), borda do hero, scallop e as fitas em todos os tamanhos. Mesmos nomes de arquivo só onde o código exige; arquivos com nomes herdados (`crumb-club`, `sticker-4230726868`) são renomeados.

## A critério do builder

Escolha exata das fotos, recortes, desenho das figurinhas, textos secundários (FAQ, descrições, legendas e textos alternativos) dentro da voz acima.

## Ajustes durante a execução

- Hero: "Três fornadas," / "todo dia." ("todo santo dia." quebrava em quatro linhas no layout).
- Sem foto livre no Unsplash para esfiha, pão de milho e rosca de coco: entram quibe frito, pão de leite e rosca trançada, com os mesmos preços.
- Seis produtos sem recorte limpo usam foto emoldurada (`framed: true`): pão francês, cuca de banana, cuca de uva, bolo de fubá, misto quente e suco.
