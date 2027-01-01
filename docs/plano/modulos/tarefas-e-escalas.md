# Tarefas e escalas (`tarefas-e-escalas`)

Onda 7, ordem 12 no mapa de [../MODULOS.md](../MODULOS.md). Depende de `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens` e [./crise-e-seguranca.md](./crise-e-seguranca.md). Pode andar em paralelo com [./registros-do-paciente.md](./registros-do-paciente.md), `agenda-e-sessao` e `prontuario` na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

A "lição de casa" da terapia vira dever escolar esquecido: o psicólogo manda uma leitura ou um exercício por mensagem, o paciente perde no meio de outras conversas e a sessão seguinte não tem como retomar o que foi pedido. Do mesmo lado, medir evolução com instrumento validado costuma exigir papel, planilha ou plataforma separada, e o resultado do questionário não chega ao profissional junto com o resto do caso. Testes restritos do SATEPSI não podem ser embarcados de forma genérica, o que exige recorte claro para escalas de domínio aberto.

Quem usa:

- **Psicólogo** (painel web): escolhe ou escreve tarefa e leitura guiada com prazo e expectativa de resposta, vê pendências e respostas, envia escala por link e acompanha a evolução em gráfico com faixas de gravidade, com o aviso de que o instrumento não substitui avaliação.
- **Paciente** (celular, PWA): vê o que está pendente em `Tarefas` e no cartão da casca `Hoje (âncora)`, lê a tarefa, marca como feita e responde em texto ou áudio; responde a escala uma pergunta por vez.
- **Consumidores internos**: `briefing-e-historico` mostra pendências e respostas no resumo antes da sessão; `relatorio-para-psiquiatra` lê o gráfico de evolução das escalas; `crise-e-seguranca` recebe o sinal da resposta positiva no item de autoagressão e devolve o plano de segurança exibido na hora.

Ninguém da recepção da clínica nem da administração interna lê respostas de tarefa ou de escala.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md).

- **#14 Tarefas e leituras guiadas** — biblioteca de tarefas e leituras guiadas; o psicólogo escolhe da biblioteca ou escreve a própria tarefa (leitura, exercício ou reflexão), com prazo e se espera resposta; o paciente marca como feita e, se quiser, responde em texto ou áudio; pendências e respostas aparecem no briefing da próxima sessão. Parceiro: `briefing-e-historico` nas pendências e respostas.
- **#15 Escalas abertas por link** — envio por link ou repetição em intervalo configurável, escalas de domínio aberto (PHQ-9, GAD-7, ASRS, MDQ, HCL-32 e outras), uma pergunta por vez, gráfico de evolução com faixas de gravidade e aviso de que não substitui avaliação; resposta positiva no item de autoagressão do PHQ-9 mostra o plano de segurança na hora e envia sinal a `crise-e-seguranca`. Parceiros: `crise-e-seguranca` no item de autoagressão e no plano exibido, `relatorio-para-psiquiatra` no gráfico.

**Fronteiras (não é deste módulo):**

