# `relogio-e-sono` — Relógio e sono

**Onda 8, ordem 16.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), [`registros-do-paciente`](./registros-do-paciente.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md). Pode andar em paralelo com [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) e [`assistente-do-paciente`](./assistente-do-paciente.md) na Onda 8.

## 1. Problema e quem usa

O paciente relata o sono pela memória, e a memória falha justamente na semana em que o sono cai. Estudos longitudinais citados nas decisões do produto mostram que a queda de sono antecede a hipomania em cerca de oito dias, mas descobrir isso olhando o diário manual depende de o paciente ter lembrado de anotar a própria noite. O relógio mede sono e atividade sem depender de lembrança, desde que o paciente autorize e possa desligar quando quiser.

O módulo integra Apple Health e Health Connect por meio do **Open Wearables hospedado em São Paulo**, coleta e guarda apenas o **resumo diário** dos tipos de dados explicitamente listados e aceitos pelo paciente na tela `Conectar relógio` (no protótipo, horas de sono e passos; a variabilidade cardíaca só é coletada se constar explicitamente dessa tela e for aceita) e coloca esse resumo ao lado do humor e da medicação na linha do tempo e no relatório ao psiquiatra, quando a Onda 9 consumir o contrato neutro. Não há IA generativa aqui e o texto nunca vira previsão de surto nem diagnóstico: no máximo descreve, por contagem, um padrão já observado (por exemplo, sono abaixo de cinco horas antes de irritabilidade alta).

Quem usa:

- **Paciente** (aplicativo Expo, PWA e depois lojas): escolhe Apple Health ou Health Connect na tela `Conectar relógio`, vê o que será lido (`Horas de sono` e `Passos`) e o aviso "Você pode desligar quando quiser", autoriza a coleta e pode revogar a qualquer momento. O consentimento cobre exatamente os tipos exibidos e aceitos na tela; tipo não listado e aceito não é lido nem gravado.
- **Psicólogo** (painel web): vê o resumo diário de sono e atividade ao lado do humor na `Linha do tempo`, no `Relatório` e nos padrões descritivos calculados sem IA generativa, desde que o vínculo esteja ativo, o consentimento de wearables esteja vigente e o plano seja o Plano de topo.
- **Consumidores internos**: [`briefing-e-historico`](./briefing-e-historico.md) monta a linha do tempo e os padrões descritivos; [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) mostra o sono do período; [`registros-do-paciente`](./registros-do-paciente.md) cruza o sono com o diário; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) registra autorização e revogação; [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) libera a leitura e a exibição pelo gate do Plano de topo.

Fronteira: o diário, os lembretes e o histórico do paciente ficam em [`registros-do-paciente`](./registros-do-paciente.md); a linha do tempo, o briefing e os padrões descritivos ficam em [`briefing-e-historico`](./briefing-e-historico.md); o relatório somente leitura fica em [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md); o consentimento granular de wearables fica em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o gate do Plano de topo fica em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md). Não há IA generativa neste módulo, e prontuário, registro documental, escalas e assistente do paciente não recebem dados daqui.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade de [MODULOS.md](../MODULOS.md).

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 17 | Sono e atividade de wearables | Dono: conexão com Apple Health e Health Connect, coleta via Open Wearables em São Paulo, guarda do resumo diário somente dos tipos explicitamente listados e aceitos na tela `Conectar relógio` (horas de sono e passos no protótipo; variabilidade cardíaca só se constar da tela e for aceita), contrato neutro de leitura para a linha do tempo e o relatório consumirem na Onda 9, revogação pelo paciente |
| 22 | Linha do tempo do paciente | Parceiro: a linha do tempo é de [`briefing-e-historico`](./briefing-e-historico.md) (Onda 9); este módulo fornece o resumo diário consentido pelo contrato neutro e o cálculo descritivo sem IA generativa |
| 39 | Relatório para o psiquiatra | Parceiro: o relatório somente leitura é de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) (Onda 9); este módulo fornece o resumo diário consentido pelo contrato neutro, com o consentimento do paciente |
| 54 | Plano de topo | Parceiro: o catálogo de planos e o gate são de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); este módulo só lê e exibe wearables quando o gate do Plano de topo está liberado |

