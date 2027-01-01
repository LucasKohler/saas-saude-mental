# Agenda e sessão (`agenda-e-sessao`)

Onda 7, ordem 13 no mapa de [../MODULOS.md](../MODULOS.md). Depende de [./fundacao.md](./fundacao.md), [./contas-e-acesso.md](./contas-e-acesso.md), [./pacientes-e-vinculo.md](./pacientes-e-vinculo.md), [./consentimento-e-lgpd.md](./consentimento-e-lgpd.md), [./mensagens.md](./mensagens.md), [./ficha-contrato-e-documentos.md](./ficha-contrato-e-documentos.md), [./crise-e-seguranca.md](./crise-e-seguranca.md) e [./ia-e-creditos.md](./ia-e-creditos.md). Não depende de [./prontuario.md](./prontuario.md) nem de [./financeiro-do-consultorio.md](./financeiro-do-consultorio.md): os dois entram por slot e ponto de extensão nas cascas daqui. Pode andar em paralelo com registros, tarefas e prontuário na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

Sem uma agenda própria e simples, o psicólogo marca sessões em caderno, planilha ou agenda pessoal misturada com a vida privada; esquece de bloquear almoço, curso e férias; sofre com falta sem aviso e com paciente que não confirma; e perde a janela de remarcação quando o horário esvazia. Quem procura atendimento não sabe quais horários estão realmente abertos, e quem está em crise não encontra os números de emergência no caminho. Sessão online sem um fluxo claro de link, sala de espera e entrada na chamada gera atraso e ansiedade dos dois lados.

Quem usa:

- **Psicólogo** (painel web): vê a agenda por dia e por período, cria sessões individuais, de casal e de grupo (com registro separado por pessoa), bloqueia horários com aviso de conflito, recebe pedidos da página pública, confirma ou aceita pedidos automáticos, marca sessões recorrentes, registra falta e cancelamento com sugestão de cobrança conforme o contrato, conecta Google Agenda e Google Meet, abre a sessão, inicia a videochamada e encerra a sessão.
- **Pessoa que ainda não é paciente** (página pública de agendamento): vê só os horários que o psicólogo abriu, escolhe um horário e envia o pedido, entra na fila quando nenhum horário serve e encontra o CVV 188 visível para quem está em crise.
- **Paciente** (celular, PWA do app Expo): vê a próxima sessão em `Hoje (âncora)` e na casca `Minha sessão`, confirma presença ou entra na chamada quando o horário chega, remarca por link, consulta o estado do pedido de sessão e usa a tela de pré-entrada da plataforma, com aviso de espera e CVV 188, antes de abrir o Google Meet.
- **Profissional da clínica e recepção**: o profissional atua na própria agenda e no próprio cofre; a recepção opera agenda, marcação, remarcação e salas sem jamais ler anotação clínica, evolução ou gravação. A agenda multi-profissional, as salas e os repasses ficam em [./clinica.md](./clinica.md).
- **Consumidores internos**: `mensagens` entrega lembretes e confirmações sem conteúdo clínico; `ficha-contrato-e-documentos` fornece as regras de falta que a agenda apenas lê; `financeiro-do-consultorio` acopla pagamento por Pix, recibo e indicador de quem pagou na casca `Agenda`; `prontuario` pluga o slot de evolução e rascunho na casca `Sessão`; `ia-e-creditos` entra na gravação opcional e no saldo; `briefing-e-historico` lê sessões e faltas pelo contrato neutro; `crise-e-seguranca` fornece o CVV 188 e os números de emergência da página pública e do app. `relatorio-para-psiquiatra` não lê sessões nem faltas daqui: seu recorte é ciclagem, sono, medicação, escalas e sinais precoces das fontes dele.

Ninguém da administração interna lê conteúdo clínico de sessão. A recepção da clínica não vê anotação, evolução, gravação nem transcrição.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md).

- **#8 Página de agendamento** — página pública com os horários que o psicólogo abriu, pedido confirmado manualmente ou de forma automática, entrada na fila de espera quando nenhum horário serve e CVV 188 visível para quem está em crise. Parceiros: `pacientes-e-vinculo` na fila de espera; `crise-e-seguranca` no CVV 188 e nos números de emergência; `mensagens` no envio de aviso de utilidade.
- **#25 Confirmar sessão e pagar por Pix** — a paciente recebe o lembrete com confirmar e remarcar, vê a próxima sessão em `Minha sessão` e em `Hoje (âncora)` e confirma presença. Este módulo entrega a confirmação de sessão e o ponto de extensão de status de pagamento; o pagamento por Pix, o recibo e o indicador de quem pagou são acoplados por `financeiro-do-consultorio` (Onda 8). Parceiro: `mensagens` no lembrete.
- **#26 Agenda com confirmação no WhatsApp** — agenda própria com horários recorrentes e bloqueios e lembrete automático antes da sessão, com confirmação por botão. O WhatsApp é sempre a API oficial, só com mensagem de utilidade e link, sem nenhum conteúdo clínico. Parceiro: `mensagens`.
- **#27 Google Meet integrado** — a videochamada e a sala de espera da plataforma fazem parte do fluxo de `agenda-e-sessao`: ao marcar uma sessão online, o link do Google Meet é criado e vinculado à sessão; o lembrete enviado por `mensagens` traz apenas o link para a página da sessão na plataforma, nunca o link direto do Meet; na página da sessão, o botão `Entrar na chamada` e o link do Google Meet só são liberados 10 minutos antes do horário, e a tela de pré-entrada da plataforma exibe o aviso de espera e o CVV 188 antes de abrir o Meet. A infraestrutura de vídeo é o Google Meet decidido em `docs/DECISOES.md` e em [../ARQUITETURA.md](../ARQUITETURA.md); a plataforma não usa webhook de admissão nem de batida na porta do Google Meet, que não existe na API REST do Meet, e não promete sala de espera própria dentro do Google Meet. Sessões presenciais seguem o mesmo fluxo, sem link e sem tela de pré-entrada.
- **#30 Agenda completa** — visão por dia, semana e mês, com horários recorrentes, bloqueios de almoço, curso e férias com aviso de conflito, sessões individuais, de casal e de grupo com registro separado por pessoa, sincronização com Google Agenda e pedidos da página pública dentro da própria semana. Parceiro: `ficha-contrato-e-documentos` nas regras de falta; `mensagens` no lembrete de utilidade.
- **#31 Falta e cancelamento** — registro de faltou, cancelou em cima da hora ou avisou antes, sugestão de cobrança conforme a regra lida do contrato terapêutico, escolha do psicólogo de cobrar metade ou não cobrar e envio da falta para o histórico e os relatórios. Parceiros: `ficha-contrato-e-documentos` no combinado; `financeiro-do-consultorio` na cobrança e no recibo; `clinica` nos relatórios por profissional.