- O plano de segurança exibido, os números CVV 188 e SAMU 192, o processamento do gatilho e o aviso ao psicólogo no horário configurado ficam em [./crise-e-seguranca.md](./crise-e-seguranca.md). Aqui só se envia o sinal e se abre o plano que já é dele.
- O envio de link e de lembrete fica em `mensagens` (canal, status, reenvio e fallback); aqui se decide o destinatário e o momento, sem guardar dado clínico no canal.
- O briefing, a linha do tempo e as perguntas que consomem as respostas ficam em `briefing-e-historico`; os diários ficam em [./registros-do-paciente.md](./registros-do-paciente.md); a evolução assinada fica em `prontuario`.
- A casca `Hoje (âncora)` do paciente é de `registros-do-paciente`; este módulo pluga ali o cartão de tarefa pendente pelo registro central de slots de `fundacao`, sem dependência reversa.
- Escalas restritas do SATEPSI não entram: só escalas de domínio aberto. Testes aplicados e documentos ficam em `ficha-contrato-e-documentos`.

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`.

### 3.1 Telas do psicólogo

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Tarefas e escalas | `docs/prototipo/telas/psicologo-paciente-tarefas.html` | Tela do paciente no painel do psicólogo: seções `Aguardando` e `Respondidas`, linhas de tarefa e de escala (por exemplo `PHQ-9`) e o botão `Enviar tarefa ou escala` que abre o painel lateral. |
| Enviar tarefa ou escala | `docs/prototipo/telas/painel-enviar-tarefa.html` | Painel lateral com as seções `Escalas` e `Tarefas` para escolher o que enviar, com prazo e expectativa de resposta. O arquivo traz a página de fundo e o painel lateral aberto. |
| Resumo | `docs/prototipo/telas/psicologo-paciente-resumo.html` | Consumidor: mostra as pendências e respostas no briefing antes da sessão (o resumo pertence a `briefing-e-historico`). |
| Linha do tempo | `docs/prototipo/telas/psicologo-paciente-linha-do-tempo.html` | Consumidor: escalas entram na mesma linha do tempo de diário e wearables (a tela pertence a `briefing-e-historico`). |

### 3.2 Telas do paciente

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Tarefas | `docs/prototipo/telas/paciente-tarefas.html` | Lista do que está pendente, com um cartão de tarefa e o botão fixo `Preciso de ajuda agora`. |
| Abrir tarefa | `docs/prototipo/telas/paciente-tarefa.html` | Tela de uma tarefa (exemplo de leitura e exercício) com a seção `Como foi?` para marcar como feita e responder em texto ou áudio. |
| Responder escala | `docs/prototipo/telas/paciente-escala.html` | Uma pergunta por vez, com barra de progresso, opções de resposta e o botão `Preciso de ajuda` no cabeçalho; é onde o item de autoagressão pode acionar o plano de segurança. |
| Hoje (âncora) | `docs/prototipo/telas/paciente-hoje.html` | Casca de `registros-do-paciente` onde este módulo pluga o cartão de tarefa pendente (exemplo `Caminhar 20 minutos`, com prazo `Até domingo`). |

### 3.3 Painéis laterais e estados

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Enviar tarefa ou escala (painel lateral) | `docs/prototipo/telas/painel-enviar-tarefa.html` | Abre a partir de `Tarefas e escalas` do psicólogo pelo botão `Enviar tarefa ou escala`; o arquivo contém a página de fundo e o painel aberto. |
| Carregando: lista (estado) | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de `fundacao` usado nas listas de tarefas e de escalas e nas respostas. |
| Carregando: gráfico (estado) | `docs/prototipo/telas/estado-carregando-grafico.html` | Padrão visual de `fundacao` usado no gráfico de evolução das escalas. |

Não há arquivo próprio de estado vazio ou de limite no inventário para tarefas e escalas: os estados vazios e de limite seguem o padrão de `fundacao` (vazio com ação, aviso de erro que não some sozinho) e as regras de limite desta página (seção 4.3), sem tela dedicada.

## 4. Cenários de aceite

Cada cenário vira um teste de aceite. Os cenários negativos obrigatórios estão agrupados em erro operacional, limite, uso offline e permissão negada.

### 4.1 Caminho feliz

- **WHEN** o psicólogo escolhe uma tarefa da biblioteca ou escreve a própria, define prazo e expectativa de resposta e envia **THEN** a tarefa aparece em `Tarefas` do paciente e no cartão de tarefa pendente da casca `Hoje (âncora)` e entra na lista `Aguardando` do psicólogo.
- **WHEN** o paciente marca a tarefa como feita e responde em texto ou áudio **THEN** a tarefa muda para `Respondidas` e a pendência ou resposta aparece no briefing da próxima sessão.
- **WHEN** o psicólogo envia a escala PHQ-9 por link **THEN** o paciente responde uma pergunta por vez, a resposta é registrada por inteiro e o gráfico de evolução mostra o ponto com a faixa de gravidade e o aviso de que não substitui avaliação.
- **WHEN** o psicólogo configura repetição da escala em intervalo **THEN** o sistema gera o envio seguinte no intervalo escolhido, pelo canal de `mensagens`, sem reenviar por cima da resposta já dada.
- **WHEN** o paciente responde escala e o psicólogo abre o gráfico **THEN** o gráfico mostra só as respostas registradas e o aviso de que o instrumento não substitui avaliação clínica.

### 4.2 Erro operacional e integração

- **WHEN** o envio do link da tarefa ou da escala falha em `mensagens` **THEN** o envio fica com status de falha e reenvio na caixa de saída, a tarefa ou escala não aparece como enviada ao paciente e o psicólogo vê o estado tratado com opção de reenviar e de copiar o link.
- **WHEN** o envio da resposta em áudio falha **THEN** o áudio continua guardado no dispositivo com erro visível que não some sozinho, a tarefa não é marcada como respondida e o paciente pode reenviar ou responder por texto.
- **WHEN** a gravação do gráfico de evolução falha por falta de resposta de uma pontuação obrigatória **THEN** o gráfico mostra as respostas completas e um estado de dados insuficientes no período, sem inventar ponto nem faixa.
- **WHEN** o paciente envia a resposta e o salvamento falha **THEN** a tela mostra erro que não some sozinho, mantém a resposta preenchida e não marca a tarefa ou escala como enviada.

### 4.3 Limite e validação

- **WHEN** o paciente tenta avançar numa pergunta de escala obrigatória sem escolher resposta **THEN** o sistema não avança, não envia a escala e mostra a frase de correção junto à pergunta.
- **WHEN** o paciente tenta responder de novo uma escala já enviada pelo mesmo link **THEN** o sistema recusa nova submissão, mostra a resposta já registrada e não duplica o ponto no gráfico.
- **WHEN** o psicólogo tenta criar tarefa sem prazo ou com prazo inválido **THEN** o sistema recusa, explica o que falta e mantém a lista como estava.
- **WHEN** o psicólogo tenta configurar repetição com intervalo zero, negativo ou acima do máximo permitido **THEN** o sistema recusa e mantém o intervalo anterior.
- **WHEN** o paciente tenta enviar áudio de resposta acima do tempo ou tamanho máximo **THEN** a gravação para no limite, avisa e oferece revisar o que já foi gravado ou responder por texto.
- **WHEN** o psicólogo tenta enviar uma escala que não está na lista de domínio aberto permitida **THEN** o sistema recusa o envio e informa que escalas restritas do SATEPSI não entram no produto.

### 4.4 Uso offline

- **WHEN** o paciente abre uma tarefa já carregada sem internet **THEN** consegue ler, marcar como feita e escrever a resposta, que fica salva no dispositivo com o aviso de sem internet.
- **WHEN** a conexão volta **THEN** as respostas de tarefa guardadas no dispositivo sobem em ordem de criação, sem duplicar o envio e sem duplicar ponto no gráfico, e o paciente vê o resultado confirmado.
- **WHEN** o paciente responde uma escala que já estava aberta e a conexão cai no meio **THEN** a resposta completa fica guardada no dispositivo e é enviada uma única vez quando a conexão voltar.
- **WHEN** o paciente responde o item de autoagressão do PHQ-9 sem internet **THEN** o plano de segurança e os números CVV 188 e SAMU 192 aparecem na hora, guardados no dispositivo, e o sinal para `crise-e-seguranca` fica na fila para subir na próxima conexão, entrando no horário comercial configurado pelo psicólogo ou enfileirado para o início do próximo horário comercial se chegar fora dele.

### 4.5 Permissão negada

- **WHEN** um paciente tenta ler ou responder tarefa ou escala de outro paciente **THEN** o pedido é negado sem revelar se a tarefa ou resposta existe.
- **WHEN** um psicólogo sem vínculo ativo com o paciente tenta abrir `Tarefas e escalas` do paciente, enviar tarefa ou ler respostas **THEN** o acesso é negado sem exibir conteúdo clínico.
- **WHEN** alguém abre um link de escala já respondido, expirado ou revogado **THEN** o sistema nega a resposta, avisa que o link não vale mais e não grava dado novo.
- **WHEN** o paciente revoga o consentimento de escalas ou de áudios **THEN** o envio de nova escala ou de resposta em áudio é negado com explicação e o psicólogo deixa de abrir novas respostas desse tipo, preservado o que já foi registrado conforme a regra de efeito só para frente de `consentimento-e-lgpd`.
- **WHEN** um usuário com papel de recepção da clínica ou da administração interna tenta abrir respostas de tarefa ou de escala **THEN** o acesso é negado sem mostrar enunciado, resposta ou pontuação.

### 4.6 Crise, acesso fixo ao plano e horário do psicólogo

- **WHEN** o paciente marca resposta positiva no item de autoagressão do PHQ-9 **THEN** o plano de segurança e os números CVV 188 e SAMU 192 aparecem na hora para o paciente, o módulo envia o sinal a `crise-e-seguranca` e o psicólogo só recebe o aviso dentro do horário configurado por ele, sem plantão.
- **WHEN** o psicólogo está fora do horário que configurou **THEN** o aviso de risco não é disparado naquele momento, o sinal fica enfileirado para o início do próximo horário comercial configurado e o paciente não perde o plano nem os números de emergência.
- **WHEN** o paciente está em qualquer tela de tarefa ou de escala **THEN** o botão fixo de acesso ao plano de segurança aparece em todas as telas, como no cabeçalho de `Responder escala` e na barra de `Tarefas`.
- **WHEN** o aviso de risco chega ao psicólogo **THEN** o painel de resposta de risco mostra a resposta do item e a informação de que o paciente viu o plano de segurança, o CVV e o SAMU ao responder, e os termos deixam claro que o app não é serviço de emergência.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Tarefas e leituras guiadas: enunciado, origem (biblioteca ou escrita do psicólogo), prazo, se espera resposta, marcação de feita, resposta em texto ou áudio, marca de tempo e autoria.
- Escalas: instrumento, versão do instrumento, itens e opções aplicáveis, respostas por pergunta, pontuação, faixa de gravidade, link de envio com validade, agendamento de repetição e histórico de envios.
- Sinais disparados para `crise-e-seguranca` (referência ao evento, sem duplicar o conteúdo clínico no canal).
- Fila de sincronização do dispositivo para respostas feitas offline.

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo com vínculo ativo | Tarefas, leituras, envios de escala e repetição | Respostas de tarefa, respostas de escala, gráfico de evolução e pendências |
| Psicólogo sem vínculo ou vínculo encerrado | Não | Não |
| Paciente | Próprias respostas, marcação de feita e respostas de escala | Próprias tarefas e respostas |
| Recepção da clínica | Não | Não vê enunciado, resposta nem pontuação |
| Administração interna | Não | Não vê conteúdo clínico |
| `briefing-e-historico` (Onda 9) | Não | Pendências e respostas para o briefing, pelo contrato neutro de leitura |
| `relatorio-para-psiquiatra` (Onda 9) | Não | Respostas e gráfico de evolução das escalas, pelo contrato neutro de leitura |
| `crise-e-seguranca` | Plano de segurança exibido em resposta ao sinal | Sinal recebido do item de autoagressão |
| `mensagens` | Status de entrega e reenvio | Só destinatário, link e modelo de utilidade, sem conteúdo clínico |

O isolamento é por linha no banco (RLS) e por cofre. Toda leitura do psicólogo sobre resposta do paciente entra na trilha de auditoria de `fundacao` e aparece em `quem viu meus dados` de `consentimento-e-lgpd`.

### 5.3 LGPD, CFP e retenção

- Respostas de tarefa e de escala são **dado pessoal sensível de saúde** (LGPD, art. 11) e dependem de consentimento granular em `consentimento-e-lgpd` (tarefas, escalas e áudios); a revogação vale dali em diante e fica registrada.
- Só entram escalas de domínio aberto; escalas clínicas restritas do SATEPSI são bloqueadas no catálogo, conforme a regra do CFP que o painel registra.
- O gráfico de evolução sempre traz o aviso de que o instrumento não substitui avaliação; nenhuma pontuação vira diagnóstico automático.
- A resposta positiva no item de autoagressão não espera horário para o paciente: ele vê o plano de segurança e os números de emergência na hora; o aviso ao psicólogo segue o horário comercial configurado, sem plantão e sem aviso fora do horário, e os termos deixam claro que o app não é serviço de emergência.
- Nenhum dado deste módulo treina modelo de IA; a resposta em áudio fica guardada para escuta direta do psicólogo, e qualquer transcrição futura entra por decisão própria e evento neutro, sem criar dependência fora do mapa.
- Retenção: as respostas seguem a política de prazos de `consentimento-e-lgpd` e entram na exportação completa em PDF e em arquivo de dados e nos pedidos de exclusão; o prazo próprio de guarda das respostas e dos áudios está na lista de decisões em aberto (seção 9).
- A evolução assinada e o registro documental privado ficam em `prontuario`; a escala respondida não vira prontuário nem evolução assinada por si só.
- Respostas enviadas pelo paciente não são editáveis pelo psicólogo; correção de registro clínico derivado segue a regra de adendo em `prontuario`.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando cai |
| :--- | :--- | :--- |
| `mensagens` (notificação do app, WhatsApp oficial só com utilidade e link, e-mail) | Envio do link de tarefa e de escala e lembrete de prazo e de repetição | O envio fica na caixa de saída com status e reenvio; o psicólogo vê a falha e pode copiar o link para entregar por outro caminho; nada de conteúdo clínico vai na mensagem. |
| `crise-e-seguranca` | Recebe o sinal do item de autoagressão e devolve o plano de segurança e os números exibidos na hora | Se o aviso não sai no horário comercial do psicólogo, o sinal fica enfileirado para o início do próximo horário comercial; o paciente continua vendo o plano e os números, inclusive offline depois de aberto uma vez. O plano de segurança não depende da disponibilidade do módulo para aparecer ao paciente. |
| `fundacao` (registro central de slots e ganchos) | Cartão de tarefa pendente na casca `Hoje (âncora)` e publicação de contratos neutros de leitura e eventos para módulos posteriores | Sem plugue ou com o slot vazio, a casca `Hoje (âncora)` mostra o estado padrão; o plugue registrado antes de a casca montar fica inerte até a casca carregar o slot; o contrato publicado em `fundacao` fica disponível para quem consumir depois. |
| Armazenamento local do dispositivo (PWA Expo) | Respostas de tarefa e de escala feitas offline e fila de envio | Sem espaço local, o app avisa e não descarta resposta já salva; a fila é retomada quando houver espaço e conexão. |
| `briefing-e-historico` e `relatorio-para-psiquiatra` (Onda 9, consomem contrato neutro) | Consomem pendências, respostas e gráfico de evolução depois que entrarem, pelo contrato publicado em `fundacao` | Consumidor fora do ar não afeta a resposta do paciente; os dados ficam disponíveis para leitura posterior. |

Não há integração de IA neste módulo: a resposta em áudio fica guardada para escuta direta do psicólogo, e qualquer transcrição futura entra por decisão própria e evento neutro, sem criar dependência fora de [../MODULOS.md](../MODULOS.md). Não há integração com Apple Health, Health Connect nem Open Wearables neste módulo. Nenhuma integração externa é obrigatória para o paciente responder tarefa ou escala.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Escala ou pontuação interpretada como diagnóstico ou conduta | Clínico | Só escalas de domínio aberto e com versão registrada; faixas de gravidade acompanhadas do aviso de que não substitui avaliação; nenhuma pontuação vira diagnóstico automático nem prontuário assinado aqui | Retirar a escala do catálogo e versionar o instrumento; reverter a fatia por `git revert` sem apagar respostas já dadas |
| Item de autoagressão sem resposta imediata ao paciente | Clínico e crise | Plano de segurança e CVV 188 e SAMU 192 aparecem na hora em que o paciente responde, inclusive offline; sinal para `crise-e-seguranca`; acesso fixo ao plano em todas as telas; aviso ao psicólogo só no horário configurado, sem plantão; termos deixam claro que o app não é serviço de emergência | Desligar o envio de escala que contém o item, mantendo o plano visível a um toque; reverter a fatia de gatilho sem tocar no plano |
| Escala restrita do SATEPSI ou uso indevido de instrumento | Norma | Catálogo fechado de escalas de domínio aberto com recusa explícita de qualquer outra; decisão de licença e tradução documentada | Bloquear a escala no catálogo e ocultar dos envios; reverter a fatia de catálogo |
| Resposta, áudio ou pontuação vazando para recepção ou suporte | Sigilo | RLS por linha e por cofre; papéis sem acesso clínico; auditoria de leitura e visão `quem viu meus dados` | Revogar papel em `contas-e-acesso`; auditar a trilha; corrigir a política de RLS por migração |
| Envio de link sem rastro ou em duplicidade | Produto | Status e reenvio em `mensagens`; link com validade; recusa de segunda submissão no mesmo link; fila offline idempotente | Cancelar o agendamento de repetição; reemitir o link; reprocessar a fila em `mensagens` |
| Resposta perdida por falha de sincronização | Dados | Fila local idempotente com identificador próprio; aviso de erro que não some sozinho; resposta preenchida preservada | Reenviar ou reprocessar a fila; corrigir conflito por versão mantendo a resposta completa |
| Áudio de resposta guardado sem transcrição | Produto e sigilo | Áudio guardado para escuta direta do psicólogo, com consentimento de áudios; resposta por texto sempre aceita; transcrição fica como decisão futura por evento, sem nova dependência | Pedir resposta por texto; apagar áudio conforme pedido LGPD em `consentimento-e-lgpd`; desligar gravação por paciente |

Desfazer uma fatia deste módulo é `git revert` da fatia mais retirar a escala ou o envio do catálogo; como o banco recebe migração aditiva por fatia, respostas já dadas continuam exportáveis e legíveis e nenhum dado do paciente é destruído pelo revert.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior; a casca `Hoje (âncora)` é acessada por slot registrado em `fundacao`. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema, RLS e catálogo de escalas abertas | Tabelas de tarefas, respostas, escalas, versões, links e repetição; catálogo fechado de escalas de domínio aberto com recusa de restritas; trilha de auditoria de leitura | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` | Curta: esquema e decisão de catálogo com norma do CFP |
| F2 — Tarefas e leituras guiadas do lado do psicólogo | Biblioteca, escrita da própria tarefa, prazo, expectativa de resposta, lista `Aguardando` e `Respondidas`, painel `Enviar tarefa ou escala` | F1, `fundacao` no padrão de telas e no painel lateral | Curta: funcionalidade comum com decisão de biblioteca e prazo |
| F3 — Tarefas do lado do paciente e cartão em `Hoje (âncora)` | Lista `Tarefas`, `Abrir tarefa`, marcar como feita, resposta em texto e áudio, card por slot na casca `Hoje (âncora)`, estados vazios e de limite | F2, registro central de slots de `fundacao`, `crise-e-seguranca` no botão fixo do plano, `mensagens` no lembrete | Completa: dado de saúde sensível no app, áudio e slot de casca compartilhada |
| F4 — Escalas abertas por link | Envio por link, uma pergunta por vez, validação de pergunta obrigatória, recusa de segunda submissão, pontuação, faixas de gravidade, gráfico de evolução e aviso de que não substitui avaliação | F1, `mensagens` no envio do link, `consentimento-e-lgpd` no consentimento de escalas | Completa: risco clínico no instrumento e na leitura da pontuação |
| F5 — Repetição configurável e lembretes | Intervalo de repetição, envio seguinte pelo canal, lembrete de prazo e de escala pendente, fallback entre canais | F2, F4, `mensagens` | Curta: regra de agendamento e canal já existente |
| F6 — Item de autoagressão, plano na hora e sinal de crise | Resposta positiva no item de autoagressão mostra o plano de segurança e os números na hora, envia sinal a `crise-e-seguranca` e respeita o horário comercial configurado pelo psicólogo, inclusive com resposta offline | F4, `crise-e-seguranca`, `fundacao` no registro de slots | Completa: risco de vida, acesso fixo ao plano e integração com crise |
| F7 — Uso offline e sincronização | Fila local de respostas de tarefa e de escala, envio em ordem, idempotência, aviso de sem internet, plano de segurança offline | F3, F4, F6 | Completa: perda de resposta tem impacto clínico e a fila cruza dois módulos |
| F8 — Contratos de leitura e eventos para módulos posteriores | Publica em `fundacao` os contratos de leitura e eventos de pendências, respostas e gráfico de evolução, para que os módulos da Onda 9 (`briefing-e-historico` e `relatorio-para-psiquiatra`) consumam depois, mais os estados de dados insuficientes | F3, F4, `fundacao` | Direta: contrato de leitura e eventos de dado já modelado, reversível |

