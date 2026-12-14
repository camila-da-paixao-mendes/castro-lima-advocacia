---
name: Castro & Lima · Advocacia de Família
description: Landing one-page de um escritório fictício de Direito de Família em Niterói, lida como um índice calmo e exato da situação do cliente.
colors:
  ground: "#EDEFEF"
  ground-deep: "#E3E6E7"
  paper: "#F7F8F8"
  slot: "#D3D7D9"
  ink: "#16181A"
  ink-pure: "#000000"
  on-ink: "#FFFFFF"
  text: "#3E4448"
  muted: "#4A5054"
  rule: "#C4C9CC"
  scrollbar: "#9AA1A5"
  accent: "#3E5A47"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 76px)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  statement:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(28px, 3.2vw, 44px)"
    fontWeight: 300
    lineHeight: 1.14
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 300
    lineHeight: 1.1
    fontFeature: "tnum"
  title:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0"
  subtitle:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.35
  bar-title:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    letterSpacing: "0"
  lead:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  control:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.2
  label:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  caption:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  wordmark:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "0.04em"
rounded:
  focus: "4px"
  frame: "6px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "72px"
  gutter: "clamp(20px, 4vw, 56px)"
  max: "1280px"
  aside: "220px"
  nav-h: "80px"
  bar-h: "56px"
components:
  pill-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    height: "48px"
  pill-ink-hover:
    backgroundColor: "{colors.ink-pure}"
  pill-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    height: "40px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
    height: "40px"
  nav-link-hover:
    backgroundColor: "{colors.ground-deep}"
  nav-link-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  logo:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chapter-bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.bar-title}"
    height: "{spacing.bar-h}"
  chapter-bar-hover:
    backgroundColor: "{colors.ground-deep}"
  card-right:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.frame}"
    padding: "24px"
  takeaway:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "clamp(24px, 3vw, 40px)"
  frame:
    backgroundColor: "{colors.slot}"
    rounded: "{rounded.frame}"
---

# Design System: Castro & Lima · Advocacia de Família

## Overview

**Creative North Star: "O Índice Sereno"**

A página funciona como um índice calmo e exato da situação de quem chega com medo e pouca informação. Barras de capítulo que ocupam toda a largura, cada uma com um fio de tinta de 1.5px por cima, anunciam as partes da conversa e esperam fixas no pé da tela até o leitor chegar a elas. Todo o resto é contido: um chão mineral frio, tinta quase preta, fios finos que organizam listas e uma única cor de destaque usada em poucos pontos pequenos. A ênfase vem de contraste, peso tipográfico e régua, não de cor nem de volume.

O mundo recusa o padrão da categoria (azul-marinho, dourado, balança, martelo, Themis, aperto de mãos de banco de imagens) e também o clichê da boutique jurídica em creme quente. A tipografia é uma só, Hanken Grotesk, com o nome do escritório em caixa alta leve e um fio desenhado depois de "& Lima". As fotos ficam em molduras retangulares calmas, com parallax interno discreto: a moldura não se move, só a imagem dentro dela.

O sistema foi registrado depois da construção, a partir do CSS e do JS entregues. Onde a build diverge do contrato de direção, a build vale: o contrato previa nenhuma cor de destaque e a build entregou o verde-musgo em pontos pequenos; o contrato previa `single` como modo padrão das barras e a build entregou `stack`.

