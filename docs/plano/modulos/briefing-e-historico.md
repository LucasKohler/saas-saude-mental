# `briefing-e-historico` — Briefing e histórico

**Onda 9, ordem 18.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`agenda-e-sessao`](./agenda-e-sessao.md), [`prontuario`](./prontuario.md), [`relogio-e-sono`](./relogio-e-sono.md), [`ia-e-creditos`](./ia-e-creditos.md), [`crise-e-seguranca`](./crise-e-seguranca.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

Entre uma sessão e outra, o paciente registra diário, humor, sono, medicação, tarefas e escalas, e o psicólogo chega à sessão sem saber o que mudou: reler tudo custa tempo e a memória do paciente filtrada pelo pior dia engana. O psicólogo precisa de um briefing curto antes da sessão, com trechos literais do paciente e a origem de cada frase, de uma linha do tempo que junte sessões, diário, escalas e wearables num gráfico só com padrões descritivos, e de perguntas em português respondidas com citação ou com a resposta honesta de que não encontrou. O paciente precisa montar o que quer conversar, com tópicos curtos sugeridos pela IA, editando e decidindo se compartilha, e precisa ver a própria evolução em `Meu histórico`. Nada disso diagnostica, nada disso escreve no prontuário e nada disso depende de IA obrigatória: padrões e gráficos descrevem, e a resposta sem fonte diz que não encontrou.

Quem usa:

- **Psicólogo** (painel web): abre a tela `Hoje (âncora)`, escreve e descarta o briefing, consulta `Resumo` e `Linha do tempo`, pergunta ao histórico, lê a pauta compartilhada e exporta a imagem do gráfico para anexar a relatório.
- **Paciente** (celular, PWA): monta a `Pauta` a partir dos próprios registros, aprova o que quer mostrar e consulta `Meu histórico`.
- **Consumidores internos**: [`agenda-e-sessao`](./agenda-e-sessao.md) fornece a sessão e o horário que disparam o briefing; [`crise-e-seguranca`](./crise-e-seguranca.md) fornece o quadro de avisos de risco da tela `Hoje (âncora)`; [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`prontuario`](./prontuario.md) e [`relogio-e-sono`](./relogio-e-sono.md) são as fontes dos dados; [`ia-e-creditos`](./ia-e-creditos.md) gera resumo, busca com citações e sugestão de tópicos.

Fronteira: os dados-fonte continuam nos módulos donos e são lidos por contrato público, sem cópia que vire segundo prontuário; a IA, os rascunhos e as citações ficam em [`ia-e-creditos`](./ia-e-creditos.md); o quadro de avisos de risco de `Hoje (âncora)` vem de [`crise-e-seguranca`](./crise-e-seguranca.md); a pergunta e a resposta não alteram o prontuário; o relatório somente leitura com senha para o psiquiatra fica em [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md); o painel lateral `Registro do paciente` é de [`registros-do-paciente`](./registros-do-paciente.md) e é aberto a partir de `Resumo`, `Linha do tempo` (`Ver os dias`), `Revisar evolução` e `Perguntar ao histórico`; o prontuário formal e o registro documental privado ficam em [`prontuario`](./prontuario.md).

## 2. Funcionalidades cobertas

Nomes exatos de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 21 | Briefing de 60 segundos | Dono: resumo curto antes da sessão, aberto a partir da agenda, com onde a última sessão parou, resumo do diário do período entre sessões, tarefas pendentes, alertas e mudanças fortes, dois ou três trechos literais com origem e link, descartável pelo psicólogo; [`ia-e-creditos`](./ia-e-creditos.md) no resumo com citações e [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`agenda-e-sessao`](./agenda-e-sessao.md) e [`prontuario`](./prontuario.md) como fontes |
| 22 | Linha do tempo do paciente | Dono: sessões, diário, escalas e wearables na mesma linha, zoom de 30, 90 ou 365 dias, padrões descritivos calculados sem IA generativa e exportação de imagem; [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`agenda-e-sessao`](./agenda-e-sessao.md) e [`relogio-e-sono`](./relogio-e-sono.md) como fontes |
| 23 | Pergunte ao histórico | Dono: perguntas em português respondidas com trechos e links das fontes (evoluções assinadas, diário, tarefas e escalas; registro documental privado só se o psicólogo permitir); [`ia-e-creditos`](./ia-e-creditos.md) na busca com citações; sem trecho de origem responde que não encontrou; nada é gravado no prontuário |
| 24 | Pauta antes da consulta | Dono: a partir dos próprios registros da semana, o paciente marca o que quer conversar, recebe a sugestão de tópicos de [`ia-e-creditos`](./ia-e-creditos.md), edita, apaga e decide se compartilha; a pauta compartilhada aparece no briefing separada do resumo automático |
| 44 | Linha do tempo com diário e wearables | Fora de escopo: é a versão da área própria do psiquiatra; os dados do paciente continuam expostos ao psiquiatra pelo relatório somente leitura de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) |

