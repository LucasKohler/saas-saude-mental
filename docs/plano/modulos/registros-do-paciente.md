# Registros do paciente (`registros-do-paciente`)

Onda 7, ordem 11 no mapa de [../MODULOS.md](../MODULOS.md). Depende de `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `crise-e-seguranca` (ver [./crise-e-seguranca.md](./crise-e-seguranca.md)) e `ia-e-creditos`. Pode andar em paralelo com [./tarefas-e-escalas.md](./tarefas-e-escalas.md), `agenda-e-sessao` e `prontuario` na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

Entre uma sessão e outra, o paciente esquece como foi a semana, e o psicólogo só ouve o relato filtrado da memória do pior dia. O diário comum de uma escala única "triste a feliz" não mostra estados mistos de ciclagem bipolar, e quem tem TDAH monta diários artesanais em papel ou notas do celular para ajustar dose com o psiquiatra. O registro de pensamentos exige digitar no celular em plena crise, que é a barreira principal de adesão; o cartão DBT de papel se perde; lembretes em excesso causam fadiga e fazem o paciente abandonar o registro.

Quem usa:

- **Paciente** (celular, PWA gerado pelo app Expo): registra o dia em menos de 60 segundos, registra medicação e foco, grava um pensamento curto, preenche o cartão DBT, escolhe o horário dos lembretes e consulta os próprios registros. Usa mesmo sem internet.
- **Psicólogo** (painel web): liga por paciente só as ferramentas que fazem sentido, define frequência, os 3 sinais precoces combinados em sessão e a abordagem dos rascunhos de IA; lê o registro do paciente e vê os indicadores de humor e registros na casca `Em atendimento`.
- **Consumidores internos**: `briefing-e-historico` e `relatorio-para-psiquiatra` leem os registros; `relogio-e-sono` cruza o sono de wearables com o diário; `tarefas-e-escalas` e `agenda-e-sessao` plugam cartões na casca `Hoje (âncora)`; `crise-e-seguranca` recebe os sinais precoces e o extremo depressivo; `ia-e-creditos` transcreve e estrutura o registro de pensamentos falado.

Ninguém da clínica sem vínculo clínico (recepção) e ninguém da administração interna lê registro de paciente.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md).

- **#3 Módulos por paciente e abordagem** — configuração por paciente de quais diários e ferramentas ficam ligados (ciclagem bipolar, TDAH e medicação, registro de pensamentos, cartão DBT, tarefas e escalas), da frequência do check-in, dos 3 sinais precoces combinados em sessão e da abordagem dos rascunhos de IA (TCC, psicanálise, DBT, Gestalt ou sistêmica). O app do paciente só mostra o que foi ligado, sem tela vazia. Parceiros: `pacientes-e-vinculo` no onboarding e no acompanhamento, `ia-e-creditos` na abordagem dos rascunhos.
- **#10 Diário de ciclagem bipolar multi-eixo** — dois controles independentes (elevação de +1 a +4 e depressão de −1 a −4, que podem coexistir no mesmo dia), horas de sono, energia, irritabilidade, ansiedade, se tomou a medicação, os 3 sinais precoces pessoais como sim ou não, e nota escrita ou áudio opcionais. Alvo de menos de 60 segundos. Parceiro: `crise-e-seguranca` nos sinais precoces e no extremo depressivo.
- **#11 Trilho de TDAH e medicação** — horário da dose, início e fim do efeito, janela de foco, rebote no fim do dia, apetite, qualidade do sono, microtarefas do dia com marcação de concluído e gráfico de efeito por horário para levar ao psiquiatra. Parceiro: `relatorio-para-psiquiatra` no gráfico de efeito por horário.
- **#12 Registro de pensamentos falado** — áudio curto quando o pensamento aparece, transcrição e separação em situação, pensamento automático, emoção de 0 a 100, comportamento e resposta alternativa pela IA, revisão do paciente antes de enviar, com o áudio original ao lado do registro estruturado no painel do psicólogo. Parceiro: `ia-e-creditos` na transcrição e na estruturação, com pseudonimização; eventual cobrança de crédito é decisão em aberto e nunca é exibida ao paciente. O paciente aprova ou corrige antes de enviar.
- **#13 Cartão diário DBT** — impulsos e emoções de 0 a 5 por dia com itens configurados pelo psicólogo, checklist das habilidades praticadas (mindfulness, tolerância ao mal-estar, regulação emocional e efetividade interpessoal), visão da semana em grade para o psicólogo e dias sem preenchimento em branco, sem cobrança automática.
- **#16 Lembretes no ritmo combinado** — frequência combinada com o psicólogo, notificação do app primeiro, WhatsApp só como mensagem de utilidade com link e sem conteúdo clínico, horário escolhido pelo paciente, pausa em férias e queda de adesão visível no painel do psicólogo, que decide se conversa sobre isso. Parceiro: `mensagens` no canal. O horário de lembrete escolhido pelo paciente é independente do horário comercial de avisos de `crise-e-seguranca`.

**Fronteiras (não é deste módulo):**

- O plano de segurança, os números de emergência (CVV 188 e SAMU 192) e os gatilhos ficam em [./crise-e-seguranca.md](./crise-e-seguranca.md); aqui só se envia sinal e se exibe o acesso fixo ao plano.
- Tarefas, leituras guiadas e escalas ficam em [./tarefas-e-escalas.md](./tarefas-e-escalas.md).
- Transcrição, estruturação por IA, pseudonimização e livro de créditos ficam em `ia-e-creditos`; aqui o registro de pensamentos apenas chama essa capacidade e mostra o resultado para revisão.
- Linha do tempo, briefing e perguntas ao histórico ficam em `briefing-e-historico`; o sono de wearables em `relogio-e-sono`; a evolução assinada em `prontuario`; a entrega pelo canal em `mensagens`.
- A casca `Hoje (âncora)` é deste módulo; os cartões de próxima sessão e de tarefa pendente entram por slot registrado em `fundacao`, plugados por `agenda-e-sessao` e `tarefas-e-escalas`.
- A casca `Em atendimento` é de `pacientes-e-vinculo`; este módulo pluga ali os indicadores de humor e de último registro. A configuração de protocolos aparece como extensão nas telas de paciente de `pacientes-e-vinculo` (`Acompanhamento` e `Novo paciente, acompanhamento`).

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`.

