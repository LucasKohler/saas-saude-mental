# Mensagens (`mensagens`)

Onda 3, ordem 3 no mapa de [../MODULOS.md](../MODULOS.md). Depende de [./fundacao.md](./fundacao.md) e [./contas-e-acesso.md](./contas-e-acesso.md). Pode andar em paralelo com [./assinatura-da-plataforma.md](./assinatura-da-plataforma.md) na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

Sem um canal oficial e único, cada módulo inventaria o próprio envio: convite, lembrete de registro, confirmação de sessão, link de escala, oferta de fila, aviso de risco e cobrança sairiam por caminhos diferentes, sem status, sem reenvio e sem controle de opt-in. Usar WhatsApp não oficial por QR Code parece barato, mas derruba o número em pouco tempo; e colocar informação clínica em mensagem de celular vaza dado sensível por um canal que não é cofre. O psicólogo precisa de um lugar só para ver o que saiu, o que falhou e o que pode ser reenviado, e o paciente precisa de preferências claras de como e quando quer ser lembrado.

Quem usa:

- **Psicólogo** (painel web): configura a casca `Configurações` com a preferência de lembrar pacientes pelo WhatsApp e o horário dos avisos; vê o estado dos envios dos próprios fluxos e pode reenviar o que falhou sem escrever texto clínico.
- **Paciente** (celular, PWA do app Expo): recebe primeiro a notificação do app, depois o WhatsApp oficial só quando é mensagem de utilidade com link e sem conteúdo clínico, e o e-mail como alternativa; escolhe horário e preferência de contato e pode pedir para não receber.
- **Módulos donos do fato**: `pacientes-e-vinculo`, `ficha-contrato-e-documentos`, `agenda-e-sessao`, `tarefas-e-escalas`, `registros-do-paciente`, `crise-e-seguranca` e `financeiro-do-consultorio` decidem o destinatário, o momento e qual modelo de utilidade solicitar; os templates de utilidade do WhatsApp e do e-mail são gerenciados em `mensagens` (ou pelo contrato neutro de `fundacao`), sem conteúdo clínico, e `mensagens` só entrega, registra status, reenvia e troca de canal.
- **Administração interna**: vê status e falhas no painel `Falhas` e reprocessa o que não saiu, sem nunca ver conteúdo clínico.
- **Recepção da clínica**: pode operar o envio operacional de agenda e cadastro, mas não lê nem escreve conteúdo clínico no canal.

Nenhum conteúdo clínico, prontuário, diário, resposta de escala, áudio ou evolução entra em `mensagens`.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md). Nenhuma das 67 funcionalidades tem `mensagens` como módulo responsável: no painel e no mapa, `mensagens` é o **canal oficial** que participa como parceiro das funcionalidades abaixo, sem ser dono do fato nem do dado clínico; os templates de utilidade sem conteúdo clínico são gerenciados neste módulo.

- **#1 Acesso em um toque** — parceria: entrega o convite por WhatsApp ou e-mail com o link que abre o app do paciente sem senha; o cadastro do paciente e o convite terapêutico são de `pacientes-e-vinculo` e a entrada por link mágico é de `contas-e-acesso`.
- **#5 Ficha e anamnese pelo link** — parceria: entrega o link da ficha e o lembrete de preenchimento; quem decide o momento e o link é `ficha-contrato-e-documentos`, o template de utilidade do WhatsApp fica em `mensagens` e o cadastro é de `pacientes-e-vinculo`.
- **#6 Contrato e termos assinados pelo celular** — parceria: entrega o lembrete de assinatura e o link do contrato; o contrato e as pendências são de `ficha-contrato-e-documentos`, e o template de utilidade do WhatsApp fica em `mensagens`.
- **#9 Fila de espera** — parceria: entrega a oferta de horário pelo WhatsApp com prazo para responder; a fila, quem recebe a oferta e a passagem para a próxima pessoa são de `pacientes-e-vinculo`.
- **#15 Escalas abertas por link** — parceria: entrega o link da escala e o lembrete de prazo e de repetição; o instrumento, a resposta e a pontuação são de `tarefas-e-escalas`, e a mensagem não leva enunciado nem resposta.
- **#16 Lembretes no ritmo combinado** — parceria: entrega primeiro a notificação do app e depois, quando o paciente e o psicólogo combinam, o WhatsApp oficial só como mensagem de utilidade com link e sem conteúdo clínico; frequência, horário escolhido pelo paciente e pausa em férias são de `registros-do-paciente`.
- **#20 Alertas de crise sem plantão** — parceria: entrega o aviso de risco ao psicólogo no horário que ele configurou, sem plantão e sem conteúdo clínico no canal; os gatilhos, o horário dos avisos e o painel de resposta de risco são de `crise-e-seguranca`.
- **#25 Confirmar sessão e pagar por Pix** — parceria: entrega o lembrete com os botões de confirmar e remarcar e o link de pagamento quando o módulo dono pedir; a confirmação e a remarcação são de `agenda-e-sessao` e o pagamento por Pix, o recibo e o status de quem pagou são de `financeiro-do-consultorio`.
- **#26 Agenda com confirmação no WhatsApp** — parceria: é a funcionalidade em que este módulo aparece com mais força. O lembrete automático sai pela API oficial do WhatsApp, só com mensagem de utilidade e link, cerca de um dia antes, com confirmação por botão; a agenda, os horários e os bloqueios são de `agenda-e-sessao`, e o template de utilidade do WhatsApp é gerenciado em `mensagens`.
- **#27 Google Meet integrado** — parceria: entrega no lembrete da sessão online apenas o link para a página da sessão na plataforma, nunca a URL direta do Google Meet (nem dentro nem fora da janela de 10 minutos); a página da sessão só libera o botão e o link do Meet 10 minutos antes, após a tela de pré-entrada com aviso de espera e CVV 188, e a geração do link, a pré-entrada e a videochamada são de `agenda-e-sessao`.
- **#56 Quem deve e cobrança em grupo** — parceria: entrega a cobrança e o link de pagamento ao paciente; a dívida, o valor, o Pix, o cartão, o boleto e a baixa manual são de `financeiro-do-consultorio`.
- **#61 Quem parou de vir** — parceria: entrega a mensagem em grupo ou individual de quem parou de vir, sem conteúdo clínico; a detecção de inatividade, a decisão de marcar volta ou encerrar e a casca `Sem sessão marcada` são de `pacientes-e-vinculo`, com detecção plugada por `agenda-e-sessao`.

