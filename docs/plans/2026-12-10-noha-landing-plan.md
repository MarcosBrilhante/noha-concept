# NOHA landing conceito — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Uma landing de uma página, conceito não oficial da Noha, em que o Kromo recortado atravessa as seções, do material ao produto.

**Architecture:** Next.js (App Router) a partir do kit `next-motion`. Os dados dos produtos ficam em arquivos TS locais, e as imagens são baixadas e recortadas por script para `public/img`. Uma camada fixa `HeroShoe` é movida por um único timeline ScrollTrigger entre âncoras (`data-shoe-anchor`) colocadas nas seções 1 a 5. Cada seção é um componente.

**Tech Stack:** Next 16, React, TypeScript, Tailwind 4, GSAP + ScrollTrigger + `@gsap/react`, Lenis, Vitest (lógica pura), sharp + biblioteca de remoção de fundo (escolhida na Task 2), playwright-cli (verificação).

**Spec:** `docs/plans/2026-12-10-noha-landing-design.md`

## Global Constraints
- Kit: `C:\My second brain\Desenvolvimento\next-motion`. Copiar `src/lib/gsap.ts`, `src/components/SmoothScroll.tsx` e as regras de animação do `CLAUDE.md` do kit.
- Scroll só com Lenis, movimento só com GSAP. CSS `transition` apenas em hover/focus/active.
- Eases só da família `power3` ou `expo`, inclusive em `scrub`. Duração livre: o CLAUDE.md global vence a regra de 0.6s do kit.
- Proibido: fade ou slide genérico por bloco, zoom/giro/quique decorativo, transição de "slide" entre seções, carrossel, popup.
- Textos só com fatos da noha.store: camurça prime ou couro, "solado em TR emborrachado", "elástico no lugar do cadarço", "Exclusividade a cada passo", frete grátis acima de R$700, primeira troca por nossa conta, até 5x sem juros. Não dizer Itália como origem nem "feito à mão".
- Rodapé com o texto exato: "Concept, not affiliated with Noha".
- Imagens servidas de `public/img` (sem hotlink), em webp ou png com alpha.
- Animar só `transform` e `opacity`. `prefers-reduced-motion` via `gsap.matchMedia()`: sem pin, sem scrub, todo o conteúdo visível.
- Máscara de reveal com folga para acento: `pt-[0.2em] -mt-[0.2em]`, começando em `yPercent: 140`.

## Review Focus
1. **Arrasto no celular vs scroll vertical** no Ateliê: o arrasto horizontal troca a cor e o vertical continua rolando a página (`touch-action: pan-y`, com limiar de direção). Teste na Task 9.
2. **Teclado no Ateliê:** as cores são `<button>` num `radiogroup`, e ←/→ troca a versão. Teste na Task 9.
3. **Imagem atrasada:** a camada do sapato tem proporção fixa, então nada pula quando a imagem chega (CLS ≈ 0). Verificação na Task 12.
4. **Redimensionar ou girar o celular no meio de um pin:** `ScrollTrigger.refresh()` recalcula as âncoras e o sapato não fica fora do lugar. Verificação na Task 12.
5. **Movimento reduzido:** a página inteira fica legível e o Ateliê funciona por clique. Verificação na Task 12.

---

### Task 1: Base do projeto

**Files:** Create (na raiz `NOHA/`): app Next com `src/`, `src/lib/gsap.ts`, `src/components/SmoothScroll.tsx`, `CLAUDE.md` (regras do kit + exceção de duração), `vitest.config.ts`, `.gitignore`.

- [ ] `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` (a pasta tem `docs/` e `.archify/`. Se o CLI recusar, criar em `tmp-app/` e mover)
- [ ] `npm i gsap @gsap/react lenis` e `npm i -D vitest`
- [ ] Copiar `gsap.ts` e `SmoothScroll.tsx` do kit e envolver o `<body>` em `layout.tsx`
- [ ] `git init` e adicionar `.archify/` e `node_modules/` ao `.gitignore`
- [ ] Verificar: `npm run build` passa, e `npm run dev` abre a página em branco sem erro no console
- [ ] Commit: `chore: base next-motion`