### 3.1 Telas do paciente

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Hoje (âncora) | `docs/prototipo/telas/paciente-hoje.html` | Casca dona: registro do dia (`Como você está?`), atalho `Gravar um pensamento`, cartão de tarefa pendente (`Caminhar 20 minutos`) e faixa de próxima sessão, ambos por slot. Traz o botão fixo `Preciso de ajuda agora`. |
| Diário do dia | `docs/prototipo/telas/paciente-diario.html` | Elevação e depressão em dois eixos, sono, energia, irritabilidade, ansiedade, medicação, sinais precoces, nota ou áudio opcionais. |
| Medicação e foco | `docs/prototipo/telas/paciente-medicacao-foco.html` | Dose, início e fim do efeito, janela de foco, rebote, apetite, sono e microtarefas. |
| Gravar pensamento | `docs/prototipo/telas/paciente-gravar.html` | Gravação de áudio curto do registro de pensamentos falado. |
| Revisar pensamento | `docs/prototipo/telas/paciente-revisar-pensamento.html` | Estrutura sugerida pela IA para o paciente conferir e corrigir antes de enviar. |
| Cartão DBT | `docs/prototipo/telas/paciente-cartao-dbt.html` | Impulsos, emoções de 0 a 5 e checklist de habilidades do dia. |
| Lembretes | `docs/prototipo/telas/paciente-lembretes.html` | Escolha do horário e da frequência do lembrete, incluindo não lembrar. |

