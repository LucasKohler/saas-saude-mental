# `assistente-do-paciente` — Assistente do paciente

**Onda 8, ordem 17.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`crise-e-seguranca`](./crise-e-seguranca.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`agenda-e-sessao`](./agenda-e-sessao.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md). Pode andar em paralelo com [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) e [`relogio-e-sono`](./relogio-e-sono.md) na Onda 8.

## 1. Problema e quem usa

O paciente quer perguntar ao próprio assistente, no Claude ou no ChatGPT, quando é a próxima sessão, quais tarefas estão pendentes, quais orientações recebeu e como chegar ao plano de segurança e aos números de crise. Fazer isso por conta própria exigiria copiar e colar dados clínicos no assistente externo, o que ninguém controla. O módulo conecta o paciente ao **próprio** assistente com um escopo estreito e read-only, ativado pelo psicólogo por paciente, com o paciente vendo exatamente o que o assistente pode ver, podendo desligar a qualquer momento.

A regra central é a do pedido, das decisões do produto e de [MODULOS.md](../MODULOS.md): **o assistente é só do paciente e nunca lê prontuário, registro documental privado, escalas clínicas, diário ou áudios**. Não é terapeuta artificial: não dá diagnóstico, não interpreta diário, não conversa como terapeuta e não escreve nada no prontuário nem em qualquer registro clínico. Em crise, encaminha para o plano de segurança e os números **CVV 188** e **SAMU 192**, que vêm de [`crise-e-seguranca`](./crise-e-seguranca.md), sem improvisar resposta clínica. O conector de casos do psicólogo com Claude ou ChatGPT (MCP clínico) é fora de escopo por decisão registrada.

Quem usa:

- **Paciente** (aplicativo Expo, PWA e depois lojas): liga o próprio Claude ou ChatGPT na tela `Conectar assistente`, vê `Ele pode ver` (**Agenda**, **Tarefas**, **Orientações**, **Plano de segurança**) e `Ele não vê` (**Diário e áudios**, **Escalas**, **Prontuário**), consulta `Ver o que ele já consultou` e desliga quando quiser.
- **Psicólogo** (painel web): ativa por paciente no interruptor `Paciente pode conectar o Claude ou o ChatGPT` da tela `Acompanhamento`, cuja explicação é "Só agenda, tarefas, orientações e plano de segurança". Não existe conector para o lado do psicólogo.
- **Consumidores internos**: [`agenda-e-sessao`](./agenda-e-sessao.md) fornece a próxima sessão; [`tarefas-e-escalas`](./tarefas-e-escalas.md) fornece tarefas e orientações recebidas; [`crise-e-seguranca`](./crise-e-seguranca.md) fornece o plano de segurança e os números de crise; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) registra autorização e revogação e mostra o acesso em `Quem viu meus dados`; [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) é dono da casca `Acompanhamento` onde a ativação é plugada por slot do contrato central de [`fundacao`](./fundacao.md).

Fronteira: a agenda e a próxima sessão ficam em [`agenda-e-sessao`](./agenda-e-sessao.md); as tarefas e orientações ficam em [`tarefas-e-escalas`](./tarefas-e-escalas.md); o plano de segurança e os números de crise ficam em [`crise-e-seguranca`](./crise-e-seguranca.md); a ativação por paciente é plugue na casca de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md); o consentimento e a revogação ficam em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); diário, áudios, escalas clínicas, prontuário formal e registro documental privado nunca são expostos aqui.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade de [MODULOS.md](../MODULOS.md).

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 18 | Agenda e orientações no próprio assistente | Dono: ativação pelo psicólogo por paciente, conexão do paciente ao próprio Claude ou ChatGPT, escopo restrito de próxima sessão, tarefas e orientações recebidas e plano de segurança com os números de crise, com ligar, ver o que acessa e desligar; primeira fatia é o botão de interesse no PWA |
| 14 | Tarefas e leituras guiadas | Parceiro: as tarefas e orientações são de [`tarefas-e-escalas`](./tarefas-e-escalas.md); o assistente lê em modo somente leitura as tarefas pendentes e as orientações recebidas, sem escrever nem marcar como feita |
| 19 | Plano de segurança a um toque | Parceiro: o plano de segurança e os números de crise são de [`crise-e-seguranca`](./crise-e-seguranca.md); o assistente lê o plano e os números CVV 188 e SAMU 192 e encaminha o paciente para eles, sem substituir o botão fixo do app |

