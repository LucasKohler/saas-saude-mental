# `ficha-contrato-e-documentos` — Ficha, contrato e documentos

**Onda 6, ordem 7.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`mensagens`](./mensagens.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

A primeira sessão não deve começar com digitação. O paciente preenche a ficha e a anamnese pelo link, escrevendo ou falando, e o que fica sem resposta vira pergunta para a sessão. O contrato terapêutico precisa informar as características do trabalho, direitos e deveres, valor, faltas, sigilo, recursos de tecnologia, foro, uso de IA e, quando o psicólogo atender por pessoa jurídica, a razão social e o CNPJ, conforme a Resolução CFP 9/2024, e ser assinado pelo celular com data e cópia para os dois. O psicólogo precisa emitir declaração, atestado, relatório, laudo e parecer na estrutura própria de cada tipo, conforme a Resolução CFP 06/2019, com finalidade, solicitante, destinatário, entrevista devolutiva, assinatura eletrônica simples com trilha de auditoria, PDF e cópia guardada. Exames, laudos e folhas de teste precisam ficar junto do paciente, com os testes numa pasta que só o psicólogo abre (Resolução CFP 01/2009). E cada psicólogo escreve do seu jeito, então evolução, anamnese, contratos, termos e mensagens precisam ser modelos editáveis.

Quem usa:

- **Psicólogo**: edita modelos, cria e emite documentos, assina, guarda cópias, envia links de ficha e contrato, abre arquivos e a pasta de testes.
- **Paciente**: responde ficha e anamnese pelo link, assina contrato e termos pelo celular, recebe documentos, envia arquivos e gerencia os documentos que são seus.
- **Mensagens**: entrega os links e lembretes de assinatura, sem conteúdo clínico.

Fronteira: as evoluções assinadas, o registro documental privado, o adendo e o carimbo de IA ficam em [`prontuario`](./prontuario.md); as regras financeiras do contrato (faltas, atrasos, cobrança) são aplicadas por [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) e [`agenda-e-sessao`](./agenda-e-sessao.md), que apenas leem o contrato guardado aqui; a ficha cadastral do paciente fica em [`pacientes-e-vinculo`](./pacientes-e-vinculo.md); a assinatura ICP-Brasil e os documentos médicos ficam fora de escopo, na área do psiquiatra.

## 2. Funcionalidades cobertas

Nomes exatos de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 5 | Ficha e anamnese pelo link | Dono; [`mensagens`](./mensagens.md) no envio do link |
| 6 | Contrato e termos assinados pelo celular | Dono; [`mensagens`](./mensagens.md) no lembrete de assinatura |
| 35 | Documentos psicológicos | Dono: estrutura de cada tipo, finalidade, solicitante, destinatário, entrevista devolutiva, assinatura e PDF |
| 36 | Arquivos e testes | Dono: upload do psicólogo e do paciente e pasta exclusiva de testes |
| 37 | Modelos do seu jeito | Dono: evolução livre, SOAP, DAP e BIRP; anamnese; contratos e termos com campos automáticos; mensagens do WhatsApp |
| 60 | Pagamentos e documentos no app | Parceiro: o pagamento e os recibos são de [`financeiro-do-consultorio`](./financeiro-do-consultorio.md); os documentos recebidos e enviados vêm deste módulo |
| 31 | Falta e cancelamento | Parceiro: a tela e o registro são de [`agenda-e-sessao`](./agenda-e-sessao.md), que lê as regras de falta do contrato guardado aqui; a cobrança é de [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) |

Os modelos de evolução e o armazenamento de arquivos são lidos por [`prontuario`](./prontuario.md), módulo de onda posterior que depende deste. Os modelos de texto de mensagem não são lidos por [`mensagens`](./mensagens.md) e nunca são importados por módulo de onda anterior, igual ou sem dependência deste módulo (como [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), Onda 4): esses módulos consomem os modelos exclusivamente via provedor registrado no gancho neutro de [`fundacao`](./fundacao.md), com fallback para texto padrão quando nenhum provedor estiver registrado; apenas módulos de ondas posteriores que dependam deste módulo (ou qualquer módulo pelo mesmo gancho neutro) podem ler os modelos. O módulo dono do fato decide o texto e o momento e entrega o texto pronto a [`mensagens`](./mensagens.md); assim não há dependência reversa nem ciclo entre [`mensagens`](./mensagens.md) (Onda 3) e este módulo (Onda 6).

## 3. Telas do protótipo cobertas

Nomes conforme `docs/prototipo/INVENTARIO.md`. Todos os caminhos abaixo existem em `docs/prototipo/telas/`:

| Tela do inventário | Arquivo real | Observação |
| :--- | :--- | :--- |
| Ficha, perguntas | `docs/prototipo/telas/paciente-ficha-perguntas.html` | Perguntas da ficha/anamnese pelo link, com resposta por escrito ou por voz e o que ficou sem resposta virando pergunta para a sessão |
| Contrato | `docs/prototipo/telas/paciente-contrato.html` | Contrato terapêutico com Sessões, Valor, Faltas, Sigilo, Tecnologia e Foro, caixa "Li e concordo", botão `Assinar` e `Baixar em PDF`; a fatia de contrato acrescenta por norma as características do trabalho, direitos e deveres e, no atendimento por pessoa jurídica, razão social e CNPJ |
| Documentos (paciente) | `docs/prototipo/telas/paciente-documentos.html` | Contrato terapêutico, `Recebidos`, `Enviados por você` e `Enviar arquivo` |
| Anamnese | `docs/prototipo/telas/psicologo-paciente-anamnese.html` | Avaliação inicial do psicólogo a partir da ficha do paciente, com seções de motivo, histórico, saúde e remédios, família, sono e rotina, rede de apoio e substâncias |
| Documentos (psicólogo) | `docs/prototipo/telas/psicologo-paciente-documentos.html` | Seções `Para assinar`, `Documentos emitidos` (com finalidade, entregue a, data e guardar até), `Arquivos` e `Testes aplicados` com o aviso "Só você acessa" |
| Escrever documento | `docs/prototipo/telas/psicologo-documento.html` | Documento na estrutura do CFP (Identificação, Descrição da demanda, Procedimento, Análise, Conclusão), campos de quem pediu, finalidade, entregar a e conversa de devolução, e botão `Assinar` |
| Modelos | `docs/prototipo/telas/psicologo-modelos.html` | Blocos de Evolução (Livre, SOAP, DAP, BIRP), Anamnese (Adulto, Criança e adolescente, Casal), Contratos e termos e Mensagens do WhatsApp |
| Novo documento (painel lateral) | `docs/prototipo/telas/painel-novo-documento.html` | Arquivo real do painel lateral, aberto sobre a tela Documentos; escolhe o tipo de documento e o que vai para assinatura do paciente |

Estados: este módulo não tem arquivo de estado próprio no inventário; usa os padrões de carregando, vazio e erro definidos em [`fundacao`](./fundacao.md).

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo, relógio ou falha difícil de provocar.

### Ficha, anamnese e contrato

- **WHEN** o psicólogo envia a ficha pelo link com o modelo adulto, **THEN** o paciente abre o link sem senha, responde por escrito ou por voz, fica registrado quem escreveu cada parte e o que ficou sem resposta aparece como pergunta para a sessão.
- **WHEN** o paciente assina o contrato terapêutico no celular com a caixa "Li e concordo" marcada, **THEN** a assinatura registra data e hora, a trilha de auditoria e a cópia fica disponível para o psicólogo e para o paciente.
- **WHEN** o contrato é assinado, **THEN** a versão assinada fica guardada e as regras de falta passam a ser lidas por [`agenda-e-sessao`](./agenda-e-sessao.md) e [`financeiro-do-consultorio`](./financeiro-do-consultorio.md).
- **WHEN** o psicólogo edita um modelo de evolução, anamnese, contrato ou mensagem, **THEN** os próximos documentos e mensagens usam o texto novo e os documentos já emitidos permanecem com o texto da versão anterior.

### Documentos, arquivos e testes

- **WHEN** o psicólogo emite um relatório psicológico com identificação, descrição da demanda, procedimento, análise e conclusão, preenche finalidade, solicitante, destinatário e a entrevista devolutiva, e assina, **THEN** o documento é emitido com o PDF, a trilha de assinatura eletrônica simples e a cópia guardada por, no mínimo, 5 anos.
- **WHEN** o psicólogo emite um laudo, **THEN** além dos cinco itens do relatório é exigido o campo de referências, conforme a Resolução CFP 06/2019.
- **WHEN** o psicólogo emite uma declaração, **THEN** o documento segue a estrutura própria do tipo e não permite inserir sintomas no corpo da declaração.
- **WHEN** o psicólogo envia um arquivo de exame e o paciente envia outro arquivo, **THEN** os dois aparecem em `Arquivos` com autor e origem, criptografados em São Paulo, e não aparecem em `Testes aplicados`.
- **WHEN** o psicólogo envia um arquivo em `Testes aplicados`, **THEN** ele só é aberto pelo psicólogo dono e não aparece para o paciente nem para a recepção da clínica.
- **WHEN** o paciente envia um arquivo, **THEN** o arquivo entra na lista de enviados por ele, na exportação do paciente (`Baixar meus dados`, funcionalidade 2) e na exportação completa do psicólogo (funcionalidade 52), sem virar teste aplicado.
- **WHEN** o paciente usa `Baixar meus dados` (funcionalidade 2), **THEN** a exportação do paciente inclui os arquivos e documentos destinados a ele, mas nunca a pasta exclusiva `Testes aplicados`.
- **WHEN** o psicólogo usa a exportação completa do psicólogo (funcionalidade 52, casca `Exportar e cancelar`), **THEN** a exportação inclui os arquivos e os `Testes aplicados` do consultório dele.

### Erro operacional e de integração

- **WHEN** o envio do link da ficha ou do lembrete de assinatura pelo canal de [`mensagens`](./mensagens.md) falha, **THEN** a pendência fica registrada com status, o psicólogo vê a ação de reenviar, nada é duplicado e a mensagem não carrega conteúdo clínico.
- **WHEN** o storage em São Paulo de [`fundacao`](./fundacao.md) falha ao gerar o PDF de um documento assinado, **THEN** o documento não é marcado como emitido, fica pendente com nova tentativa e a assinatura não é confirmada sem a cópia guardada e a trilha.
- **WHEN** o registro de consentimento de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) está indisponível quando o paciente tenta enviar a ficha ou assinar o contrato, **THEN** o envio é bloqueado com erro transitório e nada é gravado sem consentimento válido.
- **WHEN** o vínculo do paciente foi encerrado em [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), **THEN** os documentos e contratos já guardados continuam legíveis para o psicólogo dentro da guarda legal, mas novos envios de ficha ou contrato exigem vínculo ativo.

