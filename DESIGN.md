# NOHA concept: regras de design

Regras tiradas das correções do dono do projeto (dez/2026). Cada uma tem o porquê.

## Conteúdo

- **Landing de marca conta a marca.** História, números, manifesto, lojas e produtos reais, nunca só "tênis bonitos". *Por quê:* a v1 tinha só produto e foi reprovada como "sem informação nenhuma".
- **Densidade antes de respiro.** Toda seção tem imagem ou dado; espaço vertical entre seções no máximo ~12vh. *Por quê:* paddings de 16–20vh e seções só de texto pareceram "partes só marrom, sem nada".
- **Só fatos e fotos reais da noha.store.** Fabricado no Brasil e inspirado no modo italiano; nunca "feito à mão" nem origem italiana.

## Imagem

- **Nunca exibir imagem maior que o original** e nunca recortar fundo com IA. *Por quê:* fotos esticadas e com bordas de recorte ficaram "bugadas".
- Foto de produto em fundo branco, num card branco, num fundo claro.

## Cor

- **Fundo claro (`fundo` #f4efe7), texto café (`tinta`), destaque em `bronze`.** O marrom (`cafe`) fica só em faixas de ritmo: a linha do tempo e o rodapé. *Por quê:* a página inteira em marrom foi rejeitada ("não estou gostando desse fundo todo marrom"); a troca pelo claro foi aprovada.
- `ouro` só sobre marrom; no claro ele some, então use `bronze`.
- Texto com `mix-blend-difference` precisa de fundo opaco no mesmo palco (o pin cria um contexto de empilhamento transparente).

## Abertura

- Hero de expansão (`ui/scroll-expansion-hero`) com a galeria de produtos em volta da janela, empurrada para fora quando a foto abre. Aprovado.