**Fora do escopo deste módulo (e nunca exposto ao assistente):**

- Prontuário formal e registro documental privado de [`prontuario`](./prontuario.md): **nunca lidos** pelo assistente.
- Escalas clínicas de [`tarefas-e-escalas`](./tarefas-e-escalas.md) (PHQ-9, GAD-7, ASRS, MDQ, HCL-32 e outras): **nunca lidas** pelo assistente.
- Diário, áudios, registro de pensamentos e cartão DBT de [`registros-do-paciente`](./registros-do-paciente.md): **nunca lidos** e sem interpretação de diário.
- Sono e atividade de [`relogio-e-sono`](./relogio-e-sono.md): fora do escopo do assistente.
- Conector de casos do psicólogo com Claude ou ChatGPT (MCP clínico): fora de escopo por decisão de [MODULOS.md](../MODULOS.md), seção 7, e das decisões do produto.
- Conversa terapêutica, diagnóstico, conduta e prescrição: proibidos.

## 3. Telas do protótipo cobertas

Os nomes seguem `docs/prototipo/INVENTARIO.md`; todos os caminhos abaixo existem em `docs/prototipo/telas/`.

| Tela do inventário | Arquivo real | O que cobre neste módulo |
| :--- | :--- | :--- |
| Conectar assistente | `docs/prototipo/telas/paciente-assistente.html` | Tela dona: linhas `Claude` (com `Desligar` quando ligado) e `ChatGPT` (com `Ligar`), seção `Ele pode ver` com `Agenda`, `Tarefas`, `Orientações` e `Plano de segurança`, seção `Ele não vê` com `Diário e áudios`, `Escalas` e `Prontuário`, e o link `Ver o que ele já consultou` |
| Acompanhamento | `docs/prototipo/telas/psicologo-paciente-acompanhamento.html` | Casca de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md); este módulo pluga a ativação por paciente no interruptor `Paciente pode conectar o Claude ou o ChatGPT`, com a explicação "Só agenda, tarefas, orientações e plano de segurança", como extensão registrada no contrato central de [`fundacao`](./fundacao.md) |
| O que é compartilhado (painel lateral) | `docs/prototipo/telas/painel-o-que-e-compartilhado.html` | Painel lateral de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) aberto sobre `Acompanhamento`; no fundo aparece o mesmo interruptor de ativação do assistente e no painel a nota "Só ela pode mudar isso, no aplicativo", que vale para o consentimento granular |
| Perfil e meus dados | `docs/prototipo/telas/paciente-perfil.html` | Casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); a linha `Assistente` mostra o estado atual (`Claude`) e leva a `Conectar assistente` |
| Quem viu meus dados | `docs/prototipo/telas/paciente-quem-viu.html` | Casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); lista o assistente conectado como quem acessou, com o que abriu e quando (no protótipo, `Claude` na linha de `tarefas`). É a fonte de `Ver o que ele já consultou` e da transparência do lado do paciente |
| Plano de segurança | `docs/prototipo/telas/paciente-plano-seguranca.html` | Tela de [`crise-e-seguranca`](./crise-e-seguranca.md) com `Ligar para o CVV, 188` e `Ligar para o SAMU, 192`; o assistente lê o plano e esses números e encaminha para eles, sem criar tela nova aqui |
| Tarefas | `docs/prototipo/telas/paciente-tarefas.html` | Tela de [`tarefas-e-escalas`](./tarefas-e-escalas.md) com as tarefas e orientações recebidas; é a fonte que o assistente lê em modo somente leitura, apenas para orientar o paciente, sem marcar nem responder por ele |
| Minha sessão | `docs/prototipo/telas/paciente-sessao.html` | Tela de [`agenda-e-sessao`](./agenda-e-sessao.md) com data, horário e modalidade da próxima sessão; é a fonte da resposta sobre a próxima sessão. Pagamento, confirmação e chamada continuam em [`agenda-e-sessao`](./agenda-e-sessao.md) e [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) |

