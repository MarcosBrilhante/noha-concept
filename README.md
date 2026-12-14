# NOHA concept

Landing page conceito para a [Noha](https://www.noha.store/), marca de calçados masculinos de Recife. Projeto de portfólio: uma releitura em que a página conta a história da marca, e não só mostra produto.

> Concept, not affiliated with Noha. O nome, as fotos e os textos da marca pertencem à Noha e aparecem aqui só para fins de demonstração.

![Abertura: produtos em volta de uma janela com a foto de campanha](docs/img/abertura.webp)

## A página

1. **Abertura:** a foto de campanha abre de uma janela até a tela e empurra os produtos para fora, conduzida pela rolagem.
2. **A Noha:** a origem da marca, com a frase acendendo palavra por palavra.
3. **Nossa história:** linha do tempo horizontal, de 2015 a 2025.
4. **O homem moderno:** o manifesto.
5. **Novidades e vitrine:** 16 cartões de produto, com link para a loja.
6. **Números e lojas:** as 20 lojas, agrupadas por estado.

![Linha do tempo horizontal](docs/img/historia.webp)

![Vitrine de produtos](docs/img/vitrine.webp)

## Decisões

- **Movimento com função.** A rolagem conduz a narrativa em poucos momentos, sem fade genérico em cada bloco.
- **Uma só fonte de rolagem.** Lenis e GSAP ScrollTrigger rodam no mesmo ticker, e a rolagem não é sequestrada.
- **Expansão por `clip-path`.** A foto já está no tamanho final e é só recortada, sem mudar o layout nem ampliar a imagem.
- **Acessibilidade.** Com `prefers-reduced-motion`, as seções fixadas viram conteúdo estático e a linha do tempo vira uma lista vertical.

As regras de design estão no [DESIGN.md](DESIGN.md).

## Tecnologias

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis e Vitest.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão de produção |
| `npm test` | Confere os dados e as imagens |
| `npm run lint` | Roda o ESLint |
| `npm run assets` | Baixa as fotos originais e gera os `.webp` de `public/img` |