### 3.2 Telas do psicólogo e compartilhadas

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Acompanhamento | `docs/prototipo/telas/psicologo-paciente-acompanhamento.html` | Configuração de protocolos: `O que ela registra`, `Frequência`, `Sinais de alerta` e `Abordagem`, além do interruptor de transcrição e da permissão do assistente do paciente. |
| Novo paciente, acompanhamento | `docs/prototipo/telas/psicologo-novo-paciente-registro.html` | Escolha inicial de módulos, frequência e sinais antes de enviar o convite. |
| Em atendimento | `docs/prototipo/telas/psicologo-pacientes.html` | Só o plugue deste módulo: colunas `Humor em 14 dias` e `Último registro` na lista de pacientes; o resto da tela é de `pacientes-e-vinculo`. |
| Resumo | `docs/prototipo/telas/psicologo-paciente-resumo.html` | Origem do painel lateral `Registro do paciente` (o resumo pertence a `briefing-e-historico`). |
| Linha do tempo | `docs/prototipo/telas/psicologo-paciente-linha-do-tempo.html` | Origem do painel lateral `Registro do paciente` pelo link `Ver os dias` (a linha do tempo pertence a `briefing-e-historico`). |
| Revisar evolução | `docs/prototipo/telas/psicologo-revisar-evolucao.html` | Origem do painel lateral `Registro do paciente` pelo link do diário ao lado das fontes (a revisão pertence a `prontuario`). |

### 3.3 Painéis laterais e estados

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Registro do paciente (painel lateral) | `docs/prototipo/telas/painel-registro-do-paciente.html` | O arquivo contém a página de fundo e o painel lateral aberto de um dia, com o título do dia selecionado, a seção `Nas palavras dela` e o botão `Usar na evolução`. Abre a partir de `Resumo` (link de um registro do dia), `Linha do tempo` (`Ver os dias`), `Revisar evolução` (link do diário ao lado das fontes) e `Perguntar ao histórico`. |
| Vazio: Hoje do paciente (estado) | `docs/prototipo/telas/paciente-hoje-vazio.html` | Estado vazio da casca `Hoje (âncora)` do paciente: convite ao primeiro registro e bloco `Antes da sessão`, com `Sua ficha` e `Contrato terapêutico` esperando antes da sessão, mais a próxima sessão com `Confirmar` (slot de `agenda-e-sessao`) e o botão fixo `Preciso de ajuda agora`. |
| Erro ou limite: sem internet (estado) | `docs/prototipo/telas/paciente-sem-internet.html` | Linha `Sem internet. Seus registros ficam salvos aqui e são enviados depois.` sobre a casca `Hoje (âncora)`; o que depende de rede mostra `Precisa de internet`. |
| Carregando: lista (estado) | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual da fundação adotado na lista de registros e no painel `Registro do paciente`; o gráfico de efeito usa `docs/prototipo/telas/estado-carregando-grafico.html`. |

## 4. Cenários de aceite

Cada cenário vira um teste de aceite. Os cenários negativos obrigatórios estão agrupados em erro operacional, limite, uso offline e permissão negada.

### 4.1 Caminho feliz

- **WHEN** o paciente registra elevação +2 e depressão −3 no mesmo dia **THEN** o diário guarda os dois eixos separados e mostra o estado misto no registro e no histórico.
- **WHEN** o paciente conclui o diário de ciclagem **THEN** o registro fica salvo em menos de 60 segundos de interação e aparece em `Hoje` e nas consultas dos próprios registros.
- **WHEN** o paciente informa dose, início e fim do efeito **THEN** o trilho de TDAH gera o gráfico de efeito por horário que o psicólogo vê e que `relatorio-para-psiquiatra` consome.
- **WHEN** o paciente grava um áudio curto e a IA devolve a estrutura da TCC **THEN** o paciente vê a estrutura sugerida com o original ao lado, corrige e só depois envia ao psicólogo, que recebe o áudio original e o registro estruturado.
- **WHEN** o paciente marca as habilidades praticadas no cartão DBT **THEN** o cartão registra impulsos, emoções e habilidades do dia e o psicólogo vê a semana em grade; o psicólogo apenas configura os itens e visualiza a grade, e os dias sem preenchimento aparecem em branco, sem cobrança automática.
- **WHEN** o paciente escolhe o horário do lembrete e pausa em férias **THEN** o lembrete segue a frequência combinada, é enviado primeiro como notificação do app e, quando usa WhatsApp, sai como utilidade com link e sem conteúdo clínico.

### 4.2 Erro operacional e integração