**Parcerias e plugues (não é dono do dado):**

- **#9 Fila de espera** — `agenda-e-sessao` fornece os horários livres e a oferta de horário em `Oferecer horário`; a casca e a lista de quem espera são de `pacientes-e-vinculo`.
- **#61 Quem parou de vir** — `agenda-e-sessao` pluga a detecção de inatividade e o caminho de marcar volta em `Sem sessão marcada`; a casca é de `pacientes-e-vinculo`.
- **#28 Transcrição opcional por créditos** e **#29 Saldo de créditos à vista** — a casca `Sessão` mostra a gravação opcional, o custo antes de gravar e o saldo; a transcrição, o áudio apagado depois de transcrever e o livro de créditos ficam em `ia-e-creditos`.
- **#32 Rascunho de evolução revisável** — a casca `Sessão` recebe o slot de evolução e rascunho plugado por `prontuario`, sem dependência reversa.
- **#38 Encerrar o atendimento** e **#60 Pagamentos e documentos no app** — `agenda-e-sessao` só alimenta sessões e faltas; o encerramento fica em `pacientes-e-vinculo` e o pagamento, recibo e documentos do app ficam em `financeiro-do-consultorio` e `ficha-contrato-e-documentos`.

**Fronteiras (não é deste módulo):**

- Pagamento, Pix, pacotes, recibos, cobrança de falta e indicador de quem pagou ficam em [./financeiro-do-consultorio.md](./financeiro-do-consultorio.md); aqui existe apenas o ponto de extensão na agenda e na confirmação de sessão.
- Evolução, rascunho e assinatura ficam em [./prontuario.md](./prontuario.md); transcrição, gravação e créditos ficam em [./ia-e-creditos.md](./ia-e-creditos.md), ambos plugados na casca `Sessão`.
- Plano de segurança, CVV 188 e números de emergência ficam em [./crise-e-seguranca.md](./crise-e-seguranca.md); a página pública apenas exibe o CVV 188 e o botão fixo de ajuda do app segue a regra da fundação e de crise.
- O envio de lembrete, confirmação e remarcação pelo canal fica em [./mensagens.md](./mensagens.md), dono da casca `Configurações` onde este módulo registra a seção de Google Meet e Google Agenda; os modelos/templates de utilidade de WhatsApp e e-mail ficam no catálogo de `mensagens` (ou no contrato neutro de `fundacao`), não em `ficha-contrato-e-documentos`, que fica restrito a documentos clínicos, anamnese e contrato.
- As regras de falta, atraso e cobrança vêm do contrato guardado em [./ficha-contrato-e-documentos.md](./ficha-contrato-e-documentos.md); a agenda lê e aplica a sugestão, sem editar o contrato.
- A lista de quem espera vaga e a casca `Sem sessão marcada` ficam em [./pacientes-e-vinculo.md](./pacientes-e-vinculo.md); a agenda pluga ali a oferta de horário e a detecção de inatividade pelo registro central de [./fundacao.md](./fundacao.md).
- Agenda multi-profissional, salas, repasses e relatórios consolidados ficam em [./clinica.md](./clinica.md).
- Teleconsulta médica, prescrição, prontuário médico e sala de vídeo própria de infraestrutura ficam fora de escopo com a área do psiquiatra, como em [../MODULOS.md](../MODULOS.md), seção 7.

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`.

### 3.1 Telas do psicólogo

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Agenda | `docs/prototipo/telas/psicologo-agenda.html` | Casca dona da agenda semanal: visão `Semana`, botões `Bloquear horário` e `Marcar sessão`, link `Agendamento online`, `Google Agenda conectado`, sessões com nome, formato e estado (`Não confirmou`, `Não pagou`) e bloqueios (`Almoço`, `Supervisão`). O indicador de pagamento e o recibo são plugados por `financeiro-do-consultorio` no slot de pagamento da agenda. |
| Agendamento online | `docs/prototipo/telas/psicologo-agenda-online.html` | Configuração da página pública: `Receber pedidos pela página`, link para copiar, `Horários abertos` por dia, `Quem pode pedir` (`Só meus pacientes` ou `Qualquer pessoa`), `Confirmação` (`Eu confirmo cada pedido` ou `Confirmar na hora`), duração, intervalo, antecedência, `Mostrar o valor da sessão` e a lista `Pedidos` com `Aceitar` e `Sugerir outro`. |
| Sessão | `docs/prototipo/telas/psicologo-sessao.html` | Casca dona da sessão: anotações base, `Abrir o Meet`, `Encerrar sessão`, estado de gravação com duração e `Parar gravação`, `Restam 32 créditos`, `Combinado na última sessão` e `Ela quer conversar` (pauta do paciente). Recebe por slot a evolução e o rascunho de `prontuario` e a gravação e o saldo de `ia-e-creditos`; esta casca não tem slot de pagamento, que fica na casca `Agenda` conforme [../ARQUITETURA.md](../ARQUITETURA.md), seção 2.2. |
| Hoje (âncora) do psicólogo | `docs/prototipo/telas/psicologo-hoje.html` | Consumidor: lista as sessões do dia (por exemplo Caio Ramos, Beatriz Nunes, Otávio Reis, Lívia Duarte) com `Iniciar sessão` para a próxima paciente e o aviso de risco que pertence a `briefing-e-historico` e `crise-e-seguranca`. |
| Configurações | `docs/prototipo/telas/psicologo-configuracoes.html` | Casca de `mensagens` onde este módulo registra a seção de `Google Meet` e `Google Agenda` (ambos com estado `Conectado` e ação `Desconectar`); a seção de `Receber avisos` e `Avisos de risco fora do horário` é plugada por `crise-e-seguranca`. |

### 3.2 Telas do paciente

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Página de agendamento | `docs/prototipo/telas/paciente-agendar.html` | Página pública do psicólogo com nome, CRP, abordagem, valor, escolha `Online` ou `Presencial, Nova Iguaçu`, `Escolha um horário` só com os horários abertos, campos `Seu nome` e `WhatsApp`, botão `Pedir quarta às 09:00`, link `Nenhum horário serve, entrar na fila` e o aviso `Se você está em crise, ligue para o CVV, 188.` |
| Minha sessão | `docs/prototipo/telas/paciente-sessao.html` | Detalhes da próxima sessão, `Confirmar presença`, link `Remarcar`, `O que quero conversar` (pauta de `briefing-e-historico`), `Pagar a sessão` (botão cujo fluxo de pagamento pertence a `financeiro-do-consultorio`) e a nota `O link da chamada aparece aqui 10 minutos antes.` |
| Remarcar | `docs/prototipo/telas/paciente-remarcar.html` | Escolha de outro horário entre os dias e horários abertos, com `Pedir quarta às 16:00` e a nota `Helena confirma pelo aplicativo.` |
| Hoje (âncora) | `docs/prototipo/telas/paciente-hoje.html` | Casca de `registros-do-paciente` onde este módulo pluga o cartão de próxima sessão (`Sessão com Helena`, `Terça que vem, 14:00`, botão `Confirmar`). |
| Hoje (âncora), estado vazio | `docs/prototipo/telas/paciente-hoje-vazio.html` | Estado vazio da casca de `registros-do-paciente` com o bloco `Antes da sessão` e o slot de próxima sessão com `Confirmar` deste módulo. |

### 3.3 Painéis laterais

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Marcar sessão | `docs/prototipo/telas/painel-marcar-sessao.html` | Painel lateral aberto a partir da `Agenda`: escolha `Individual`, `Casal` ou `Grupo`, paciente, data, horário, duração, sala, `Formato` (`Presencial` ou `Online`), `Repetir` (`Toda semana`, `A cada 15 dias` ou `Não repetir`), valor, chave `Avisar pelo WhatsApp` e botão `Marcar sessão`. O arquivo contém a página de fundo e o painel aberto. |
| Bloquear horário | `docs/prototipo/telas/painel-bloquear-horario.html` | Painel lateral aberto a partir da `Agenda`: motivo, repetição e aviso de conflito com sessão existente (`Tiago Senna tem sessão às 11:00.` com link `Remarcar`), além do botão `Bloquear horário`. |
| Registrar falta | `docs/prototipo/telas/painel-falta.html` | Painel lateral aberto a partir de uma sessão da `Agenda`: `O que aconteceu` (`Faltou`, `Cancelou em cima da hora`, `Cancelou com aviso`), `Cobrança` (`Cobrar R$ 180,00`, `Cobrar metade`, `Não cobrar`), nota do contrato (`No contrato: falta sem aviso de 24 horas é cobrada.`), chave `Avisar pelo WhatsApp` e botão `Registrar falta`. |
| Oferecer horário | `docs/prototipo/telas/painel-oferecer-horario.html` | Casca de `pacientes-e-vinculo` onde este módulo pluga os `Horários livres nesta semana`, as opções de horário, o campo `Mensagem`, `Guardar o horário por` e o botão `Enviar pelo WhatsApp`. |

### 3.4 Estados e telas compartilhadas

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Depois da ação: pedido de sessão enviado | `docs/prototipo/telas/paciente-agendar-enviado.html` | Estado posterior ao pedido da página pública: `Pedido enviado`, resumo do horário escolhido, `Helena confirma pelo WhatsApp em até 24 horas.`, `Colocar na agenda` e `Cancelar o pedido`. |
| Depois da ação: sessão na hora da chamada | `docs/prototipo/telas/paciente-sessao-na-hora.html` | Estado posterior ao horário da sessão online: `Sessão com Helena`, a data do dia (exemplo do protótipo), botão `Entrar na chamada` e os cartões de pauta e pagamento. |
| Em atendimento | `docs/prototipo/telas/psicologo-pacientes.html` | Casca de `pacientes-e-vinculo` onde este módulo pluga as colunas `Próxima sessão` e `Faltas em 90 dias`; o resto da tela (dados cadastrais, filtros de vínculo, humor e valor em aberto) pertence aos outros módulos donos. |
| Sem sessão marcada | `docs/prototipo/telas/psicologo-pacientes-sem-sessao.html` | Casca de `pacientes-e-vinculo` onde este módulo pluga a detecção de inatividade e o caminho `Marcar sessão`; a tela traz ainda `Mandar mensagem` e o filtro `Sem vir há mais de`. |
| Carregando: lista | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de `fundacao` adotado no carregamento da agenda, da lista de pedidos e da lista de sessões. |

Não há arquivo próprio de erro ou de vazio da agenda no inventário: os estados seguem o padrão de `fundacao` (vazio com ação, erro que não some sozinho e pode ser repetido) e as regras desta página (seção 4). O padrão de painel lateral com véu, foco no primeiro campo e retorno do foco ao fechar é o de `docs/prototipo/telas/ui-kit.html`, reutilizado pelos três painéis desta página.

## 4. Cenários de aceite

Cada cenário abaixo vira teste de aceite de unidade, integração ou componente; testes de integração usam banco e HTTP reais e RLS ligada. Mock fica restrito a serviço externo, relógio ou falha difícil de provocar, com o motivo em uma linha no próprio teste. Esta onda não executa E2E: a suíte E2E é local liberada e, no CI, só roda com autorização do Lucas por label `e2e` ou execução manual, fora do CI automático.

### 4.1 Caminho feliz

- **WHEN** o psicólogo marca uma sessão individual, de casal ou de grupo, presencial ou online, com repetição semanal ou quinzenal **THEN** as sessões aparecem na agenda nos horários escolhidos, a sessão de grupo guarda registro separado por pessoa e a sessão online recebe o link do Google Meet gerado na agenda.
- **WHEN** o psicólogo marca uma sessão em horário já ocupado ou tenta bloquear almoço, curso ou férias sobre uma sessão existente **THEN** o sistema mostra o aviso de conflito com o nome e o horário da sessão e oferece `Remarcar`, sem gravar por cima.
- **WHEN** o psicólogo conecta o Google Agenda **THEN** as sessões e os bloqueios são sincronizados com a conta Google dele e o estado aparece como conectado em `Configurações`; desconectar interrompe a sincronização sem apagar a agenda do produto.
- **WHEN** uma pessoa abre a página pública de agendamento **THEN** ela vê só os horários que o psicólogo abriu, o CVV 188 visível, envia o pedido pelo botão `Pedir ...`, cai no estado `Pedido enviado` e o pedido aparece em `Agendamento online` para ser aceito ou confirmado automaticamente conforme a configuração.
- **WHEN** nenhum horário aberto serve para a pessoa **THEN** o link `Nenhum horário serve, entrar na fila` a leva para a entrada na fila de `pacientes-e-vinculo`, sem criar pedido de sessão órfão.
- **WHEN** o paciente abre `Minha sessão` ou `Hoje (âncora)` e toca em `Confirmar presença` **THEN** a confirmação aparece na agenda do psicólogo e o lembrete de confirmação enviado por `mensagens` é de utilidade, com link para a página da sessão na plataforma, nunca o link direto do Google Meet, e sem conteúdo clínico.
- **WHEN** o paciente pede remarcação **THEN** ele escolhe um dos horários abertos em `Remarcar`, o pedido chega ao psicólogo, o horário anterior fica resguardado até a decisão e o psicólogo confirma pelo aplicativo ou pelo canal de utilidade.
- **WHEN** o psicólogo registra `Faltou`, `Cancelou em cima da hora` ou `Cancelou com aviso` **THEN** o registro guarda o que aconteceu, sugere a cobrança lida do contrato terapêutico, permite escolher cobrar metade ou não cobrar e envia a falta para o histórico, os relatórios e o financeiro.
- **WHEN** o psicólogo abre `Sessão` de uma sessão online **THEN** ele vê `Abrir o Meet`, inicia a videochamada, pode anotar, registrar a evolução pelo slot de evolução e rascunho e ligar ou parar a gravação opcional com o custo e o saldo visíveis de `ia-e-creditos`, encerrando a sessão em seguida.
- **WHEN** o paciente entra em `Minha sessão` ou na página da sessão dentro da janela de 10 minutos **THEN** a plataforma libera o botão `Entrar na chamada` e o link do Google Meet; antes da janela, a tela de pré-entrada mostra o aviso de espera e o CVV 188, sem expor o link direto do Meet.

### 4.2 Erro operacional e integração

- **WHEN** a criação do evento no Google Agenda ou do link do Google Meet falha **THEN** a sessão continua salva na agenda do produto com estado tratado de sincronização pendente, o psicólogo vê o erro com opção de tentar de novo e o paciente não recebe link quebrado nem link direto do Meet; repetir a operação não duplica a sessão.
- **WHEN** o provedor de videochamada está indisponível no horário da sessão **THEN** a tela `Sessão` e `Minha sessão` mostram o estado tratado com opção de tentar de novo, a sessão e as anotações continuam salvas, o paciente não é jogado em uma chamada vazia e o botão de ajuda e o CVV 188 continuam acessíveis.
- **WHEN** o canal de `mensagens` está indisponível ao enviar confirmação, lembrete ou aviso de remarcação **THEN** o envio fica na caixa de saída com status e reenvio em `mensagens`, a sessão continua válida na agenda e nada de conteúdo clínico é colocado na mensagem.
- **WHEN** o salvamento de uma marcação, bloqueio, confirmação ou pedido falha no banco **THEN** a API devolve erro tratado, a interface mostra erro que não some sozinho, nenhuma sessão fica pela metade e a operação pode ser repetida com segurança.
- **WHEN** o paciente envia um pedido pela página pública e a gravação falha **THEN** o formulário mantém os dados preenchidos, mostra o erro e não exibe `Pedido enviado` nem duplica o pedido ao tentar novamente.
- **WHEN** a leitura das regras de falta do contrato falha ou o contrato ainda não foi assinado **THEN** o registro de falta não inventa regra de cobrança: a tela mostra que falta o combinado do contrato, o psicólogo pode registrar o que aconteceu e a sugestão de cobrança fica pendente até o contrato estar disponível.

### 4.3 Limite e validação

- **WHEN** o psicólogo tenta marcar sessão com duração, intervalo, antecedência ou horário inválido, fora do funcionamento ou no passado **THEN** o sistema recusa, explica o campo e mantém a agenda como estava.
- **WHEN** o psicólogo tenta criar bloqueio recorrente que colide com sessão existente **THEN** o sistema avisa o conflito, não sobrescreve a sessão e só aceita o bloqueio depois de o psicólogo resolver ou remarcar a sessão apontada.
- **WHEN** o psicólogo tenta marcar sessão de grupo sem identificar cada pessoa participante ou com configuração de grupo inválida **THEN** o sistema recusa a marcação e explica que cada pessoa do grupo precisa de registro próprio.
- **WHEN** a página pública não tem nenhum horário aberto no período ou o psicólogo desligou `Receber pedidos pela página` **THEN** a página não mostra horário livre nem aceita pedido, oferece a fila de espera e mantém o CVV 188 visível.
- **WHEN** o psicólogo define a página pública com regra de confirmação automática **THEN** o pedido só vira sessão confirmada se o horário ainda estiver livre; se outro pedido ocupou o horário antes, o segundo pedido é recusado com aviso e sem duas sessões no mesmo horário.
- **WHEN** o psicólogo tenta registrar falta em sessão cancelada, já registrada como falta ou fora da janela permitida **THEN** o sistema recusa novo registro e mantém o registro anterior intacto.
- **WHEN** o paciente tenta confirmar ou remarcar uma sessão que já começou ou já foi encerrada **THEN** o sistema recusa a ação, explica o motivo e não altera a agenda.

### 4.4 Link, senha e sessão expirados ou revogados

- **WHEN** alguém abre o link público da página de agendamento depois de o psicólogo fechar a página, encerrar o link ou expirar o prazo de divulgação **THEN** a página responde como indisponível, não lista horários nem nomes e não aceita pedido.
- **WHEN** o paciente abre o link de confirmação ou de remarcação depois do prazo do link, depois de a sessão ter sido cancelada ou depois de o link ter sido substituído por outro **THEN** o sistema nega a ação, avisa que o link não vale mais, não confirma nem remarca nada e orienta a pedir um novo link.
- **WHEN** o paciente abre a página da sessão antes da janela de 10 minutos ou depois de a sessão ter terminado **THEN** o sistema não exibe o botão nem o link do Google Meet, mostra o estado correspondente na tela de pré-entrada (`O link da chamada aparece aqui 10 minutos antes.` com aviso de espera e CVV 188 antes; sessão encerrada depois) e não abre a chamada.
- **WHEN** o link do Google Meet de uma sessão é revogado ou a sessão é remarcada ou cancelada **THEN** o link antigo deixa de abrir a chamada daquele horário e a sessão nova, quando houver, recebe link próprio.
- **WHEN** o paciente tenta usar um link de remarcação de outra sessão ou de outro paciente **THEN** o sistema nega sem revelar o horário nem o nome de ninguém, registra a tentativa negada e não altera agenda.

### 4.5 Permissão negada

- **WHEN** um psicólogo do cofre A tenta ler ou alterar agenda, sessão, pedido, falta ou link de vídeo do cofre B, mesmo conhecendo o identificador **THEN** a RLS e o guarda de rota negam com 404 ou 403 sem dado, contagem ou metadado de B, e a tentativa fica na trilha de auditoria.
- **WHEN** um paciente tenta ler ou alterar `Minha sessão`, pedido, confirmação, remarcação ou falta de outro paciente **THEN** o pedido é negado sem revelar se o registro existe e nada é alterado.
- **WHEN** um usuário com papel de recepção da clínica tenta abrir anotação da sessão, evolução plugada, gravação, transcrição ou qualquer conteúdo clínico da sessão **THEN** o acesso é negado sem mostrar texto, áudio ou evolução, mesmo que a recepção possa operar a agenda e as salas.
- **WHEN** um usuário da administração interna tenta abrir qualquer tela ou rota de agenda com conteúdo clínico de sessão **THEN** o acesso é negado; a área interna trabalha só com dados de conta, plano, canal e cobrança, sem conteúdo clínico.
- **WHEN** o paciente tenta abrir a casca `Sessão` do psicólogo, iniciar gravação ou encerrar sessão **THEN** a ação é negada; o paciente só confirma, remarca e entra na chamada pelos próprios controles.
- **WHEN** um profissional da clínica sem vínculo ativo com o paciente tenta abrir a sessão ou o histórico de sessões dele **THEN** o acesso é negado sem exibir horário clínico, anotação ou gravação.

### 4.6 Videochamada, sala de espera, crise e contrato

- **WHEN** a página pública de agendamento é aberta, com ou sem horário livre **THEN** o CVV 188 aparece visível, vindo de `crise-e-seguranca`, e o mesmo cuidado de ajuda fixa vale para as telas do paciente.
- **WHEN** a sessão é online e falta pouco para o horário **THEN** dentro da janela de 10 minutos a página da sessão libera o botão `Entrar na chamada` com o link do Google Meet; antes disso, a sala de espera da plataforma é a tela de pré-entrada com o aviso de espera e o CVV 188, sem abrir áudio ou vídeo.
- **WHEN** o paciente está na sala de espera da plataforma ou tenta abrir o Google Meet e a chamada não está disponível **THEN** o paciente vê um estado tratado com aviso de espera, opção de tentar de novo e o acesso ao plano de segurança e ao CVV 188, sem abrir áudio ou vídeo sozinho e sem depender de webhook de admissão do Google Meet.
- **WHEN** a sessão é presencial **THEN** não há link de videochamada nem tela de pré-entrada, e a sessão segue o mesmo fluxo de confirmação, falta e registro.
- **WHEN** o psicólogo registra falta com a regra do contrato de `ficha-contrato-e-documentos` **THEN** a sugestão de cobrança corresponde exatamente ao combinado do contrato, o psicólogo ainda pode escolher cobrar metade ou não cobrar e a falta aparece no histórico e nos relatórios.
- **WHEN** o psicólogo quer gravar a sessão **THEN** a tela mostra o custo estimado antes de iniciar a gravação, o saldo de créditos visível e a exigência de consentimento de gravação do paciente, conforme `#29 Saldo de créditos à vista` do painel; sem consentimento ou sem saldo, a sessão continua normalmente sem gravação e o custo e o saldo nunca aparecem ao paciente.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Horários de funcionamento, duração padrão, intervalo, antecedência e configuração da página pública (quem pode pedir, confirmação manual ou automática, mostrar valor, texto e endereço do link).
- Sessões individuais, de casal e de grupo, com participantes separados por pessoa, formato presencial ou online, recorrência, sala, valor combinado lido do cadastro e vínculo.
- Bloqueios de horário com motivo e repetição (almoço, curso, férias, supervisão).
- Pedidos da página pública, confirmação, remarcação, cancelamento e registro de falta (`faltou`, `cancelou em cima da hora`, `avisou antes`) com a escolha de cobrança e referência à regra do contrato.
- Link do Google Meet por sessão online, registro de quando a página da sessão liberou o botão da chamada, estado de abertura da sessão, início e fim da sessão e estado da gravação opcional (o áudio e a transcrição ficam em `ia-e-creditos`, não aqui).
- Tokens de conexão do Google Agenda e do Google Meet por conta, guardados no servidor, e metadados de sincronização.
- Eventos de leitura e alteração da agenda enviados à trilha de auditoria de `fundacao`.