A tela `Hoje (âncora)` do psicólogo e a tela `Meu histórico` do paciente pertencem a este módulo, conforme [MODULOS.md](../MODULOS.md); `Meu histórico` consome as consultas dos próprios registros publicadas por [`registros-do-paciente`](./registros-do-paciente.md), sem criar histórico concorrente naquele módulo. A tela `Resumo` é a visão consolidada do paciente e o painel lateral `Registro do paciente` que ela abre é de [`registros-do-paciente`](./registros-do-paciente.md). Os blocos de pagamento e de sessões de `Resumo` pertencem a [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) e [`agenda-e-sessao`](./agenda-e-sessao.md); aqui eles entram apenas por slot, com o estado padrão quando o plugue não está registrado.

## 3. Telas do protótipo cobertas

Nomes conforme `docs/prototipo/INVENTARIO.md`. Todos os caminhos abaixo existem em `docs/prototipo/telas/`:

| Tela do inventário | Arquivo real | Observação |
| :--- | :--- | :--- |
| Hoje (âncora) | `docs/prototipo/telas/psicologo-hoje.html` | Casca dona da tela do psicólogo: versão curta do próximo paciente com `Horas de sono` dos últimos 7 dias, trecho literal e links `Abrir resumo completo` e `Perguntar ao histórico`; sessões do dia na linha do tempo com `Assinar evolução` (slot de [`prontuario`](./prontuario.md)) e `Marcar sessão` (de [`agenda-e-sessao`](./agenda-e-sessao.md)); quadro de avisos de risco com `Ver resposta` vindo de [`crise-e-seguranca`](./crise-e-seguranca.md) |
| Resumo | `docs/prototipo/telas/psicologo-paciente-resumo.html` | Visão consolidada do paciente com `Últimos 14 dias` (gráfico de humor e sono), `Última sessão`, `Esta semana` com link `Ver os dias` para a linha do tempo, `Nas palavras dela`, `O que ela quer conversar` (pauta compartilhada), `Pendente` (tarefas), `Escalas`, `Sessões`, `Pagamento` e `Contato de emergência`; a tela é dona deste módulo e compõe blocos dos módulos donos, com botão `Perguntar ao histórico` |
| Linha do tempo | `docs/prototipo/telas/psicologo-paciente-linha-do-tempo.html` | Gráfico único com humor, sono e medicação e as demais séries na mesma linha, janela de 30, 90 ou 365 dias, padrão descritivo com período explícito (sono abaixo de 5 horas antes de irritação, contado em 60 dias) e exportação de imagem para anexar a relatório |
| Perguntar ao histórico (painel lateral) | `docs/prototipo/telas/painel-perguntar-ao-historico.html` | Arquivo real do painel lateral aberto sobre o `Resumo`: pergunta em português, resposta com trecho encontrado, seção `De onde veio` com o link da fonte, campo de nova pergunta e botão `Perguntar`; sem fonte, responde que não encontrou |
| Pauta | `docs/prototipo/telas/paciente-pauta.html` | Tela `O que quero conversar` no app do paciente: tópicos com remover, campo `Adicionar assunto`, seção `Dos seus registros` com `Incluir` e botão `Mostrar para Helena`, que é a decisão de compartilhar com o psicólogo |
| Meu histórico | `docs/prototipo/telas/paciente-historico.html` | Tela do paciente com a própria evolução em gráfico de humor e sono dos últimos 30 dias, a partir das consultas dos próprios registros de [`registros-do-paciente`](./registros-do-paciente.md) |
| Vazio: Hoje do psicólogo (estado) | `docs/prototipo/telas/psicologo-hoje-vazio.html` | Estado vazio da casca `Hoje (âncora)` do psicólogo com "Nenhuma sessão hoje", mantendo o restante da tela e o estado padrão dos slots |
| Vazio: Linha do tempo (estado) | `docs/prototipo/telas/psicologo-linha-do-tempo-vazio.html` | Estado vazio da `Linha do tempo` para paciente sem dados no recorte, sem gráfico inventado e com convite ao primeiro registro |
| Carregando: gráfico (estado) | `docs/prototipo/telas/estado-carregando-grafico.html` | Padrão visual de [`fundacao`](./fundacao.md) adotado no gráfico da `Linha do tempo` e no gráfico de `Meu histórico` |

