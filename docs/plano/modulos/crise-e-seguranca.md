# Crise e segurança (`crise-e-seguranca`)

Onda 6, ordem 8 no mapa de [../MODULOS.md](../MODULOS.md). Depende de `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` e `mensagens`. Pode andar em paralelo com `ficha-contrato-e-documentos`, `ia-e-creditos` e `site-publico` na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

No momento crítico, o paciente precisa de ajuda prática na hora, e não de um formulário; ao mesmo tempo, o psicólogo não pode virar plantonista por causa de relatos noturnos em aplicativo. Parte dos profissionais teme a responsabilidade por alertas fora do horário, e o paciente em risco de vida não pode depender de um aviso que talvez só seja lido depois. O plano de segurança combinado em sessão, no formato dos 6 passos de Stanley e Brown, costuma ficar anotado em papel ou combinado só de memória, e não está presente no bolso quando é preciso.

Quem usa:

- **Paciente** (celular, PWA): abre o plano de segurança a um toque por um botão fixo em todas as telas, lê os passos combinados, liga direto para o CVV 188 ou o SAMU 192, e continua com acesso ao plano sem internet depois de aberto uma vez.
- **Psicólogo** (painel web): preenche os 6 passos junto do paciente, configura gatilhos e o horário em que quer receber avisos, vê o quadro de avisos de risco e responde no painel de resposta de risco, registrando o que foi feito.
- **Sinais de outros módulos**: [./registros-do-paciente.md](./registros-do-paciente.md) envia o extremo depressivo e os 3 sinais precoces somados do diário; [./tarefas-e-escalas.md](./tarefas-e-escalas.md) envia a resposta positiva no item de autoagressão da escala.
- **Consumidores internos**: `agenda-e-sessao` mostra o CVV 188 na página pública de agendamento; `briefing-e-historico` mostra o quadro de avisos no `Hoje` do psicólogo; `assistente-do-paciente` lê o plano e os números de crise; `site-publico` publica o texto dos termos que deixa claro que o app não é serviço de emergência.

Ninguém da recepção da clínica nem da administração interna lê conteúdo clínico de risco.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md).

- **#19 Plano de segurança a um toque** — plano em 6 passos (sinais de alerta, estratégias próprias, pessoas e lugares que distraem, pessoas a quem pedir ajuda, profissionais e serviços, ambiente seguro), preenchido junto do psicólogo; botão fixo em todas as telas do app do paciente; ligação direta para o CVV 188 e o SAMU 192; acesso sem internet depois de aberto uma vez.
- **#20 Alertas de crise sem plantão** — gatilhos configuráveis (item de autoagressão da escala, depressão no extremo negativo por vários dias seguidos, sinais precoces somados); recepção de sinais de qualquer módulo; o paciente vê na hora o plano de segurança e os números de emergência; o psicólogo recebe um resumo no horário que configurou, sem plantão; painel de resposta de risco; registro de quem abriu e quando; termos de uso deixando claro que o app não é serviço de emergência. Parceiro: `mensagens` na entrega do aviso.

**Fronteiras (não é deste módulo):**