### Task 2: Imagens e recorte do Kromo

**Files:** Create `scripts/fetch-assets.mjs`, `scripts/cutout.mjs`, `public/img/**`. Test `scripts/cutout.test.mjs`.

**Interfaces:** Produz `public/img/kromo/<id>.png` (6 arquivos, **mesma largura e altura**, fundo transparente, sapato alinhado pela base e centralizado) e `public/img/kromo/close-camurca.webp`, `close-couro.webp`, `public/img/campanha/venice.webp`, `public/img/colecao/<slug>.webp`.

- [ ] Rodar `pick-ui-library` para a remoção de fundo. Candidata: `@imgly/background-removal-node`. Registrar a escolha no commit.
- [ ] `fetch-assets.mjs` baixa as URLs de `src/data/*.ts` (Task 3) ou de uma lista inline. Perfis laterais do Kromo: cinza `3588_..._m4`, café `4983_..._m2`. Os das outras 4 versões vêm das páginas listadas na Task 3.
- [ ] `cutout.mjs`: remove o fundo → `sharp().trim()` → encaixa num canvas de 1600×800 com o sapato a 85% da largura, alinhado pela base
- [ ] Teste: `cutout.test.mjs` confere que os 6 PNG existem, são 1600×800 e têm canal alpha com o canto (0,0) transparente
- [ ] Olhar os 6 recortes lado a lado. Se algum sair com halo branco ou cortado, ajustar o limiar ou tratar à mão. **Esse é o risco nº 1: parar e avisar se não ficar limpo.**
- [ ] Commit: `feat: assets e recortes do kromo`

### Task 3: Dados

**Files:** Create `src/data/kromo.ts`, `src/data/colecao.ts`, `src/data/beneficios.ts`. Test `src/data/data.test.ts`.

**Interfaces:**
```ts
export type KromoVariant = { id: string; nome: string; material: 'camurça prime' | 'couro'; hex: string; img: string; url: string }
export const KROMO: KromoVariant[] // ordem: cinza, marrom, bege, preto, offwhite, café
export type Peca = { categoria: 'Tênis' | 'Slip on' | 'Loafer' | 'Sandália'; nome: string; preco: string; img: string; url: string }
export const COLECAO: Peca[]
export const BENEFICIOS: string[]
```
- [ ] Teste: `KROMO.length === 6`, ids únicos, todo `url` começa com `https://www.noha.store/`, todo `img` começa com `/img/`, `COLECAO` tem exatamente uma peça por categoria
- [ ] Preencher com URLs e preços reais da noha.store (Kromo café `...-003721-p4983`, cinza `...-003531-p3588`, e as outras pelas páginas "Conheça também")
- [ ] `npx vitest run src/data` passa. Commit.

### Task 4: Direção visual (prototype)

- [ ] Rodar a skill `prototype`: 2 ou 3 direções realmente diferentes de **serifa e grotesca, e de paleta** (creme, café, marfim, nero, linha dourada), aplicadas à Abertura com o Kromo café recortado, num seletor ao vivo
- [ ] **Parar para o usuário escolher.** Promover a escolhida para tokens em `globals.css` (`--paper`, `--cafe`, `--marfim`, `--nero`, `--gold`) e fontes em `layout.tsx` via `next/font`
- [ ] Commit: `feat: tokens e tipografia`

### Task 5: Camada do sapato e esqueleto das seções

**Files:** Create `src/components/HeroShoe.tsx`, `src/components/sections/{Abertura,Materia,Feitio,Atelie,Colecao,Campanha,Fechamento}.tsx`. Modify `src/app/page.tsx`.

**Interfaces:**
- Cada seção marca onde o sapato deve estar com `<div data-shoe-anchor="abertura|materia|feitio|atelie|colecao" />`
- `HeroShoe` lê o retângulo das âncoras e monta um timeline com `ScrollTrigger` (scrub), interpolando `x/y/scale` entre elas. Na Task 9, a imagem exibida vem de `activeVariant` (prop).
- [ ] Esqueleto com alturas finais aproximadas e o sapato indo de âncora em âncora com `power3.inOut`
- [ ] Verificar no navegador: o sapato não some nem corta entre as seções 1 e 5
- [ ] Commit