**Fronteiras (não é deste módulo):**

- O diário de ciclagem bipolar, o trilho de TDAH, os lembretes e o histórico do paciente ficam em [`registros-do-paciente`](./registros-do-paciente.md).
- A linha do tempo, o briefing, os padrões descritivos, "pergunte ao histórico" e a pauta ficam em [`briefing-e-historico`](./briefing-e-historico.md).
- O relatório com senha e prazo ao psiquiatra fica em [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md).
- O consentimento granular, a exportação e a exclusão LGPD ficam em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- O catálogo de planos, o preço e o gate do Plano de topo ficam em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md).
- Não há IA generativa, previsão de surto, diagnóstico, conduta, prontuário nem escala clínica neste módulo.

## 3. Telas do protótipo cobertas

Os nomes seguem `docs/prototipo/INVENTARIO.md`; todos os caminhos abaixo existem em `docs/prototipo/telas/`.

| Tela do inventário | Arquivo real | O que cobre neste módulo |
| :--- | :--- | :--- |
| Conectar relógio | `docs/prototipo/telas/paciente-relogio.html` | Tela dona: escolha entre Apple Health e Health Connect, seção `O que será lido` com `Horas de sono` e `Passos`, aviso "Você pode desligar quando quiser" e botão `Conectar Apple Health`. A leitura e a exibição dependem do gate do Plano de topo de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md). A variabilidade cardíaca não é coletada enquanto não constar explicitamente de `O que será lido` e não for aceita pelo paciente nesta tela; ver decisão em aberto | 
| Perfil e meus dados | `docs/prototipo/telas/paciente-perfil.html` | Casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a linha `Relógio` mostra o estado `Não conectado` e leva a `Conectar relógio`. O restante das linhas segue os donos |
| O que compartilhar | `docs/prototipo/telas/paciente-compartilhar.html` | Casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) com o interruptor `Dados do relógio` e a frase "Você pode mudar isso quando quiser"; a autorização de wearables nasce aqui e é registrada em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) |
| O que é compartilhado (painel lateral) | `docs/prototipo/telas/painel-o-que-e-compartilhado.html` | Painel lateral de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) aberto sobre `Acompanhamento`; mostra a linha `Relógio` com valor `não` e a nota "Só ela pode mudar isso, no aplicativo" |
| Linha do tempo | `docs/prototipo/telas/psicologo-paciente-linha-do-tempo.html` | Casca de [`briefing-e-historico`](./briefing-e-historico.md) (Onda 9); consome o resumo diário consentido pelo contrato neutro para exibir a faixa `Sono` ao lado de humor e medicação e o padrão descritivo "Nos últimos 60 dias, o sono abaixo de 5 horas veio antes da irritação 4 vezes", calculado sem IA generativa |
| Carregando: gráfico (estado) | `docs/prototipo/telas/estado-carregando-grafico.html` | Estado de carregamento de gráfico do padrão visual de [`fundacao`](./fundacao.md), mostrado sobre a linha do tempo com o texto `Carregando`; o gráfico concreto fica em [`briefing-e-historico`](./briefing-e-historico.md), aqui ou em [`financeiro-do-consultorio`](./financeiro-do-consultorio.md), reutilizando o mesmo estado sem criar tela nova |
| Relatório | `docs/prototipo/telas/relatorio.html` | Tela de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) (Onda 9); consome o resumo diário consentido pelo contrato neutro e exibe a faixa `Sono` e as mudanças descritivas do período, como a queda de horas de sono entre dois dias |
| Quem viu meus dados | `docs/prototipo/telas/paciente-quem-viu.html` | Casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a leitura do resumo diário pelo psicólogo entra na trilha de auditoria de [`fundacao`](./fundacao.md) e aparece nesta visão do paciente |

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo (Open Wearables, Apple Health ou Health Connect), relógio ou falha difícil de provocar, sempre com o motivo em uma linha no próprio teste.

