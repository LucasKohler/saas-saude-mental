# Movimento

A página fica parada. Só se mexe a peça que responde a uma pergunta: de onde isso veio, ou para onde foi. O produto é usado em dias difíceis, e tela que balança cansa a vista e pode dar enjoo.

## Os gestos

- **O botão diz o que foi feito**, sem sair do lugar. Na tela seguinte, a mesma cor aparece clara onde a coisa ficou. Verde quando a pessoa age, azul quando ela registra algo de si. Prévia: `MovCor`.
- **A voz vira texto.** Cada barra da gravação vai até a palavra que ela virou. Prévia: `MovVoz`.
- **A fala entra palavra por palavra**, só em `Literata`. Prévia: `MovFala`.
- **O gráfico se desenha** na ordem em que os dias aconteceram. Prévia: `MovGrafico`.
- **A origem fica ligada** por um fio, da frase da IA até o registro. Prévia: `MovOrigem`.
- **A assinatura se escreve** antes de a tela mudar. Prévia: `MovAssinatura`.
- **O painel abre ao lado**: anda 24px e aparece. A página de trás escurece e não se mexe. Prévia: `MovPainel`.
- **As duas folhas fecham o pagamento.** Prévia: `MovPagamento`.
- **O marcador desliza** entre abas, itens do menu e opções. Prévia: `MovMarcador`.
- **O nome vira título:** ao abrir uma linha, ela fica acesa enquanto o resto some, e o nome da pessoa reaparece no topo da tela seguinte.
- **O toque responde:** o que se toca encolhe para 98% e volta com a mola Toque.
- **O símbolo se monta** na abertura do site e na primeira entrada. Prévia: `MovSimbolo`.

## Molas

| Mola | Rigidez | Atrito | Onde |
| --- | --- | --- | --- |
| Toque | 520 | 46 | Botão, escolha, marca do gráfico |
| Troca | 320 | 36 | Marcador, painel, nome que vira título |
| Entrada | 190 | 28 | Blocos, linhas, palavras |
| Cena | 120 | 22 | Símbolo, barras de humor, gravação |

Massa 1. Todas chegam e param, sem passar do lugar: mola que balança não entra. No Expo os números entram direto no `withSpring`. Na web, `components/bundle.js` transforma cada mola em uma curva `linear()`: `SaudeMental.an(elemento, quadros, {m: 'toque'})`.

## Limites

- Nada move, encolhe nem cobre a tela inteira.
- Bloco anda no máximo 8px, painel no máximo 24px. Nada gira, nada dá zoom.
- Trocar de tela, aba ou item do menu só troca a opacidade, em 240ms. Só o marcador anda.
- Ninguém espera: a tela nova aceita toque desde o primeiro quadro. A exceção é assinar, que segura um segundo porque não tem volta.
- No risco, nada se mexe. Plano de segurança, resposta de risco e faixa vermelha abrem prontos.
- Só a gravação e o esqueleto repetem. O resto termina.
- Dá para desligar em Perfil, para o paciente, e em Configurações, para o psicólogo. Quem pede menos movimento no sistema já entra sem ele, e vê direto o estado final.

## Vibração no app

Seleção ao mudar uma opção, leve quando o botão diz o que foi feito, sucesso ao terminar a assinatura e o pagamento. Nenhuma em tela de risco.