O briefing abre a partir da casca `Agenda` de [`agenda-e-sessao`](./agenda-e-sessao.md) e do item de sessão; a casca `Agenda` pertence àquele módulo. O painel lateral `Registro do paciente` aberto por `Resumo`, `Linha do tempo`, `Revisar evolução` e `Perguntar ao histórico` pertence a [`registros-do-paciente`](./registros-do-paciente.md).

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo, relógio ou falha difícil de provocar.

### Caminho feliz

- **WHEN** o psicólogo abre `Hoje (âncora)`, **THEN** vê a versão curta do próximo paciente com o resumo do que mudou, as sessões do dia, o quadro de avisos de risco e o link para o resumo completo.
- **WHEN** a sessão se aproxima na agenda, **THEN** o briefing de 60 segundos abre com onde a última sessão parou, o resumo do diário do período entre sessões, as tarefas pendentes, os alertas e mudanças fortes, como sono caindo por três noites seguidas, e dois ou três trechos literais do paciente com origem e link para o registro original.
- **WHEN** o psicólogo lê uma frase do briefing, **THEN** cada frase mostra a origem com link para o dia ou o trecho no registro original, e o psicólogo pode descartar o resumo inteiro.
- **WHEN** o psicólogo abre a `Linha do tempo`, **THEN** vê sessões, diário, escalas e wearables na mesma linha, alterna o zoom entre 30, 90 e 365 dias, vê padrões descritivos calculados sem IA generativa e exporta a imagem para anexar a relatório.
- **WHEN** o psicólogo pergunta em português no painel `Perguntar ao histórico`, **THEN** recebe a resposta com os trechos encontrados e o link para cada fonte, incluindo evoluções assinadas, diário, tarefas e escalas, e a resposta não grava nada no prontuário.
- **WHEN** o psicólogo permite o uso do registro documental privado nas perguntas, **THEN** a busca pode usar essa camada e mostrar o link para ela; sem essa permissão, a resposta não usa nem exibe o registro privado.
- **WHEN** não há trecho de origem para a pergunta, **THEN** a resposta diz que não encontrou, em vez de inventar, e indica quais fontes foram consultadas.
- **WHEN** o paciente monta a `Pauta`, **THEN** vê a sugestão de organização em tópicos curtos feita pela IA a partir dos próprios registros da semana, edita, apaga, adiciona assunto e decide se compartilha; a pauta compartilhada aparece no briefing separada do resumo automático.
- **WHEN** o paciente abre `Meu histórico`, **THEN** vê a própria evolução em gráfico a partir dos próprios registros, sem ver o briefing, a linha do tempo nem as perguntas do psicólogo.

### Erro operacional e integração

- **WHEN** [`ia-e-creditos`](./ia-e-creditos.md) está indisponível ao montar o briefing, **THEN** o briefing mostra os dados das fontes e os padrões descritivos calculados sem IA, indica que o resumo automático não pôde ser gerado e permite nova tentativa, sem bloquear a sessão.
- **WHEN** o psicólogo está sem créditos em [`ia-e-creditos`](./ia-e-creditos.md), **THEN** o briefing e a linha do tempo continuam com os dados das fontes e os padrões descritivos sem IA, a pergunta ao histórico avisa que não conseguiu buscar e o paciente pode montar a pauta manualmente, sem bloqueio da sessão nem do paciente.
- **WHEN** a pergunta ao histórico falha em [`ia-e-creditos`](./ia-e-creditos.md), **THEN** o painel mostra o estado tratado de falha com nova tentativa e não exibe resposta sem fonte; nada é gravado no prontuário e a pergunta não bloqueia a leitura do `Resumo`.
- **WHEN** uma fonte (registro do paciente, tarefa, escala, evolução assinada ou dado do relógio) está indisponível, **THEN** o briefing e a linha do tempo mostram o bloco da fonte como pendente e exibem o restante, sem inventar o trecho que falta.
- **WHEN** a sugestão de tópicos da pauta falha em [`ia-e-creditos`](./ia-e-creditos.md), **THEN** o paciente continua podendo escrever e incluir tópicos manualmente, nada do que ele não aprovou é compartilhado e a tela mostra o estado tratado.
- **WHEN** a exportação de imagem da linha do tempo falha, **THEN** o gráfico permanece na tela, a ação pode ser repetida e nenhum dado do histórico é perdido.
- **WHEN** o psicólogo descarta o resumo do briefing, **THEN** o descarte fica registrado e o resumo pode ser gerado de novo, sem apagar nada nas fontes nem no prontuário.
- **WHEN** o quadro de avisos de risco de [`crise-e-seguranca`](./crise-e-seguranca.md) não tem aviso ou o plugue não está registrado, **THEN** a tela `Hoje (âncora)` mostra o estado padrão do ponto, mantém as sessões do dia e o resumo, e nada quebra.