**Fronteiras (não é deste módulo):**

- Os templates de utilidade do WhatsApp e do e-mail, com campos automáticos e sem conteúdo clínico, ficam em `mensagens` (ou no contrato neutro de `fundacao`), sem depender de `ficha-contrato-e-documentos`; os modelos editáveis de documentos clínicos, anamnese e contrato ficam em [./ficha-contrato-e-documentos.md](./ficha-contrato-e-documentos.md).
- A decisão do momento, do destinatário e de qual modelo de utilidade solicitar fica no módulo dono do fato: convite e oferta de fila em [./pacientes-e-vinculo.md](./pacientes-e-vinculo.md); lembrete de registro em [./registros-do-paciente.md](./registros-do-paciente.md); confirmação e remarcação em [./agenda-e-sessao.md](./agenda-e-sessao.md); envio de link de tarefa e escala em [./tarefas-e-escalas.md](./tarefas-e-escalas.md); aviso de risco em [./crise-e-seguranca.md](./crise-e-seguranca.md); cobrança em [./financeiro-do-consultorio.md](./financeiro-do-consultorio.md).
- O consentimento granular por tipo de dado clínico e a trilha de quem viu o quê ficam em [./consentimento-e-lgpd.md](./consentimento-e-lgpd.md); o opt-in de contato e a preferência de canal ficam neste módulo.
- A casca `Configurações` é de `mensagens`; [./crise-e-seguranca.md](./crise-e-seguranca.md) registra ali a seção de horário dos alertas e [./agenda-e-sessao.md](./agenda-e-sessao.md) registra ali a seção de Google Meet e Google Agenda, sem dependência reversa.
- O reprocessamento de mensagens que não saíram é exposto no painel `Falhas` de [./administracao-interna.md](./administracao-interna.md); a fila, o status e o reenvio continuam sendo de `mensagens`.
- O envio de e-mail transacional usa o provedor que a fundação configurar; a escolha do provedor de e-mail e do serviço de push está na lista de decisões em aberto (seção 9), sem trocar fornecedor já decidido.
- `mensagens` não guarda dado clínico nem prontuário e não é dono de tela clínica de nenhum módulo.

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`. `mensagens` não tem tela de fluxo clínico nem painel lateral próprio no inventário: sua tela própria é a casca `Configurações`, e o canal aparece como ação em painéis e telas de outros módulos donos.

### 3.1 Tela própria e reprocessamento

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Configurações | `docs/prototipo/telas/psicologo-configuracoes.html` | Casca dona de `mensagens`: traz `Lembrar pacientes pelo WhatsApp` com valor `Um dia antes` e ação `Mudar`, além dos pontos de extensão das seções de `Receber avisos` e `Avisos de risco fora do horário` (plugadas por `crise-e-seguranca`) e de `Google Meet` e `Google Agenda` (plugadas por `agenda-e-sessao`). As demais linhas da tela (`Segunda etapa ao entrar`, `Animações`, `Assinatura das evoluções`) pertencem a `contas-e-acesso`, `fundacao` e `prontuario`. |
| Falhas | `docs/prototipo/telas/admin-falhas.html` | Painel de `administracao-interna` onde o canal aparece para reprocessamento e acompanhamento: linha de `WhatsApp` com conta, motivo (`Número inválido`) e ação `Avisar a conta`, sem conteúdo clínico; ao lado, linhas de `Transcrição` de `ia-e-creditos`. O envio em si, o status e o reenvio continuam na caixa de saída de `mensagens`. |

### 3.2 Telas e painéis de outros módulos onde o canal aparece

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Marcar sessão (painel lateral) | `docs/prototipo/telas/painel-marcar-sessao.html` | Painel lateral de `agenda-e-sessao` com a chave `Avisar pelo WhatsApp` junto do botão `Marcar sessão`; a decisão do momento e do link é da agenda, o template de utilidade fica em `mensagens` e a entrega é deste módulo. O arquivo contém a página de fundo e o painel aberto. |
| Registrar falta (painel lateral) | `docs/prototipo/telas/painel-falta.html` | Painel lateral de `agenda-e-sessao` com a chave `Avisar pelo WhatsApp` ao registrar `Faltou`, `Cancelou em cima da hora` ou `Cancelou com aviso`; a mensagem é de utilidade, sem motivo clínico nem anotação. |
| Oferecer horário (painel lateral) | `docs/prototipo/telas/painel-oferecer-horario.html` | Casca de `pacientes-e-vinculo` com o campo `Mensagem`, `Guardar o horário por` e o botão `Enviar pelo WhatsApp`; a oferta e o prazo são do módulo dono, o envio e o status são deste módulo. |
| Enviar tarefa ou escala (painel lateral) | `docs/prototipo/telas/painel-enviar-tarefa.html` | Painel lateral de `tarefas-e-escalas` com envio da tarefa ou escala para o paciente e ação `Lembrar` nas pendências `Aguardando`; o link e o lembrete saem pelo canal, sem enunciado, resposta ou pontuação na mensagem. |
| Sem sessão marcada | `docs/prototipo/telas/psicologo-pacientes-sem-sessao.html` | Casca de `pacientes-e-vinculo` com o botão `Mandar mensagem` para quem parou de vir; o grupo e o fato são decididos pelo módulo dono, o template de utilidade fica em `mensagens` e a mensagem sai sem conteúdo clínico. |
| Lembretes | `docs/prototipo/telas/paciente-lembretes.html` | Tela de `registros-do-paciente` onde o paciente escolhe o horário do lembrete ou `Não lembrar`; a preferência e a frequência são do módulo dono e a entrega respeita o canal preferido e o opt-in registrado aqui. |
| Pedido de sessão enviado | `docs/prototipo/telas/paciente-agendar-enviado.html` | Estado posterior ao pedido da página pública de `agenda-e-sessao`, com a promessa `Helena confirma pelo WhatsApp em até 24 horas.`; a confirmação chega por mensagem de utilidade com link, sem conteúdo clínico. |

### 3.3 Painéis laterais e estados

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Painéis laterais próprios | não há no INVENTARIO.md | `mensagens` não lidera nenhum painel lateral no inventário; o envio aparece nas chaves e botões dos painéis de `agenda-e-sessao`, `pacientes-e-vinculo` e `tarefas-e-escalas` listados acima, e a configuração de canal fica na casca `Configurações`. |
| Carregando: lista | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de `fundacao` adotado no carregamento da caixa de saída e da lista de falhas. |

O `docs/prototipo/INVENTARIO.md` não tem estado dedicado de erro de envio de mensagem: os estados de falha, limite e reenvio seguem o padrão de erro de `fundacao` (mensagem que não some sozinha e ação de repetir) e aparecem dentro do módulo dono do fato e no painel `Falhas`. O padrão de painel lateral com véu e foco no primeiro campo é o de `docs/prototipo/telas/ui-kit.html`.

## 4. Cenários de aceite

Cada cenário abaixo vira teste de aceite de unidade, integração ou componente; testes de integração usam banco e HTTP reais e RLS ligada. Mock fica restrito a serviço externo, relógio ou falha difícil de provocar, com o motivo em uma linha no próprio teste. Esta onda não executa E2E: a suíte E2E é local liberada e, no CI, só roda com autorização do Lucas por label `e2e` ou execução manual, fora do CI automático.

### 4.1 Caminho feliz

- **WHEN** um módulo dono do fato registra um envio elegível (por exemplo lembrete de registro, confirmação de sessão ou oferta de fila) **THEN** `mensagens` escolhe o canal conforme a preferência e o opt-in, envia primeiro a notificação do app, registra o envio na caixa de saída e devolve o status ao módulo chamador.
- **WHEN** o canal escolhido é o WhatsApp oficial **THEN** a mensagem sai somente como mensagem de utilidade com link, a partir do template de utilidade gerenciado em `mensagens` (ou publicado pelo contrato neutro de `fundacao`), com nome, data/hora e link estritamente necessários e sem nenhum conteúdo clínico.
- **WHEN** a notificação do app não é entregue e o paciente tem opt-in de WhatsApp **THEN** o envio faz o fallback para o WhatsApp oficial de utilidade e, se o paciente preferir ou o canal estiver indisponível, para o e-mail, registrando cada tentativa na caixa de saída.
- **WHEN** o paciente escolhe `Não lembrar` ou altera a preferência de contato **THEN** a preferência fica salva, os próximos envios respeitam a escolha e o paciente pode voltar a receber quando mudar de opção.
- **WHEN** o psicólogo abre `Configurações` **THEN** ele vê `Lembrar pacientes pelo WhatsApp` com o valor atual, pode mudar a preferência e vê as seções de horário dos avisos e de Google Meet e Google Agenda quando os módulos donos estiverem plugados.
- **WHEN** um envio falha e é reenviado **THEN** a caixa de saída mostra o novo status, o destinatário recebe uma única mensagem quando o reenvio funciona e o módulo dono vê o status atualizado sem precisar reenviar o fato clínico.
- **WHEN** um envio de utilidade é aberto pelo paciente **THEN** o link leva ao destino do módulo dono (convite, confirmação, fila, ficha, escala ou cobrança) e a mensagem não revela diagnóstico, medicação, humor, escala nem trecho de sessão.

### 4.2 Erro operacional e integração

- **WHEN** a API oficial do WhatsApp está indisponível, devolve tempo esgotado ou erro de servidor **THEN** o envio fica na caixa de saída com status de falha e motivo, a notificação do app e o e-mail entram como fallback, o módulo dono continua funcionando e nada de conteúdo clínico é acrescentado à mensagem.
- **WHEN** o número de telefone do paciente é inválido ou o contato não tem opt-in **THEN** o envio não sai pelo WhatsApp, a caixa de saída registra o motivo sem dado clínico, o painel `Falhas` mostra a linha de `WhatsApp` com a conta e o motivo, e o paciente ainda pode receber pelo app ou e-mail quando o canal estiver permitido.
- **WHEN** o token ou a credencial da API oficial do WhatsApp expira ou é revogado **THEN** os envios em andamento ficam em falha com motivo de autenticação, a conta é marcada para atenção e o reprocessamento só ocorre depois de a credencial ser renovada, sem perder a fila.
- **WHEN** o provedor de e-mail ou o serviço de push do app falha **THEN** o envio fica com status de falha, o outro canal permitido assume como fallback e a caixa de saída mantém a tentativa para reenvio; o módulo dono não perde o fato que originou a mensagem.
- **WHEN** o banco ou o serviço de fila de `mensagens` falha ao registrar um envio **THEN** o módulo chamador recebe erro tratado e não considera a mensagem enviada, a interface do módulo dono mostra erro que não some sozinho e a operação pode ser repetida com segurança sem duplicar envio.
- **WHEN** a administração interna reprocessa uma mensagem que não saiu em `Falhas` **THEN** a ação registra quem reprocessou e quando, o novo envio aparece na caixa de saída e o reprocessamento não devolve nem exibe conteúdo clínico.

### 4.3 Limite e validação

- **WHEN** o paciente não deu opt-in para WhatsApp ou pediu para não receber naquele canal **THEN** o envio pelo WhatsApp é recusado e o sistema usa apenas o canal permitido, sem insistir no WhatsApp e sem gravar opt-in presumido.
- **WHEN** um módulo tenta enviar pelo WhatsApp um texto com conteúdo clínico (diagnóstico, medicação, resultado de escala, resposta de diário, trecho de evolução ou áudio) ou fora do formato de mensagem de utilidade com link **THEN** `mensagens` recusa o envio antes de chamar a API oficial, devolve erro de validação ao módulo chamador e registra a recusa sem gravar o texto clínico na caixa de saída.
- **WHEN** um envio estoura o limite de tentativas ou o intervalo mínimo entre reenvios configurado **THEN** o sistema para de tentar, mantém a mensagem em falha com o motivo e oferece reprocessamento manual em `Falhas`, sem laço infinito nem rajada de mensagens.
- **WHEN** um módulo tenta enviar mensagem sem destinatário válido, sem modelo de utilidade aprovado ou com campo obrigatório do modelo vazio **THEN** o envio é recusado com erro de validação, nada é enviado e a caixa de saída não mostra uma mensagem como enviada.
- **WHEN** o custo por mensagem de utilidade ou o limite de envio por conta atinge o teto configurado **THEN** o sistema para os envios não críticos, mostra o estado tratado ao psicólogo e preserva o envio de aviso de risco e de confirmação de sessão como prioridade, sem inventar valor de preço no código.
- **WHEN** o mesmo evento do módulo dono é entregue duas vezes à fila **THEN** a idempotência impede uma segunda mensagem ao paciente e a caixa de saída mantém um único envio para aquele evento.

### 4.4 Link, senha e credencial expirados ou revogados

- **WHEN** o paciente abre um link de confirmação, remarcação, ficha, contrato, escala ou pagamento enviado por mensagem depois do prazo de validade, depois de o link ter sido substituído ou depois de o módulo dono o ter revogado **THEN** o sistema nega a ação, avisa que o link não vale mais, não confirma, não remarca, não paga nem grava resposta e orienta a pedir um novo link.
- **WHEN** o paciente abre um link de mensagem de outro paciente ou um link cujo identificador não existe **THEN** o sistema nega sem revelar nome, horário, valor nem dado clínico e registra a tentativa negada.
- **WHEN** o link de uma mensagem é revogado porque a sessão foi cancelada, a oferta expirou, a tarefa foi retirada ou o consentimento do paciente foi revogado **THEN** a mensagem antiga continua apenas como registro de envio, o link deixa de funcionar na hora e nenhum novo envio é feito para o fato revogado.
- **WHEN** o envio por e-mail ou pelo WhatsApp usa um link assinado e a assinatura está expirada ou inválida **THEN** o destino responde com a tela de link vencido do módulo dono, sem dado clínico e sem abrir a ação.
- **WHEN** a credencial do provedor de e-mail ou do push expira **THEN** o envio fica com falha de autenticação tratada, o fallback permitido assume e a fila fica preservada para reprocessamento após a renovação.

### 4.5 Permissão negada

- **WHEN** um psicólogo do cofre A tenta ler a caixa de saída, o opt-in ou as preferências de contato de paciente do cofre B **THEN** a RLS e o guarda de rota negam com 404 ou 403 sem dado, contagem ou metadado de B, e a tentativa fica na trilha de auditoria.
- **WHEN** um usuário com papel de recepção da clínica tenta abrir a caixa de saída com conteúdo de mensagem de paciente ou o texto de um lembrete de registro **THEN** o acesso é negado sem mostrar destinatário clínico, texto clínico ou histórico de saúde; a recepção só opera envios de agenda e cadastro sem conteúdo clínico.
- **WHEN** um usuário da administração interna tenta abrir o conteúdo de uma mensagem ou o opt-in de paciente **THEN** o acesso é negado; em `Falhas` a área interna vê só conta, canal, motivo e ação de reprocessamento, nunca o texto clínico.
- **WHEN** um paciente tenta alterar o opt-in ou a preferência de contato de outro paciente ou ler a caixa de saída do psicólogo **THEN** o pedido é negado sem revelar se o registro existe.
- **WHEN** um módulo tenta usar `mensagens` para ler dado clínico de outro módulo ou gravar conteúdo clínico na caixa de saída **THEN** a chamada é recusada na borda do contrato, o dado não entra na caixa de saída e a recusa fica registrada sem o conteúdo recusado.
- **WHEN** um cliente ou navegador tenta obter a credencial de serviço do provedor de WhatsApp, de e-mail ou de push **THEN** a credencial nunca é exposta ao cliente e a tentativa é negada; as credenciais ficam somente no servidor.

### 4.6 WhatsApp oficial, utilidade e conteúdo clínico

- **WHEN** um envio de WhatsApp é criado **THEN** ele usa exclusivamente a API oficial do WhatsApp, com modelo de mensagem de utilidade e link; não existe caminho de envio por QR Code não oficial nem mensagem de marketing ou conversa clínica.
- **WHEN** o modelo de mensagem de utilidade é renderizado **THEN** o teste confere que o texto não contém diagnóstico, medicação, humor, resposta de escala, diário, áudio, evolução nem nome de transtorno; só nome, data/hora, link de utilidade e instrução curta de ação.
- **WHEN** o paciente responde ou tenta abrir conversa livre no número oficial **THEN** a resposta não é tratada como canal clínico: o sistema não lê conteúdo de saúde na conversa, orienta o paciente a usar o app e registra apenas o status de entrega; nenhum conteúdo clínico é guardado no canal.
- **WHEN** o psicólogo configura o lembrete pelo WhatsApp em `Configurações` **THEN** a preferência vale para os módulos donos que pedirem envio, e o template de utilidade é gerenciado em `mensagens` (ou pelo contrato neutro de `fundacao`), sem depender de `ficha-contrato-e-documentos` e sem permitir campos clínicos livres.
- **WHEN** um sinal grave é recebido fora da janela de horário configurada pelo psicólogo **THEN** o aviso de risco ao psicólogo fica retido na fila e só é entregue na abertura do próximo horário útil da janela configurada, sem envio imediato e sem plantão 24 horas, enquanto o paciente vê na hora o plano de segurança, o CVV 188 e o SAMU 192 no app.
- **WHEN** o aviso de risco é entregue dentro da janela configurada **THEN** o destinatário é o psicólogo, pelo painel web e pelos canais que ele configurou, com resumo sem conteúdo clínico no canal; esse aviso nunca é enviado ao paciente pelo app Expo nem pelos canais do paciente.
- **WHEN** o envio de aviso de risco ou de confirmação de sessão está pendente e o canal oficial está fora do ar **THEN** a fila preserva a ordem e o tipo de utilidade; o aviso de risco é retido ou reenviado ao psicólogo pelo painel web e pelos canais por ele configurados dentro da janela, sem cair no app do paciente, e a confirmação de sessão ao paciente usa os canais permitidos, sem informação clínica para compensar a falha.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Caixa de saída: identificador do evento de origem, módulo dono do fato, destinatário, canal, referência ao modelo de utilidade, variáveis estritamente necessárias (nome, data/hora, link), status, tentativas, motivo de falha, datas e horas de envio e próxima tentativa.
- Histórico de fallback entre canais e de reenvio, com o resultado de cada tentativa.
- Opt-in e preferências de contato do paciente: canal preferido, aceite de receber pelo WhatsApp, horário ou pausa quando o módulo dono delegar, e pedido de não receber.
- Credenciais de servidor dos provedores de WhatsApp oficial, e-mail e push, guardadas no cofre de segredos e nunca no cliente.
- Eventos de reprocessamento e de ação administrativa enviados à trilha de auditoria de `fundacao`.

Não guarda: conteúdo clínico, diagnóstico, medicação, humor, diário, resposta de escala, áudio, transcrição, evolução, prontuário, dados de pagamento, senha ou conteúdo de conversa com o paciente. Os templates de utilidade e os campos automáticos ficam em `mensagens` ou no contrato neutro de `fundacao`, sempre sem conteúdo clínico, sem depender de `ficha-contrato-e-documentos`; o dado clínico que originou o fato fica no cofre do módulo dono.

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo dono do cofre | Preferência de WhatsApp e canal, pedidos de envio dos próprios fluxos e reenvio operacional | Caixa de saída do próprio cofre, status, tentativas e preferências dos próprios pacientes, sem conteúdo clínico |
| Profissional da clínica | Preferência e envios do próprio cofre | Próprio cofre; nunca o cofre de outro profissional |
| Paciente | Próprio opt-in, preferência de contato, pausa e pedido de não receber | Próprios status de envio que o app mostrar e o que chegou pelos canais permitidos |
| Recepção da clínica | Envios operacionais de agenda e cadastro permitidos pelo papel | Status operacional de agenda e cadastro, sem texto clínico nem opt-in íntimo |
| Responsável da clínica | Não | Status operacional da clínica sem conteúdo clínico |
| Administração interna | Reprocessamento e ação sobre falha | Status, canal, conta, motivo e histórico de tentativas sem conteúdo clínico |
| `fundacao` (trilha de auditoria) | Não | Eventos de envio, reprocessamento e ação administrativa, sem payload clínico |
| Módulos donos do fato | Pedido de envio com destinatário, modelo e variáveis de utilidade | Status de entrega e falha do envio que pediram |

Toda leitura e reprocessamento relevante entra na trilha de auditoria de `fundacao`. O isolamento é por linha no banco (RLS) e por cofre: o psicólogo só vê o próprio cofre, o paciente só vê o próprio opt-in e nenhum papel sem acesso clínico recebe payload clínico. O contrato central de slots e ganchos de `fundacao` carrega identificador e referência, não conteúdo clínico.

### 5.3 LGPD, CFP e retenção

- Telefone, e-mail e preferência de contato são dado pessoal; o envio de utilidade segue finalidade, minimização e base legal adequada, com opt-in e possibilidade de o paciente pedir para não receber.
- Como `mensagens` não guarda conteúdo clínico, a mensagem de utilidade não pode ser usada para comunicar resultado de escala, medicação, humor, diário ou qualquer dado de saúde; o conteúdo clínico só é acessado dentro do cofre do módulo dono, com consentimento granular de `consentimento-e-lgpd` quando couber.
- O WhatsApp é sempre a API oficial, só com mensagens de utilidade com link, sem conversa clínica; essa regra é decisão de produto registrada em `docs/DECISOES.md` e em [../ARQUITETURA.md](../ARQUITETURA.md), não parâmetro que o psicólogo possa desligar para mandar conteúdo clínico.
- O link enviado é de utilidade e tem validade e revogação no módulo dono; o teste confere que o link não carrega dado clínico em texto claro nem abre ação depois de expirado ou revogado.
- O reprocessamento e as ações administrativas nunca devolvem conteúdo clínico, conforme a regra da administração interna e a matriz de permissões de [../ARQUITETURA.md](../ARQUITETURA.md).
- A trilha de auditoria e as ações administrativas seguem o mínimo de 5 anos do NGS2; o prazo de guarda da caixa de saída, dos metadados de envio, das tentativas e do histórico de opt-in está na lista de decisões em aberto (seção 9), em conjunto com `consentimento-e-lgpd`.
- Pedidos de exportação, correção e exclusão de dados são executados em `consentimento-e-lgpd`, com acompanhamento da `administracao-interna`; a exportação do paciente inclui a própria preferência de contato e o histórico de envios permitido, sem conteúdo de terceiros.
- Nenhum dado deste módulo treina modelo de IA. Não há IA generativa em `mensagens`: o texto vem do template de utilidade gerenciado em `mensagens` (ou no contrato neutro de `fundacao`) e o envio é determinístico.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando cai ou falha |
| :--- | :--- | :--- |
| API oficial do WhatsApp (Meta) | Enviar mensagens de utilidade com link (convite, confirmação, lembrete, oferta de fila, cobrança ao paciente e aviso de risco ao psicólogo quando ele configurar esse canal), sempre sem conteúdo clínico | O envio fica na caixa de saída com status, motivo e tentativa; para o paciente, a notificação do app e o e-mail assumem como fallback; para o aviso de risco, o fallback é o painel web do psicólogo e os canais por ele configurados dentro da janela, nunca o app do paciente; a fila é preservada para reprocessamento em `Falhas`; número inválido ou sem opt-in não faz o sistema insistir. Token expirado marca a conta para atenção sem perder a fila. |
| Notificação do app e do PWA (Expo) | Ser o primeiro canal do paciente para lembrete de registro, confirmação e demais avisos de utilidade ao paciente, sem custo por mensagem; nunca entregar aviso de risco ao psicólogo, cujo destinatário é o psicólogo no painel web e nos canais por ele configurados | Se o push falhar, o envio ao paciente segue para o próximo canal permitido (WhatsApp oficial de utilidade ou e-mail) com status registrado; o paciente continua vendo o estado dentro do app quando abrir. |
| Provedor de e-mail | Canal alternativo para convite, confirmação, lembrete e link de utilidade ao paciente, e para aviso de risco ao psicólogo quando ele configurar esse canal dentro da janela | Se o provedor falhar ou a credencial expirar, a caixa de saída registra a falha, o próximo canal permitido assume e a fila fica para reenvio; o provedor e a região são decisão em aberto (seção 9). |
| `fundacao` (registro central de slots e ganchos, contrato neutro de templates de utilidade, trilha de auditoria, RLS e segredos) | Casca `Configurações` com slots de `crise-e-seguranca` e `agenda-e-sessao`; contrato neutro de templates de utilidade sem conteúdo clínico; auditoria sem conteúdo clínico; credenciais só no servidor | Sem plugue, a casca mostra o estado padrão da seção; o plugue registrado antes de a casca montar fica inerte até a casca carregar o slot; falha na trilha não libera envio sem registro. |
| Módulos donos do fato (`pacientes-e-vinculo`, `registros-do-paciente`, `agenda-e-sessao`, `tarefas-e-escalas`, `crise-e-seguranca`, `financeiro-do-consultorio`) | Decidir destinatário, momento, qual template de utilidade solicitar e link; receber o status do envio | Se o módulo dono estiver fora do ar, a fila já recebida continua sendo processada e o status fica disponível para quando ele voltar; `mensagens` não inventa fato nem conteúdo clínico para compensar. |
| `administracao-interna` (painel `Falhas`) | Expor reprocessamento de mensagens que não saíram, sem conteúdo clínico | O reprocessamento usa a mesma fila e idempotência; se o painel estiver fora, a fila continua guardada e o reprocessamento pode ser repetido depois. |

Não há integração de IA, wearables, pagamento ou prontuário neste módulo. Não há canal não oficial de WhatsApp, bot conversacional nem leitura de conversa clínica. A escolha de provedor de e-mail, de push e de observabilidade está na lista de decisões em aberto (seção 9) e não altera os fornecedores já decididos.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Uso de WhatsApp não oficial e banimento do número | Produto e operação | Só API oficial do WhatsApp, só modelo de utilidade com link, sem envio por QR Code nem conversa clínica; credenciais no servidor | Desligar o canal WhatsApp nas preferências e reverter a fatia de integração; a fila preservada permite reenviar por app e e-mail |
| Conteúdo clínico vazando em mensagem ou em log | Sigilo e LGPD | Validação na borda que recusa texto clínico no WhatsApp, ausência de campo clínico no contrato de envio, logs e telemetria sem payload clínico, caixa de saída só com variáveis de utilidade | Desligar o canal afetado, expurgar a mensagem ou o log conforme `consentimento-e-lgpd`, comunicar o incidente e corrigir a validação |
| Mensagem em excesso, custo alto ou fadiga do paciente | Produto e dinheiro | Notificação do app primeiro, opt-in por canal, preferência e pausa do paciente, limite de tentativas, idempotência por evento e teto de envio configurável sem preço fixo no código | Pausar ou desligar o canal nas preferências, cancelar reenvios pendentes e reprocessar só o necessário |
| Link de utilidade vazado ou usado por outra pessoa | Sigilo | Link com validade e revogação no módulo dono, assinatura e destino sem dado clínico em texto claro, negação sem revelar existência e registro de tentativa negada | Revogar o link no módulo dono, reemitir quando couber e auditar quem abriu e quando |
| Paciente sem opt-in recebendo lembrete ou perdendo aviso operacional | Produto e LGPD | Opt-in e preferência explícitos para lembretes e avisos operacionais ao paciente, fallback para canal permitido e trilha de tentativa; o aviso de risco de `crise-e-seguranca` é sempre destinado ao psicólogo e não depende do opt-in nem do pedido de não receber do paciente | Corrigir a preferência, reenviar pelo canal permitido e revisar a origem do opt-in na trilha |
| Suporte ou recepção vendo conteúdo clínico | Sigilo | RLS por cofre e vínculo, administração interna só com status e motivo, recepção só operacional, contrato sem payload clínico | Revogar papel em `contas-e-acesso`, auditar a trilha, corrigir a política de RLS por migração e conter o incidente |
| Fila travada, duplicada ou perdida | Produto e dados | Caixa de saída persistente, idempotência por evento, status e motivo, fallback entre canais e reprocessamento com registro | Reprocessar a fila em `Falhas`, corrigir o evento duplicado mantendo um único envio e restaurar do backup se necessário |
| Provedor externo fora do ar e aviso de crise não entregue | Crise e operação | Prioridade para aviso de risco e confirmação de sessão; aviso de risco ao psicólogo no painel web e nos canais por ele configurados dentro da janela, sem cair no app do paciente; status visível; paciente continua com o plano de segurança, o CVV 188 e o SAMU 192 no app | Reprocessar a fila pelo fallback do psicólogo, avisar a conta quando o número for inválido e manter o acesso fixo ao plano no app |

Desfazer uma fatia deste módulo é `git revert` da fatia mais desligar o canal ou a preferência em `Configurações`; como o banco só recebe migração aditiva por fatia, a caixa de saída e o histórico de tentativas continuam auditáveis e nenhum dado clínico é perdido porque ele nunca esteve aqui.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior; as extensões usam o registro central de slots de `fundacao`. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema, RLS e caixa de saída | Tabelas de caixa de saída, eventos de origem, tentativas, status, motivo, opt-in e preferências de contato; RLS por cofre e vínculo; trilha de auditoria sem payload clínico | `fundacao`, `contas-e-acesso` | Curta: esquema e permissão de dado pessoal com canal sem conteúdo clínico |
| F2 — Notificação do app, e-mail e contrato de envio | Primeiro canal do paciente (notificação do app e PWA), canal de e-mail, contrato de envio com destinatário, modelo e variáveis de utilidade, validação que recusa conteúdo clínico e idempotência por evento | F1, `fundacao` no contrato de canais e segredos | Completa: contrato entre módulos e risco de vazamento de conteúdo clínico |
| F3 — WhatsApp oficial só com utilidade e link | Integração com a API oficial do WhatsApp, modelos de utilidade, envio com link, credenciais no servidor, tratamento de número inválido, token expirado, tempo esgotado e erro do provedor | F1, F2 | Completa: integração externa, custo por mensagem, política de utilidade e risco de banimento se sair do oficial |
| F4 — Status, reenvio, fallback e reprocessamento | Caixa de saída com status e motivo, reenvio com limite e intervalo, fallback entre canais, prioridade para aviso de risco e confirmação de sessão, reprocessamento exposto em `Falhas` da `administracao-interna` | F2, F3, `fundacao` no registro de slots e na trilha | Curta: regra de fila e fallback já definida, com integração administrativa |
| F5 — Casca `Configurações` e preferências do paciente | Casca `Configurações` com `Lembrar pacientes pelo WhatsApp`, seção de canal e pontos de extensão para `crise-e-seguranca` e `agenda-e-sessao`; opt-in e preferência do paciente, inclusive `Não lembrar` e pausa; templates de utilidade ficam no próprio `mensagens` (ou no contrato neutro de `fundacao`) | F1, F2, registro central de slots de `fundacao` | Curta: casca compartilhada e decisão de opt-in |
| F6 — Observabilidade, limites e testes de vazamento | Métricas e logs sem conteúdo clínico, teto de envio e custo configuráveis, testes de recusa de texto clínico, de link expirado e de permissão negada | F1, F2, F3, F4, F5 | Direta: regra já modelada, com teste de segurança e privacidade |

## 9. Decisões em aberto

1. **Provedor de e-mail e serviço de push.** `docs/DECISOES.md` fixa o app Expo e o canal de notificação, mas não o provedor de e-mail transacional nem o serviço de push; escolher fornecedor, região e retenção de logs sem conteúdo clínico, mantendo o e-mail como fallback. Recomendação: provedor com região nas Américas e retenção mínima, sempre sem payload clínico.
2. **Aprovação e manutenção dos modelos de utilidade do WhatsApp.** Definir quem aprova os textos de utilidade junto da Meta, como o psicólogo edita o template de utilidade no próprio módulo `mensagens` (ou no contrato neutro de `fundacao`) sem sair da categoria de utilidade e o que acontece quando a Meta rejeita ou altera um modelo. Recomendação: catálogo fechado de modelos de utilidade com campos permitidos e revisão antes de publicar, sem depender de `ficha-contrato-e-documentos`.
3. **Prazo das mensagens e janela de envio.** Definir a antecedência padrão do lembrete de sessão (o protótipo mostra `Um dia antes`) e a janela de horário padrão para utilidade comum. A janela dos avisos de risco é decisão fechada em `docs/DECISOES.md` e em [../MODULOS.md](../MODULOS.md), seção 3.8 e tabela da seção 6 (#14): o psicólogo configura a janela, o padrão é horário comercial, fora da janela o aviso fica retido até a abertura do próximo horário útil e não existe plantão 24 horas nem envio imediato fora da janela. Recomendação: respeitar o horário configurado para o aviso de risco e manter a confirmação de sessão nos canais permitidos.
4. **Limite de tentativas, intervalo e teto de custo.** Definir o número máximo de tentativas, o intervalo mínimo entre reenvios, o teto de mensagens ou custo por conta e o que é prioridade quando o teto chega. O valor do custo por mensagem não deve ficar hardcoded no código. Recomendação: valores configuráveis por ambiente e prioridade para aviso de risco e confirmação de sessão.
5. **Granularidade do opt-in e do pedido de não receber.** Definir se o paciente escolhe canal por tipo de mensagem (convite, confirmação, lembrete de registro, oferta de fila, cobrança) ou só liga e desliga o WhatsApp. O opt-in e o pedido de não receber valem apenas para lembretes e avisos operacionais enviados ao paciente; nunca se aplicam ao aviso de risco de `crise-e-seguranca`, cujo destinatário é sempre o psicólogo e cuja entrega segue a janela configurada por ele. Recomendação: opt-in por canal e por tipo de utilidade para mensagens ao paciente, sem estender essa preferência ao aviso de risco e mantendo a regra do módulo dono.
6. **Mensagem em grupo em `Quem parou de vir`.** O painel prevê mensagem em grupo para quem parou de vir; definir como o grupo é montado sem expor a lista de pacientes entre si (mensagem individual disfarçada de grupo ou envio individual) e quem aprova o texto. Recomendação: envio individual em massa, sem lista visível entre pacientes e sem conteúdo clínico.
7. **Retenção da caixa de saída, tentativas e opt-in.** Definir por quanto tempo ficam guardados os metadados de envio, os motivos de falha, os links já expirados e o histórico de opt-in, em conjunto com `consentimento-e-lgpd`, mantendo o mínimo de 5 anos da trilha de auditoria do NGS2. Recomendação: guardar metadados sem conteúdo clínico pelo prazo necessário à operação e à auditoria e expurgar o restante depois do prazo definido.
8. **Fallback quando o paciente não tem app instalado nem e-mail.** Definir o que acontece com convite, oferta de fila e confirmação quando o paciente só tem telefone e o WhatsApp oficial está fora do ar, e se o psicólogo pode copiar um link para entregar manualmente. Recomendação: mostrar o link ao psicólogo para entrega manual e registrar a entrega manual na caixa de saída, sem conteúdo clínico.
9. **Resposta do paciente no número oficial.** Definir se o número oficial responde com uma mensagem fixa de que o canal não é atendimento clínico e como eventuais respostas do paciente são tratadas sem que o conteúdo clínico seja lido ou guardado por `mensagens`. Recomendação: resposta automática de utilidade apontando o app e a ajuda, sem ler nem armazenar conteúdo de saúde.
10. **Observabilidade e alertas de falha.** Definir o provedor de observabilidade e os alertas de falha de envio e de custo, sempre sem conteúdo clínico, junto com a `fundacao`. Recomendação: alerta por taxa de falha e por fila parada, com identificadores pseudonimizados e o provedor e a região decididos em conjunto com a fundação.