Observação de cobertura: o botão de interesse no PWA citado em [MODULOS.md](../MODULOS.md) como primeira fatia não tem arquivo próprio no inventário; a entrada existente para o paciente é a linha `Assistente` em `paciente-perfil.html`, que abre `Conectar assistente`. O botão de interesse é um estado adicional da mesma tela e não cria módulo novo.

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo (Claude ou ChatGPT), relógio ou falha difícil de provocar, sempre com o motivo em uma linha no próprio teste.

### Escopo restrito e encaminhamento para crise

- **WHEN** o psicólogo ativa por paciente e o paciente liga o próprio Claude ou ChatGPT, **THEN** o assistente consegue ver a próxima sessão de [`agenda-e-sessao`](./agenda-e-sessao.md), as tarefas e orientações recebidas de [`tarefas-e-escalas`](./tarefas-e-escalas.md) e o plano de segurança com os números **CVV 188** e **SAMU 192** de [`crise-e-seguranca`](./crise-e-seguranca.md), e `Ele pode ver` lista exatamente **Agenda**, **Tarefas**, **Orientações** e **Plano de segurança**.
- **WHEN** o assistente conectado tenta ler prontuário formal, registro documental privado, escalas clínicas, diário, áudios, registro de pensamentos, cartão DBT ou qualquer dado fora do escopo, **THEN** o contrato e a RLS negam a leitura, nenhum conteúdo é devolvido e a tentativa fica na trilha de auditoria de [`fundacao`](./fundacao.md) e em `Ver o que ele já consultou` / `Quem viu meus dados`.
- **WHEN** o paciente pergunta ao assistente algo sobre diagnóstico, medicação, interpretação do diário, escala ou conversa terapêutica, **THEN** o assistente não recebe ferramenta nem dado para isso, o módulo não oferece esse escopo e a tela e o contrato deixam claro que ele não substitui o psicólogo nem faz terapia.
- **WHEN** o paciente procura ajuda em crise ou relata risco, **THEN** o assistente devolve apenas o plano de segurança e os números **CVV 188** e **SAMU 192**, orienta a usar o botão fixo `Preciso de ajuda agora` e não dá diagnóstico, não interpreta o diário e não faz atendimento de emergência; o aviso de risco ao psicólogo continua sendo de [`crise-e-seguranca`](./crise-e-seguranca.md).
- **WHEN** o paciente pergunta a data ou o horário da próxima sessão e não há sessão marcada, **THEN** o assistente recebe estado vazio e responde que não há sessão marcada, sem inventar data, horário ou link.
- **WHEN** o paciente tenta usar o assistente para alterar ou marcar tarefa, confirmar sessão, pagar ou gravar algo, **THEN** a escrita é negada, porque o conector é somente leitura e as ações continuam nos módulos donos.

### Ativação, autorização e revogação

- **WHEN** o psicólogo desliga o interruptor `Paciente pode conectar o Claude ou o ChatGPT` no `Acompanhamento`, **THEN** a ativação daquele paciente fica inativa, qualquer conexão ativa é cortada e o paciente vê a tela explicando que depende da ativação do psicólogo, sem conseguir ligar.
- **WHEN** o paciente liga o Claude ou o ChatGPT depois da ativação, **THEN** a autorização é registrada em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) com autor, momento, provedor e escopo, e o paciente vê `Ele pode ver` e `Ele não vê`.
- **WHEN** o paciente desliga (`Desligar`), **THEN** o token de acesso é invalidado, a próxima consulta do assistente é negada, o histórico de autorização e revogação permanece registrado e a linha volta a `Ligar`.
- **WHEN** o paciente revoga o consentimento de participação ou compartilhamento em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), **THEN** a conexão falha fechada, o assistente deixa de ler na hora e o paciente vê o estado da revogação.
- **WHEN** um psicólogo tenta usar um conector de casos no próprio Claude ou ChatGPT, **THEN** o sistema não oferece esse conector, porque é fora de escopo, e nenhum dado clínico do psicólogo é exposto.