### Limite e validação

- **WHEN** o paciente tenta assinar o contrato sem marcar "Li e concordo" ou com campo obrigatório do contrato vazio (características do trabalho, direitos e deveres, valor, faltas, sigilo, recursos de tecnologia ou foro), **THEN** a assinatura é recusada e o contrato permanece pendente.
- **WHEN** o psicólogo atende por pessoa jurídica e o contrato não informa a razão social ou o CNPJ, **THEN** a assinatura é recusada e o contrato permanece pendente.
- **WHEN** o psicólogo tenta emitir relatório ou laudo sem registrar a entrevista devolutiva, **THEN** a emissão é bloqueada com a pendência indicada, conforme a Resolução CFP 06/2019.
- **WHEN** o psicólogo tenta emitir documento sem assinatura humana confirmada, **THEN** o PDF não é gerado e o documento fica em rascunho.
- **WHEN** o upload excede o tamanho máximo permitido ou tem tipo de arquivo não aceito, **THEN** o envio é recusado com mensagem clara e nenhum arquivo é gravado.
- **WHEN** o paciente envia a ficha sem responder uma pergunta, **THEN** o envio é aceito e a pergunta sem resposta aparece na lista de perguntas para a sessão, sem bloquear o fluxo.

### Permissão negada

- **WHEN** o paciente tenta abrir a pasta `Testes aplicados` do psicólogo, **THEN** o acesso é negado.
- **WHEN** o paciente tenta abrir um documento emitido para outra pessoa ou que não é destinado a ele, **THEN** o acesso é negado.
- **WHEN** outro psicólogo tenta abrir documentos, arquivos ou testes de paciente de outro profissional, **THEN** o acesso é negado pela RLS sem revelar se o paciente existe.
- **WHEN** a recepção da clínica tenta abrir documentos clínicos, ficha de anamnese ou contrato, **THEN** o acesso é negado e nenhum conteúdo clínico é exibido.
- **WHEN** um usuário anônimo tenta abrir um link de ficha expirado ou revogado, **THEN** o acesso é negado sem exibir respostas já gravadas.

