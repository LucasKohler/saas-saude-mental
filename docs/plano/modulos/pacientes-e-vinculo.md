# `pacientes-e-vinculo` — Pacientes e vínculo

**Onda 4, ordem 5.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`mensagens`](./mensagens.md), [`assinatura-da-plataforma`](./assinatura-da-plataforma.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

O cuidado começa antes da primeira sessão: sem um cadastro confiável não dá para identificar quem é atendido, quem paga, quem é o responsável legal e qual combinado vale. Quem chega de outro sistema precisa trazer a carteira de pacientes sem redigitar, sem duplicar e sem perder CPF. Quem para de comparecer precisa ser percebido antes de virar caso esquecido, e quem termina o atendimento precisa de um registro de encerramento com motivo e prazo de guarda.

Quem usa:

- **Psicólogo**: cria e mantém pacientes, importa planilha, organiza a fila de espera, acompanha o status do vínculo e encerra ou reabre o atendimento.
- **Paciente**: entra pelo convite sem senha e preenche a própria Ficha com dados cadastrais e contato de emergência.
- **Recepção da clínica** (quando existir, pelo módulo [`clinica`](./clinica.md)): vê apenas cadastro operacional, jamais conteúdo clínico.
- **Administração interna**: nunca vê conteúdo clínico; só metadados de conta e plano.

Fronteira: ficha de anamnese, contrato e termos ficam em [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md); diários, frequência e sinais configurados ficam em [`registros-do-paciente`](./registros-do-paciente.md); horários, agenda e sessões ficam em [`agenda-e-sessao`](./agenda-e-sessao.md); cobrança e pagamento ficam em [`financeiro-do-consultorio`](./financeiro-do-consultorio.md); consentimento granular e compartilhamento ficam em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o limite do plano grátis e o plano da clínica ficam em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); a fila de espera multi-profissional fica em [`clinica`](./clinica.md); a casca da tela `Convite` é de [`contas-e-acesso`](./contas-e-acesso.md).

## 2. Funcionalidades cobertas

Nomes exatos de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 4 | Cadastro completo | Dono |
| 7 | Importar pacientes | Dono |
| 9 | Fila de espera | Dono |
| 38 | Encerrar o atendimento | Dono da casca; aviso de pagamento em aberto plugado por [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) e guarda plugada por [`prontuario`](./prontuario.md) |
| 61 | Quem parou de vir | Dono da casca base; detecção e oferta de horário livre plugadas por [`agenda-e-sessao`](./agenda-e-sessao.md) |
| 1 | Acesso em um toque | Parceiro: a casca `Convite` é de [`contas-e-acesso`](./contas-e-acesso.md); este módulo registra os dados do convite no ponto de extensão |
| 3 | Módulos por paciente e abordagem | Parceiro no onboarding: a configuração de protocolos, frequência e sinais é de [`registros-do-paciente`](./registros-do-paciente.md) e a abordagem dos rascunhos é de [`ia-e-creditos`](./ia-e-creditos.md) |

Extensões que entram por slot registrado no contrato central de [`fundacao`](./fundacao.md), sem dependência reversa: indicadores de humor e registros em `Em atendimento` por [`registros-do-paciente`](./registros-do-paciente.md); próxima sessão e faltas em `Em atendimento`, além de `Sem sessão marcada`/`Quem parou de vir` e da oferta de horário livre em `Oferecer horário` por [`agenda-e-sessao`](./agenda-e-sessao.md); pagamento e valor em aberto em `Em atendimento` e aviso de pagamento em aberto em `Encerrar atendimento`/`Encerrados` por [`financeiro-do-consultorio`](./financeiro-do-consultorio.md); configuração de protocolos, parada de lembretes e guarda por [`registros-do-paciente`](./registros-do-paciente.md), [`ia-e-creditos`](./ia-e-creditos.md) e [`prontuario`](./prontuario.md); ativação do assistente por [`assistente-do-paciente`](./assistente-do-paciente.md).