## 9. Decisões em aberto

1. **Biblioteca inicial de tarefas e leituras guiadas.** Definir quem cuida do conteúdo, quais itens entram de partida e como ficam direitos autorais, textos de terceiros e sugestões de leitura.
2. **Lista fechada de escalas e licenças.** Definir a lista exata de escalas de domínio aberto permitidas, as traduções e licenças de uso de cada instrumento e como o catálogo é atualizado sem reabrir a norma do SATEPSI.
3. **Pontuação e faixas de gravidade.** Definir a regra de pontuação e as faixas de cada escala, com versão do instrumento presa à resposta, para que uma mudança de faixa não reinterprete respostas antigas.
4. **Intervalo de repetição.** Definir o intervalo mínimo, o padrão e o máximo de repetição de cada escala e o que acontece quando o paciente não responde no prazo antes do envio seguinte.
5. **Transcrição da resposta em áudio.** O módulo não usa IA e a resposta em áudio fica guardada para escuta direta do psicólogo; definir apenas como decisão futura se haverá transcrição por evento neutro, sem criar dependência fora de [../MODULOS.md](../MODULOS.md), e confirmar que o paciente sempre pode responder por texto.
6. **Link de escala e entrada do paciente.** Definir se o link de escala exige o paciente já autenticado pelo link mágico ou se pode abrir sem sessão, e qual é a validade do link e o que o paciente vê quando ele vence.
7. **Prazo e resposta esperada.** Definir o prazo padrão de tarefa, se o psicólogo pode reabrir tarefa já marcada como feita e o que conta como pendência que vai ao briefing.
8. **Prazo de guarda das respostas e dos áudios.** Definir por quanto tempo respostas de escala e áudios de tarefa ficam guardados e quando entram no pedido de exclusão do paciente, em conjunto com `consentimento-e-lgpd`.
9. **Menor de idade e responsável.** Definir como escala e tarefa funcionam para paciente menor de idade e qual é o acesso do responsável legal, em conjunto com `pacientes-e-vinculo` e `consentimento-e-lgpd`.
10. **Texto do aviso e revisão do CFP.** Definir o texto exato do aviso de que o instrumento não substitui avaliação em cada tela e no gráfico, e confirmar com revisão própria o enquadramento das escalas de domínio aberto.