## 5. Dados, acessos e retenção

### Dados guardados

- **Ficha e anamnese**: respostas por campo e por modelo (adulto, criança e adolescente, casal), autor de cada parte, respostas por escrito ou áudio, perguntas sem resposta e status.
- **Contrato e termos**: versão do modelo, campos automáticos (características do trabalho, direitos e deveres, valor, faltas, sigilo, recursos de tecnologia, foro e uso de IA, além de razão social e CNPJ quando o psicólogo atender por pessoa jurídica), data de assinatura, autor, trilha da assinatura eletrônica simples, pendências de assinatura e cópia para os dois.
- **Documentos psicológicos**: tipo (declaração, atestado, relatório, laudo ou parecer), estrutura própria do tipo, finalidade, solicitante, destinatário, entrevista devolutiva, conteúdo, PDF, trilha de assinatura e prazo de guarda.
- **Arquivos**: uploads do psicólogo e do paciente, nome, tipo, tamanho, autor, origem e vínculo com o paciente; criptografados em São Paulo.
- **Testes aplicados**: arquivos numa pasta exclusiva, aberta apenas pelo psicólogo dono, com registro de quem enviou e quando.
- **Modelos editáveis**: evolução livre, SOAP, DAP e BIRP; anamnese de adulto, criança e casal; contratos e termos com campos automáticos; textos de mensagem do WhatsApp, com histórico de versões.