### Limite e validação

- **WHEN** o paciente tem dados no período, **THEN** o briefing exibe no máximo os trechos literais definidos (dois ou três) com origem e link, e o restante fica na fonte original, sem despejar o histórico inteiro na tela.
- **WHEN** o psicólogo escolhe o zoom da linha do tempo fora de 30, 90 ou 365 dias, **THEN** o valor é recusado com erro de validação e o recorte anterior permanece na tela.
- **WHEN** o recorte tem dias sem registro, **THEN** o gráfico e o cálculo de padrão não inventam dado para o dia vazio e não calculam padrão sobre período sem dado suficiente; o estado vazio aparece quando não há nenhum dado.
- **WHEN** o padrão descritivo é calculado, **THEN** ele aparece como contagem descritiva com o período explícito, como sono abaixo de 5 horas antes de irritabilidade alta contado em 60 dias, e nunca como diagnóstico, previsão de surto ou conduta.
- **WHEN** o paciente tenta compartilhar a pauta sem nenhum tópico aprovado, **THEN** o compartilhamento é recusado e nada aparece no briefing; ele pode deixar de compartilhar a qualquer momento e a pauta volta a ficar só com ele.
- **WHEN** o paciente edita um tópico sugerido pela IA, **THEN** o texto aprovado é o dele, a sugestão não sobrescreve a edição e a versão compartilhada é a editada.
- **WHEN** a pergunta ao histórico é vazia ou acima do limite de tamanho definido, **THEN** o envio é recusado com a mensagem junto ao campo e nenhuma busca é disparada.
- **WHEN** o psicólogo pede uma pergunta sobre a área própria do psiquiatra ou sobre conteúdo que não é do paciente vinculado, **THEN** a resposta não extrapola as fontes permitidas e responde que não encontrou ou que a permissão não alcança aquele conteúdo.

### Permissão negada

- **WHEN** um psicólogo sem vínculo ativo tenta abrir `Hoje (âncora)`, `Resumo`, `Linha do tempo`, `Perguntar ao histórico` ou a pauta de paciente que não é do seu cofre, **THEN** o acesso é negado pela RLS sem exibir conteúdo clínico nem revelar se o paciente existe.
- **WHEN** outro profissional da clínica tenta abrir o briefing ou a linha do tempo de paciente de outro cofre, **THEN** o acesso é negado.
- **WHEN** a recepção da clínica, o responsável da clínica ou um usuário da administração interna tenta abrir estas telas, **THEN** o acesso é negado sem exibir resumo, trecho literal, pauta ou gráfico.
- **WHEN** o paciente tenta abrir o briefing, a linha do tempo do psicólogo ou as perguntas do histórico, **THEN** o acesso é negado; ele só acessa a própria pauta e o próprio `Meu histórico`.
- **WHEN** o paciente tenta ver a pauta ou o histórico de outro paciente, **THEN** o acesso é negado sem revelar se existe aquele registro.
- **WHEN** um usuário anônimo ou o psiquiatra que abriu o relatório somente leitura de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) tenta abrir estas telas, **THEN** o acesso é negado.
- **WHEN** o psicólogo tenta gravar a resposta de uma pergunta no prontuário, **THEN** a escrita é negada: a resposta serve só para leitura e consulta, e a evolução continua sendo escrita e assinada em [`prontuario`](./prontuario.md).
- **WHEN** o psicólogo tenta usar o registro documental privado nas perguntas sem ter permitido, **THEN** a leitura é negada pela regra da camada privada de [`prontuario`](./prontuario.md) e a resposta não cita nem resume esse conteúdo.

## 5. Dados, acessos e retenção

### Dados guardados

- **Briefing**: resumo gerado antes da sessão, com trechos literais, citações e link para a origem de cada frase, marca de uso de IA, versão, status e registro de descarte pelo psicólogo; descartável e regenerável.
- **Perguntas ao histórico**: pergunta do psicólogo, resposta com os trechos encontrados, links das fontes, marca de que houve busca com IA e status de "não encontrou"; nada disso é gravado no prontuário.
- **Linha do tempo**: parâmetros de recorte (30, 90 ou 365 dias) e padrões descritivos calculados sob demanda a partir das fontes, sem IA generativa; imagens exportadas para anexar a relatório.
- **Pauta do paciente**: tópicos escritos ou aceitos pelo paciente, sugestão de organização da IA, edições, decisão de compartilhar e versão compartilhada exibida no briefing separada do resumo automático.
- **Índice e citações**: os embeddings da busca semântica e o modelo de embeddings no servidor próprio em São Paulo com vetores no pgvector pertencem ao contrato de [`ia-e-creditos`](./ia-e-creditos.md); aqui ficam a pergunta, a resposta e as referências de origem.
- **Sem cópia das fontes**: diário, tarefas, escalas, sono, sessões e prontuário continuam nos módulos donos; este módulo lê por contrato e guarda a referência à origem, sem virar segundo prontuário nem copiar dado clínico para fora do cofre.

### Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo dono do cofre | Resumo do briefing, descarte, perguntas e resposta consultada; não escreve nas fontes nem no prontuário | `Hoje (âncora)`, `Resumo`, `Linha do tempo`, `Perguntar ao histórico` e a pauta compartilhada do paciente do próprio cofre |
| Paciente | A própria pauta (tópicos, edição, apagar e decisão de compartilhar) | A própria pauta e o próprio `Meu histórico`; não lê briefing, linha do tempo nem perguntas do psicólogo |
| [`ia-e-creditos`](./ia-e-creditos.md) | Não escreve nas fontes; devolve resumo, resposta, citações e sugestão de tópicos | Somente os trechos pseudonimizados necessários, com consentimento de uso de IA |
| [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`agenda-e-sessao`](./agenda-e-sessao.md), [`prontuario`](./prontuario.md), [`relogio-e-sono`](./relogio-e-sono.md) | Donos dos dados-fonte | Não são escritos por este módulo; apenas fornecem leitura por contrato público |
| [`crise-e-seguranca`](./crise-e-seguranca.md) | Fornece o quadro de avisos de risco de `Hoje (âncora)` | Não é acionado pelo briefing nem recebe resposta de pergunta |
| Outro profissional da clínica, responsável da clínica, recepção e administração interna | Não | Não; nenhuma leitura clínica |
| Psiquiatra leitor | Não | Não; só o relatório somente leitura de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Não | Metadados para exportação e pedidos de dados: a pauta e o `Meu histórico` entram no `Baixar meus dados` do paciente (funcionalidade 2) e o briefing, as perguntas e os padrões descritivos entram na exportação completa do psicólogo (funcionalidade 52) |

Toda leitura do psicólogo sobre o paciente passa pela trilha de auditoria de [`fundacao`](./fundacao.md) e aparece nas visões de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) (`Histórico de acessos` e `Quem viu meus dados`). O isolamento é por linha no banco (RLS) e por cofre. A leitura das fontes respeita o consentimento granular ativo de cada tipo de dado em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).

### LGPD, CFP e retenção