### Consentimento, autorização e revogação

- **WHEN** o paciente abre `Conectar relógio` e escolhe Apple Health ou Health Connect, **THEN** vê `O que será lido` com `Horas de sono` e `Passos` e o aviso "Você pode desligar quando quiser", e a conexão só é autorizada depois do consentimento de wearables registrado em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), que lista exatamente os mesmos tipos de dados exibidos na tela e só permite coletar e guardar os tipos explicitamente aceitos.
- **WHEN** o payload do Open Wearables ou o pedido de sincronização traz variabilidade cardíaca (ou qualquer tipo) que não está explicitamente listado e aceito na tela de consentimento `Conectar relógio`, **THEN** o backend recusa a coleta e a gravação desse tipo, não guarda o valor e registra o motivo; variabilidade cardíaca só é coletada depois de aparecer explicitamente na tela e ser aceita pelo paciente.
- **WHEN** o paciente tenta conectar o relógio sem consentimento de wearables ativo, **THEN** a conexão é negada, nenhum resumo diário é lido nem gravado e o paciente vê o motivo e o caminho para autorizar em `O que compartilhar`.
- **WHEN** o paciente desliga o interruptor `Dados do relógio` em `O que compartilhar`, **THEN** a revogação é registrada com autor e momento em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), novas sincronizações param, o psicólogo deixa de ver novos resumos e os resumos já gravados seguem a regra de retenção, sem apagamento retroativo indevido.
- **WHEN** o paciente desliga o relógio na própria tela de conexão, **THEN** a fonte é desconectada, o estado em `Perfil e meus dados` volta a `Não conectado`, novas leituras param e o histórico de autorização e revogação permanece registrado.
- **WHEN** o psicólogo tenta mudar o consentimento de wearables do paciente ou ligar ou desligar o relógio por ele, **THEN** a tentativa é negada, nada é alterado e o registro fica na trilha; só o paciente muda a própria autorização.

### Gate do Plano de topo e limites

- **WHEN** o psicólogo está em plano sem wearables (plano grátis ou plano base), **THEN** `Conectar relógio` e a leitura e a exibição de sono e atividade ficam bloqueados e a tela do paciente informa apenas que o recurso não está disponível no plano atual do psicólogo, sem link ou CTA para [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), sem cobrança do psicólogo e sem revelar a assinatura dele, e nenhum dado é lido nem gravado.
- **WHEN** o plano passa a ser o Plano de topo, **THEN** o gate é liberado na próxima verificação e o paciente pode conectar o relógio; **WHEN** o plano deixa de ser o Plano de topo, **THEN** novas leituras e exibições são bloqueadas e os resumos já gravados seguem a regra de retenção.
- **WHEN** o payload do Open Wearables traz um dia com horas de sono fora de faixa, valor ausente ou campo além do resumo diário, **THEN** o registro inválido é recusado ou marcado como incompleto, o dia fica sem valor inventado, nenhum dado granulado é guardado e nenhum texto de previsão é gerado.
- **WHEN** chega mais de uma sincronização para o mesmo paciente, dia e fonte, **THEN** a idempotência mantém um único resumo diário por paciente e por dia, sem duplicar pontos na linha do tempo nem no relatório.
- **WHEN** o paciente pede exportação ou exclusão dos dados do relógio, **THEN** o pedido segue o fluxo de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md): a exportação inclui os resumos diários e o histórico de autorização, e a exclusão respeita a guarda legal e os prazos definidos lá.

### Erro de integração e de sincronização