Não guarda: evolução assinada, registro documental privado, prontuário, pagamento, recibo, dados de cartão, conteúdo clínico de mensagem, transcrição ou áudio de sessão.

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo dono do cofre | Agenda, sessões, bloqueios, página pública, pedidos, confirmações, faltas, conexão Google | Próprio cofre: agenda, sessões, faltas, pedidos, estado de abertura da sessão e link de vídeo |
| Profissional da clínica | Própria agenda e próprias sessões no próprio cofre | Próprio cofre; nunca o cofre de outro profissional |
| Paciente | Pedido pela página pública, confirmação, remarcação e entrada na chamada da própria sessão | Próximas sessões, estado do pedido e link de vídeo da própria sessão |
| Recepção da clínica | Marcação, remarcação e operação de agenda e salas, sem conteúdo clínico | Dados operacionais de agenda, paciente e sala; nunca anotação, evolução, gravação ou transcrição |
| Responsável da clínica | Configuração operacional da clínica quando prevista em `clinica` | Agenda consolidada sem conteúdo clínico; nunca o cofre clínico de profissional |
| Administração interna | Não | Não vê conteúdo clínico; só dados de conta, plano, canal e cobrança |
| `mensagens` | Status de entrega, tentativas e reenvio | Só destinatário, modelo de utilidade, data/hora e link; nunca conteúdo clínico |
| `financeiro-do-consultorio` | Pagamento por Pix, recibo e indicador de quem pagou no ponto de extensão da agenda | Sessões, faltas, valor combinado e o que o paciente confirmou |
| `prontuario` | Evolução e rascunho no slot da casca `Sessão` | Sessão e paciente para amarrar a evolução |
| `ia-e-creditos` | Gravação opcional, transcrição e débito de créditos | Sessão, consentimento de gravação e saldo |
| `crise-e-seguranca` | CVV 188 e números exibidos na página pública e no app | Nada da agenda além do necessário para exibir o acesso fixo |
| `clinica` | Agenda multi-profissional, salas e repasses | Sessões e faltas operacionais dos profissionais da clínica |
| `briefing-e-historico` | Não | Sessões e faltas por contrato neutro, no recorte deste módulo; `relatorio-para-psiquiatra` não tem acesso a sessões nem a faltas daqui |

