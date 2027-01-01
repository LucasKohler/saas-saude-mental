Duas pessoas usam o mesmo produto: o psicólogo, na web, e o paciente, no celular. As regras abaixo existem para que cada um saiba, sem pensar, o que pode fazer e quem disse o quê.

## Regra das três marcas

- `verde` é ação. Botão, link, aba atual e interruptor ligado são verdes nos dois lados.
- `azul` é o que o paciente registrou. Linha de gráfico, resposta escolhida e pedido de horário são azuis. Nenhum botão e nenhum link é azul.
- `Literata` são as palavras do paciente. Tudo o que ele escreveu ou falou aparece nessa letra. O resto usa `Schibsted Grotesk`.

Se um elemento não é ação nem registro do paciente, ele fica em `texto` ou `texto-secundario`.

## Cor

- A página é neutra: `superficie` na web, `fundo-app` no celular. Nunca pinte a página inteira com uma cor de marca. A exceção é a primeira dobra do site, metade `verde-menu` e metade `azul-claro`.
- `verde-menu` aparece em um lugar por tela: o menu lateral na web ou o cabeçalho das telas com barra de abas no app.
- `verde-claro` marca o que vem do psicólogo no app (sessão, tarefa) e a escolha marcada na web.
- `azul-claro` só envolve palavras ou respostas do paciente. Um bloco por tela.
- `pendente` é texto, sem etiqueta nem fundo. O estado normal não recebe cor nem texto.
- `risco` é para risco à vida, erro de campo e ação sem volta. Não use para atraso de pagamento.
- Cor nunca é o único sinal: gráfico tem rótulo e traço diferente, opção marcada tem contorno mais grosso, pendência tem palavra.
- Não use rosa, roxo nem gradiente.

## Letra

- `titulo-web` e `titulo-app` aparecem uma vez por tela. Abaixo deles, organize com `corpo-forte` e espaço, sem criar novos tamanhos.
- Texto longo de leitura (resumo, evolução) usa `leitura`; o resto usa `corpo`.
- Não mude o peso da letra quando algo é selecionado, porque a linha se mexe.
- Escreva só com maiúscula inicial. Nada em caixa alta.

## Forma e espaço

- Todos os cantos de um bloco são iguais: `raio-bloco` em blocos, `raio-controle` em botões, campos e opções.
- Uma tela tem no máximo um bloco aberto, com contorno de 1px em `linha`. O resto fica direto na página, separado por `linha` ou por espaço.
- Nunca coloque bloco com contorno dentro de bloco com contorno. O bloco do paciente pode ficar dentro do bloco aberto porque não tem contorno.
- Sem sombra. A profundidade aparece só no painel lateral, com `veu` atrás.
- Campo, opção e contador usam `controle` no contorno; `linha` é clara demais para isso.
- No app a margem lateral é `espaco-5`. Na web o conteúdo começa a `espaco-10` do menu.

## Uso

- A ação principal está à vista quando a tela abre, em um notebook de 14 polegadas e em um celular de 360px. Em formulário longo, ela acompanha a rolagem.
- A linha inteira é o alvo, com o mouse, o dedo ou o teclado.
- Depois de agir, a pessoa vê o resultado no mesmo lugar do convite, com como mudar.
- O que não é preciso agora espera: ficha e contrato aparecem em Hoje, não antes do primeiro registro.

## Ação

- Um botão cheio por tela. As outras ações são botão de contorno ou link.
- O nome do botão diz o que acontece: "Marcar sessão", "Enviar para Helena". Nunca "OK" ou "Enviar" sozinho.
- A ação fica logo depois do que ela muda.
- "Preciso de ajuda" está em todas as telas do paciente, no mesmo lugar, em `verde`. Não fica vermelho: quem abre o app todo dia não pode ver um alarme.

## Texto

- Use a palavra que a pessoa usa: remédio, sono, sessão, recibo. Uma palavra para cada coisa, em todas as telas.
- Tire o texto que não ajuda a agir. Sem saudação, dica, elogio nem frase de efeito.
- No app, fale com "você" e chame o psicólogo pelo nome: "Helena confirma pelo aplicativo."
- Horas como 14:00, datas como 15 de setembro, valores como R$ 180,00.
- Não junte informações com ponto no meio ou barra. Use outra linha ou uma vírgula.

## Gráficos

- Humor são duas marcas por dia, porque uma pessoa pode estar acelerada e triste no mesmo dia. Elevação sobe, depressão desce, de 0 a 4.
- Linha reta, marca quadrada, nome escrito ao lado. Sem legenda separada, sem área pintada, sem curva suavizada.
- Dado do paciente é `azul`. Dinheiro recebido é `verde`, despesa é `pendente`, previsão é tracejada.

## IA

- O rascunho da IA leva sublinhado pontilhado `verde` até o psicólogo assinar ou reescrever. Não use ícone de brilho.
- Toda frase da IA mostra de onde veio, com link para o dia ou o trecho do áudio.
- Sem botão que aceite tudo de uma vez.

## Ícones

- Traço de 1,5px, 18 a 20px, sempre com texto ao lado. Só setas e telefone podem aparecer sozinhos, com nome para leitor de tela.
- Sem emoji, ilustração, foto de pessoa ou avatar.

## Movimento

- A página fica parada. Só se mexe a peça que explica de onde a coisa veio ou para onde foi.
- O botão diz o que foi feito, no próprio lugar, e a mesma cor aparece clara no resultado. Verde quando a pessoa age, azul quando registra algo de si.
- Quatro molas para tudo, e nenhuma passa do lugar. Não crie curvas novas.
- Bloco anda no máximo 8px e painel 24px. Nada gira, dá zoom ou cobre a tela.
- No risco, nada se mexe.
- Os gestos, os números e os limites estão em `movimento.md`.

## Símbolo

- Duas folhas que se encostam: a verde é o psicólogo, a azul é o paciente, e o branco é a sessão. Use `simbolo.svg` em fundo claro e `simbolo-menu.svg` sobre `verde-menu`.
- Mínimo de 28px. Não mude as cores, não gire e não use como enfeite.

## Acessibilidade

- Texto tem contraste de pelo menos 4,5:1 e contorno de controle pelo menos 3:1.
- Foco: contorno de 2px em `verde`, afastado 2px. Sobre `verde-menu`, contorno em `superficie`.
- No app, todo alvo de toque tem pelo menos 48px.
- Quem pede menos movimento no sistema, ou desliga em Perfil ou Configurações, vê direto o estado final.
- Tudo que se toca também funciona com teclado, na mesma ordem da leitura.