- A coleta do diário e o cálculo dos sinais ficam em [./registros-do-paciente.md](./registros-do-paciente.md); a coleta da escala e a resposta no item de autoagressão ficam em [./tarefas-e-escalas.md](./tarefas-e-escalas.md). Esses módulos apenas enviam o sinal e exibem o plano devolvido por este módulo.
- A entrega pelo canal (notificação do app, WhatsApp oficial só com utilidade e link, e-mail), o status e o reenvio ficam em `mensagens`; a seção de horário dos avisos é registrada na casca `Configurações` de `mensagens` pelo registro central de slots de `fundacao`, sem dependência reversa.
- O relatório somente leitura ao psiquiatra e a área própria do psiquiatra não entram aqui; o CVV 188 na página pública de agendamento é do dono da tela (`agenda-e-sessao`) usando este módulo.
- A IA nunca responde crise, não é acionada por este módulo e não participa do cálculo de gatilho nem do texto do plano.
- Não há plantão, atendimento de urgência nem monitoramento por terceiros: o app não é serviço de emergência, e os termos dizem isso.

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`.

### 3.1 Telas do psicólogo

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Plano de segurança | `docs/prototipo/telas/psicologo-paciente-plano-seguranca.html` | Plano do paciente no painel do psicólogo com os 6 passos: `Sinais de que estou piorando`, `O que eu posso fazer sozinha`, `Pessoas e lugares que me distraem`, `Quem eu posso chamar`, `Profissionais e serviços` (com `CVV 188` e `SAMU 192`) e `Deixar a casa segura`. |
| Configurações | `docs/prototipo/telas/psicologo-configuracoes.html` | Casca de `mensagens` onde este módulo registra a seção de horário dos avisos: linha `Receber avisos` com o horário comercial configurado pelo psicólogo e a dica de que o paciente sempre vê o plano de segurança, o CVV e o SAMU. |
| Hoje (âncora) | `docs/prototipo/telas/psicologo-hoje.html` | Quadro de avisos de risco: a faixa vermelha com o fato sem adjetivo e o link `Ver resposta` que abre o painel lateral de resposta de risco (a tela é de `briefing-e-historico`; o quadro é plugado por este módulo). |
| Vazio: Hoje do psicólogo | `docs/prototipo/telas/psicologo-hoje-vazio.html` | Estado vazio da mesma tela, sem sessão e sem aviso de risco (estado dono é de `briefing-e-historico`). |

### 3.2 Telas do paciente e do site

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Plano de segurança | `docs/prototipo/telas/paciente-plano-seguranca.html` | Plano do paciente a um toque: botões `Ligar para o CVV, 188` e `Ligar para o SAMU, 192`, contatos de confiança, `O que ajuda você`, `Para onde ir` e o link `Ver o plano inteiro`. |
| Hoje (âncora) | `docs/prototipo/telas/paciente-hoje.html` | Casca de `registros-do-paciente` onde aparece o botão fixo `Preciso de ajuda agora` acima da barra de navegação; o mesmo botão fixo aparece nas telas de tarefa do paciente. |
| Erro ou limite: sem internet | `docs/prototipo/telas/paciente-sem-internet.html` | Estado de sem internet onde o botão fixo `Preciso de ajuda agora` continua presente; é o cenário de plano acessível sem internet depois de aberto uma vez. |
| Página de agendamento | `docs/prototipo/telas/paciente-agendar.html` | Tela de `agenda-e-sessao` que mostra a nota `Se você está em crise, ligue para o CVV, 188.` usando este módulo. |
| Responder escala | `docs/prototipo/telas/paciente-escala.html` | Tela de `tarefas-e-escalas` com o botão `Preciso de ajuda` no cabeçalho e ponto de exibição do plano na hora quando o item de autoagressão é positivo. |
| Conectar assistente | `docs/prototipo/telas/paciente-assistente.html` | Tela de `assistente-do-paciente` que lista o `Plano de segurança` entre o que o assistente pode ver; este módulo fornece o plano e os números. |
| Termos de uso | `docs/prototipo/telas/site-termos.html` | Tela de `site-publico` com a seção `Emergências`: o sistema não é serviço de emergência, o aviso chega ao profissional no horário que ele escolheu e pode não ser visto na hora, e em risco liga-se para o CVV, 188, ou para o SAMU, 192. |

### 3.3 Painéis laterais e estados

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Resposta de risco (painel lateral) | `docs/prototipo/telas/painel-resposta-de-risco.html` | O arquivo contém a página de fundo (`Hoje` do psicólogo com a faixa vermelha `Ver resposta`) e o painel lateral aberto com o nome do paciente, a meta da resposta, o item de autoagressão e a resposta marcada, `Outras respostas`, `Plano de segurança`, `Última sessão`, a nota `Ele viu o plano de segurança, o CVV e o SAMU ao responder.`, o botão `Ligar para o paciente` no rodapé e `Registrar o que foi feito`, que troca a faixa vermelha pelo registro do contato com a hora. |
| Carregando: lista (estado) | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de `fundacao` adotado na lista do quadro de avisos e no painel de resposta de risco. |

Não há arquivo próprio de estado vazio ou de carregando dedicado ao risco no inventário: o quadro vazio reaproveita a tela `Hoje` sem aviso; os estados de erro seguem o padrão de `fundacao` (erro que não some sozinho).

## 4. Cenários de aceite

Cada cenário vira um teste de aceite. Os cenários negativos obrigatórios estão agrupados em erro operacional, limite, uso offline e permissão negada.

### 4.1 Caminho feliz

- **WHEN** o psicólogo preenche os 6 passos do plano de segurança junto do paciente e salva **THEN** o plano fica disponível ao paciente no botão fixo de ajuda e ao psicólogo na tela do plano, com a marca de revisão.
- **WHEN** o paciente abre o plano pelo botão fixo **THEN** vê os passos combinados, os contatos de confiança e os botões `Ligar para o CVV, 188` e `Ligar para o SAMU, 192` e a abertura fica registrada com data e hora para a auditoria.
- **WHEN** um sinal de risco chega ao módulo dentro do horário comercial configurado pelo psicólogo **THEN** o paciente já viu na hora o plano de segurança e os números de emergência, o psicólogo vê o quadro de avisos e o resumo no horário comercial configurado, e a entrega pelo canal sai como mensagem de utilidade com link, sem conteúdo clínico.
- **WHEN** o psicólogo abre `Ver resposta` na faixa de risco **THEN** o painel de resposta de risco mostra a origem do sinal, o item respondido, o horário, o acesso ao plano e à última sessão, a nota de que o paciente viu o plano e os números, e o botão de ligar.
- **WHEN** o psicólogo registra o que foi feito **THEN** a faixa vermelha vira o registro do contato com o horário e o fato fica na trilha.
- **WHEN** o psicólogo troca o horário comercial de avisos nas configurações **THEN** o novo horário passa a valer para os próximos sinais, e o padrão de fábrica é em horário comercial.

### 4.2 Erro operacional e integração

- **WHEN** o canal de `mensagens` falha ao entregar o aviso ao psicólogo **THEN** o aviso fica na caixa de saída com status e reenvio, o sinal continua registrado com o horário e o quadro de avisos do psicólogo mostra o fato pendente quando ele abrir o painel; o paciente não perde o plano nem os números.
- **WHEN** o módulo que gera o sinal (`registros-do-paciente` ou `tarefas-e-escalas`) envia um evento repetido do mesmo dia e origem **THEN** o módulo deduplica o evento, não cria dois avisos nem dispara duas mensagens, e mantém a primeira marca de tempo.
- **WHEN** o evento de sinal chega sem o paciente vinculado a um psicólogo ativo **THEN** o evento é recusado com erro registrado, nada é enviado a ninguém e o módulo de origem recebe o estado para tratar (o paciente continua vendo o plano e os números).
- **WHEN** a gravação do registro do contato falha **THEN** a tela mostra erro que não some sozinho, a faixa vermelha continua visível e a tentativa anterior não é marcada como feita.

### 4.3 Limite e validação

- **WHEN** o psicólogo tenta salvar um dos 6 passos do plano vazio **THEN** o sistema recusa o passo, mostra a frase de correção junto ao campo e mantém o conteúdo anterior do passo.
- **WHEN** o psicólogo tenta configurar um horário comercial de recebimento de avisos inválido (fora do intervalo do dia ou invertido) **THEN** o sistema recusa, explica e mantém o horário anterior.
- **WHEN** o psicólogo tenta configurar mais de 3 sinais precoces somados ou um limiar fora da faixa do diário, de −1 a −4, como gatilho **THEN** o sistema recusa o gatilho e mantém a configuração anterior.
- **WHEN** o paciente tenta gravar um passo do plano com tamanho acima do limite do campo **THEN** o sistema recusa o excesso, avisa e preserva o texto já salvo.
- **WHEN** um sinal chega fora do horário comercial configurado pelo psicólogo **THEN** nenhum aviso é disparado naquele momento, o sinal fica enfileirado para o início do próximo horário comercial configurado e o paciente continua vendo o plano de segurança e os números CVV 188 e SAMU 192 na hora.

### 4.4 Uso offline

- **WHEN** o paciente abre o plano de segurança pela primeira vez com internet e depois fica sem internet **THEN** o plano combinado, os contatos de confiança e os números CVV 188 e SAMU 192 continuam acessíveis pelo botão fixo, com os links de ligação funcionando.
- **WHEN** o paciente tenta abrir o plano pela primeira vez sem nunca ter aberto antes e está sem internet **THEN** a tela mostra o estado de sem internet com os números de emergência fixos CVV 188 e SAMU 192 e a orientação de procurar ajuda, sem fingir mostrar o plano que não foi baixado.
- **WHEN** o paciente responde escala com o item de autoagressão positivo sem internet **THEN** o plano guardado no dispositivo abre na hora e o sinal para este módulo fica na fila para subir na próxima conexão, entrando no horário comercial configurado pelo psicólogo quando subir, ou enfileirado para o início do próximo horário comercial se chegar fora dele.
- **WHEN** o dispositivo perde o armazenamento local depois de o plano ter sido aberto **THEN** o botão fixo continua abrindo o estado de sem internet com os números de emergência, e o plano é baixado de novo quando houver conexão.

### 4.5 Permissão negada

- **WHEN** um paciente tenta abrir ou alterar o plano de segurança de outro paciente **THEN** o acesso é negado sem revelar se o plano existe.
- **WHEN** um psicólogo sem vínculo ativo com o paciente tenta abrir o plano, o painel de resposta de risco ou o registro do contato **THEN** o acesso é negado sem exibir conteúdo clínico.
- **WHEN** um usuário com papel de recepção da clínica ou da administração interna tenta abrir o plano de segurança, o quadro de avisos ou a resposta de risco **THEN** o acesso é negado; a equipe interna e a recepção nunca veem conteúdo clínico.
- **WHEN** um usuário tenta alterar o horário comercial de avisos de outro psicólogo **THEN** o acesso é negado e a configuração anterior permanece.
- **WHEN** o paciente revoga o consentimento de compartilhamento do plano com o assistente do paciente **THEN** o assistente deixa de ler o plano e os números na próxima consulta, sem afetar o acesso do próprio paciente ao botão fixo.

### 4.6 Crise, acesso fixo ao plano e horário do psicólogo

- **WHEN** o paciente está em qualquer tela do app **THEN** o botão fixo de acesso ao plano de segurança aparece em todas as telas, sem exceção, e o plano abre sem animação.
- **WHEN** o paciente aciona o botão de ajuda **THEN** os botões de ligação para CVV 188 e SAMU 192 estão na primeira dobra do plano, e os termos deixam claro que o app não é serviço de emergência.
- **WHEN** um sinal de risco é enviado ao psicólogo **THEN** o aviso é disparado somente dentro do horário comercial configurado por ele, sem plantão e sem aviso fora desse horário, e o paciente recebe o plano e os números na hora, independente do horário.
- **WHEN** o psicólogo está fora do horário comercial que configurou **THEN** nada é enviado naquele momento, o sinal fica enfileirado para o início do próximo horário comercial configurado, e o paciente continua protegido pelo plano e pelos números de emergência.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Plano de segurança: os 6 passos (sinais de alerta, estratégias próprias, pessoas e lugares que distraem, pessoas a quem pedir ajuda, profissionais e serviços, ambiente seguro), contatos de confiança, marca de revisão e autor.
- Configuração de gatilhos por paciente: item de autoagressão da escala, extremo depressivo do diário, sinais precoces somados e limiares.
- Configuração de avisos do psicólogo: horário comercial escolhido para recebimento de avisos; fora dele o sinal fica enfileirado para o início do próximo horário comercial, sem aviso fora do horário.
- Eventos de risco: origem (diário ou escala), o que disparou, paciente, horário do sinal, horário do aviso, canal usado, status da entrega, deduplicação e o registro do contato feito pelo psicólogo com a hora.
- Abertura do plano pelo paciente: quem abriu e quando.
- Cópia local no dispositivo do plano e dos números de emergência para uso offline depois do primeiro acesso.

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo com vínculo ativo | Plano, gatilhos, horário comercial de avisos e registro do que foi feito | Plano, quadro de avisos, painel de resposta de risco e histórico de aberturas |
| Psicólogo sem vínculo ou vínculo encerrado | Não | Não |
| Paciente | Plano combinado conforme a regra de edição decidida (ver seção 9) | Próprio plano, contatos e números; próprios eventos no histórico de acesso |
| Recepção da clínica | Não | Não vê plano, aviso nem resposta de risco |
| Administração interna | Não | Não vê conteúdo clínico |
| `mensagens` | Status de entrega e reenvio | Só destinatário, horário e link de utilidade, sem conteúdo clínico |
| `assistente-do-paciente` (Onda 8) | Não | Plano e números de crise pelo contrato neutro de leitura, com o consentimento do paciente |
| `briefing-e-historico` (Onda 9) | Não | Quadro de avisos de risco para o `Hoje` do psicólogo pelo contrato neutro de leitura |

O resumo do aviso fica no painel do psicólogo, não no canal: a mensagem enviada por `mensagens` é utilidade com link e sem conteúdo clínico. O isolamento é por linha (RLS) e por cofre. A abertura do plano e a leitura do psicólogo entram na trilha de auditoria de `fundacao` e nas visões de `quem viu meus dados` do paciente em `consentimento-e-lgpd`.

### 5.3 LGPD, CFP e retenção

- O plano de segurança e os eventos de risco são **dado pessoal sensível de saúde** (LGPD, art. 11), e podem conter relato de violência, uso de substâncias ou risco de vida; o acesso é restrito ao paciente e ao psicólogo com vínculo ativo.
- O paciente tem acesso ao próprio plano e ao registro de quem abriu e quando; a visão fica em `quem viu meus dados` de `consentimento-e-lgpd`.
- O compartilhamento do plano com `assistente-do-paciente` depende de ativação pelo psicólogo e do consentimento do paciente em `consentimento-e-lgpd`; revogado, o assistente deixa de ler.
- Os termos de uso deixam claro que o app não é serviço de emergência e que o aviso chega ao psicólogo no horário comercial por ele configurado; o texto vive em `site-publico` e depende de revisão de advogado (pendência registrada no pedido).
- Não há plantão nem monitoramento permanente: o aviso ao psicólogo segue o horário comercial configurado, o que protege o paciente na hora pelo plano e pelos números e não cria expectativa de resposta contínua do profissional.
- Nenhum dado deste módulo treina modelo de IA; a IA não responde crise nem recebe o plano para gerar texto.
- Retenção: o plano e os eventos seguem a política de prazos de `consentimento-e-lgpd` e entram na exportação completa em PDF e em arquivo de dados e nos pedidos de exclusão; o prazo próprio de guarda dos eventos de risco e do registro de aberturas está na lista de decisões em aberto (seção 9).
- O prontuário formal e o registro documental privado ficam em `prontuario`; o evento de risco aqui não vira evolução assinada por si só.

## 6. Integrações externas e degradação

Os módulos de ondas posteriores (dono do `Hoje` do psicólogo, página pública de agendamento, assistente do paciente e site) consomem contratos e ganchos neutros publicados em `fundacao`; a dependência é deles com este módulo, nunca deste módulo com eles.

| Integração | Para que serve | Quando cai |
| :--- | :--- | :--- |
| `mensagens` (notificação do app, WhatsApp oficial só com utilidade e link, e-mail) | Entrega do aviso ao psicólogo no horário comercial configurado | O aviso fica na caixa de saída com status e reenvio e o quadro de avisos mostra o fato pendente quando o psicólogo abrir o painel; o sinal continua registrado e nada é perdido. O paciente não depende do canal para ver o plano e os números. |
| `registros-do-paciente` e `tarefas-e-escalas` | Enviam o sinal (extremo depressivo, sinais precoces somados, item de autoagressão) | Se o envio falhar, o módulo de origem mantém o registro do paciente e o sinal na fila; o paciente continua vendo o plano e os números na hora; o evento repetido é deduplicado. |
| `fundacao` (registro central de slots, trilha de auditoria, gancho) | Quadro de avisos no `Hoje` do psicólogo e seção de horário na casca `Configurações` de `mensagens`; trilha de quem abriu | Sem plugue ou com slot vazio, a casca mostra o estado padrão do ponto; o plugue registrado antes de a casca montar fica inerte até a casca carregar o slot; a trilha de auditoria continua obrigatória. |
| `agenda-e-sessao` (Onda 7, consome contrato neutro) | Página pública de agendamento mostra o CVV 188 a quem está em crise | Sem a nota de crise na página pública, a agenda ainda funciona, mas a exibição do CVV 188 é obrigatória para a página ser publicada; o paciente já vinculado vê o número pelo botão fixo do app. |
| `site-publico` (Onda 6, consome contrato neutro) | Texto dos termos sobre não ser serviço de emergência | Os termos publicados sem a seção de emergências são bloqueio de publicação; o app continua mostrando o aviso no próprio plano e no painel de resposta de risco. |
| `assistente-do-paciente` (Onda 8, consome contrato neutro) | Lê o plano e os números de crise para o paciente | Se o assistente não estiver conectado ou for desligado, o plano e os números continuam acessíveis no botão fixo do app; revogado o consentimento, o assistente não lê. |
| Dispositivo do paciente (links de ligação `tel:` para 188 e 192, cache local) | Ligação direta e acesso offline ao plano | Sem aparelho que faça ligação ou sem permissão de chamada, o número CVV 188 e SAMU 192 continua exibido em texto para discagem manual; sem cache local, mostra o estado de sem internet com os números fixos. |

Não há IA generativa neste módulo. Não há integração com serviço externo de emergência nem com monitoramento contínuo: CVV 188 e SAMU 192 são números públicos acionados pelo aparelho do paciente.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Falsa sensação de segurança ou expectativa de plantão | Clínico e jurídico | Acesso fixo ao plano em todas as telas do paciente, com CVV 188 e SAMU 192 e offline depois de aberto uma vez; aviso ao psicólogo só no horário comercial configurado por ele, sem plantão e sem aviso fora do horário; termos deixam claro que o app não é serviço de emergência; o paciente vê o plano na hora, independente do horário | Desligar o gatilho ou o horário comercial de avisos por paciente mantendo o plano e os números fixos; reverter a fatia de gatilho sem tocar no plano e no botão fixo |
| Plano desatualizado ou errado quando é necessário | Clínico | Plano preenchido com o psicólogo, com marca de revisão visível no painel e no painel de resposta de risco; o paciente pode conferir o que está escrito; a exibição dos números não depende do texto dos passos | Revisar o plano com o paciente; restaurar a versão anterior pela trilha de auditoria; manter os números fixos sempre visíveis mesmo com plano antigo |
| Sinal de risco genuíno não chegar ao psicólogo | Clínico | Sinal registrado com origem e horário, deduplicação, reenvio em `mensagens`, quadro de avisos no `Hoje`; o paciente já recebeu o plano e os números na hora e vê o aviso de que não é emergência | Reenviar pela caixa de saída; conferir o quadro de avisos; corrigir o horário comercial de avisos do psicólogo; reverter a fatia sem remover o plano |
| Recepção ou suporte vendo conteúdo de risco | Sigilo | RLS por linha e por cofre; recepção e administração interna sem leitura clínica; a mensagem de canal não leva conteúdo clínico, só link de utilidade; trilha de quem abriu e quando | Revogar papel em `contas-e-acesso`; auditar a trilha; corrigir a política de RLS por migração; invalidar a mensagem enviada se houver conteúdo indevido |
| Plano com dado de terceiros ou de violência vazando | Sigilo e LGPD | Dado sensível sob consentimento e restrito ao vínculo ativo; cópia local no dispositivo do paciente é a única fora do servidor; política de acesso por papel e auditoria | Revogar consentimento e compartilhamento; executar pedido de exclusão em `consentimento-e-lgpd`; apagar cache local em caso de troca de paciente no mesmo aparelho |
| Gatilho disparando demais e cansando o psicólogo | Produto e clínico | Limiares configuráveis, deduplicação do mesmo dia e origem, aviso somente no horário comercial configurado, sem aviso fora do horário | Ajustar limiares por paciente; desligar o gatilho mantendo o plano; reverter a fatia de gatilho |
| Texto dos termos prometendo mais do que o produto faz | Jurídico | A seção `Emergências` de `site-termos.html` é obrigatória para publicar o site e depende de revisão de advogado; nada de promessa de atendimento imediato | Corrigir o texto e republicar; manter bloqueio de publicação até a revisão |

Desfazer uma fatia deste módulo é `git revert` da fatia mais desligar o gatilho ou ajustar o horário comercial de avisos; nunca se desfaz o acesso fixo ao plano nem os números CVV 188 e SAMU 192, que permanecem em todas as telas do app. O banco recebe migração aditiva por fatia, e os eventos já registrados continuam na trilha e exportáveis.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior nem da mesma onda: a casca `Configurações` é de `mensagens` e recebe a seção de horário por slot registrado em `fundacao`; este módulo publica contratos e ganchos neutros em `fundacao` para que os módulos posteriores (o dono do `Hoje` do psicólogo, a página pública de agendamento, o assistente do paciente e o site) se conectem depois, sem dependência reversa. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema, RLS e auditoria | Tabelas do plano, gatilhos, horário comercial de avisos, eventos de risco e aberturas; RLS por cofre e por vínculo; trilha de auditoria de abertura e leitura | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` | Curta: esquema e permissões com decisão de cofre e dado sensível |
| F2 — Plano de segurança em 6 passos | Plano nos dois lados (psicólogo e paciente), 6 passos, contatos de confiança, marca de revisão e histórico de versão | F1, `fundacao` no design system | Completa: área de risco clínico e conteúdo sensível de terceiros |
| F3 — Botão fixo, números e plano offline | Botão fixo em todas as telas do app, botões `Ligar para o CVV, 188` e `Ligar para o SAMU, 192`, cache local do plano e estado de sem internet com os números fixos | F2, `pacientes-e-vinculo` no shell do app | Completa: risco de vida e comportamento offline obrigatório |
| F4 — Configuração do horário comercial de avisos | Horário comercial escolhido pelo psicólogo, com padrão em horário comercial, fila de sinais para o início do próximo horário e seção registrada na casca `Configurações` de `mensagens` | F1, registro central de slots de `fundacao`, `mensagens` | Curta: regra de horário com decisão de produto e casca de outro módulo |
| F5 — Recepção de sinais e gatilhos | Recepção de sinais por contrato neutro publicado em `fundacao`, gatilhos configuráveis, limiares, deduplicação e fila de envio dentro do horário comercial do psicólogo; qualquer módulo dono do fato envia o sinal pelo contrato | F1, F2, F4, `fundacao` | Completa: risco clínico, contrato entre módulos e regra de horário |
| F6 — Quadro de avisos, painel de resposta de risco e registro do contato | Quadro de avisos publicado por slot e contrato neutros de `fundacao` para o dono do `Hoje` do psicólogo plugar depois, com faixa vermelha, painel lateral com origem e `Registrar o que foi feito`, que troca a faixa pelo contato com a hora, e aviso por `mensagens` sem conteúdo clínico | F5, `mensagens`, `fundacao` | Completa: risco de vida e resposta do profissional com trilha |
| F7 — Contratos neutros de leitura | Publica em `fundacao` os contratos de leitura do plano e dos números de crise (para a página pública de agendamento e o assistente do paciente, donos posteriores) e o contrato do quadro de avisos; a leitura do plano por outro módulo exige consentimento em `consentimento-e-lgpd` | F2, F3, F6, `fundacao`, `consentimento-e-lgpd` | Direta: contrato de exibição e leitura de dado já modelado, reversível |
| F8 — Aviso de não emergência dentro do módulo | Textos do aviso de que o app não é serviço de emergência no plano de segurança e no painel de resposta de risco; o texto dos termos de uso é de `site-publico` e segue este contrato | F2, F6 | Mínima: só texto sem comportamento novo |