## 3. Telas do protótipo cobertas

Nomes conforme `docs/prototipo/INVENTARIO.md`. Todos os caminhos abaixo existem em `docs/prototipo/telas/`:

| Tela do inventário | Arquivo real | Observação |
| :--- | :--- | :--- |
| Em atendimento | `docs/prototipo/telas/psicologo-pacientes.html` | Casca com busca, filtros de etiqueta, formato e pagamento, e colunas de vínculo; humor, última sessão, próxima sessão, faltas e valor em aberto são slots de outros módulos com estado padrão quando não há plugue |
| Fila de espera | `docs/prototipo/telas/psicologo-pacientes-espera.html` | Fila base com preferência de horário, motivo e origem |
| Sem sessão marcada | `docs/prototipo/telas/psicologo-pacientes-sem-sessao.html` | Casca base de 30, 60 ou 90 dias sem sessão marcada; a detecção e a oferta de horário livre são plugadas por [`agenda-e-sessao`](./agenda-e-sessao.md) |
| Encerrados | `docs/prototipo/telas/psicologo-pacientes-encerrados.html` | Casca de status e encerramento base, com motivo, guarda e reabrir |
| Novo paciente, cadastro | `docs/prototipo/telas/psicologo-novo-paciente.html` | Cadastro completo em duas colunas, com "Preencher agora" ou "Pedir ao paciente por link" |
| Novo paciente, acompanhamento | `docs/prototipo/telas/psicologo-novo-paciente-registro.html` | Segunda etapa base e envio do convite; escolhas de registro e sinais são plugadas por [`registros-do-paciente`](./registros-do-paciente.md) |
| Importar pacientes | `docs/prototipo/telas/psicologo-importar.html` | Mapeamento de colunas, "Precisa de ajuste", correção de CPF, junção de repetidos e deixar de fora |
| Cadastro | `docs/prototipo/telas/psicologo-paciente-cadastro.html` | Sub-aba Dados do paciente: dados pessoais, contato, emergência, responsável legal, quem paga e organização |
| Acompanhamento | `docs/prototipo/telas/psicologo-paciente-acompanhamento.html` | Sub-aba Acompanhamento; recebe o plugue de protocolos, frequência, sinais, abordagem, transcrição e assistente |
| Convite | `docs/prototipo/telas/paciente-convite.html` | Casca de [`contas-e-acesso`](./contas-e-acesso.md); este módulo pluga os dados do convite (nome do psicólogo e próximo passo) |
| Ficha | `docs/prototipo/telas/paciente-ficha.html` | Dados cadastrais preenchidos pelo paciente pelo link (nome, como prefere ser chamado, nascimento, CPF e contato de emergência) |
| Encerrar atendimento (painel lateral) | `docs/prototipo/telas/painel-encerrar-atendimento.html` | Arquivo real do painel lateral, aberto sobre a tela Cadastro; motivo Alta, Encaminhamento ou Interrupção, registro obrigatório, lembretes e aviso de pagamento em aberto |
| Oferecer horário (painel lateral) | `docs/prototipo/telas/painel-oferecer-horario.html` | Arquivo real do painel lateral, aberto sobre a tela Fila de espera; casca base de oferta, com horário livre da agenda plugado por [`agenda-e-sessao`](./agenda-e-sessao.md) e envio por [`mensagens`](./mensagens.md) |
| Vazio: Pacientes | `docs/prototipo/telas/psicologo-pacientes-vazio.html` | Arquivo real do estado vazio "Convide seu primeiro paciente" |

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para canal externo, relógio ou falha difícil de provocar.

### Cadastro e vínculo