Toda leitura e alteração relevante passa pela trilha de auditoria de `fundacao`; a visão do paciente de quem viu os dados fica em `consentimento-e-lgpd`. O isolamento é por linha no banco (RLS) e por cofre: cofre do psicólogo por profissional e camada consentida para o que o paciente compartilha. A recepção e a administração interna nunca recebem política de leitura clínica.

### 5.3 LGPD, CFP e retenção

- Horário de sessão, falta, cancelamento e confirmação são dado pessoal e, quando ligados ao cuidado, **dado pessoal sensível de saúde** (LGPD, art. 11); o tratamento segue finalidade, minimização e consentimento granular de `consentimento-e-lgpd` quando o dado sai do cofre do psicólogo.
- O registro de sessão do paciente é individual também em casal e grupo, como exige o CFP; cada pessoa do grupo tem registro próprio e a falta de uma não apaga o registro da outra.
- A evolução clínica da sessão não nasce nesta página: só vira prontuário formal depois de revisada e assinada em `prontuario`, com guarda de 20 anos; o registro documental privado tem guarda de 5 anos em `prontuario`; o contrato e as regras de falta ficam em `ficha-contrato-e-documentos` com guarda de 5 anos.
- A agenda, as sessões e as faltas são operacionais e alimentam histórico, relatórios e financeiro; o prazo próprio de guarda desses registros de agenda e do histórico de pedidos está na lista de decisões em aberto (seção 9) e não pode encurtar guarda legal de prontuário nem de documento.
- Pedidos de exportação, correção e exclusão de dados são executados em `consentimento-e-lgpd`, com acompanhamento da `administracao-interna`; a exportação completa inclui os registros de sessão e falta que couberem ao paciente, sem conteúdo de terceiros em sessão de grupo.
- Nenhuma mensagem de confirmação, lembrete ou remarcação leva conteúdo clínico; o WhatsApp é sempre a API oficial, só com mensagem de utilidade e link para a página da sessão na plataforma, nunca a URL direta do Google Meet (nem dentro nem fora da janela de 10 minutos); a página da sessão só libera o botão e o link do Meet 10 minutos antes, após a tela de pré-entrada com aviso de espera e CVV 188, e os modelos/templates de utilidade de WhatsApp e e-mail ficam no catálogo de `mensagens` (ou no contrato neutro de `fundacao`).
- A videochamada não é teleconsulta médica; o link do Google Meet é um dado de acesso à sala e só é liberado na página da sessão dentro da janela de 10 minutos, expirando com a sessão. O acesso do paciente à tela de pré-entrada e o clique para abrir a chamada são registrados para segurança e não viram conteúdo clínico por si só.
- Nenhum dado desta página treina modelo de IA. A gravação opcional depende de consentimento e de créditos em `ia-e-creditos`; o áudio é apagado depois de transcrever, conforme a regra da fundação e de `ia-e-creditos`.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando cai ou falha |
| :--- | :--- | :--- |
| Google Agenda | Sincronizar sessões e bloqueios com a conta Google do psicólogo | A sessão continua salva na agenda do produto com estado de sincronização pendente, o psicólogo vê o erro e pode tentar de novo; a agenda do produto não depende do Google para marcar, confirmar ou registrar falta. |
| Google Meet (videochamada e sala de espera da plataforma) | Gerar o link da sessão online, abrir a videochamada e exibir a tela de pré-entrada da plataforma com aviso de espera e CVV 188 antes de abrir o Meet | A sessão e o paciente continuam na agenda; o psicólogo e o paciente veem erro tratado com opção de tentar de novo, a sala de espera da plataforma não abre chamada vazia e o CVV 188 continua visível. A integração não depende de webhook de admissão do Google Meet, que não existe na API REST do Meet. O link antigo é invalidado ao remarcar ou cancelar. |
| `mensagens` (notificação do app, WhatsApp oficial só com utilidade e link, e-mail) | Enviar confirmação, lembrete de sessão, pedido de remarcação e aviso de falta, sempre sem conteúdo clínico e com link para a página da sessão na plataforma, nunca a URL direta do Google Meet (nem dentro nem fora da janela de 10 minutos); a página da sessão só libera o botão e o link do Meet 10 minutos antes, após a tela de pré-entrada com aviso de espera e CVV 188 | O envio fica na caixa de saída com status e reenvio; a agenda, a sessão e a confirmação dentro do app continuam valendo. Nenhum texto clínico é adicionado para "compensar" a falha. |
| `ficha-contrato-e-documentos` | Ler as regras de falta, atraso e cobrança do contrato assinado | Sem contrato legível, a tela não inventa regra de cobrança: registra o fato da falta e mostra que a sugestão depende do combinado; o psicólogo ainda escolhe cobrar metade ou não cobrar. |
| `crise-e-seguranca` | Exibir o CVV 188 e os números de emergência na página pública e no app e receber os acessos do paciente | Sem a resposta do módulo, a página pública e o app mantêm o último número conhecido (CVV 188 e SAMU 192) e o botão fixo de ajuda; a agenda não bloqueia marcação nem confirmação por causa disso. |
| `ia-e-creditos` | Gravação opcional da sessão, custo antes de gravar, saldo e débito de créditos | Sem saldo ou com o serviço fora, a sessão continua sem gravação; o psicólogo vê o estado tratado e o paciente nunca vê estado financeiro do psicólogo. |
| `prontuario` (slot da casca `Sessão`) e `financeiro-do-consultorio` (slot da casca `Agenda`) | Slot de evolução e rascunho na casca `Sessão`; pagamento por Pix, recibo e indicador de quem pagou na casca `Agenda`, conforme [../ARQUITETURA.md](../ARQUITETURA.md), seção 2.2; a casca `Sessão` não tem slot de pagamento | Sem plugue registrado, a casca `Sessão` mostra o estado padrão sem slot de evolução e a casca `Agenda` mostra o estado padrão sem pagamento; nada quebra e o contrato neutro de slot de `fundacao` continua disponível. |
| `fundacao` (registro central de slots e ganchos) | Cascas `Agenda` e `Sessão`, plugues em `Em atendimento`, `Sem sessão marcada`, `Oferecer horário`, `Hoje (âncora)` do paciente e `Configurações`, além de contratos neutros de leitura e eventos | Sem plugue ou com o slot vazio, a casca mostra o estado padrão; o contrato neutro de sessões e faltas continua disponível para `briefing-e-historico`, que é o consumidor previsto; `relatorio-para-psiquiatra` não consome sessões nem faltas deste módulo. |