- LGPD: os dados-fonte são dado pessoal sensível de saúde (art. 11) e este módulo só lê o que o paciente autorizou em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a revogação de um tipo de dado vale dali em frente, os novos briefings e perguntas deixam de ler aquele tipo e o que já foi gerado segue a guarda. Criptografia em trânsito e em repouso em São Paulo, minimização nos trechos enviados à IA e trilha de auditoria de [`fundacao`](./fundacao.md).
- CFP 01/2009: o paciente tem acesso integral ao próprio prontuário formal; o prontuário e o registro documental são camadas diferentes em [`prontuario`](./prontuario.md), e o registro documental privado só entra nas perguntas se o psicólogo permitir; a busca e o resumo nunca substituem o prontuário nem viram diagnóstico.
- Padrões descritivos: calculados sem IA generativa, sempre com o período explícito, descrevendo o que aconteceu (sono abaixo de 5 horas antes de irritabilidade, contado em 60 dias) e nunca diagnosticando, prevendo surto ou prescrevendo conduta.
- Retenção: o briefing é descartável pelo psicólogo e regenerável; perguntas, respostas, resumos e padrões guardados seguem a política de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) enquanto durar o vínculo e o prazo necessário para conformidade; este módulo não cria prazo próprio de guarda clínica e não altera as duas camadas separadas de [`prontuario`](./prontuario.md): o prontuário formal guardado por 20 anos e o registro documental privado guardado por 5 anos, cujos prazos também são referência em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- Exportação e exclusão: a pauta e o `Meu histórico` entram no `Baixar meus dados` do paciente (funcionalidade 2); briefing, perguntas, respostas e padrões descritivos entram na exportação completa do psicólogo (funcionalidade 52) e nos pedidos de exclusão executados por [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a parte das fontes sob guarda legal permanece com o motivo registrado.
- IA: sempre opcional e revisável pelo psicólogo ou pelo paciente antes de assinar ou salvar qualquer texto; nada gerado por IA é gravado nas fontes ou no prontuário sem revisão humana; o resumo, a resposta e a sugestão de tópicos sempre citam a origem; a resposta sem fonte diz que não encontrou; o paciente aprova a pauta antes de compartilhar; nenhum dado deste módulo treina modelo; o texto da pauta aprovado é do paciente.
- Menor de idade: o consentimento e a identificação do responsável vêm de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a participação do responsável na pauta e no `Meu histórico` segue a decisão em aberto da seção 9.

## 6. Integrações externas e degradação

| Integração | Uso neste módulo | Quando falha ou cai |
| :--- | :--- | :--- |
| [`ia-e-creditos`](./ia-e-creditos.md) (pseudonimização, LLM na AWS Bedrock em São Paulo, embeddings no servidor próprio em São Paulo com pgvector, créditos) | Resumo do briefing com citações, pergunta ao histórico com busca e citações e sugestão de tópicos da pauta | Sem serviço ou sem créditos, o briefing e a linha do tempo seguem com dados das fontes e padrões descritivos sem IA; a pergunta mostra falha tratada e não inventa resposta; a pauta pode ser montada manualmente; nada é gravado no prontuário |
| [`registros-do-paciente`](./registros-do-paciente.md) | Diário, cartão DBT, registro de pensamentos e consultas dos próprios registros para `Meu histórico` | Fonte fora do ar aparece como pendente no briefing, na linha do tempo e no `Meu histórico`; o restante é exibido e nada é copiado de volta |
| [`tarefas-e-escalas`](./tarefas-e-escalas.md) | Tarefas pendentes e respostas de escalas no briefing, na linha do tempo e nas perguntas | Fonte fora do ar deixa o bloco de pendências e escalas pendente, sem inventar resposta nem quebrar o briefing |
| [`agenda-e-sessao`](./agenda-e-sessao.md) (casca `Agenda` e `Sessão`) | Sessões do dia, onde a última sessão parou e o disparo do briefing antes do horário | Sem a sessão ou com a casca fora do ar, `Hoje (âncora)` mostra o estado padrão do bloco de sessões e o briefing continua acessível pelo `Resumo` |
| [`prontuario`](./prontuario.md) | Evoluções assinadas e adendos nas perguntas, no briefing e nos links de origem; registro documental privado só com permissão do psicólogo | Fonte fora do ar não é citada; a resposta mostra que a fonte está pendente e o registro privado sem permissão nunca é lido |
| [`relogio-e-sono`](./relogio-e-sono.md) | Resumo diário de sono, variabilidade cardíaca e passos na linha do tempo e no briefing | Fonte fora do ar deixa a série de sono e atividade pendente; o gráfico mostra as demais séries e o padrão não é calculado sobre dia sem dado |
| [`crise-e-seguranca`](./crise-e-seguranca.md) | Quadro de avisos de risco da tela `Hoje (âncora)` e link para a resposta de risco | Sem aviso ou sem plugue, o ponto mostra o estado padrão; o briefing não responde crise, não aciona gatilho e não entrega aviso de risco |
| [`fundacao`](./fundacao.md) (RLS, trilha de auditoria, registro central de slots, storage da imagem exportada) | Isolamento por cofre e vínculo, trilha de leitura, slots de sessões e risco em `Hoje (âncora)` e guarda da imagem exportada com URL assinada curta | Falha de RLS ou de trilha bloqueia a leitura (falha fechada); falha de storage deixa a exportação de imagem pendente com nova tentativa |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Consentimento granular por tipo de dado para ler as fontes e consentimento de uso de IA; exportação e exclusão | Falha na leitura do consentimento bloqueia a leitura do tipo de dado e a chamada de IA (falha fechada); revogação corta leituras futuras sem apagar o histórico |
| [`contas-e-acesso`](./contas-e-acesso.md) e [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Identidade, sessão curta, papéis e vínculo ativo do paciente | Sessão expirada exige novo login; vínculo encerrado bloqueia novo briefing automático e mantém a leitura do histórico guardado dentro da guarda legal |
| [`assistente-do-paciente`](./assistente-do-paciente.md) | Nenhuma: a conexão restrita do paciente com assistente externo não passa por este módulo e não expõe briefing, histórico nem perguntas | Fora do ar não afeta este módulo; nada do briefing e do histórico é exposto ao assistente do paciente |

Não há conector de casos do psicólogo com assistente de IA de terceiros, nem IA generativa obrigatória em nenhum fluxo daqui. Não há promessa de processamento integralmente em território nacional: banco e arquivos ficam em São Paulo, o modelo de linguagem roda na AWS em São Paulo, os embeddings rodam no servidor próprio em São Paulo e a transcrição de sessão, quando houver, é externa com consentimento em [`ia-e-creditos`](./ia-e-creditos.md).

## 7. Riscos e como desfazer

| Risco | Mitigação | Como desfazer |
| :--- | :--- | :--- |
| IA inventar trecho ou responder sem fonte (clínico) | Toda frase e toda resposta mostram a origem com link; sem trecho de origem a resposta diz que não encontrou; a resposta não grava nada no prontuário e mostra as fontes consultadas | Desligar a busca e o resumo por paciente em [`ia-e-creditos`](./ia-e-creditos.md); a linha do tempo e os padrões descritivos sem IA continuam; corrigir o contrato de citação e reprocessar |
| Padrão descritivo virar diagnóstico ou previsão de surto | Cálculo sem IA generativa, com período explícito e linguagem descritiva; nunca diagnóstico, previsão ou conduta; revisão humana no texto | Remover o padrão da linha do tempo ou ajustar o limiar; reverter a fatia de cálculo sem apagar os dados-fonte |
| Briefing lido por papel sem permissão (recepção, administração, outro profissional, psiquiatra leitor) | RLS por cofre e vínculo, testes de permissão negada por papel, nenhuma tela clínica para esses papéis e trilha de leitura | Revogar o papel em [`contas-e-acesso`](./contas-e-acesso.md), auditar a trilha e corrigir a política de RLS por migração |
| Registro documental privado entrando nas perguntas sem permissão | Permissão explícita do psicólogo, desligada por padrão; a leitura respeita a RLS da camada privada de [`prontuario`](./prontuario.md); teste de permissão negada | Desligar a permissão, remover a resposta gerada e refazer a pergunta sem a camada privada; auditar a trilha |
| Pauta do paciente exibida sem aprovação ou sobrescrita pela IA | A IA só sugere organização; o paciente edita, apaga e decide compartilhar; sem tópico aprovado nada aparece no briefing; a pauta aparece separada do resumo automático | Ocultar a pauta compartilhada por versão, restaurar a versão aprovada anterior e registrar a mudança com o paciente |
| Custo de IA descontrolado em resumo, perguntas e sugestões | IA opcional, resumo gerado por briefing e descartável, cache do resumo por período, limite de perguntas; sem créditos o briefing e a linha do tempo continuam sem IA e a pauta segue manual | Desligar as funções de IA por paciente em [`ia-e-creditos`](./ia-e-creditos.md) e ajustar o limite de perguntas; o histórico e as fontes não são afetados |
| Fonte fora do ar deixando o psicólogo sem nada | Bloco da fonte pendente e exibição do restante; estado padrão do slot quando o plugue não está registrado; nada é inventado | Reprocessar a leitura da fonte; a tela volta ao estado normal sem perda de dados |
| Imagem exportada da linha do tempo vazando para fora do cofre | Exportação gerada no cofre do psicólogo, com dado só do paciente em questão, armazenada em [`fundacao`](./fundacao.md) com URL assinada de curta duração e leitura auditada | Revogar o link, apagar o arquivo exportado e registrar a nova exportação; a trilha aponta quem baixou |
| Briefing ou histórico tratado como prontuário e mantido além do prazo | Fronteira explícita com [`prontuario`](./prontuario.md); briefing descartável; dados-fonte continuam nos donos e seguem a guarda de 20 anos do prontuário formal e de 5 anos do registro documental privado sob [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Executar o descarte do briefing e o pedido de exclusão em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), confirmando na trilha; nada das fontes é destruído por engano |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia mais desligar as funções de IA por paciente; como este módulo não é dono dos dados-fonte e o banco só recebe migração aditiva por fatia, o revert não apaga diário, prontuário, tarefa, escala nem histórico do relógio.

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, dado de saúde, briefing clínico) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Contratos de leitura das fontes (diário, tarefas, escalas, sessões, evoluções assinadas e resumo de sono), permissões e RLS de leitura do briefing, da linha do tempo, das perguntas e da pauta, com trilha de auditoria | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Completa |
| 2 | Funcionalidade 21 — Briefing de 60 segundos e tela `Hoje (âncora)` do psicólogo como casca dona, com slots de sessões, de evolução e de avisos de risco, descarte e regeneração, e estado `Vazio: Hoje do psicólogo` | fatia 1, [`agenda-e-sessao`](./agenda-e-sessao.md), [`crise-e-seguranca`](./crise-e-seguranca.md), [`prontuario`](./prontuario.md) | Completa |
| 3 | Funcionalidade 22 — `Linha do tempo` com sessões, diário, escalas e wearables na mesma linha, zoom de 30, 90 ou 365 dias, padrões descritivos sem IA generativa, estado `Vazio: Linha do tempo`, estado `Carregando: gráfico` e exportação de imagem para anexar a relatório | fatia 1, [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`relogio-e-sono`](./relogio-e-sono.md), [`agenda-e-sessao`](./agenda-e-sessao.md) | Completa |
| 4 | Funcionalidade 23 — Painel lateral `Perguntar ao histórico`, com pergunta em português, resposta com trechos e links das fontes, permissão do registro documental privado, resposta "não encontrou" e sem gravação no prontuário | fatia 1, [`ia-e-creditos`](./ia-e-creditos.md), [`prontuario`](./prontuario.md) | Completa |
| 5 | Funcionalidade 24 — `Pauta` no app do paciente, com tópicos a partir dos próprios registros, sugestão de organização pela IA, edição, decisão de compartilhar e exibição no briefing separada do resumo automático | fatia 1, [`ia-e-creditos`](./ia-e-creditos.md), [`registros-do-paciente`](./registros-do-paciente.md) | Curta |
| 6 | Tela `Resumo` como visão consolidada do paciente, compondo blocos dos módulos donos por slot e abrindo o painel `Registro do paciente` de [`registros-do-paciente`](./registros-do-paciente.md) | fatias 1, 2 e 3 | Curta |
| 7 | Tela `Meu histórico` do paciente consumindo as consultas dos próprios registros de [`registros-do-paciente`](./registros-do-paciente.md), sem criar histórico concorrente naquele módulo | fatia 1, [`registros-do-paciente`](./registros-do-paciente.md) | Curta |
| 8 | Contrato de resumo, busca e sugestão de tópicos em [`ia-e-creditos`](./ia-e-creditos.md), com citações obrigatórias, estado de falha tratado, estado sem créditos e funcionamento sem IA do briefing e da linha do tempo | fatia 1, [`ia-e-creditos`](./ia-e-creditos.md) | Curta |
| 9 | Exportação da linha do tempo em imagem, trilha de leitura e entrada da pauta e do `Meu histórico` no `Baixar meus dados` do paciente (funcionalidade 2) e do briefing, perguntas e padrões na exportação completa do psicólogo (funcionalidade 52) | fatias 2, 3, 4, 5 e 7, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Direta |

Sequência: 1 é base; 2, 3 e 4 podem andar em paralelo depois dela; 5 e 7 destravam o lado do paciente; 6 junta o `Resumo`; 8 fecha o contrato de IA; 9 fecha exportação e trilha. Este módulo é da Onda 9 e consolida módulos das ondas anteriores, incluindo [`crise-e-seguranca`](./crise-e-seguranca.md), [`relogio-e-sono`](./relogio-e-sono.md) e [`prontuario`](./prontuario.md); pode andar em paralelo com [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) e [`clinica`](./clinica.md).

## 9. Decisões em aberto

- Definir o recorte do briefing: quanto antes do horário da sessão ele abre sozinho, se é gerado por sessão ou por paciente e por quanto tempo o resumo fica disponível antes de ser descartado.
- Definir quais fontes entram no briefing e na linha do tempo por padrão e se o psicólogo pode ligar e desligar cada fonte por paciente.
- Definir o número de trechos literais no briefing (dois ou três) e o critério de escolha entre o que o paciente registrou.
- Definir os limiares dos padrões descritivos (por exemplo, quantos dias de sono abaixo de 5 horas antes de irritabilidade alta) e se o psicólogo pode ajustar o limiar.
- Definir como o psicólogo dá o opt-in explícito para o registro documental privado nas perguntas (por pergunta, por paciente ou geral do consultório), mantendo fechado que ele entra desligado por padrão e nunca é lido sem opt-in explícito.
- Definir o que `Meu histórico` mostra: apenas os registros do paciente ou também as evoluções assinadas do prontuário formal, já que o paciente tem acesso integral ao prontuário formal em [`prontuario`](./prontuario.md).
- Definir se o resumo do briefing, a pergunta ao histórico e a sugestão de tópicos da pauta consomem créditos em [`ia-e-creditos`](./ia-e-creditos.md) e quanto, mantendo que sem créditos o briefing e a linha do tempo continuam disponíveis.
- Definir o prazo de retenção das perguntas, respostas, briefings descartados e padrões descritivos, e se entram no `Baixar meus dados` do paciente (funcionalidade 2) além do que já está previsto na seção 5.
- Definir se a pauta compartilhada fica visível no briefing apenas até a próxima sessão ou enquanto o paciente mantiver o compartilhamento, e como ele é avisado de que o psicólogo a leu.
- Definir o formato da imagem exportada da linha do tempo (identificação do paciente, marca d'água e se pode ser anexada a documento emitido em [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md)).
- Definir como o responsável legal de paciente menor de idade participa da pauta e do `Meu histórico`, em conjunto com [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