- **WHEN** o psicólogo cadastra um paciente individual com CPF válido, contato de emergência e valor combinado, **THEN** o paciente aparece em `Em atendimento`, o CPF fica normalizado e o vínculo nasce ativo.
- **WHEN** o psicólogo escolhe "Pedir ao paciente por link" no cadastro, **THEN** nada é exigido do paciente naquele instante e a Ficha é pedida pelo convite.
- **WHEN** o paciente abre o link do convite, **THEN** entra sem senha, vê os dados do convite registrados por este módulo e preenche a Ficha; o envio passa pelo canal de [`mensagens`](./mensagens.md) sem conteúdo clínico.
- **WHEN** o psicólogo encerra o atendimento com motivo `Alta`, `Encaminhamento` ou `Interrupção` e registro preenchido, **THEN** o paciente sai de `Em atendimento`, aparece em `Encerrados` com o motivo e o prazo de guarda, e os lembretes são encerrados conforme a escolha do painel.
- **WHEN** o psicólogo reabre um paciente encerrado, **THEN** o vínculo volta a ativo em `Em atendimento` e o histórico anterior é preservado.

### Erro operacional e de integração

- **WHEN** o canal de [`mensagens`](./mensagens.md) está indisponível no envio do convite ou da oferta de fila, **THEN** o cadastro e a oferta são salvos, o envio fica registrado como não entregue com possibilidade de reenvio e nenhum paciente é duplicado.
- **WHEN** a consulta ao limite do plano em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) falha durante um cadastro, **THEN** o cadastro não é gravado e a tela mostra erro transitório com nova tentativa, em vez de liberar acima do limite.
- **WHEN** o banco em São Paulo está indisponível no meio de uma importação, **THEN** o lote não é marcado como concluído e pode ser retomado sem importar duas vezes as linhas já gravadas.

### Limite e validação

- **WHEN** o psicólogo no plano grátis tem 3 pacientes ativos e tenta cadastrar o quarto, **THEN** o cadastro é bloqueado com aviso para mudar de plano e nenhum registro é criado.
- **WHEN** o psicólogo no plano pago cadastra o quarto paciente, **THEN** o cadastro é permitido.
- **WHEN** o psicólogo no plano grátis já tem 3 pacientes ativos e envia duas requisições simultâneas para criar o quarto paciente, **THEN** as duas são bloqueadas com erro de limite e nenhum registro é criado.
- **WHEN** o psicólogo no plano grátis tem 2 pacientes ativos e envia duas requisições simultâneas para criar mais um paciente, **THEN** apenas uma é gravada (atingindo 3 ativos) e a outra é recusada com erro de limite.
- **WHEN** a planilha de importação tem CPF com quantidade errada de dígitos, **THEN** a linha aparece em "Precisa de ajuste" e não é importada até ser corrigida, juntada ou deixada de fora.
- **WHEN** a planilha de importação tem duas linhas com o mesmo telefone de um paciente existente, **THEN** a linha aparece para junção e nada é importado sem conferência.
- **WHEN** uma linha da importação está sem nome, **THEN** ela é listada para "Deixar de fora" e não entra na contagem final de importados.
- **WHEN** o psicólogo encerra o atendimento sem registrar o motivo ou o registro de encerramento, **THEN** o encerramento é recusado e o vínculo continua ativo.
- **WHEN** o psicólogo encerra um paciente ativo que está com pagamento em aberto, **THEN** o encerramento é permitido e o painel exibe o aviso de pagamento em aberto pelo plugue de [`financeiro-do-consultorio`](./financeiro-do-consultorio.md) quando instalado, e o estado padrão da casca aparece quando não há plugue.
- **WHEN** o psicólogo tenta encerrar novamente um paciente já encerrado, **THEN** a transição inválida é rejeitada e o vínculo permanece encerrado com o motivo e a guarda anteriores preservados.

### Permissão negada