- **WHEN** a transcrição ou a estruturação do registro de pensamentos falha no `ia-e-creditos` **THEN** o paciente vê o estado tratado de falha, o áudio original e o registro continuam salvos para nova tentativa ou escrita manual, nada é enviado ao psicólogo pela metade e eventual cobrança de crédito segue a decisão em aberto da seção 9.
- **WHEN** o `ia-e-creditos` está indisponível ou sem saldo para transcrever **THEN** o paciente não é bloqueado nem vê qualquer estado financeiro do psicólogo: o áudio e o registro ficam salvos, a transcrição fica pendente para nova tentativa e o paciente pode escrever o registro manualmente na hora.
- **WHEN** o canal de mensagens está indisponível no envio do lembrete **THEN** o lembrete fica na caixa de saída com status e reenvio em `mensagens`, a notificação do app continua valendo e os registros do paciente não são afetados.
- **WHEN** o psicólogo desliga um protocolo nas configurações do paciente **THEN** a tela correspondente deixa de aparecer no app do paciente sem apagar o histórico já registrado.

### 4.3 Limite e validação

- **WHEN** o paciente tenta salvar elevação fora de +1 a +4 ou depressão fora de −1 a −4 **THEN** o sistema recusa o valor, mostra a frase de correção junto ao campo e mantém o último registro salvo intacto.
- **WHEN** o paciente tenta salvar cartão DBT com impulso ou emoção fora de 0 a 5 **THEN** o valor é recusado no limite e o cartão anterior permanece como estava.
- **WHEN** o paciente tenta gravar áudio acima do tempo máximo curto do registro de pensamentos **THEN** a gravação para no limite, avisa e oferece revisar o que já foi gravado.
- **WHEN** o psicólogo tenta combinar mais de 3 sinais precoces para o mesmo paciente **THEN** o sistema aceita só 3 e explica o limite antes de salvar.
- **WHEN** o psicólogo escolhe protocolos iniciais de diário de ciclagem ou cartão DBT no onboarding em `psicologo-novo-paciente-registro.html` (`Novo paciente, acompanhamento`), antes de enviar o convite **THEN** a escolha inicial fica registrada para o convite e o compartilhamento efetivo passa a valer conforme o consentimento do paciente em `O que compartilhar`; sem consentimento para aquele tipo de dado, a configuração fica salva do lado do psicólogo mas o registro não é compartilhado nem exibido, e a tela indica que falta o consentimento em `consentimento-e-lgpd`.

### 4.4 Uso offline

- **WHEN** o paciente registra o diário, a medicação ou o cartão DBT sem internet **THEN** o registro fica salvo no dispositivo com o aviso `Sem internet. Seus registros ficam salvos aqui e são enviados depois.` e aparece nas consultas dos próprios registros no app.
- **WHEN** a conexão volta **THEN** a fila de registros sobe em ordem de criação, sem duplicar o que já foi enviado, e o paciente vê o registro confirmado.
- **WHEN** o paciente abre o app sem internet depois de já ter aberto o plano de segurança ao menos uma vez **THEN** o botão fixo `Preciso de ajuda agora` continua levando ao plano combinado e aos números CVV 188 e SAMU 192 guardados no dispositivo, e o registro de pensamentos falado fica na fila aguardando conexão para transcrever.

### 4.5 Permissão negada

- **WHEN** um paciente tenta ler, alterar ou apagar registro de outro paciente **THEN** o pedido é negado sem revelar se o registro existe, mesmo que ele conheça o identificador.
- **WHEN** um psicólogo sem vínculo ativo com o paciente tenta abrir o painel `Registro do paciente` ou a configuração de protocolos **THEN** o acesso é negado sem exibir conteúdo clínico.
- **WHEN** um usuário com papel de recepção da clínica tenta abrir `Em atendimento` além do que o papel permite ou qualquer tela de registro do paciente **THEN** o acesso é negado sem mostrar humor, registro ou áudio.
- **WHEN** um usuário da administração interna tenta abrir tela de registro do paciente **THEN** o acesso é negado; a área interna não tem permissão de leitura sobre nenhum registro clínico.
- **WHEN** o paciente revoga o consentimento de áudios **THEN** o envio de novo áudio é negado com explicação, os registros anteriores permanecem conforme a regra de efeito só para frente de `consentimento-e-lgpd` e o psicólogo deixa de poder abrir novas gravações.

### 4.6 Crise, acesso fixo ao plano e horário do psicólogo