**Key Characteristics:**
- Chão cinza mineral frio (#EDEFEF) e tinta quase preta (#16181A); nenhum branco puro como fundo de página.
- Duas espessuras de fio: hairline de 1px em `rule` para organizar, 1.5px em `ink` para estruturar.
- Barras de capítulo fixas (sticky) no topo e no pé, em dois modos: `single` e `stack`.
- Controles em pílula (999px); molduras e cartões com cantos de 6px.
- Um só verde-musgo (#3E5A47), sempre em traços, ícones e numerais, nunca em blocos.
- Movimento curto com `--ease-out`, parallax por `requestAnimationFrame` e respeito integral a `prefers-reduced-motion`.

## Colors

Uma paleta mineral de cinzas frios com tinta quase preta e um único verde-musgo de assinatura.

### Primary
- **Tinta** (#16181A, `--ink`): títulos, texto principal, o fio de 1.5px das barras, do rodapé e dos cabeçalhos de grupo, fundo das pílulas e do link ativo do menu, contorno do logo e do botão Menu, contorno de foco e seleção de texto.
- **Preto puro** (#000000): apenas o hover da pílula de tinta.
- **Sobre tinta** (#FFFFFF): texto dentro das pílulas e do link ativo. Branco só aparece sobre tinta.

### Secondary
- **Verde-musgo** (#3E5A47, `--accent`): o fio desenhado do display, as setas das barras, as etiquetas dos cartões de direitos (`.right__tag`), os numerais das etapas, os traços da lista do "takeaway", o sublinhado dos `.text-link` e a cruz do FAQ. Contraste sobre `ground` de cerca de 6.6:1.

### Neutral
- **Chão mineral** (#EDEFEF, `--ground`): fundo da página, do cabeçalho fixo, das barras e do menu mobile; também `theme-color`.
- **Chão profundo** (#E3E6E7, `--ground-deep`): hover das barras e dos links do menu; fundo do rodapé.
- **Papel** (#F7F8F8, `--paper`): superfície dos cartões de direitos e do bloco "takeaway". A única elevação tonal do sistema, sempre com hairline.
- **Slot** (#D3D7D9, `--slot`): fundo das molduras de foto e do mapa enquanto carregam.
- **Texto** (#3E4448, `--text`): parágrafos corridos, promessa do hero, metas das barras, corpo do rodapé.
- **Discreto** (#4A5054, `--muted`): notas, números OAB, cabeçalhos de grupo das áreas, fontes dos cartões.
- **Fio** (#C4C9CC, `--rule`): todas as hairlines de 1px.
- **Barra de rolagem** (#9AA1A5): polegar do `scrollbar-color`, sobre `ground`.

### Named Rules
**The Moss Rule.** O verde-musgo aparece só em traços finos, ícones, numerais e etiquetas curtas. Nunca como fundo de bloco, botão ou faixa; o botão principal continua em tinta.

**The Ink-Only White Rule.** Branco puro existe apenas como texto sobre tinta. Superfícies claras usam `ground`, `ground-deep` ou `paper`.

## Typography

**Fonte única:** Hanken Grotesk, auto-hospedada em dois WOFF2 variáveis (peso 100 a 900, subconjuntos `latin` e `latin-ext`, `font-display: swap`, com `preload` do `latin`), com fallback `system-ui, -apple-system, "Segoe UI", sans-serif`. Grotesca neutra e um pouco humana: leve e em caixa alta no nome, regular no texto, média (500) em títulos e controles.

### Hierarchy
- **Display** (300, `clamp(44px, 5.6vw, 76px)`, line-height 0.98, -0.01em, caixa alta): só o bloco do nome no hero, em três linhas (CASTRO / & LIMA + fio / FAMÍLIA). Em telas de 1000px ou mais, o clamp também respeita a altura (`min(5.6vw, 10vh)`).
- **Statement** (300, `clamp(28px, 3.2vw, 44px)`, 1.14, -0.01em, máx. 24ch, `text-wrap: balance`): a frase de abertura de cada capítulo e bloco.
- **Numeral** (300, 28px, 1.1, algarismos tabulares, `decimal-leading-zero`): números das etapas, em verde-musgo.
- **Title** (500, 20px, 1.3): títulos de bloco na coluna lateral, títulos de etapa, de cartão e do "takeaway".
- **Subtitle** (500, 18px, 1.35): nomes das sócias, termos das áreas (`dt`), perguntas do FAQ.
- **Bar title** (400, 18px; 16px até 760px; 17px em telas baixas): título das barras de capítulo, em peso regular de propósito.
- **Lead** (400, 18px, 1.55, máx. 34ch): promessa do hero.
- **Body** (400, 17px, 1.6): texto base, medidas de 56 a 64ch.
- **Body small** (400, 15px, 1.55): bios, descrições das áreas, corpo dos cartões, metas das barras.
- **Control** (500, 15px, 1.2): pílulas; 14px na variante pequena e nos links do menu.
- **Label** (500, 14px): cabeçalhos de grupo das áreas; notas em 14px regular.
- **Caption** (13px): etiqueta e fonte dos cartões, nota do hero no celular.
- **Wordmark** (600, 15px, 0.04em): o logo "C—L" na pílula contornada.

**The One Family Rule.** Uma família, quatro pesos (300, 400, 500, 600). A hierarquia vem de tamanho e peso; caixa alta é exclusiva do display.

## Layout

- **Contêiner:** `.wrap` com largura máxima de 1280px (`--max`) e respiro lateral `--gutter: clamp(20px, 4vw, 56px)`.
- **Split editorial:** `.split` com coluna lateral fixa de 220px (`--aside`) para o título do bloco ou uma foto, e coluna principal flexível (`flex: 1 1 520px`), com espaço `20px clamp(32px, 5vw, 72px)`. Até 900px a lateral ocupa a largura toda e some quando vazia.
- **Grades:** `auto-fit` com mínimos de 240 a 300px (colunas, sócias, áreas, cartões, rodapé). Sem breakpoints de coluna explícitos fora do hero e do capítulo "O escritório".
- **Ritmo vertical:** capítulos com `padding-top: clamp(48px, 7vw, 104px)` e `padding-bottom: clamp(72px, 9vw, 128px)`; o último com `clamp(88px, 11vw, 160px)`. Blocos sem barra com `clamp(64px, 9vw, 128px)` no topo, `clamp(48px, 6vw, 88px)` embaixo e uma hairline por cima. Espaços internos em degraus de 4, 8, 12, 16, 24, 32, 48 e 72px; margens entre statement e conteúdo em `clamp(32px, 4vw, 56px)`.
- **Alturas de cromo:** `--nav-h` 80px (64px até 760px) e `--bar-h` 56px (52px até 760px; 46px em telas de 1000px ou mais com até 820px de altura). Todas as âncoras usam `scroll-margin-top` calculado a partir dessas variáveis.
- **Breakpoints de largura:** 520px (some o texto meta da barra), 600/601px (hero do celular), 760px (cromo mais baixo, parallax a 60%), 900/901px (menu vira painel, foto da sala fixa ao lado das etapas), 999/1000px (hero passa a caber entre o menu e as barras do pé), 1099/1100px (capítulo "O escritório" em duas colunas, link secundário do hero volta a aparecer).
- **Estratégia para telas baixas:** a partir de 1000px de largura o hero tem altura `calc(100svh - var(--nav-h) - var(--bars-bottom))` (mín. 420px, máx. 860px), onde `--bars-bottom` é uma barra em `single` ou todas em `stack`, para que o hero nunca fique por trás das barras do pé. Abaixo de 820px, 700px e 680px de altura o display, a promessa, as etapas e os espaços encolhem em degraus, e a nota do hero some. No celular, abaixo de 700px e 620px de altura, o display vai a 38px e 34px para que o botão do WhatsApp apareça acima das barras.
- **Tablet em pé (601 a 999px):** o hero vira grade de duas colunas, com o nome à esquerda e promessa, botão e nota à direita, e a foto embaixo em largura total.
- **Ordem no celular:** até 900px a foto da sala vai para depois das etapas, para que o texto abra o capítulo.

## Elevation & Depth

Sistema plano, sem nenhuma `box-shadow`. A profundidade vem de três recursos:
1. **Camadas tonais:** `paper` sobre `ground`, sempre com hairline de 1px em `rule`.
2. **Empilhamento das barras fixas:** `z-index` 40 a 50, calculado no JS (no pé, a barra mais próxima por cima; no topo, a última alcançada por cima). O cabeçalho fica em 60.
3. **Parallax interno:** a imagem se desloca dentro de uma moldura parada (ver Componentes).

O fundo do Contato é uma foto de Icaraí em largura total da viewport, com `opacity: 0.12`, `saturate(0.6)` e uma máscara em degradê que a faz surgir de cima para baixo.

**The Flat Ground Rule.** Nada flutua: separar é tarefa de fio e de tom, nunca de sombra.

## Shapes

- **Pílula (999px):** todos os controles (botões, links do menu, logo, botão Menu, skip link).
- **Moldura (6px):** fotos, mapa, cartões de direitos e "takeaway". As molduras usam `overflow: hidden` e `isolation: isolate`.
- **Foco (4px):** cantos do contorno de foco.
- **Fios:** 1px em `rule` organiza listas e separa blocos (etapas, áreas, FAQ, cabeçalho das sócias, fonte dos cartões, linha de fechamento). 1.5px em `ink` estrutura: topo das barras, rodapé, cabeçalho de grupo das áreas, contorno do logo e do botão Menu, base do menu mobile. Os traços desenhados (fio do display com 2px, marcadores do "takeaway" e cruz do FAQ com 1.5px) são feitos em CSS, em verde-musgo.

**The Two Weights Rule.** Só existem duas espessuras de fio: 1px em `rule` e 1.5px em `ink`. O fio de 2px do display é a única exceção, e é desenho, não divisória.

## Components

### Botões em pílula
Sólidos, silenciosos, sempre em tinta.
- **`.pill--ink`:** fundo `ink`, texto branco, 48px de altura mínima, padding 14px 24px, 500 a 15px, gap de 10px para o ícone SVG de 18px (traço 1.8). Hover em preto puro; active desce 1px. Transições de 0.25s em `--ease-out`.
- **`.pill--small`:** 40px, padding 10px 16px, 14px. Usado no WhatsApp do cabeçalho, que só aparece até 900px.
- No hero do celular (até 600px) e do tablet, a pílula vai a 44px de altura com 14px de fonte.

### Link de texto
`.text-link`: 15px, sublinhado de 1px em verde-musgo com offset de 5px, que sobe para 3px no hover (0.2s).

### Navegação
- **Desktop:** links em pílula de 40px, 14px; hover em `ground-deep`, ativo em tinta com texto branco (o ativo é calculado no scroll pelo JS). Logo "C—L" em pílula contornada de 1.5px.
- **Até 900px:** botão "Menu" em pílula contornada de 1.5px; o menu vira um painel fixo abaixo do cabeçalho, com base de 1.5px em tinta, links em linhas de 52px e 18px separadas por hairlines, ativo em 600. Abre com opacidade e `translateY(-8px)` em 0.25s; fecha com Esc e devolve o foco ao botão.

### Barras de capítulo (componente assinatura)
Uma linha de largura total, `ground`, fio de 1.5px em tinta por cima, título à esquerda em 18px regular e, à direita, um fato curto em `text` com uma seta para cima em verde-musgo. A barra inteira é um link para o capítulo. Hover em `ground-deep` com a seta subindo 3px; depois que o capítulo passa (`.is-passed`), a seta gira 180°. Existe só em "O escritório", "Como conduzimos cada caso" e "Contato".

Dois modos, trocados por uma única constante, `BARS_MODE` em `js/main.js`, que escreve `data-bars` no `<html>`:
- **`single`:** todas as barras grudam no mesmo ponto (`top: var(--nav-h)`, `bottom: 0`). No pé, só a próxima barra fica visível; as seguintes recebem `.is-queued` (opacidade 0, sem clique) até chegar a vez delas.
- **`stack`:** as barras se empilham. Cada uma usa `--i` para calcular `top: calc(var(--nav-h) + var(--i) * var(--bar-h))` e `bottom: calc((var(--bar-count) - 1 - var(--i)) * var(--bar-h))`, então as passadas ficam sob o menu e as próximas ficam empilhadas no pé.

O modo ativo na build entregue é `stack` (`BARS_MODE = 'stack'`). O atributo `data-bars="single"` escrito no HTML vale apenas sem JavaScript. Até 760px a barra usa 16px; até 520px o fato da direita some e fica só o título com a seta.

### Molduras com parallax interno (componente assinatura)
`.frame` é um retângulo parado (6px, fundo `slot`, `overflow: hidden`) com proporção fixa: hero 16:11 (altura livre a partir de 1000px), retrato 4:5 (5:6 e depois 1:1 em telas largas e baixas), sala 4:3 (3:4 e sticky ao lado das etapas a partir de 901px; 16:10 até 900px). Dentro, `.frame__media` tem 116% da altura (`top: -8%`), `object-fit: cover` e foco ajustável por `--pos`. O JS move só a imagem, com `translate3d`, interpolando 12% por quadro até o alvo: o progresso vai de -1, quando a moldura entra por baixo, a +1, quando sai por cima, multiplicado pela profundidade `data-depth` em px (hero 22, sala 30, retratos 40) e por 0.6 abaixo de 760px. Um `IntersectionObserver` com `rootMargin: 10%` mantém o cálculo só nas molduras visíveis. Sem mudança de layout: só transform.

### Lista de etapas
`ol.steps` com hairlines entre os itens; grade de 64px para o numeral (contador `decimal-leading-zero`, 300, 28px, verde-musgo) e o resto para título (20px/500) e texto (máx. 60ch).

### Cartões de direitos
`.right`: `paper`, hairline de 1px, 6px, padding 24px, gap 12px. Etiqueta do tema em 13px/500 verde-musgo, título em forma de pergunta (20px/500), texto em 15px e, no pé, a fonte jurídica com data em 13px `muted`, separada por hairline. Grade `auto-fit` com mínimo de 250px.

### Bloco "takeaway"
`paper`, hairline, 6px, padding `clamp(24px, 3vw, 40px)`. Lista com marcadores desenhados (traço de 16px por 1.5px em verde-musgo) e uma pílula de tinta no fim.

### Áreas de atuação
Dois grupos, cada um com cabeçalho de 14px/500 `muted` sobre um fio de 1.5px em tinta; itens `dt`/`dd` separados por hairlines.

### FAQ
`<details>` nativos numa lista com hairlines em cima e embaixo, sem caixa. `summary` com 64px de altura mínima e 18px/500; a cruz é desenhada com dois degradês de 1.5px em verde-musgo e gira 45° ao abrir (0.3s). Itens independentes; vários podem ficar abertos.

### Contato e rodapé
Mapa incorporado numa moldura de 6px com `saturate(0.85)`, link "Abrir no Google Maps" como `.text-link`. Rodapé em `ground-deep` com fio superior de 1.5px em tinta, 14px em `text`, links herdando a cor com sublinhado de 3px de offset.

### Foco, seleção e acessibilidade
Foco visível em todo elemento: contorno de 2px em tinta, offset de 3px, cantos de 4px. Seleção de texto em tinta sobre `ground`. Skip link em pílula de tinta que desce para 12px ao receber foco.

### Imagens e procedência
Cinco imagens WebP em `assets/img`, cada uma com um arquivo `.webp.json` de procedência ao lado:
- **Geradas por IA pela dona do projeto** (ferramenta externa, pessoas fictícias): `socias-escritorio.webp` (hero, as duas sócias com a Baía de Guanabara ao fundo), `helena-castro.webp` e `marina-lima.webp` (retratos em parede cinza lisa), `sala-atendimento.webp` (sala de atendimento vazia).
- **Banco de imagens:** `icarai.webp`, foto MyCNULT0g4w de FUJIDUDEZ no Unsplash (Unsplash License), usada como fundo suave do Contato e creditada no rodapé.

Retratos e cenas usam luz natural suave e fundos neutros que conversam com o chão cinza. As imagens entram com `width` e `height` declarados, `loading="lazy"` fora do hero, `fetchpriority="high"` no hero e texto alternativo descritivo. O rodapé informa que as fotos das sócias e do escritório foram geradas por IA.

### Movimento
Uma curva só, `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`. Hovers e cores em 0.2s a 0.25s, cruz do FAQ em 0.3s, o fio do display desenhado uma vez com `scaleX` de 0 a 1 em 1.1s (atraso de 0.25s) e o parallax interpolado por `requestAnimationFrame`. Rolagem suave nas âncoras via `scroll-behavior: smooth`. Com `prefers-reduced-motion: reduce`: rolagem instantânea, fio sem animação, transições a 0.01ms, `transform: none` nas imagens, e o JS para o parallax e zera os deslocamentos se a preferência mudar com a página aberta.

## Do's and Don'ts

### Do:
- **Do** usar `ground` (#EDEFEF) como fundo e `ink` (#16181A) como tinta, com `text` (#3E4448) para parágrafos e `muted` (#4A5054) para notas.
- **Do** separar conteúdo com hairlines de 1px em `rule` (#C4C9CC) e estruturar com fios de 1.5px em `ink`.
- **Do** manter o verde-musgo (#3E5A47) em traços, setas, numerais, etiquetas e sublinhados.
- **Do** fazer todo controle em pílula (999px) e toda moldura ou cartão com 6px.
- **Do** colocar cada foto numa `.frame` com proporção fixa e `data-depth`, deixando a moldura parada e só a imagem se movendo.
- **Do** trocar o comportamento das barras só por `BARS_MODE` em `js/main.js`, mantendo `single` e `stack` funcionando.
- **Do** calcular toda âncora, altura de hero e posição sticky a partir de `--nav-h`, `--bar-h` e `--bar-count`.
- **Do** desligar animações, transições e parallax quando `prefers-reduced-motion: reduce` estiver ativo.
- **Do** registrar a procedência de cada imagem num arquivo `.webp.json` ao lado dela em `assets/img`, e creditar no rodapé as fotos de banco de imagens.

### Don't:
- **Don't** usar azul-marinho, dourado, balança, martelo, Themis ou aperto de mãos, nem a paleta de creme quente de boutique jurídica.
- **Don't** aplicar o verde-musgo como fundo de bloco, de botão ou de faixa.
- **Don't** usar `box-shadow` para separar ou elevar superfícies.
- **Don't** criar uma terceira espessura de fio além de 1px e 1.5px.
- **Don't** usar caixa alta fora do display do hero, nem uma segunda família tipográfica.
- **Don't** mover a moldura de uma foto nem animar propriedades de layout; o parallax é só `transform`.
- **Don't** deixar o hero ou o botão do WhatsApp por trás das barras do pé em telas baixas.
- **Don't** colocar etiquetas ou sobretítulos acima dos títulos de capítulo; a etiqueta de tema existe só dentro dos cartões de direitos.