- **WHEN** um psicólogo tenta abrir, editar ou encerrar um paciente de outro psicólogo, **THEN** o acesso é negado pela RLS sem revelar se o paciente existe.
- **WHEN** a recepção da clínica tenta abrir a Ficha, o cadastro clínico ou o painel `Encerrar atendimento`, **THEN** o acesso é negado e nenhum dado clínico do paciente é exibido.
- **WHEN** o paciente tenta abrir as telas do psicólogo (`Em atendimento`, `Importar pacientes` ou a lista de pacientes), **THEN** o acesso é negado.
- **WHEN** um usuário anônimo tenta ler um paciente por chamada direta à API, **THEN** a resposta é de acesso negado, sem dados.

## 5. Dados, acessos e retenção

### Dados guardados

- Identificação do paciente: nome completo, nome social, nascimento, CPF de quem é atendido e de quem paga, tipo de atendimento (individual, casal, família ou grupo), responsável legal, contato de emergência, etiquetas, formato, dia fixo e valor combinado.
- Status do vínculo: em atendimento, encerrado (com motivo `Alta`, `Encaminhamento` ou `Interrupção`, registro de encerramento, prazo de guarda e autor do encerramento) e reaberturas.
- Fila de espera base: preferência de horário, motivo da procura, origem e posição na fila.
- Convite: canal, status, dados do convite registrados no ponto de extensão da casca `Convite`, tentativas de reenvio.
- Importação: lote, arquivo de origem, mapeamento de colunas, linhas pendentes, correções, junções e linhas deixadas de fora.
- Metadados de auditoria: quem criou, editou, encerrou, reabriu, importou ou convidou, e quando.

### Quem lê e quem escreve

- **Psicólogo dono**: lê e escreve os pacientes do próprio cofre, com isolamento por linha (RLS) no banco em São Paulo.
- **Paciente**: lê os dados do convite e preenche ou corrige a própria Ficha; não vê etiquetas internas, importação nem registros de auditoria do psicólogo.
- **Recepção da clínica**: quando existir em [`clinica`](./clinica.md), acessa apenas dados operacionais de cadastro e agenda, sem conteúdo clínico.
- **Administração interna**: não acessa conteúdo clínico; só metadados de conta e plano.
- **Outros módulos**: leem por contrato explícito as regras de vínculo e cadastro; não gravam na base deste módulo fora do seu dono.
- **LGPD**: dados pessoais e de saúde tratados com finalidade específica, minimização, consentimento granular registrado em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), criptografia em trânsito e em repouso em São Paulo e trilha de auditoria de [`fundacao`](./fundacao.md).

### Retenção

- O cadastro e o vínculo seguem o tempo do atendimento; no encerramento, o motivo e a data de guarda ficam registrados e o paciente pode ser reaberto.
- O prontuário formal guarda 20 anos e o registro documental privado, com as cópias de documentos, guarda no mínimo 5 anos, conforme as Resoluções CFP 01/2009 e 06/2019 e a decisão de [`prontuario`](./prontuario.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md). Dados cadastrais ligados ao cuidado acompanham esses prazos.
- Exportação completa e pedidos de exclusão do titular são executados por [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); pedido de exclusão que colida com a guarda legal é negado só na parte protegida, com motivo registrado.

## 6. Integrações externas e degradação