## 9. Decisões em aberto

1. **Gatilhos e limiares padrão.** Definir quantos dias seguidos de depressão −4 disparam o sinal, qual combinação dos 3 sinais precoces conta e se vale para qualquer escala com item de autoagressão ou só para o PHQ-9.
2. **Horário comercial padrão dos avisos.** A regra fechada é aviso de risco ao psicólogo somente no horário comercial configurado por ele, com o paciente sempre vendo o plano, o CVV e o SAMU na hora; confirmar o horário comercial padrão de fábrica e quem pode alterá-lo, sem aviso fora do horário e sem plantão.
3. **Quem edita o plano.** Definir se o paciente pode alterar os passos sozinho, se só o psicólogo edita e se toda mudança do paciente precisa de revisão do psicólogo antes de valer no botão fixo.
4. **Revisão do plano.** Definir se o plano tem periodicidade de revisão sugerida, se o painel avisa quando está antigo e o que aparece quando o paciente ainda não tem plano preenchido (os números CVV 188 e SAMU 192 devem aparecer mesmo assim).
5. **Conteúdo do aviso e do resumo.** Definir o que aparece no quadro de avisos, no painel de resposta de risco e no resumo entregue ao psicólogo, e confirmar que o canal de `mensagens` leva só link de utilidade, sem conteúdo clínico.
6. **Prazo de guarda dos eventos de risco e das aberturas.** Definir por quanto tempo ficam registrados a abertura do plano, o sinal, o aviso e o contato feito, e se o paciente vê todo esse histórico em `quem viu meus dados`.
7. **Recepção e clínica.** Definir se a recepção ou outro profissional da clínica vê apenas que existe um alerta pendente para o psicólogo, sem conteúdo clínico, ou se não vê nada; o mapa garante apenas que não vê conteúdo clínico.
8. **Registro da ligação.** O app registra a abertura do plano e o contato feito pelo psicólogo; decidir se o toque no botão de ligar para 188 ou 192 é registrado localmente e se isso apareceu ao paciente, sabendo que o app não consegue verificar se a ligação se completou.
9. **Canais e reenvio do aviso.** Definir em quais canais o aviso é entregue (notificação do app, e-mail, WhatsApp apenas como utilidade com link), quantas tentativas de reenvio e o que acontece se todas falharem dentro do horário comercial configurado.
10. **Texto legal e revisão de advogado.** O texto dos termos de emergência é rascunho e depende de revisão de advogado, pendência já registrada no pedido; confirmar também o texto do aviso dentro do plano e no painel de resposta de risco.
11. **Plano e assistente do paciente.** Definir se o assistente lê o plano completo ou só os números de emergência e os contatos de confiança, e como o paciente vê o que foi lido, junto de `assistente-do-paciente` e `consentimento-e-lgpd`.