- **WHEN** o paciente registra depressão no extremo negativo por vários dias seguidos ou marca os 3 sinais precoces somados **THEN** o módulo envia o sinal a `crise-e-seguranca`, o paciente vê o plano de segurança e os números CVV 188 e SAMU 192 na hora, e o psicólogo só recebe o aviso dentro do horário comercial configurado por ele, sem plantão e sem aviso fora do horário.
- **WHEN** o psicólogo está fora do horário que configurou **THEN** o aviso de risco não é disparado naquele momento, o sinal fica enfileirado para o início do próximo horário comercial configurado e o paciente não perde o acesso ao plano e aos números de emergência.
- **WHEN** o paciente está em qualquer tela do app **THEN** o botão fixo de acesso ao plano de segurança aparece em todas as telas, e não há tela de registro que esconda esse botão.
- **WHEN** o aviso de risco é entregue ao psicólogo **THEN** o registro mostra que foi no horário comercial configurado, e os termos deixam claro que o app não é serviço de emergência.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Configuração por paciente: ferramentas ligadas, frequência do check-in, 3 sinais precoces, abordagem dos rascunhos, horário e pausa dos lembretes.
- Diário de ciclagem: eixos de elevação e depressão, sono, energia, irritabilidade, ansiedade, medicação, sinais precoces, nota, áudio opcional, marca de tempo e origem (online ou fila offline).
- Trilho de TDAH: dose, horário, início e fim do efeito, foco, rebote, apetite, sono, microtarefas.
- Registro de pensamentos falado: áudio original, transcrição, estrutura TCC revisada pelo paciente e marca de uso de IA.
- Cartão DBT: impulsos e emoções de 0 a 5, itens configurados e habilidades.
- Fila de sincronização do dispositivo e metadados de adesão (último registro, dias sem registro).

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Paciente | Os próprios registros, preferências de lembrete e revisão do registro de pensamentos | Os próprios registros e as consultas que alimentam a tela `Meu histórico` de `briefing-e-historico` |
| Psicólogo com vínculo ativo | Configuração de protocolos, sinais precoces, itens do cartão DBT, abordagem | Registros do paciente vinculado e indicadores em `Em atendimento` |
| Psicólogo sem vínculo ou vínculo encerrado | Não | Não |
| Recepção da clínica | Não | Não vê diário, áudio, cartão DBT nem registro de pensamentos |
| Administração interna | Não | Não vê conteúdo clínico |
| `ia-e-creditos` | Transcrição e estrutura do registro de pensamentos | Só o trecho pseudonimizado necessário, com nome, CPF e contatos removidos |
| `crise-e-seguranca` | Registro do sinal e do acesso ao plano | Sinais recebidos e extremo depressivo, conforme o gatilho |
| `briefing-e-historico`, `relatorio-para-psiquiatra`, `relogio-e-sono` | Não | Leem os registros para montar resumo, linha do tempo e relatório |

Toda leitura do psicólogo sobre registro do paciente entra na trilha de auditoria de `fundacao` e aparece nas visões de `consentimento-e-lgpd` (`quem viu meus dados`). O isolamento é por linha no banco (RLS) e por cofre, com a camada consentida entre o cofre do psicólogo e o paciente.

### 5.3 LGPD, CFP e retenção