- **WHEN** o Open Wearables em São Paulo está indisponível ou devolve erro, **THEN** a sincronização fica com estado de falhou, com tentativa registrada e possibilidade de reprocessar, o último resumo válido não é perdido e o paciente vê um estado tratado de erro em vez de dados inventados.
- **WHEN** o paciente nega a permissão de sono ou atividade no Apple Health ou no Health Connect, ou o aparelho não entrega dados, **THEN** a tela mostra estado tratado de permissão negada ou de ausência de dados, nada é inventado, o restante do aplicativo continua funcionando e a próxima sincronização tenta de novo quando a permissão voltar.
- **WHEN** o contrato de leitura de [`briefing-e-historico`](./briefing-e-historico.md) ou de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) está indisponível, **THEN** a coleta continua gravando o resumo diário e o consumidor lê os dados quando voltar, sem dependência reversa e sem perda.
- **WHEN** o paciente registra o diário sem internet em [`registros-do-paciente`](./registros-do-paciente.md) e sincroniza depois, **THEN** o resumo do relógio não sobrescreve nem apaga o diário, e o cruzamento de sono com humor aparece quando os dois lados existirem.
- **WHEN** a trilha de auditoria de [`fundacao`](./fundacao.md) falha ao registrar uma leitura do psicólogo, **THEN** a leitura é negada por falha fechada, sem entregar o resumo diário.

### Limite, validação e ausência de previsão

- **WHEN** o paciente conecta o relógio, **THEN** o módulo guarda somente o resumo diário dos tipos explicitamente listados e aceitos na tela de consentimento `Conectar relógio` (horas de sono e passos no protótipo; variabilidade cardíaca somente se constar da tela e for aceita), com dia e fonte, e não guarda amostras granulares, localização nem histórico bruto do aparelho.
- **WHEN** qualquer fluxo tenta gerar texto de previsão de surto, diagnóstico ou conduta a partir dos dados do relógio, **THEN** isso é bloqueado e não existe IA generativa neste módulo; só é permitido descrever, por contagem e sem IA, um padrão observado com a fonte.
- **WHEN** um dia não tem resumo diário, **THEN** o contrato de leitura marca o dia como ausente e a linha do tempo e o relatório da Onda 9 mostram o dia em branco, sem tratar ausência como zero nem preencher com a média.
- **WHEN** uma requisição de sincronização traz um campo fora do contrato do resumo diário, **THEN** a gravação é recusada com erro de validação e nada é alterado.

### Permissão negada

- **WHEN** um psicólogo sem vínculo ativo ou com vínculo encerrado tenta ler o resumo diário de sono e atividade de um paciente, **THEN** a RLS nega a leitura e nenhum dado é exibido.
- **WHEN** outro profissional da clínica, o responsável da clínica, a recepção ou a administração interna tentam ler o resumo diário de um paciente, **THEN** a RLS nega a leitura e nenhum dado clínico é exibido; a administração interna nunca vê conteúdo clínico.
- **WHEN** o assistente conectado pelo paciente (Claude ou ChatGPT) tenta ler sono, atividade ou qualquer dado de [`relogio-e-sono`](./relogio-e-sono.md), **THEN** a leitura é negada, porque o escopo de [`assistente-do-paciente`](./assistente-do-paciente.md) não inclui wearables, diário nem dado clínico.
- **WHEN** um paciente tenta ler o resumo diário de outro paciente ou um usuário anônimo chama a rota de conexão ou de sincronização, **THEN** o acesso é negado sem revelar dados nem a existência do paciente.
- **WHEN** uma chamada pública tenta gravar ou editar um resumo diário, **THEN** a escrita é negada; só a sincronização de servidor a partir do Open Wearables grava o resumo, e o paciente lê o próprio dado.

## 5. Dados, acessos e retenção

### Dados guardados