| Integração | Uso neste módulo | Quando falha ou cai |
| :--- | :--- | :--- |
| [`mensagens`](./mensagens.md) | Envio do convite sem senha e da oferta de fila, com status, reenvio e fallback entre WhatsApp oficial, notificação do app e e-mail; nenhuma mensagem carrega conteúdo clínico | O cadastro e a oferta continuam salvos; o envio fica pendente na caixa de saída com reenvio, sem duplicar paciente |
| [`contas-e-acesso`](./contas-e-acesso.md) | Entrada do paciente por link mágico e biometria na casca `Convite`; autenticação e sessão do psicólogo; registro do plugue de dados do convite | Sem emissão do link, o convite não é marcado como enviado e a tela mostra erro com nova tentativa |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Limite de 3 pacientes do plano grátis; bloqueio por plano | Consulta ao limite indisponível mantém o cadastro bloqueado com erro transitório (falha fechada), sem liberar acima do limite |
| Supabase em São Paulo (banco e storage de [`fundacao`](./fundacao.md)) | Persistência do cadastro, fila, importação e anexos do convite | Erro visível com nova tentativa; importação retomável e idempotente; dados já gravados permanecem íntegros |
| [`registros-do-paciente`](./registros-do-paciente.md), [`agenda-e-sessao`](./agenda-e-sessao.md), [`financeiro-do-consultorio`](./financeiro-do-consultorio.md), [`prontuario`](./prontuario.md), [`ia-e-creditos`](./ia-e-creditos.md), [`assistente-do-paciente`](./assistente-do-paciente.md) | Plugues nos slots das cascas `Em atendimento`, `Encerrados`, `Sem sessão marcada`, `Oferecer horário` e `Acompanhamento` | Slot sem plugue renderiza o estado padrão da casca; o módulo dono do slot não passa a depender do plugue |

## 7. Riscos e como desfazer