- Diário, áudio, cartão DBT e registro de pensamentos são **dado pessoal sensível de saúde** (LGPD, art. 11) e só são tratados com consentimento granular por tipo em `consentimento-e-lgpd`; a revogação vale dali em diante e fica registrada.
- O áudio do registro de pensamentos é opcional; sem consentimento de áudio ou de IA, o paciente registra por escrito.
- O conteúdo do paciente aparece em Literata (palavras dele) e o rascunho de IA com sublinhado pontilhado enquanto não houver conferência, seguindo o design system de `fundacao`.
- Nenhum dado deste módulo treina modelo de IA; a chamada de IA recebe só trecho pseudonimizado, e o original fica na infraestrutura em São Paulo.
- A retenção do diário e do áudio original segue a política de prazos de `consentimento-e-lgpd`; os dados entram na exportação completa em PDF e em arquivo de dados e nos pedidos de exclusão. O prazo próprio de guarda do diário e do áudio está na lista de decisões em aberto (seção 9).
- O prontuário formal (guarda de 20 anos) e o registro documental privado (guarda de 5 anos) não ficam aqui: ficam em `prontuario`. O diário é registro do paciente e não vira prontuário automaticamente.
- O psicólogo não pode alterar nem apagar registro do paciente; correção de registro clínico derivado segue a regra de adendo em `prontuario`.
- Menor de idade e responsável legal: o consentimento e a identificação do responsável vêm de `pacientes-e-vinculo` e `consentimento-e-lgpd`; o uso do diário por menor depende da decisão em aberto sobre autorização do responsável.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando cai |
| :--- | :--- | :--- |
| `ia-e-creditos` (Groq para transcrever áudio curto; LLM na AWS Bedrock em São Paulo para estruturar o registro na TCC; pseudonimização e créditos) | Transcrição e estrutura do registro de pensamentos falado | O paciente vê estado tratado de falha ou de transcrição pendente, nunca estado financeiro do psicólogo: o áudio e o registro ficam salvos para nova tentativa ou escrita manual, nada é enviado pela metade e eventual cobrança de crédito segue a decisão em aberto da seção 9. O resto do diário, TDAH, DBT e lembretes continua funcionando sem IA. |
| `mensagens` (notificação do app; WhatsApp oficial só com utilidade e link; e-mail) | Lembrete no ritmo combinado, sem conteúdo clínico, no horário escolhido pelo paciente | O lembrete fica na caixa de saída com status e reenvio; a notificação do app é o primeiro canal e o registro do paciente não depende de mensagem entregue. A queda de adesão continua visível no painel. |
| `crise-e-seguranca` | Recebe sinais precoces e depressão no extremo e exibe o plano de segurança e os números; o horário comercial de avisos de risco é do psicólogo em `crise-e-seguranca`, independente do horário de lembrete do paciente | Se o aviso não sai no horário comercial do psicólogo, o sinal fica enfileirado para o início do próximo horário comercial; o paciente continua vendo o plano e os números offline depois de aberto uma vez. O módulo não impede o registro por causa de aviso pendente. |
| `fundacao` (registro central de slots de telas compostas e ganchos de eventos) | Casca `Hoje (âncora)` recebe os cartões de `agenda-e-sessao` e `tarefas-e-escalas`; casca `Em atendimento` recebe os indicadores de humor e último registro | Sem plugue registrado, a casca mostra o estado padrão do ponto (sem cartão de sessão ou de tarefa, sem indicador) e nada quebra; o plugue que se registra antes de a casca montar fica inerte até a casca carregar o slot. |
| Armazenamento local do dispositivo (PWA Expo) | Fila de registros offline e plano de segurança acessível offline | Sem espaço local, o app avisa que não consegue guardar e não descarta registro já salvo; a fila é retomada ao liberar espaço. |
| `relogio-e-sono`, `briefing-e-historico`, `relatorio-para-psiquiatra` (consomem por contrato neutro publicado em `fundacao`) | Consomem os registros | Consumidor fora do ar não afeta o registro do paciente; os dados ficam disponíveis para leitura posterior. |