- **Resumo diário por paciente**: dia, tipos de dados explicitamente listados e aceitos pelo paciente na tela `Conectar relógio` (horas de sono e passos no protótipo; variabilidade cardíaca somente se constar explicitamente da tela e for aceita), fonte (Apple Health ou Health Connect) e momento da coleta; é o único dado de saúde do relógio guardado, sem amostras granulares nem localização, e nenhum tipo não aceito é coletado ou gravado.
- **Conexão e estado**: fonte escolhida, estado conectado, não conectado ou com erro, último momento de sincronização e último erro; os segredos de vínculo com a fonte ficam no servidor, nunca no cliente.
- **Autorização e revogação**: ligadas ao registro de consentimento de wearables de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), que guarda a lista exata dos tipos exibidos e aceitos, com autor, momento e efeito só para frente.
- **Registro de sincronização**: tentativas, falhas, reprocessamento e chave de idempotência por paciente, dia e fonte; sem conteúdo clínico além do próprio resumo.
- **Trilha de leitura**: quem leu o resumo diário, de qual paciente e quando, na trilha de auditoria de [`fundacao`](./fundacao.md), exibida em `Quem viu meus dados` de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- **Sem IA generativa**: nenhum rascunho, nenhuma previsão de surto, nenhum diagnóstico e nenhum texto terapêutico são gerados ou guardados aqui.

### Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Paciente | Autoriza, desconecta ou revoga a própria fonte de wearables | O próprio resumo diário, o estado da conexão e o próprio histórico de autorizações |
| Psicólogo dono do cofre, com vínculo ativo, consentimento vigente e Plano de topo | Não escreve resumo nem muda consentimento | Resumo diário de sono e atividade do paciente vinculado, na linha do tempo, no relatório e nos padrões descritivos |
| Outro profissional da clínica | Não | Negado, salvo no próprio cofre e para paciente próprio |
| Responsável da clínica, recepção e administração interna | Não | Negado: não leem sono, atividade nem qualquer conteúdo clínico |
| Psiquiatra (futuro, sem cofre ativo) | Não | Somente o que o paciente consentir no relatório de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) |
| Open Wearables em São Paulo | Envia o resumo diário pela integração de servidor | Somente o necessário para agregar e devolver o resumo diário |
| [`briefing-e-historico`](./briefing-e-historico.md), [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md), [`registros-do-paciente`](./registros-do-paciente.md) | Não | Leem o resumo diário pelo contrato neutro publicado em [`fundacao`](./fundacao.md) |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Não | Fornece o gate do Plano de topo, sem receber dado de saúde |

Toda leitura do psicólogo entra na trilha de auditoria de [`fundacao`](./fundacao.md) e aparece nas visões de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md). O isolamento é por linha no banco (RLS), por cofre e por vínculo, com negação por padrão e com a camada consentida entre o cofre do psicólogo e o paciente.

### LGPD, CFP e retenção