### Quem lê e quem escreve

- **Psicólogo dono**: lê e escreve ficha, anamnese, contratos, documentos, arquivos, testes e modelos do próprio cofre, com isolamento por linha (RLS) no banco em São Paulo.
- **Paciente**: preenche a ficha e a anamnese pelo link, lê e assina contrato e termos, lê os documentos destinados a ele, envia arquivos e vê os documentos recebidos e enviados; não acessa `Testes aplicados`, nem conteúdo de outros pacientes.
- **Recepção da clínica**: sem dado clínico; não acessa documentos, ficha de anamnese nem contrato.
- **Administração interna**: nunca exibe conteúdo clínico.
- **Outros módulos**: módulos de onda anterior, igual ou sem dependência deste módulo (como [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), Onda 4, no convite) consomem modelos de texto de mensagem **exclusivamente** via provedor registrado no gancho neutro de [`fundacao`](./fundacao.md), com fallback para texto padrão quando nenhum provedor estiver registrado, e nunca importam contrato de leitura direto de `ficha-contrato-e-documentos`; apenas módulos de ondas posteriores que dependam deste módulo (ou qualquer módulo pelo mesmo gancho neutro) podem ler modelos. O módulo dono do fato entrega o texto pronto a [`mensagens`](./mensagens.md), que não lê nem depende deste módulo; [`prontuario`](./prontuario.md) lê os modelos de evolução e o armazenamento de arquivos; [`agenda-e-sessao`](./agenda-e-sessao.md) e [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) leem as regras de falta do contrato vigente; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) registra consentimento e executa exportação e exclusão.
- **LGPD e normas**: dado de saúde sensível com finalidade específica, minimização, consentimento granular registrado em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), criptografia em trânsito e em repouso em São Paulo e trilha de auditoria de [`fundacao`](./fundacao.md). Normas do CFP observadas: Resolução CFP 01/2009 (identificação, avaliação da demanda, evolução, encaminhamento ou encerramento, testes em pasta só do psicólogo, cópia dos documentos com data, finalidade e destinatário e guarda mínima de 5 anos), Resolução CFP 06/2019 (estrutura própria de declaração, atestado, relatório, laudo e parecer e entrevista devolutiva em relatório e laudo) e Resolução CFP 9/2024 (contrato com características do trabalho, direitos e deveres, recursos tecnológicos, foro e dados da pessoa jurídica com razão social e CNPJ quando o psicólogo atuar por pessoa jurídica).