Não há integração com Apple Health, Health Connect ou Open Wearables neste módulo; isso é `relogio-e-sono`. Não há IA generativa obrigatória em nenhum fluxo daqui; a única IA é a transcrição opcional da sessão em `ia-e-creditos`.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Duas sessões no mesmo horário ou bloqueio sobrescrevendo sessão | Produto e dados | Aviso de conflito antes de gravar, confirmação automática só se o horário ainda estiver livre, teste de concorrência no mesmo horário, bloqueio recorrente que aponta a sessão existente | Remarcar ou cancelar pelo próprio fluxo; reverter a fatia por `git revert` sem apagar sessões já criadas |
| Link da sala de espera ou da videochamada vazado ou reutilizado | Sigilo | Link do Meet só é liberado na página da sessão dentro da janela de 10 minutos, nunca em mensagem; expira ao terminar; é invalidado ao remarcar ou cancelar; a sala de espera é a tela de pré-entrada da plataforma com aviso e CVV 188, sem admissão por webhook do Google | Revogar o link da sessão, gerar novo link, auditar acessos da sessão; em último caso desconectar Google Meet e remarcar |
| Anotação, evolução ou gravação vista pela recepção ou pelo suporte | Sigilo | RLS por cofre e vínculo, papel de recepção só operacional, administração interna sem leitura clínica, trilha de auditoria e visão `quem viu meus dados` | Revogar papel em `contas-e-acesso`, auditar a trilha, corrigir política de RLS por migração e conter o incidente |
| Página pública usada para spam ou exposição de horários e nome | Produto e sigilo | Página só mostra horário aberto e nome profissional, pedido exige contato, confirmação manual ou automática com recusa quando o horário já foi ocupado, limite de tentativas por origem e link revogável | Desligar `Receber pedidos pela página`, revogar o link público, limpar pedidos falsos e avisar as pessoas legítimas |
| Falta ou cancelamento cobrado em desacordo com o contrato | Dinheiro e norma | Regra lida do contrato de `ficha-contrato-e-documentos`, sugestão explícita antes de salvar, escolha de cobrar metade ou não cobrar e registro na trilha | Reabrir o registro de falta e corrigir a cobrança em `financeiro-do-consultorio`; reverter a fatia de sugestão sem tocar no contrato |
| Paciente em crise exposto a tela sem ajuda ou sessão online que não abre | Clínico e crise | CVV 188 visível na página pública e botão fixo de ajuda em todas as telas do app, estado tratado quando a chamada falha, sala de espera sem abrir áudio ou vídeo sozinha, termos deixam claro que o app não é emergência | Reverter a fatia da página ou da chamada mantendo o CVV 188 e o plano de segurança; publicar correção sem desligar o acesso fixo |
| Gravação sem consentimento ou créditos expostos ao paciente | Sigilo e dinheiro | Gravação só com consentimento de gravação e saldo visível ao psicólogo; custo antes de gravar; paciente nunca vê estado financeiro; áudio apagado depois de transcrever | Parar a gravação, apagar o áudio conforme `consentimento-e-lgpd`, estornar crédito em `administracao-interna` e desligar a gravação por sessão ou por conta |
| Sessão de grupo misturando dado de um paciente com outro | Sigilo e norma | Registro separado por pessoa em casal e grupo, participante só acessa a própria sessão, relatório e históricos recortados por participante, nunca exibir conteúdo de terceiro | Corrigir o vínculo e a permissão da sessão de grupo, revisar a trilha e refazer o registro individualizado |
| Agenda presa a um provedor externo ou link de vídeo quebrado | Produto | Agenda do produto é a fonte de verdade; Google Agenda e Google Meet são integrações por configuração; estado de sincronização pendente e nova tentativa; link antigo invalidado ao remarcar | Desconectar Google Agenda ou Google Meet em `Configurações`, manter a agenda do produto e reconfigurar a integração |