### Erro de integração e de sincronização

- **WHEN** o handshake de autorização com o Claude ou o ChatGPT falha ou expira, **THEN** a conexão não é marcada como ativa, o paciente vê estado tratado de erro com nova tentativa, nenhum dado é exposto e a revogação continua disponível.
- **WHEN** o serviço externo do assistente está indisponível ou responde com erro, **THEN** a consulta falha do lado do provedor, o módulo mantém o estado de conexão e o registro de revogação, o paciente pode desligar e o aplicativo continua com o plano de segurança, `Minha sessão` e `Tarefas` funcionando sem o assistente.
- **WHEN** um dos módulos-fonte ([`agenda-e-sessao`](./agenda-e-sessao.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md) ou [`crise-e-seguranca`](./crise-e-seguranca.md)) está indisponível, **THEN** o assistente recebe erro explícito de escopo indisponível em vez de dado antigo ou inventado, os outros escopos continuam funcionando e o paciente vê o estado tratado no aplicativo.
- **WHEN** a revogação acontece enquanto uma consulta está em andamento, **THEN** a próxima requisição é negada e a resposta em trânsito não renova autorização nem aparece como nova leitura autorizada.
- **WHEN** a trilha de auditoria de [`fundacao`](./fundacao.md) falha ao registrar uma leitura do assistente, **THEN** a leitura é negada por falha fechada, sem entregar agenda, tarefa ou plano de segurança.

### Limite e validação

- **WHEN** o paciente liga o ChatGPT enquanto o Claude ainda está ligado, **THEN** o módulo aplica o limite configurável de conectores simultâneos, sem fixar 1 em código: com o limite em 1, pede para desligar o primeiro antes de ligar o segundo; com o limite em 2, mantém os dois conectados, cada um com autorização, escopo e registro de consultas próprios, sem dois acessos do mesmo provedor.
- **WHEN** o assistente pede dados além do contrato, como lista de pacientes, histórico completo, exportação em massa, anexos, evoluções ou escalas, **THEN** o contrato recusa o pedido com erro de limite de escopo e não devolve dado parcial.
- **WHEN** o paciente pede para ligar o assistente sem ativação do psicólogo, **THEN** a tela não permite ligar e explica que falta a ativação pelo psicólogo.
- **WHEN** chega uma chamada com parâmetro de escopo desconhecido ou provedor fora de Claude e ChatGPT, **THEN** a requisição é recusada com erro de validação e nada é alterado.
- **WHEN** o paciente abre `Ver o que ele já consultou`, **THEN** vê apenas as consultas do próprio assistente, com o escopo e o momento, em lista paginada, sem expor dados de outro paciente.

### Permissão negada

- **WHEN** um psicólogo sem vínculo ativo tenta ativar ou desativar o assistente de um paciente que não é seu, **THEN** a ação é negada pela RLS e nada é alterado.
- **WHEN** outro profissional da clínica, o responsável da clínica, a recepção, a administração interna ou o psiquiatra tentam ler a conexão, o histórico de consultas ou qualquer conteúdo do assistente, **THEN** o acesso é negado e nenhum dado clínico é exibido; a administração interna nunca vê conteúdo clínico.
- **WHEN** um paciente tenta ler ou alterar a conexão de outro paciente, ou um usuário anônimo chama a rota do assistente, **THEN** o acesso é negado sem revelar dados nem a existência do paciente.
- **WHEN** o assistente tenta escrever em prontuário, diário, escala, agenda ou tarefa, **THEN** a escrita é negada em qualquer rota, porque o conector é somente leitura.
- **WHEN** um texto de conversa do paciente tenta instruir o assistente a ignorar o escopo e abrir prontuário, escalas ou diário, **THEN** a ferramenta não existe no contrato e a tentativa é negada, sem alargar o escopo por instrução em texto.