### Task 6: Abertura
- [ ] Frase de marca em serifa com o Kromo café entre as palavras (Padel), wordmark NOHA, e entrada única ao carregar: linhas sobem da máscara, e o sapato chega por último com `expo.out`
- [ ] Commit

### Task 7: Matéria
- [ ] Scrub: o sapato escala até o close de camurça e depois de couro ocupar a tela (troca para `close-*.webp` no ponto em que o recorte já é textura). Rótulos "camurça prime" e "couro".
- [ ] Saída por flood → contração (ref. Launch film): a textura se contrai num retângulo que vira o fundo do Feitio
- [ ] Commit

### Task 8: Feitio
- [ ] Sapato em perfil. A câmera (escala e posição do container) vai até 3 pontos, cada um com uma anotação fina: "Elástico no lugar do cadarço", "Solado em TR emborrachado", "Camurça prime ou couro". Painéis laterais ao estilo Spin Product.
- [ ] Commit

### Task 9: Ateliê de cor (momento C)

**Files:** Create `src/lib/snap.ts`, `src/lib/snap.test.ts`, `src/components/sections/Atelie.tsx`.

**Interfaces:** `export function snapIndex(dragPx: number, startIndex: number, stepPx: number, count: number): number` (arredonda `startIndex - dragPx/stepPx` e limita ao intervalo `[0, count-1]`)

- [ ] Testes: `snapIndex(0,2,100,6)===2`, `snapIndex(-140,2,100,6)===3`, `snapIndex(40,2,100,6)===2`, `snapIndex(-9999,0,100,6)===5`, `snapIndex(9999,5,100,6)===0`
- [ ] Implementar `snapIndex` e passar nos testes
- [ ] UI: pin da seção, trilho de 6 `<button role="radio">` num `role="radiogroup"` com `aria-label="Cor do Kromo"`, e ←/→ troca a versão. Indicador com as duas bordas em tweens de durações diferentes (a da frente estica, ref. oneshape). Arrasto horizontal no sapato com `touch-action: pan-y`, e só vira arrasto depois de 8px com |dx|>|dy|. Ao soltar, encaixa com `expo.out`. Troca de imagem por crossfade **só entre os recortes alinhados**, porque é o mesmo objeto mudando de material. Nome, material e "Ver na loja" (`url` da versão ativa, `target="_blank" rel="noopener"`).
- [ ] Verificar: desktop (arrastar, clicar, teclado) e mobile (arrastar não bloqueia o scroll vertical)
- [ ] Commit

### Task 10: Coleção
- [ ] O sapato encolhe e pousa na primeira linha. A grade se desdobra a partir dele: as linhas abrem com `clip-path` → transform. Uma peça por categoria, com nome, preço e link reais. Sem carrossel.
- [ ] Commit

### Task 11: Campanha e Fechamento
- [ ] Venice em tela cheia com tingimento leve na paleta (overlay `mix-blend-mode`). Leve parallax só da foto (scrub).
- [ ] Fechamento: `BENEFICIOS`, "Exclusividade a cada passo", NOHA gigante como palavra fantasma, "Concept, not affiliated with Noha" e link para a noha.store
- [ ] Commit

### Task 12: Revisão e verificação
- [ ] `find-animation-opportunities` + `remove-animations` → `review-animations` (corrigir o que apontar) → `animation-performance` / `fix-layout-shift` se necessário
- [ ] `break-ui` (nome longo de produto, preço ausente, imagem que não carrega) e `mobile-native`
- [ ] `playwright-cli`, desktop 1440×900 e mobile 390×844, com `set-reduced-motion no-preference`: rolar tudo, sem erro no console, CLS < 0.1, Ateliê por arrasto, clique e teclado. Redimensionar no meio do Feitio: o sapato continua alinhado. Depois, com movimento reduzido: tudo visível.
- [ ] `npm run build` + `npx vitest run` passam
- [ ] Commit. Depois, `learn-taste` grava as correções do usuário em `DESIGN.md`.