Desfazer uma fatia deste módulo é `git revert` da fatia mais desligar a integração afetada em `Configurações` (Google Agenda ou Google Meet) e revogar o link público; como o banco só recebe migração aditiva por fatia, sessões, faltas e histórico já gravados continuam exportáveis e nenhum dado clínico é destruído pelo revert.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior; as extensões usam o registro central de slots de `fundacao`. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema, RLS e agenda própria | Tabelas de horários, sessões, participantes, bloqueios, pedidos, confirmação, remarcação, faltas e links; RLS por cofre e vínculo; trilha de auditoria de leitura e alteração | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` | Curta: esquema e permissão de dado de saúde com recepção sem acesso clínico |
| F2 — Agenda, marcação, bloqueio e conflito | Visão por dia, semana e mês, `Marcar sessão` (individual, casal e grupo), `Bloquear horário` com aviso de conflito, recorrência, `Agenda` como casca e estados de vazio, carregando e erro | F1, `fundacao` no design system e no padrão de painel lateral | Completa: é a tela mais usada e o conflito de horário toca dado de mais de um paciente |
| F3 — Casca `Sessão` e encerramento | Tela `Sessão` com anotação base, encerramento, abertura do Meet, gravação opcional e saldo por ponto de extensão e contrato de slot de evolução e rascunho | F1, F2, registro central de slots e contrato neutro de slot de `fundacao`, `ia-e-creditos` | Completa: casca compartilhada com risco de regressão entre ondas e dado clínico sensível |
| F4 — Página pública de agendamento e fila | Página pública só com horários abertos, pedido, estado `Pedido enviado`, confirmação manual ou automática, recusa quando ocupado, encaminhamento à fila de `pacientes-e-vinculo` e CVV 188 visível | F1, F2, `crise-e-seguranca`, `pacientes-e-vinculo` na fila, `mensagens` no aviso de utilidade | Completa: página sem login, risco de abuso, CVV 188 e consentimento |
| F5 — Confirmação, remarcação e links | `Minha sessão`, `Remarcar`, confirmação e remarcação pelo paciente, link com validade e revogação, estados de link expirado e inválido, aviso de utilidade sem conteúdo clínico e cartão de próxima sessão em `Hoje (âncora)` do paciente | F2, F4, `mensagens`, `crise-e-seguranca` no acesso fixo, registro central de slots de `fundacao` | Completa: link público com validade, confirmação e remarcação com efeito em agenda e canal |
| F6 — Falta, cancelamento e contrato | `Registrar falta` com `Faltou`, `Cancelou em cima da hora`, `Cancelou com aviso`, sugestão de cobrança lida do contrato, escolha de cobrar metade ou não cobrar, publicação de eventos de histórico, relatórios e cobrança | F1, F2, `ficha-contrato-e-documentos`, registro central de slots e contrato neutro de eventos de `fundacao` | Completa: dinheiro do consultório, norma do contrato e relatório |
| F7 — Google Agenda e Google Meet com videochamada e sala de espera | Conexão e desconexão em `Configurações` por slot, sincronização de sessões e bloqueios, geração do link do Meet na sessão online, liberação do botão e do link na página da sessão dentro da janela de 10 minutos, sala de espera como tela de pré-entrada da plataforma com aviso e CVV 188, sem webhook de admissão do Google Meet, e invalidação do link ao remarcar ou cancelar | F2, F3, F4, `mensagens` na casca `Configurações`, `fundacao` no registro de slots | Completa: integração externa, link de vídeo com validade e risco de sala aberta sem consentimento |
| F8 — Plugues em pacientes e contratos de leitura | `Em atendimento` com próxima sessão e faltas, `Sem sessão marcada` com detecção de inatividade, `Oferecer horário` com horário livre, publicação de contratos neutros de leitura e eventos para `briefing-e-historico`, sem expor sessões ou faltas a `relatorio-para-psiquiatra` | F1, F2, F5, F6, registro central de slots de `fundacao`, `pacientes-e-vinculo` nas cascas | Curta: contratos e plugues em dado já modelado, sem dependência reversa |

## 9. Decisões em aberto

1. **Janela de abertura do link e da sala de espera.** O protótipo mostra `O link da chamada aparece aqui 10 minutos antes.`; definir o valor padrão e se é configurável por psicólogo. Recomendação: manter a janela de 10 minutos para liberar o botão `Entrar na chamada` e o link do Google Meet na página da sessão, com a sala de espera como tela de pré-entrada da plataforma exibindo aviso de espera e CVV 188, sem webhook de admissão do Google Meet.
2. **Provedor de vídeo e conta Google.** O mapa e `docs/DECISOES.md` fixam Google Meet e a conta Google do psicólogo; definir como fica a responsabilidade pela sala quando o psicólogo troca de conta, o que acontece com o link de sessões antigas e qual é o texto de fallback quando o Google Meet está fora do ar. Recomendação: manter Google Meet, invalidar o link ao remarcar ou cancelar e, se houver fallback manual, exibi-lo apenas na página da sessão dentro da janela, sem link direto em mensagem nem conteúdo clínico.
3. **Duração, intervalo e antecedência padrão.** Definir os valores padrão de duração da sessão, intervalo entre sessões e antecedência mínima da página pública e do remarcar, e se o psicólogo pode mudar por sessão ou só na configuração global.
4. **Limite e validade do link público de agendamento.** Definir por quanto tempo o link público fica válido, como o psicólogo o revoga, qual é o limite de pedidos por origem e se a página pode ficar aberta sem aprovação manual em conta nova. Recomendação: link revogável pelo psicólogo, limite por origem e confirmação manual por padrão.
5. **Regra de cobrança da falta e remarcação tardia.** O contrato de `ficha-contrato-e-documentos` guarda o combinado; definir o que a agenda sugere quando o contrato não fala de falta, se existe prazo de aviso padrão, se o paciente pode remarcar sem aprovação em alguma hipótese e quantas remarcações são aceitas por sessão. Recomendação: não inventar cobrança sem contrato, mostrar a pendência e deixar a escolha do psicólogo.
6. **Sessão de grupo e casal.** Definir como participantes são convidados, quem confirma por cada pessoa, como falta de um participante aparece no financeiro e o que cada participante vê no próprio histórico sem expor o outro.
7. **Retenção dos registros de agenda, pedidos, faltas e links.** Os prazos de prontuário formal (20 anos), registro documental privado (5 anos) e documentos (5 anos) estão no mapa; falta definir por quanto tempo ficam guardados a agenda, os pedidos da página pública, os links expirados, o histórico de acesso à página da sessão e à tela de pré-entrada e os metadados de sincronização, em conjunto com `consentimento-e-lgpd`. Recomendação: guardar o que alimenta histórico, financeiro e obrigação legal e expurgar links e pedidos expirados depois do prazo definido.
8. **Visão da agenda e fuso.** Definir se a agenda terá também visão de mês além de dia e semana (o painel cita dia, semana e mês; o protótipo abre em `Semana`), como fuso e horário de verão são tratados e qual é o fuso padrão do consultório. Recomendação: agendar sempre em `America/Sao_Paulo` com fuso explícito na sessão e permitir visão de mês quando a agenda crescer.
9. **Indicador de pagamento na agenda.** O ponto de extensão é deste módulo, mas o dado é de `financeiro-do-consultorio`; definir o que a agenda mostra quando o financeiro ainda não entrou (sem indicador) e se o paciente pode ver o estado de pagamento em `Minha sessão` pelo mesmo slot. Recomendação: estado padrão sem indicador e extensão visível só depois que o financeiro estiver ativo.