- Sono e atividade são **dado pessoal sensível de saúde** (LGPD, art. 11) e só são tratados com consentimento granular de wearables em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), que informa de forma prévia e explícita cada tipo de dado (art. 9), incluindo a variabilidade cardíaca se e somente se ela constar da tela `Conectar relógio` e for aceita; o backend só coleta e guarda os tipos aceitos, revogáveis a qualquer momento e com efeito só para frente.
- O dado de saúde do relógio fica no Open Wearables hospedado em São Paulo e no banco em São Paulo; a transcrição externa de [`ia-e-creditos`](./ia-e-creditos.md) não passa por aqui, e este módulo não promete nem escreve "100% processado no Brasil".
- A leitura e a exibição dependem do gate do Plano de topo de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), verificado no servidor e não só na tela.
- O resumo diário não vira prontuário formal nem registro documental privado: a guarda de 20 anos e a de 5 anos pertencem a [`prontuario`](./prontuario.md) e [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md). O prazo de guarda do resumo diário do relógio segue a política de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e está na lista de decisões em aberto.
- O psicólogo não pode alterar nem apagar resumo diário; o paciente revoga a fonte e pede exportação ou exclusão pelo fluxo de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- O texto exibido e os padrões descritivos obedecem ao design system de [`fundacao`](./fundacao.md): azul para o que o paciente registrou, sem cor de risco fora de risco à vida e sem movimento na tela de risco.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando falha ou cai |
| :--- | :--- | :--- |
| Open Wearables hospedado em São Paulo | Agregar somente os tipos explicitamente aceitos pelo paciente na tela de consentimento (no protótipo, sono e atividade) de Apple Health e Health Connect e devolver o resumo diário | A sincronização recusa tipos não aceitos e registra falhou com tentativa e reprocessamento, o último resumo válido permanece, o paciente vê estado tratado de erro e nada é inventado. A integração fica atrás de uma porta isolada neste módulo, para troca por configuração sem mudar o mapa |
| Apple Health e Health Connect (no aparelho, pelo app Expo) | Fonte do sono e da atividade | Permissão negada ou aparelho sem dados viram estado tratado na tela, sem bloquear o resto do app e sem preencher valor por conta própria; ao voltar a permissão, a próxima sincronização tenta de novo |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Consentimento de wearables, revogação, exportação e exclusão | Sem consentimento ativo ou com o módulo indisponível, a operação falha fechada: nada é lido nem gravado e o paciente vê o motivo |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Gate do Plano de topo que libera leitura e exibição de wearables | Sem o gate ou com o plano fora do Plano de topo, a leitura e a exibição ficam bloqueadas com estado de limite; nada é liberado por padrão |
| [`fundacao`](./fundacao.md) (RLS, storage em São Paulo, trilha de auditoria e contrato central) | Isolamento por cofre e vínculo, guarda do resumo, auditoria de leitura e contrato neutro de consulta | Falha de auditoria nega a leitura por falha fechada; falha de contrato deixa o consumidor sem dados e mantém a coleta gravando; nada sai do cofre |
| [`registros-do-paciente`](./registros-do-paciente.md), [`briefing-e-historico`](./briefing-e-historico.md), [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) | Cruzamento com o diário, linha do tempo, padrões descritivos e relatório | Consumidor fora do ar não para a coleta; os dados ficam disponíveis para leitura posterior pelo contrato neutro |
| Fontes externas de tipografia (como no protótipo) | Renderizar Schibsted Grotesk e Literata | Sem a fonte externa, cai para a fonte de reserva do sistema e a tela continua legível, sem bloquear conexão nem exibição |