### Retenção

- Os documentos emitidos (declaração, atestado, relatório, laudo e parecer), os contratos e termos assinados e a pasta exclusiva de `Testes aplicados` guardam **no mínimo 5 anos**, conforme as Resoluções CFP 01/2009 e 06/2019; o registro documental privado de trabalho do psicólogo (5 anos) é camada de [`prontuario`](./prontuario.md), não deste módulo.
- A ficha e a anamnese (avaliação da demanda) seguem a guarda de **20 anos** do prontuário formal quando integram o prontuário formal, conforme a Resolução CFP 01/2009 e a decisão de [`prontuario`](./prontuario.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- Arquivos do paciente entram em `Baixar meus dados` (funcionalidade 2, exportação do paciente) e na exportação completa do psicólogo (funcionalidade 52); a pasta exclusiva de `Testes aplicados` guarda no mínimo 5 anos, entra apenas na exportação completa do psicólogo (funcionalidade 52) e **nunca** entra na exportação do paciente (funcionalidade 2), permanecendo exclusiva do psicólogo.
- Pedido de exclusão do titular é atendido no que não tem obrigação legal de guarda; a parte protegida permanece com motivo registrado.

## 6. Integrações externas e degradação

| Integração | Uso neste módulo | Quando falha ou cai |
| :--- | :--- | :--- |
| [`mensagens`](./mensagens.md) | Envio do link da ficha e da anamnese, do lembrete de assinatura do contrato e do convite quando aplicável, sem conteúdo clínico | Pendência registrada com status e reenvio; nada é duplicado e o psicólogo vê o que não saiu |
| [`contas-e-acesso`](./contas-e-acesso.md) | Autenticação e sessão do psicólogo e link sem senha do paciente | Sem autenticação válida, a tela ou o link não abre e o erro é exibido com nova tentativa |
| [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Paciente, vínculo ativo e dados cadastrais de origem da ficha e do contrato | Vínculo encerrado mantém leitura dos documentos guardados e bloqueia novos envios de ficha ou contrato |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Consentimento para coleta, assinatura, uso de IA e exportação; destino nas exportações do paciente (funcionalidade 2) e do psicólogo (funcionalidade 52) e nos pedidos LGPD | Indisponibilidade bloqueia a nova coleta ou assinatura com erro transitório (falha fechada), sem gravar sem consentimento |
| [`fundacao`](./fundacao.md) (storage em São Paulo, RLS e trilha de auditoria) | Guarda dos arquivos, PDFs e cópias, isolamento por cofre e trilha de assinatura eletrônica simples | Falha de storage deixa o documento pendente com nova tentativa; não há emissão sem cópia guardada e trilha |
| Assinatura eletrônica simples (interna) | Assinatura do psicólogo e do paciente pelo celular, com trilha de auditoria; ICP-Brasil fica fora de escopo | Falha ao gravar a trilha impede concluir a assinatura e mantém o documento em rascunho |
| [`prontuario`](./prontuario.md), [`agenda-e-sessao`](./agenda-e-sessao.md), [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) | Leitura de modelos de evolução, de regras de falta do contrato e de documentos recebidos e enviados | Consumidores seguem com o estado padrão quando o contrato ainda não está assinado; o contrato pendente não bloqueia a agenda além do aviso |

## 7. Riscos e como desfazer

| Risco | Mitigação | Como desfazer |
| :--- | :--- | :--- |
| Exposição de testes, documentos ou ficha a papel sem permissão (sigilo e LGPD) | RLS por cofre, testes de permissão negada para paciente, recepção, outro psicólogo e anônimo; pasta de testes exclusiva; trilha de auditoria | Revogar o link ou a rota, restaurar a política de RLS anterior por migração reversa e auditar acessos; dados não são apagados por rollback |
| Documento emitido com erro ou sem os itens da norma | Estrutura própria por tipo, campos obrigatórios, entrevista devolutiva exigida em relatório e laudo, conferência antes de assinar | Marcar o documento como substituído, emitir novo PDF com trilha e manter a cópia antiga guardada, sem apagar |
| Assinatura sem trilha ou contrato sem campos do CFP 9/2024 | Validação dos campos e das caixas de aceite, bloqueio de assinatura sem trilha | Bloquear a emissão, corrigir o cadastro do contrato, gerar nova versão assinada e manter a anterior identificada |
| Conteúdo de modelo alterado afetando documento já emitido | Modelos versionados; edição vale só para novos documentos e mensagens | Restaurar a versão anterior do modelo como nova versão e emitir de novo somente o que for necessário |
| Ficha ou anamnese respondida por voz com transcrição ambígua | Registro de quem escreveu cada parte, revisão do paciente antes de enviar e áudio original preservado | Reabrir a resposta para revisão do paciente e do psicólogo e anexar a correção, sem apagar o original |
| `Testes aplicados` vazando na exportação do paciente | Pasta exclusiva do psicólogo e montagem da exportação do paciente (funcionalidade 2) sem testes; `Testes aplicados` só entram na exportação completa do psicólogo (funcionalidade 52), executada por [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Corrigir o escopo da exportação, gerar novo arquivo e registrar a eliminação do arquivo anterior |
| Termos e contrato sem revisão jurídica | Textos versionados e sinalizados como rascunho até a revisão de advogado | Reverter para a versão anterior do texto e registrar o novo aceite sem apagar o histórico |

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, documento assinado, guarda legal) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base de modelos editáveis versionados, armazenamento de arquivos em São Paulo, pasta exclusiva de testes e regras de assinatura eletrônica simples com trilha | [`fundacao`](./fundacao.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Completa |
| 2 | Funcionalidade 5 — Ficha e anamnese pelo link: modelos adulto, criança e casal, resposta por escrito ou voz, o que ficou sem resposta vira pergunta para a sessão e registro de autoria | fatia 1, [`mensagens`](./mensagens.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Curta |
| 3 | Funcionalidade 6 — Contrato e termos assinados pelo celular: campos automáticos, `Li e concordo`, assinatura, data, pendências, cópia para os dois e leitura das regras de falta por outros módulos | fatia 1, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`mensagens`](./mensagens.md) | Curta |
| 4 | Funcionalidade 35 — Documentos psicológicos: estrutura de declaração, atestado, relatório, laudo e parecer, finalidade, solicitante, destinatário, entrevista devolutiva, assinatura, PDF e cópia guardada | fatia 1, [`fundacao`](./fundacao.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Completa |
| 5 | Funcionalidade 36 — Arquivos e testes: upload do psicólogo e do paciente, pasta exclusiva de testes, criptografia em São Paulo e entrada na exportação do paciente (funcionalidade 2) para arquivos do paciente e na exportação completa do psicólogo (funcionalidade 52) para arquivos e testes, nunca com testes na exportação do paciente | fatia 1, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Curta |
| 6 | Funcionalidade 37 — Modelos editáveis: evolução livre, SOAP, DAP e BIRP; anamnese; contratos e termos com campos automáticos; mensagens do WhatsApp, com versões | fatia 1 | Direta |
| 7 | Telas do psicólogo: `Documentos`, `Escrever documento`, painel `Novo documento`, `Modelos` e `Anamnese`, ligadas às fatias 2 a 6 | fatias 2, 3, 4, 5, 6 | Curta |
| 8 | Telas do paciente: `Ficha, perguntas`, `Contrato` e `Documentos`, com assinatura pelo celular e envio de arquivo | fatias 2, 3, 5 | Curta |
| 9 | Registro do provedor de modelos editáveis (evolução, anamnese e mensagem) no gancho neutro de [`fundacao`](./fundacao.md), com fallback para texto padrão quando nenhum provedor estiver registrado, e contrato de leitura de regras de falta vigente e modelos apenas para módulos de ondas posteriores que dependam deste módulo ([`prontuario`](./prontuario.md), [`agenda-e-sessao`](./agenda-e-sessao.md), [`financeiro-do-consultorio`](./financeiro-do-consultorio.md)); módulos de onda anterior, igual ou sem dependência (como [`pacientes-e-vinculo`](./pacientes-e-vinculo.md)) consomem modelos de mensagem exclusivamente pelo gancho neutro, nunca importando contrato direto; [`mensagens`](./mensagens.md) recebe texto pronto do dono do fato e não lê nem depende deste módulo | fatia 3, fatia 6 | Mínima |
| 10 | Escopo de exportação e pedidos LGPD: ficha, contratos, documentos e arquivos do paciente entram em `Baixar meus dados` (funcionalidade 2) e na exportação completa do psicólogo (funcionalidade 52) de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); `Testes aplicados` entram apenas na exportação completa do psicólogo (funcionalidade 52) e nunca na exportação do paciente (funcionalidade 2) | fatia 5 | Direta |

Sequência: 1 é base; 2 e 3 liberam a entrada do paciente; 4, 5 e 6 podem andar em paralelo; 7 e 8 juntam as telas; 9 expõe os contratos de leitura; 10 fecha a participação na exportação completa. Pode andar em paralelo com [`crise-e-seguranca`](./crise-e-seguranca.md), [`ia-e-creditos`](./ia-e-creditos.md) e [`site-publico`](./site-publico.md) na Onda 6.

## 9. Decisões em aberto

- Definir como a resposta por voz da ficha e da anamnese é transcrita sem criar dependência de [`ia-e-creditos`](./ia-e-creditos.md), que está na mesma onda: anexar o áudio para revisão ou plugar a transcrição por slot.
- Definir a evidência mínima da assinatura eletrônica simples (hash do conteúdo, identificação do dispositivo, código de confirmação por e-mail ou WhatsApp) e se ela basta para contrato e documentos psicológicos, já que ICP-Brasil fica fora de escopo.
- Confirmar com orientação jurídica a classificação da ficha e da anamnese (avaliação da demanda) como parte do prontuário formal de 20 anos já adotada neste plano, mantendo-se a guarda mínima de 5 anos para documentos emitidos, contratos e `Testes aplicados`; `Testes aplicados` nunca entram na exportação do paciente (funcionalidade 2).
- Definir os campos obrigatórios e o texto-base de cada tipo de documento psicológico (declaração, atestado, relatório, laudo e parecer) e quais itens são fixos ou editáveis pelo psicólogo.
- Definir como impedir sintomas na declaração: validação automática de conteúdo, campo bloqueado ou orientação no modelo.
- Definir limites de tamanho, formatos e quantidade de arquivos por paciente, e se o paciente pode apagar um arquivo que ele mesmo enviou.
- Definir se o paciente pode apagar ou substituir respostas da ficha depois de enviadas e qual parte fica na guarda legal.
- Definir a revisão de advogado dos contratos, termos e textos de consentimento, pendente no `docs/plano/PEDIDO.md`.