Não há integração com Apple Health, Health Connect ou Open Wearables neste módulo: isso é `relogio-e-sono`. Não há IA gerativa obrigatória em nenhum fluxo daqui.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Interpretação clínica feita pelo app (diagnóstico ou conduta) | Clínico | O app só registra e descreve; padrões e gráficos descrevem sem diagnosticar; IA rascunha e o paciente revisa; nada vira prontuário assinado aqui | Desligar o protocolo ou a IA por paciente nas configurações; reverter a fatia por `git revert` sem apagar registro histórico |
| Sinal de crise não chegar ao psicólogo e gerar falsa segurança | Clínico e crise | Acesso fixo ao plano de segurança em todas as telas do app, com CVV 188 e SAMU 192 e offline depois de aberto; aviso ao psicólogo só no horário que ele configurou, sem plantão; termos deixam claro que o app não é serviço de emergência; o paciente vê o plano na hora, independente do aviso | Reduzir gatilhos ou desligar o envio de sinais por paciente mantendo o plano visível; reverter a fatia de gatilho sem tocar no plano |
| Excesso de lembretes causando abandono | Produto | Frequência combinada, notificação do app primeiro, horário escolhido pelo paciente, pausa em férias e WhatsApp só como utilidade com link | Pausar lembretes pelo próprio paciente ou pelo psicólogo; desligar o canal de WhatsApp nas preferências de `mensagens` |
| Áudio ou texto do paciente sair sem consentimento ou com dado pessoal | Sigilo e LGPD | Consentimento granular de áudio e de IA; pseudonimização antes de qualquer chamada; sem IA o registro escrito continua; trilha de auditoria de leitura e visão `quem viu meus dados` | Revogar consentimento bloqueia novo uso dali em diante; desligar transcrição por paciente ou globalmente; apagar áudio conforme pedido LGPD em `consentimento-e-lgpd` |
| Recepção ou suporte vendo conteúdo clínico | Sigilo | RLS por linha e por cofre; papel de recepção sem tela clínica; administração interna sem leitura clínica; auditoria de leitura | Revogar papel em `contas-e-acesso`; auditar a trilha; corrigir política de RLS por migração |
| Custo de IA consumido sem retorno | Dinheiro | IA opcional; no registro de pensamentos o áudio e o registro ficam sempre salvos sem bloquear o paciente e eventual cobrança de crédito segue a decisão em aberto da seção 9; saldo e custo são visíveis ao psicólogo em `ia-e-creditos`, nunca ao paciente; registro manual sempre disponível | Desligar IA por paciente; estornar ou ajustar créditos em `administracao-interna` |
| Perda ou duplicação de registro offline | Dados | Fila local idempotente com identificador próprio e ordem de criação; aviso visível de sem internet; o envio repetido não duplica | Reprocessar a fila pendente; corrigir conflito por versão e manter o registro mais recente; exportar antes de mexer |
| Registro do paciente tratado como prontuário e mantido além do prazo | Norma | Fronteira explícita com `prontuario`; retenção sob `consentimento-e-lgpd`; exportação e exclusão registradas | Executar pedido de exclusão em `consentimento-e-lgpd` e confirmar na trilha |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia mais desligar o protocolo nas configurações por paciente; como o banco só recebe migração aditiva por fatia, o histórico continua exportável e nenhum dado do paciente é destruído pelo revert.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior; as extensões usam o registro central de slots de `fundacao`. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema e RLS | Tabelas de diário, trilho TDAH, cartão DBT, registro de pensamentos e configuração por paciente; RLS por cofre e por vínculo; trilha de auditoria de leitura | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` | Curta: esquema e permissões com decisão de consentimento e cofre |
| F2 — Configuração por paciente | Módulos por paciente e abordagem, frequência, 3 sinais precoces e abordagem da IA; telas `Acompanhamento` e `Novo paciente, acompanhamento` | F1, `pacientes-e-vinculo`, `ia-e-creditos` no catálogo de abordagem | Curta: decisão de produto na combinação de sinais e no catálogo de abordagens |
| F3 — Casca `Hoje (âncora)` e estados | Casca dona com slots de sessão e tarefa, estado vazio, estado sem internet e acesso fixo ao plano | F1, F2, registro central de slots de `fundacao`, `crise-e-seguranca` | Completa: casca compartilhada com risco de regressão em outras ondas |
| F4 — Diário de ciclagem bipolar multi-eixo | Dois eixos, sono, energia, irritabilidade, ansiedade, medicação, sinais precoces, nota/áudio e meta de menos de 60 segundos; offline idempotente; plugue de humor em `Em atendimento` | F1, F3, `consentimento-e-lgpd`, `crise-e-seguranca` nos sinais, `mensagens` no lembrete | Completa: dado de saúde sensível, offline e gatilho clínico |
| F5 — Trilho de TDAH e medicação | Dose, efeito por horário, foco, rebote, apetite, sono, microtarefas e gráfico por horário | F1, F3, `consentimento-e-lgpd` | Completa: gráfico clínico e dado sensível em app offline |
| F6 — Registro de pensamentos falado | Gravação curta, chamada a `ia-e-creditos` com pseudonimização, revisão do paciente, original ao lado no painel do psicólogo, estados de falha e de transcrição pendente sem bloquear o paciente e sem expor estado financeiro do psicólogo | F1, F3, `ia-e-creditos`, `consentimento-e-lgpd` para áudio e IA | Completa: dois módulos, integração externa de IA, consentimento de áudio |
| F7 — Cartão diário DBT | Impulsos e emoções de 0 a 5, itens configurados, checklist de habilidades, grade semanal e dias em branco | F1, F3, F2 nos itens | Curta: tela e regra de configuração dos itens |
| F8 — Lembretes no ritmo combinado | Frequência, horário escolhido pelo paciente, pausa em férias, notificação do app primeiro, WhatsApp como utilidade com link e queda de adesão no painel; o horário de lembrete do paciente é independente do horário comercial de avisos de `crise-e-seguranca` | F3, `mensagens`, `fundacao` no canal de notificação | Curta: canal já existe em `mensagens` e a regra de utilidade é decisão de produto |
| F9 — Painel `Registro do paciente` e contratos de leitura | Painel lateral aberto a partir de `Resumo`, `Linha do tempo`, `Revisar evolução` e `Perguntar ao histórico`, com `Nas palavras dela` e `Usar na evolução`; publica em `fundacao` as consultas e eventos dos próprios registros para os módulos posteriores (`briefing-e-historico` e `relatorio-para-psiquiatra`) e para a tela `Meu histórico`, que pertence a `briefing-e-historico`; sem tela concorrente de histórico neste módulo | F4, F5, F6, F7, `fundacao` | Direta: leitura, consultas e apresentação de dados já modelados, reversível |

## 9. Decisões em aberto

1. **Prazo de guarda do diário e do áudio original.** O mapa fixa prazos só para prontuário formal e registro documental privado; falta definir por quanto tempo o diário, o áudio do registro de pensamentos e a transcrição ficam guardados e se o áudio é apagado depois de transcrever, mantendo só o texto revisado.
2. **Áudio original no painel do psicólogo.** O protótipo e o painel dizem que o psicólogo recebe o áudio original e o registro estruturado; decidir se esse áudio fica disponível para sempre enquanto durar o vínculo ou só até a sessão seguinte.
3. **Limiares dos gatilhos que saem do diário.** Definir por quantos dias seguidos de depressão −4 e qual combinação dos 3 sinais precoces disparam o sinal para `crise-e-seguranca`; hoje só existe a direção da regra.
4. **Crédito pelo registro de pensamentos falado.** A tabela de créditos é de 1 crédito por sessão de até 60 minutos; decidir se o áudio curto do registro de pensamentos consome crédito, quanto custa e se o rascunho de estruturação também consome, mantendo que o paciente nunca vê estado financeiro do psicólogo nem é bloqueado em sofrimento: o áudio e o registro ficam sempre salvos.
5. **Armazenamento offline.** Decidir se a fila local no dispositivo é criptografada e qual é o prazo para o registro local subir antes de avisar o paciente; decidir também o que fazer se o mesmo dia existir offline e no servidor.
6. **Quem desliga protocolo já iniciado.** Definir se o paciente pode desligar um diário que o psicólogo ligou e se o psicólogo pode desligar sem conversar com o paciente, sabendo que a configuração vem do combinado em sessão.
7. **Menor de idade.** Definir como o diário e o cartão DBT funcionam para paciente menor de idade e qual é o acesso do responsável legal, em conjunto com `pacientes-e-vinculo` e `consentimento-e-lgpd`.
8. **Notificação no iPhone antes das lojas.** Definir como fica o lembrete no PWA do iPhone antes da publicação do app nativo nas lojas e qual é o fallback por e-mail enquanto isso.
9. **Itens do cartão DBT.** Definir se os itens de impulsos e emoções vêm de um catálogo padrão editável pelo psicólogo ou se cada psicólogo cria os seus desde o primeiro uso.
10. **Consultas dos próprios registros para a tela `Meu histórico`.** A tela `Meu histórico` (`docs/prototipo/telas/paciente-historico.html`) pertence a `briefing-e-historico` (MODULOS.md 3.18 e 5.4); cabe a `registros-do-paciente` apenas fornecer os dados e as consultas dos próprios registros, sem criar tela concorrente de histórico. Definir o recorte de tempo e de protocolos que essas consultas expõem e se o paciente vê a própria adesão e o gráfico de efeito por horário no mesmo formato do psicólogo.
