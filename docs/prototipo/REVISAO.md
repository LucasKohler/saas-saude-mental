# Revisão das telas

Feita em 27/12/2026, nas 124 telas, com medição automática e leitura tela a tela. Ninguém de fora usou o protótipo ainda: a revisão acha o que está errado no desenho, não o que as pessoas vão estranhar.

## O que foi medido

| Nas 124 telas | Antes | Agora |
| :--- | ---: | ---: |
| Ação principal fora da vista ao abrir | 29 | 0 |
| Botão ou link pequeno demais para o dedo | 36 | 0 |
| Caminho que só o mouse alcança | 35 | 0 |
| Tela do app que não se ajusta à largura do celular | 19 | 0 |
| Tela do psicólogo cortada em 1024 px | 47 | 0 |
| Botão que não faz nada | 9 | 0 |
| Toques até o primeiro registro | 8 | 3 |

Medido em 1280 por 720 na web e em 390 por 760 no celular, com a largura conferida também em 1024, 1536, 320, 360 e 430.

## O que mudou no uso

- **O primeiro registro vem antes da papelada.** O paciente entra, escolhe o que compartilhar e registra. Ficha e contrato esperam em Hoje, para antes da sessão.
- **O que foi feito aparece como feito.** Antes, registro, pagamento, tarefa, confirmação e assinatura voltavam a pedir a mesma coisa na tela seguinte. Agora o resultado ocupa o lugar do convite, com como mudar.
- **A ação principal acompanha a rolagem** em formulários, painéis e revisão.
- **Confirmar a sessão é um toque**, no próprio botão.
- **Responder a um risco deixa registro:** a faixa vermelha vira o contato feito, com a hora.
- **O que não tinha tela ganhou resposta:** cobrar várias pessoas, oferecer horário, reagendar, corrigir dados e outras ações abrem um painel ou mudam a linha.
- **Tudo funciona com teclado**, inclusive linhas de tabela e blocos da agenda.
- **Tela nova:** Fila de espera da clínica. São 125 agora.

## Movimento

A página fica parada: bloco anda até 8 px, painel até 24 px, e nada balança, gira ou cobre a tela. A primeira versão, exagerada, foi retirada porque a tela inteira parecia balançar.

A linguagem está em `../design-system/movimento.md` e toca nas telas reais em `telas/movimento.html`. O paciente desliga em Perfil e o psicólogo em Configurações. Quem pede menos movimento no sistema já entra sem ele.

## Onde ver

- `telas/jornada.html`: a jornada de Helena e Marina, com 12 passos que tocam sozinhos nas telas.
- `telas/movimento.html`: os 14 movimentos, as molas e o equivalente em Expo.
- `telas/ui-kit.html`: os 37 componentes e prévias, com as regras de uso.

## O que só um teste com pessoas responde

- Se a pessoa entende que pode marcar para cima e para baixo no mesmo dia.
- Se ela acha "Preciso de ajuda" em até 10 segundos numa noite ruim.
- Se confia na escolha do que o psicólogo pode ver.
- Se o psicólogo confere a origem de alguma frase antes de assinar.
- Se o movimento continua agradável depois de uma semana de uso.

Cinco pessoas de cada lado bastam para começar.