## 5. Dados, acessos e retenção

### Dados guardados

- **Ativação por paciente**: paciente, psicólogo responsável, estado ativo ou inativo, autor e momento; registrada por este módulo e exibida por plugue na casca `Acompanhamento` de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md).
- **Conexão do paciente com o próprio assistente**: provedor (Claude ou ChatGPT), estado ligado ou desligado, credencial de autorização guardada de forma segura no servidor, autor e momento de ligar e desligar; a credencial não é conteúdo clínico e nunca vai para o cliente.
- **Autorização e revogação**: registradas em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) com autor, momento, provedor e escopo; efeito só para frente, histórico preservado.
- **Escopo fixo exposto**: próxima sessão, tarefas e orientações recebidas, plano de segurança e números de crise **CVV 188** e **SAMU 192**. O conector não copia dado clínico para um banco próprio: consulta os módulos donos pelo contrato neutro de [`fundacao`](./fundacao.md) na hora da leitura.
- **Registro de consultas do assistente**: provedor, escopo consultado, paciente, momento e resultado, na trilha de auditoria de [`fundacao`](./fundacao.md), exibido em `Ver o que ele já consultou` e em `Quem viu meus dados` de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); sem conteúdo clínico detalhado no log.
- **Nunca guardado nem exposto aqui**: prontuário formal, registro documental privado, escalas clínicas, diário, áudios, transcrição, cartão DBT, sono e atividade de wearables, diagnóstico e texto terapêutico.

### Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Paciente | Liga e desliga o próprio assistente e revoga a própria autorização | O que o assistente pode ver, o que ele não vê, o estado da conexão e o que ele já consultou |
| Psicólogo dono do cofre, com vínculo ativo | Ativa ou desativa o assistente por paciente | O estado de ativação do próprio paciente; não recebe o conteúdo consultado pelo assistente |
| Outro profissional da clínica | Não | Negado, salvo no próprio cofre e para paciente próprio |
| Responsável da clínica, recepção, administração interna e psiquiatra (futuro) | Não | Negado; a administração interna nunca vê conteúdo clínico |
| Claude ou ChatGPT conectado pelo paciente | Não escreve em nenhum módulo | Somente o escopo autorizado, pelo contrato neutro e em modo somente leitura: próxima sessão, tarefas e orientações recebidas, plano de segurança e números de crise |
| [`agenda-e-sessao`](./agenda-e-sessao.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`crise-e-seguranca`](./crise-e-seguranca.md) | Donos dos dados que expõem | Fornecem o dado ao conector pelo contrato público, sem receber escrita de volta |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Registra autorização e revogação | Autoriza a leitura e mostra o acesso em `Quem viu meus dados` |

Toda leitura do assistente entra na trilha de auditoria de [`fundacao`](./fundacao.md) e aparece nas visões de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md). O isolamento é por linha no banco (RLS), por cofre e por vínculo, com negação por padrão.

### LGPD, CFP e retenção

