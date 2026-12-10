# NOHA — landing conceito (design)

Data: 2026-12-10 · Status: aguardando aprovação

## Intenção
Peça de **portfólio**: redesign conceitual e não oficial da home da Noha (noha.store, Linx Commerce). Serve para mostrar direção de arte e motion em nível de galeria (Awwwards). Não vende nem substitui a loja: os links de produto levam para a noha.store.

**Por que existe:** a home atual funciona, mas é uma sequência de 5 carrosséis quase iguais, com uma fonte só (Outfit), popups na entrada e packshots em fundo branco. Não há nenhuma narrativa de marca.

## Metas
- Uma página, desktop e mobile, em que o scroll conta **do material ao produto**.
- **Um objeto que nunca corta:** o Kromo recortado atravessa as seções e muda de papel em cada uma.
- Poucos momentos marcantes. O resto fica quieto.

## Não metas
- Carrinho, checkout, busca, login, catálogo completo e CMS.
- Integração com a API do Linx (os produtos ficam num arquivo de dados local).
- Páginas internas.

## Antimetas (falha mesmo se funcionar)
- Fade/slide genérico em todo bloco, zoom ou giro decorativo, transição de "slide" entre seções.
- Parecer um template de e-commerce (carrossel, selo "NEW" em tudo, grade de cards iguais).
- Inventar fatos: Itália como origem, "feito à mão", números ou depoimentos. Só vale o que está na noha.store.
- Popup ou banner de cookies cobrindo a abertura.

## Decisões do usuário
- Site separado, como landing demo para portfólio.
- Nome e fotos reais da Noha.
- Direção **A (ateliê editorial)** com um **momento da C (vitrine interativa)**.
- Mapa de 7 seções aprovado (`.archify/tree-mapa-landing-20261210-013117/mapa-landing.html`).
- Referências aprovadas: oneshape, Launch film (photo print), Trailer personal website (só tipografia e layout), AgentAI, Padel/Altai, MotionSites Spin Product e Jasmine Cream Scroll.

## Seções
1. **Abertura:** o Kromo café (couro), recortado e grande, entre as palavras de uma frase em serifa editorial. Wordmark NOHA. Sem popup.
2. **Matéria:** conforme o scroll avança, o sapato cresce até a superfície dele virar fundo (couro ou camurça, a partir dos closes reais). Texto curto: "camurça prime" e "couro". A superfície cobre a tela e se contrai para abrir a próxima seção (flood → contração).
3. **Feitio:** o sapato volta ao perfil lateral, e a câmera vai até três pontos anotados com fatos reais: **elástico no lugar do cadarço**, **solado em TR emborrachado** e **camurça ou couro**. Painéis laterais finos, ao estilo Spin Product.
4. **Ateliê de cor (momento C):** o Kromo em perfil lateral com 6 versões: camurça cinza, marrom, bege, preto e offwhite, e couro café. Trilho de cores com indicador em duas molas (oneshape). **Arrastar na horizontal** passa pelas cores com encaixe e mola. Botão "Ver na loja" com o link real da versão escolhida.
5. **Coleção:** o sapato encolhe e pousa numa grade editorial com uma peça por linha (Tênis, Slip on, Loafer, Sandália), usando produtos reais, preços reais e links. A grade se desdobra a partir do sapato.
6. **Campanha:** a foto real da Venice em tela cheia, com tingimento leve na paleta para unificar.
7. **Fechamento:** os benefícios reais (frete grátis acima de R$700, primeira troca, até 5x sem juros), "Exclusividade a cada passo", NOHA gigante como palavra fantasma e o aviso "Concept, not affiliated with Noha".

## Minhas decisões (propostas, podem mudar)
- **Herói = Kromo**, e não Walker ou Zenith. É o único modelo com 6 versões, então sustenta as seções 1 a 4 com o mesmo objeto.
- **Sem giro 360°.** Fiz a checagem e o Kromo só tem perfil lateral e par em todas as cores. Os outros ângulos variam. Por isso o "arrastar para girar" virou "arrastar para trocar a cor", e o Feitio usa a câmera indo até os detalhes em vez de girar o sapato.
- **Recorte:** remover o fundo branco dos perfis laterais e normalizar escala e posição para as 6 versões ficarem alinhadas na troca. Ferramenta: biblioteca local de remoção de fundo (a definir em `pick-ui-library` ou no plano).
- **Paleta:** creme de papel, café, marfim, preto nero e uma linha fina dourada. **Tipografia:** uma serifa editorial para frases e títulos, e uma grotesca neutra para UI e preços. As fontes exatas saem do `prototype`.
- **Base:** kit `next-motion` (Next 16, Tailwind 4, GSAP/ScrollTrigger, Lenis). Durações livres, eases só power3/expo (o CLAUDE.md global vence a regra de 0.6s do kit).
- **Imagens:** baixadas do CDN da Noha para `public/` (não hotlink), em webp.
- **Movimento reduzido:** sem pin e sem scrub, todo o conteúdo visível, e o Ateliê funciona com clique nas cores.

## Para o executor decidir
- Pontos exatos dos pins e da duração do scroll de cada seção.
- Quais produtos reais entram na Coleção (um por categoria, com foto boa).
- A biblioteca de recorte.

## Próximos passos (fluxo global)
`prototype` (2 ou 3 direções de tipografia e paleta) → `pick-ui-library` → construção com `emil-design-eng` e `apple-design` → `animate`/`choreograph`/`gestures` → revisões → `playwright-cli` no desktop e no mobile.
