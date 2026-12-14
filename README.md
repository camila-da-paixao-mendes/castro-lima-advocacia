# Castro & Lima · Advocacia de Família

Landing page de uma página para um escritório de advocacia de família **fictício** em Icaraí, Niterói/RJ. Projeto de portfólio.

**Ver o site:** https://camila-da-paixao-mendes.github.io/castro-lima-advocacia/

![Prévia do site](assets/img/og-castro-lima.png)

## Sobre o projeto

- **Objetivo da página:** levar a pessoa a agendar o primeiro atendimento pelo WhatsApp.
- **Público:** quem está passando por divórcio, guarda, pensão ou inventário e procura um escritório discreto em Niterói.
- **Tom:** formal e estratégico, seguindo as regras de publicidade da OAB (sem promessa de resultado, sem preço e sem superlativos).
- **Conteúdo jurídico:** os quatro cards de "Seus direitos em dia" citam súmulas e leis reais, conferidas nas fontes oficiais (STJ, Planalto e CNJ).

## Destaques de design e código

- Barras de seção fixas: cada capítulo tem uma barra que gruda no topo ao rolar e espera no rodapé antes de chegar. No computador elas se empilham; no celular aparece uma por vez.
- Parallax suave dentro das molduras de foto, desligado para quem prefere menos movimento (`prefers-reduced-motion`).
- Layout pensado para celular, tablet e telas baixas de notebook, com regras que se ajustam à altura da tela.
- HTML, CSS e JavaScript puros, sem framework. Fonte Hanken Grotesk hospedada no próprio projeto.
- Acessibilidade: link para pular ao conteúdo, HTML semântico, textos alternativos e foco visível.
- SEO: título e descrição, canonical, Open Graph com imagem de compartilhamento, dados estruturados (JSON-LD) e sitemap.

## Processo

- `PRODUCT.md`: conceito, público e posicionamento.
- `DESIGN.md`: sistema de design (cores, tipografia, espaçamento e componentes).
- `textos/`: textos da página, pesquisa dos cards jurídicos e prompts das fotos.

## Como usei IA neste projeto

Construí este site em parceria com ferramentas de IA: o Claude (Anthropic) para estratégia, textos e código, e um gerador de imagens para as fotos. Usei a IA como uma equipe que executa rápido, e fiquei com o papel de direção: definir o que fazer, escolher entre as opções e aprovar ou pedir ajustes.

- **Conceito e direção:** escolhi o nicho (advocacia de família em Niterói), o público e o tom entre as propostas geradas, e também a variação visual que virou o site.
- **Decisões de design:** pedi as barras fixas e o parallax, escolhi o verde-musgo como cor de destaque e mantive as barras empilhadas no computador depois de comparar as versões.
- **Fotos:** escrevi e ajustei os prompts das sócias e do escritório. Quando uma edição piorou a imagem, descartei e refiz.
- **Testes em dispositivos:** testei no inspetor do Chrome (iPhone SE, iPhone 16, Pixel 9 Pro, iPad mini, iPad Pro, Surface e notebook) e pedi correções específicas para cada tela.
- **Checagem dos fatos:** os textos jurídicos foram conferidos nas fontes oficiais (STJ, Planalto e CNJ) antes de entrar no site, e seguem as regras de publicidade da OAB.
- **Revisão:** usei uma revisão de design no fim e comparei o antes e o depois de cada sugestão antes de aceitá-la.

O que este projeto mostra é saber transformar uma ideia em um site publicado: briefing, decisões de design, testes em vários tamanhos de tela, checagem de conteúdo e publicação. A IA acelerou a execução, e a direção e o controle de qualidade ficaram comigo.

## Créditos

- Fotos das sócias e do escritório geradas por IA. As pessoas são fictícias.
- Foto de Icaraí: [FUJIDUDEZ / Unsplash](https://unsplash.com/pt-br/fotografias/pessoas-na-praia-perto-de-edificios-da-cidade-durante-o-dia-MyCNULT0g4w).
- Design e desenvolvimento: Camila.

> O escritório, as pessoas, os números de OAB, o telefone e o endereço do escritório são fictícios. O conteúdo tem caráter apenas informativo.