Não há IA generativa, LLM, transcrição nem previsão de surto neste módulo.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Coleta ou guarda além do resumo diário ou de tipo não aceito | Sigilo e LGPD | Contrato de payload fixo apenas nos tipos explicitamente listados e aceitos na tela de consentimento (horas de sono e passos no protótipo; variabilidade cardíaca só se constar da tela e for aceita); validação recusa tipo não aceito e campo extra; teste de payload garante que variabilidade cardíaca não listada e amostra granular não são guardadas | Reverter a fatia por `git revert`, revogar a conexão e apagar o que estiver fora do contrato pela trilha de exclusão de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) |
| Leitura sem consentimento ou depois da revogação | Sigilo e LGPD | Consentimento de wearables verificado no servidor em toda leitura e sincronização; RLS por cofre e vínculo; revogação imediata testada; falha fechada | Revogar a fonte e a autorização; corrigir a política por migração aditiva; auditar as leituras na trilha |
| Burla do gate do Plano de topo | Dinheiro e contrato | Gate lido de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) no servidor, com teste de plano sem wearables e de troca de plano | Fechar o gate por configuração; reverter a fatia do plugue sem apagar resumo já gravado |
| Dado do relógio lido como diagnóstico ou previsão de surto | Clínico e norma | Sem IA generativa; só descrição por contagem com fonte; texto proibido de previsão, diagnóstico e conduta coberto por teste de conteúdo | Remover o texto ou o cálculo por `git revert`; corrigir a redação na linha do tempo e no relatório pelos módulos donos |
| Integração lenta, fora do ar ou duplicada | Produto e dados | Porta isolada, estado de falhou com tentativa, reprocessamento, chave de idempotência por paciente, dia e fonte; falha não apaga o último resumo válido | Reprocessar a fila pendente; reverter a fatia do adaptador e voltar ao último estado válido; o histórico permanece exportável |
| Nomes, clínica, recepção ou administração interna vendo sono do paciente | Sigilo | Matriz de permissões de [ARQUITETURA.md](../ARQUITETURA.md) coberta por testes de integração com RLS real, inclusive o assistente conectado | Revogar o papel em [`contas-e-acesso`](./contas-e-acesso.md); auditar a trilha; corrigir a política por migração |
| Dependência do Open Wearables ou mudança de fornecedor | Fornecedor | Integração isolada atrás de porta, como decidido em [MODULOS.md](../MODULOS.md); backup e operação em São Paulo | Trocar o adaptador por configuração após decisão do Lucas; manter o resumo já gravado e o contrato de leitura |
| Aparelho sem permissão, troca de celular ou relógio novo param a sincronização | Produto | Estado visível de permissão negada e de sem dados; reconexão guiada; dia sem coleta fica em branco, sem valor inventado | Pedir nova conexão no app; reprocessar o período quando a fonte voltar; não apagar os dias anteriores válidos |
| Resumo diário guardado além do prazo ou usado como prontuário | Norma | Resumo separado de prontuário e registro documental; retenção sob [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); pedido de exclusão registrado | Executar o pedido de exclusão em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e confirmar na trilha |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia, revogar a conexão e, quando for o caso, desligar o gate de wearables; como a migração é aditiva por fatia, o histórico continua exportável e nenhum dado do paciente é destruído pelo revert.

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, consentimento, dados de saúde) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base de conexão de wearables: consentimento de wearables em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), estado de conexão e revogação, RLS por cofre e vínculo, trilha de auditoria de leitura e porta isolada para o Open Wearables em São Paulo | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Completa: dado de saúde sensível e consentimento revogável |
| 2 | Gate do Plano de topo: leitura do gate de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) para liberar ou bloquear `Conectar relógio`, a leitura e a exibição, com estado de limite que na tela do paciente só informa indisponibilidade no plano atual do psicólogo, sem link/CTA de assinatura nem cobrança | fatia 1, [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Curta: regra de plano e estado de limite |
| 3 | Funcionalidade 17 — Tela `Conectar relógio`: Apple Health e Health Connect, `O que será lido`, aviso "Você pode desligar quando quiser", conectar, desligar, estados de não conectado, sem permissão e erro, e entrada pela linha `Relógio` de `Perfil e meus dados` | fatia 1, fatia 2 | Curta: tela e estados de integração |
| 4 | Sincronização e resumo diário: coleta só do resumo diário dos tipos explicitamente listados e aceitos na tela `Conectar relógio` (horas de sono e passos; variabilidade cardíaca só se constar da tela e for aceita), rejeita tipo não aceito, idempotência por paciente, dia e fonte, falha com tentativa e reprocessamento, recusa de campo fora do contrato | fatia 1 | Completa: integração externa e dado de saúde |
| 5 | Funcionalidade 22 — Contrato neutro de leitura em [`fundacao`](./fundacao.md) e cálculo/resumo descritivo sem IA generativa para a Onda 9: [`briefing-e-historico`](./briefing-e-historico.md) e [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) consomem o resumo diário e o cálculo por contagem, e [`registros-do-paciente`](./registros-do-paciente.md) cruza com o diário; sem apresentação na Linha do tempo nem faixa `Sono` no Relatório, que pertencem à Onda 9, e sem texto de previsão de surto | fatia 4, [`fundacao`](./fundacao.md), [`registros-do-paciente`](./registros-do-paciente.md) | Curta: contrato de leitura e cálculo descritivo |
| 6 | Estados e acessibilidade: `Carregando: gráfico` reutilizado de [`fundacao`](./fundacao.md), dia em branco, sem permissão, erro de sincronização e revogação em um toque | fatia 3, fatia 4 | Direta: estados visuais e texto |
| 7 | Exportação, exclusão e visão de acesso: resumo diário e histórico de autorização na exportação de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), pedido de exclusão com guarda e leitura do psicólogo em `Quem viu meus dados` | fatia 1, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Curta: LGPD e auditoria |
| 8 | Testes de permissão negada e isolamento: psicólogo sem vínculo, outro profissional, responsável, recepção, administração interna, psiquiatra, assistente conectado e anônimo, com RLS real | fatia 1 | Direta: matriz de papéis de [ARQUITETURA.md](../ARQUITETURA.md) |
| 9 | Texto e política de retenção do resumo diário alinhados a [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e ao texto público de [`site-publico`](./site-publico.md) | fatia 1 | Mínima: texto e configuração de prazo |

Sequência: 1 é base; 2 e 4 podem andar em paralelo depois de 1; 3 depois de 2; 5 depois de 4; 6 depois de 3 e 4; 7, 8 e 9 depois de 1. Nenhuma fatia depende de módulo de onda posterior.

## 9. Decisões em aberto

- **Inclusão e texto da tela sobre variabilidade cardíaca.** O escopo de [MODULOS.md](../MODULOS.md) cita horas de sono, variabilidade cardíaca e passos, mas `paciente-relogio.html` lista em `O que será lido` apenas `Horas de sono` e `Passos`. Decidir se a variabilidade cardíaca entra no escopo e qual texto explícito a lista na tela de consentimento (com aceite do paciente) ou se fica fora do escopo; em nenhuma hipótese há coleta silenciosa, porque o backend só coleta e guarda os tipos explicitamente listados e aceitos na tela.
- **Prazo de guarda do resumo diário.** Definir por quanto tempo o resumo diário de sono e atividade fica guardado depois do fim do vínculo ou da revogação, alinhado à política de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e distinto dos prazos de 20 anos do prontuário formal e de 5 anos do registro documental e das cópias.
- **O que acontece com o dado já gravado quando o plano sai do Plano de topo ou o paciente revoga.** Confirmar que o psicólogo deixa de ver novos resumos, se mantém leitura do histórico já autorizado até o fim do vínculo e como o paciente é informado.
- **Uso de passos e atividade na linha do tempo.** Definir se passos entram no gráfico e nos padrões descritivos ou se só o sono (e a variabilidade cardíaca, se incluída no escopo e consentida na tela) é exibido ao lado do humor, para não gerar ruído clínico.
- **Limiares dos padrões descritivos.** Definir se o limiar como "sono abaixo de 5 horas antes de irritabilidade alta" é fixo ou configurável pelo psicólogo e como o cálculo descritivo exposto por este módulo pelo contrato neutro de [`fundacao`](./fundacao.md) é consumido por [`briefing-e-historico`](./briefing-e-historico.md).
- **Dia sem coleta.** Confirmar que ausência de dado aparece em branco, sem zero e sem preenchimento pela média, e como o paciente vê a diferença entre dia sem uso do relógio e dia com permissão negada.
- **Acesso ao Apple Health pelo PWA.** Definir como fica a leitura de Apple Health e Health Connect enquanto o app não estiver publicado nas lojas e qual é o estado mostrado ao paciente no PWA.
- **Operação e contrato do Open Wearables.** Definir responsabilidades de operação, backup, disponibilidade, segredos e tratamento como operador de dados do Open Wearables hospedado em São Paulo, sem trocar o fornecedor decidido.
- **Consentimento no relatório ao psiquiatra.** Confirmar se o consentimento de wearables já cobre a exibição do sono no relatório de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) ou se o paciente escolhe isso ao gerar cada link.
- **Retenção do histórico de autorização e revogação.** Definir o prazo do registro de autorização e revogação e se ele acompanha a trilha de auditoria de [`fundacao`](./fundacao.md) e de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