- O escopo inclui dado de saúde (plano de segurança e orientações), então a conexão só existe com ativação do psicólogo e autorização do paciente, registradas em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), revogáveis a qualquer momento e com efeito só para frente.
- O provedor (Claude ou ChatGPT) é escolhido e conectado pelo paciente, fora do ambiente da clínica; a tela mostra o que ele pode ver e o que não vê, e o consentimento registra o provedor escolhido. O módulo não promete "100% processado no Brasil" e não envia dado clínico de prontuário, escalas ou diário.
- O conector é somente leitura e sem IA própria: o modelo é o do provedor escolhido pelo paciente; nenhum dado é usado para treinar modelo por este módulo.
- A ativação, a conexão e o registro de consultas são mantidos enquanto durar o vínculo e depois pelo prazo necessário para demonstrar conformidade com a LGPD e com a trilha de auditoria de [`fundacao`](./fundacao.md); o prazo próprio está na lista de decisões em aberto, alinhado a [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- O paciente pode desligar ou pedir exportação e exclusão dos dados de conexão pelo fluxo de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o histórico de revogação permanece para comprovar conformidade.
- O texto de emergência e o aviso de que o app não é serviço de emergência ficam alinhados a [`crise-e-seguranca`](./crise-e-seguranca.md) e a [`site-publico`](./site-publico.md).

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando falha ou cai |
| :--- | :--- | :--- |
| Claude e ChatGPT (serviço externo escolhido pelo paciente) | Conector restrito de leitura, com ligar, ver o que acessa e desligar | Handshake que falha não ativa a conexão e mostra erro tratado; consulta que falha não amplia escopo nem perde a revogação local; o paciente pode desligar e continuar usando o aplicativo. A integração fica atrás de uma porta isolada neste módulo, para troca por configuração sem mudar o mapa |
| [`agenda-e-sessao`](./agenda-e-sessao.md) | Próxima sessão (data, horário e modalidade) | Indisponível vira erro explícito de escopo para o assistente, sem inventar sessão; o paciente continua vendo `Minha sessão` no app |
| [`tarefas-e-escalas`](./tarefas-e-escalas.md) | Tarefas e orientações recebidas | Indisponível vira erro explícito de escopo; as tarefas continuam no app e o assistente não responde por adivinhação nem inclui escalas |
| [`crise-e-seguranca`](./crise-e-seguranca.md) | Plano de segurança e números CVV 188 e SAMU 192 | Indisponível faz o assistente recusar o escopo e orientar o botão fixo `Preciso de ajuda agora`, plano offline e números de emergência; o assistente nunca improvisa resposta de crise |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Autorização, revogação e visão de quem viu | Sem consentimento válido ou com o módulo indisponível, a leitura falha fechada; a revogação é registrada e o paciente vê o motivo |
| [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Casca `Acompanhamento` onde a ativação é plugada | Sem plugue, a casca mostra o estado padrão do ponto; plugue registrado antes de a casca montar fica inerte até ela carregar o slot; o resto das configurações de acompanhamento segue funcionando |
| [`fundacao`](./fundacao.md) (RLS, trilha de auditoria, contrato central de slots e ganchos) | Isolamento, auditoria, plugue da ativação e contrato de leitura | Falha de auditoria nega a leitura por falha fechada; falha de contrato deixa o escopo indisponível, sem abrir outro caminho de dado |
| [`site-publico`](./site-publico.md) | Termos de uso e Política de privacidade explicando que a conexão é opcional, do paciente e sem caráter terapêutico | Texto ausente ou desatualizado bloqueia a publicação do texto legal, não a conexão já consentida; o texto segue dependente de revisão de advogado |

Não há conector do psicólogo, não há IA própria e não há escrita em prontuário, diário, escala, agenda ou tarefa.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Assistente virar terapeuta artificial ou dar diagnóstico | Clínico e norma | Escopo fixo em agenda, tarefas, orientações e plano de segurança; proibição de conversa terapêutica e diagnóstico; sem dado de diário ou escala; em crise encaminha para o plano e CVV 188 e SAMU 192; texto e tela deixam claro que não substitui o psicólogo | Desligar a ativação por paciente ou globalmente, revogar o conector e reverter o texto por `git revert` |
| Prontuário, registro documental ou escalas vazando para o assistente externo | Sigilo e LGPD | Contrato com lista fechada de escopos, RLS por cofre e vínculo, conector somente leitura, testes de permissão negada e de tentativa de alargar escopo por texto | Invalidar tokens de todos os conectores, revogar em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), auditar a trilha e corrigir o contrato por migração aditiva |
| Conector de casos do psicólogo entrar por engano | Sigilo e escopo | Fora de escopo por decisão; nenhuma rota nem configuração de MCP clínico é criada | Remover qualquer configuração de provedor do lado do psicólogo e registrar a decisão |
| Revogação ou desativação não valer na hora | Sigilo e LGPD | Revogação e desativação testadas com efeito imediato; token invalidado; falha fechada; registro de autorização e revogação append-only | Revogar de novo, invalidar tokens, corrigir a política e auditar as leituras |
| Serviço externo fora do ar, lento ou mudando de termos | Produto e fornecedor | Erro tratado, aplicativo funcionando sem o assistente, porta isolada e decisão do Lucas antes de qualquer troca de provedor | Desligar a conexão, voltar ao estado anterior por configuração e manter o histórico de autorizações |
| Resposta errada sobre próxima sessão ou tarefa | Produto | Leitura na fonte a cada consulta, sem cache de resposta pronta e sem invenção; estado vazio explícito; o paciente vê a fonte no app | Corrigir o dado na fonte ou reprocessar; desligar o escopo problemático sem derrubar os outros |
| Recepção, clínica, administração interna ou outro paciente vendo a conexão | Sigilo | Matriz de papéis de [ARQUITETURA.md](../ARQUITETURA.md) coberta por testes de RLS real, inclusive anônimo e outro paciente | Revogar papel em [`contas-e-acesso`](./contas-e-acesso.md), auditar a trilha e corrigir a política por migração |
| Botão de interesse esquecido e conector construído sem demanda | Produto | Fatias 3 e 4 só começam depois do portão de demanda da fatia 2 e da aprovação explícita do Lucas; o botão de interesse no PWA não expõe dado clínico e o conector completo integra o mesmo módulo, sem cortá-lo | Desligar o conector e manter o botão de interesse; medir de novo antes de religar |
| Provedor externo tratar dado fora do Brasil ou mudar regras | Norma e fornecedor | Conexão do paciente com provedor por ele escolhido, consentimento informado com o provedor, escopo mínimo e sem prontuário; termos e política de privacidade de [`site-publico`](./site-publico.md) sob revisão de advogado | Revogar a conexão e desligar o provedor por configuração; atualizar o texto legal com nova versão e registrar a decisão |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia, desligar a ativação por paciente, revogar os tokens do provedor e manter o histórico de autorizações; como a migração é aditiva por fatia, nenhum dado do paciente é destruído pelo revert.

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, consentimento, dados de saúde, serviço externo) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base de ativação por paciente e registro de autorização e revogação: estado ativo ou inativo com autor e momento, plugue na casca `Acompanhamento` de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) pelo contrato central de [`fundacao`](./fundacao.md), vínculo com [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), RLS por cofre e vínculo e trilha de auditoria | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Curta: ativação e consentimento com regra clara |
| 2 | Primeira fatia de interesse: botão "conectar ao meu assistente" no PWA para medir interesse, sem expor dado clínico e sem conector externo; portão de demanda que precede as fatias 3 e 4 e exige aprovação explícita do Lucas | fatia 1, [`contas-e-acesso`](./contas-e-acesso.md) | Direta: registro de intenção e estado visual |
| 3 | Funcionalidade 18 — Tela `Conectar assistente`: ligar e desligar Claude e ChatGPT, `Ele pode ver`, `Ele não vê`, `Ver o que ele já consultou`, estados de bloqueado por falta de ativação, erro e revogado, e entrada pela linha `Assistente` de `Perfil e meus dados`; só começa depois do portão de demanda da fatia 2 e da aprovação explícita do Lucas | fatia 1, fatia 2 (portão de demanda) e aprovação explícita do Lucas | Curta: tela e estados |
| 4 | Funcionalidade 18 — Conector restrito de leitura: handshake com o provedor escolhido, lista fechada de escopos, próxima sessão de [`agenda-e-sessao`](./agenda-e-sessao.md), tarefas e orientações de [`tarefas-e-escalas`](./tarefas-e-escalas.md), plano de segurança e números de [`crise-e-seguranca`](./crise-e-seguranca.md), somente leitura, sem prontuário nem escalas nem diário, com auditoria; só começa depois do portão de demanda da fatia 2 e da aprovação explícita do Lucas | fatia 1, fatia 2 (portão de demanda), aprovação explícita do Lucas, [`agenda-e-sessao`](./agenda-e-sessao.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md), [`crise-e-seguranca`](./crise-e-seguranca.md) | Completa: serviço externo, dado sensível e escopo restrito |
| 5 | Funcionalidade 19 — Encaminhamento para crise no assistente: devolve só o plano de segurança e **CVV 188** e **SAMU 192**, orienta o botão fixo, sem diagnóstico nem conversa terapêutica | fatia 4, [`crise-e-seguranca`](./crise-e-seguranca.md) | Curta: regra de crise e texto |
| 6 | Revogação imediata, estados de erro, limite de escopo e testes de permissão negada: psicólogo sem vínculo, clínica, recepção, administração interna, psiquiatra, outro paciente, anônimo, tentativa de escrita e tentativa de alargar escopo por texto | fatia 4 | Completa: matriz de papéis e escopo restrito |
| 7 | Transparência do paciente: `Ver o que ele já consultou` e registro do assistente em `Quem viu meus dados` na casca de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), com paginação e retenção definida | fatia 3, fatia 4, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Direta: leitura de auditoria |
| 8 | Texto de termos e política de privacidade sobre a conexão opcional do paciente, sem caráter terapêutico, alinhado a [`site-publico`](./site-publico.md) | fatia 3 | Mínima: texto e revisão de advogado |