| Risco | Mitigação | Como desfazer |
| :--- | :--- | :--- |
| Expor cadastro ou Ficha a papel sem permissão (sigilo e LGPD) | RLS por cofre, testes de permissão negada para outro psicólogo, recepção e paciente; trilha de auditoria para toda leitura sensível | Revogar acesso ou remover a rota, restaurar a política de RLS anterior por migração reversa e auditar acessos; dados não são apagados |
| Importação duplicar pacientes ou perder CPF | Conferência de colunas, correção de CPF, junção de repetidos e linha de auditoria do lote antes de confirmar | Marcar o lote como revertido e remover apenas os registros criados pelo lote, preservando os anteriores; manter trilha da reversão |
| Limite do plano grátis burlado por concorrência | Checagem transacional do limite no banco, com fallback fechado quando o plano não responde | Corrigir dados inconsistentes com relatório de pacientes ativos por psicólogo e bloquear novas criações acima do limite |
| Convite enviado para pessoa errada ou link vazado | Token de uso único e curto, revogação pelo psicólogo, mensagem sem conteúdo clínico | Revogar o token, gerar novo convite e registrar a revogação na trilha |
| Encerramento sem registro ou reabertura indevida | Registro obrigatório, motivo obrigatório e trilha de quem encerrou e reabriu | Reabrir pelo próprio fluxo com novo registro, sem apagar o encerramento anterior |
| Cascas dependerem de módulos posteriores | Contrato neutro de slots em [`fundacao`](./fundacao.md), com estado padrão em cada ponto | Remover o registro do plugue no slot; a casca volta ao estado padrão sem migração destrutiva |
| Vazamento de dados de testes ou conteúdo clínico na exportação | Fronteira explícita com [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e [`prontuario`](./prontuario.md); exportação executada por quem é dono de cada dado | Cancelar a exportação em andamento, apagar o arquivo gerado e reprocessar com o escopo corrigido |

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. A trilha segue a área tocada: **Mínima** para contrato ou ajuste local com teste; **Direta** para uma mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, dados de saúde, limite de plano) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base de pacientes, vínculo, contatos e histórico de status com RLS em São Paulo | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md) | Completa |
| 2 | Funcionalidade 4 — Cadastro completo (individual, casal, família, grupo; CPFs, responsável legal, contato de emergência, etiquetas, formato, dia fixo, valor combinado) | fatia 1 | Completa |
| 3 | Limite do plano grátis: aplicação do limite de 3 pacientes e bloqueio do quarto cadastro | fatia 1, [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Completa |
| 4 | Funcionalidade 7 — Importar pacientes: planilha ou CSV, mapeamento, correção de CPF, junção de repetidos e lote reversível | fatia 2 | Curta |
| 5 | Funcionalidade 1 — Convite sem senha: registro dos dados do convite no slot da casca `Convite` de [`contas-e-acesso`](./contas-e-acesso.md) e envio por [`mensagens`](./mensagens.md); o envio consulta o gancho neutro de provedor de modelos de mensagem em [`fundacao`](./fundacao.md), com fallback para texto padrão até [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) registrar o provedor na Onda 6, sem depender de `ficha-contrato-e-documentos` | fatia 2, [`contas-e-acesso`](./contas-e-acesso.md), [`mensagens`](./mensagens.md) | Curta |
| 6 | Funcionalidade 9 — Fila de espera base: preferência de horário, motivo, origem e entrada na fila | fatia 2 | Curta |
| 7 | Casca `Em atendimento`: busca, filtros de vínculo, colunas de status e estado vazio (arquivo `psicologo-pacientes-vazio.html`) | fatia 2 | Direta |
| 8 | Funcionalidade 61 — `Sem sessão marcada` e `Oferecer horário` como cascas base, com pontos de extensão para a detecção e o horário livre de [`agenda-e-sessao`](./agenda-e-sessao.md) e envio por [`mensagens`](./mensagens.md) | fatia 6 | Curta |
| 9 | Funcionalidade 38 — Encerrar o atendimento e `Encerrados`: motivo, registro obrigatório, prazo de guarda, lembretes e reabrir, com slot de aviso de pagamento | fatia 7 | Curta |
| 10 | Funcionalidade 3 no onboarding: deixar na casca `Acompanhamento` apenas os pontos de extensão (slot) para registro, frequência e sinais, com estado padrão enquanto não houver plugue; o plugue de [`registros-do-paciente`](./registros-do-paciente.md) pertence à Onda 7 e não entra nesta fatia | fatia 7 | Direta |
| 11 | Pontos de extensão registrados no contrato de [`fundacao`](./fundacao.md) para humor, próxima sessão, faltas, pagamento, guarda, assistente e o gancho neutro de provedor de modelos de mensagem (com fallback para texto padrão enquanto nenhum provedor estiver registrado), com estado padrão testado | fatia 7, fatia 9 | Direta |
| 12 | Ficha do paciente pelo link (`paciente-ficha.html`): dados cadastrais e contato de emergência, com entrada a partir do convite | fatia 5 | Direta |

Sequência: 1 é base; 2 e 3 liberam o núcleo da Onda 4; 4, 5, 6, 7, 8, 9, 10, 11 e 12 podem andar em paralelo depois das suas dependências. As extensões de [`agenda-e-sessao`](./agenda-e-sessao.md), [`registros-do-paciente`](./registros-do-paciente.md), [`financeiro-do-consultorio`](./financeiro-do-consultorio.md), [`prontuario`](./prontuario.md), [`ia-e-creditos`](./ia-e-creditos.md) e [`assistente-do-paciente`](./assistente-do-paciente.md) não são fatias deste módulo e entram nas ondas delas.

## 9. Decisões em aberto

- Confirmar o limite do plano grátis em 3 pacientes (registrado em `docs/DECISOES.md` e apontado como pendente no `docs/plano/PEDIDO.md`) e definir o que acontece ao voltar de plano pago para o grátis: bloquear novos cadastros mantendo os existentes ou outra regra.
- Definir se o CPF de quem paga é obrigatório no cadastro ou só quando houver cobrança em [`financeiro-do-consultorio`](./financeiro-do-consultorio.md), já que o Receita Saúde exige os dois CPFs.
- Definir regra de consentimento para paciente menor ou sob responsável legal: quem assina a Ficha, quem recebe o convite e como o responsável aparece na auditoria.
- Definir como o paciente acessa o próprio histórico depois de encerrado e por quanto tempo o vínculo permanece visível para ele no app.
- Definir formatos e tamanho máximo aceitos na importação de pacientes e o limite de linhas por planilha.
- Definir a política de retenção do cadastro após o fim da guarda legal: anonimizar ou eliminar, e quem executa essa eliminação.