Sequência: 1 é base; 2 é o portão de demanda e vem antes de 3 e 4; 3 e 4 só começam depois de 2 com demanda medida e aprovação explícita do Lucas, e podem andar em paralelo entre si depois dessa aprovação; 4 libera 5 e 6; 7 depois de 3 e 4; 8 depois de 3. Nenhuma fatia depende de módulo de onda posterior.

## 9. Decisões em aberto

- **Um ou dois assistentes ligados ao mesmo tempo.** O protótipo mostra Claude ligado e ChatGPT com `Ligar`; confirmar se o paciente pode manter os dois conectados simultaneamente ou se só um conector fica ativo por vez. Até a decisão do Lucas, o limite de conectores simultâneos fica configurável e os testes cobrem os valores 1 e 2, sem fixar 1 em código.
- **O que entra em "orientações recebidas".** Definir a fonte exata das orientações (texto do psicólogo em [`tarefas-e-escalas`](./tarefas-e-escalas.md), leitura guiada, combinado de sessão?) e por quanto tempo ficam expostas ao assistente.
- **Plano de segurança completo ou só números e contatos.** Alinhar com a decisão em aberto de [`crise-e-seguranca`](./crise-e-seguranca.md): o assistente lê o plano inteiro ou apenas os números de emergência **CVV 188** e **SAMU 192** e os contatos de confiança.
- **O que o psicólogo vê sobre o assistente.** Confirmar se o psicólogo vê apenas a ativação ou também um resumo do que o assistente consultou, e se isso aparece na trilha de auditoria dele.
- **Granularidade de `Ver o que ele já consultou` e de `Quem viu meus dados`.** Definir se o registro mostra o escopo consultado ou o item concreto (por exemplo, qual tarefa), e por quanto tempo esse registro fica guardado.
- **Protocolo de conexão de cada provedor.** Definir qual mecanismo de autorização e leitura o Claude e o ChatGPT oferecem para um conector do lado do paciente, como os termos de cada provedor tratam dado de saúde fora do Brasil e se o paciente precisa de aviso específico.
- **Limiar do botão de interesse.** Definir o que o botão de interesse registra (sem dado clínico) e qual demanda medida autoriza construir e ligar o conector completo.
- **Paciente menor de idade.** Definir se menor de idade pode conectar assistente e como a ativação do psicólogo e o consentimento do responsável aparecem em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- **Próxima sessão: só data e horário ou também o link da chamada.** Delimitar o que de [`agenda-e-sessao`](./agenda-e-sessao.md) o assistente pode responder na próxima sessão, para não alargar o escopo para pagamento, confirmação ou chamada.
- **Aparecimento do assistente em `Quem viu meus dados`.** Confirmar como o assistente conectado aparece na visão de acesso do paciente e qual é o escopo mínimo registrado, alinhado à decisão em aberto de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
