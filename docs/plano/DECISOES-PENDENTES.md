# Decisões pendentes

Lista única e consolidada das decisões em aberto do change `plano-modulos`. Reúne as pendências já conhecidas de [./PEDIDO.md](./PEDIDO.md), as pendências de negócio de [./MODULOS.md](./MODULOS.md), as decisões técnicas em aberto de [./ARQUITETURA.md](./ARQUITETURA.md) e todos os itens da seção 9 (`## 9. Decisões em aberto`) dos 21 arquivos de [./modulos/](./modulos/).

Nenhum código de produto, nenhuma conta em serviço externo e nenhum gasto. Este documento é irmão de [./PEDIDO.md](./PEDIDO.md), [./MODULOS.md](./MODULOS.md), [./ARQUITETURA.md](./ARQUITETURA.md), `docs/plano/COBERTURA.md` e das páginas em `docs/plano/modulos/`.

Decisões já fechadas não são reabertas aqui: elas estão em [../DECISOES.md](../DECISOES.md) e valem como restrição fixa (por exemplo: área própria do psiquiatra fora de escopo, `100% processado no Brasil` não será oferecido, conector Claude/ChatGPT só do lado do paciente, Groq para transcrição, AWS Bedrock em São Paulo para texto, embeddings em servidor próprio, Asaas como gateway, Google Meet como sala de vídeo, Open Wearables hospedado em São Paulo, plano grátis até 3 pacientes sem IA com 5 créditos de teste).

## 1. Como usar este documento e resumo quantitativo

### 1.1 Como usar

- Cada decisão tem um ID `DP-XX` e vive em um bloco temático. O bloco 1 começa obrigatoriamente pelas três pendências já conhecidas de [./PEDIDO.md](./PEDIDO.md).
- Cada item traz **Contexto** (com a origem exata em links relativos), **Opções**, **Recomendação**, **Consequência da escolha** e **Módulos/changes impactados**.
- A coluna **Momento** diz em qual onda o item trava a implementação, sem data de calendário. O item pode ser decidido antes; o momento aponta o ponto em que a ausência da decisão bloqueia a fatia.
- Onde a mesma decisão aparece em mais de um documento, ela vira um só `DP-XX` e o campo **Contexto** lista todos os pontos de origem por arquivo e seção, de forma rastreável. A seção 4 (matriz de rastreabilidade) parte dos documentos e chega aos `DP-XX`, garantindo zero perda.
- A recomendação não é decisão: só vale depois do aceite do Lucas. Em cada item, a recomendação segue a opção mais barata de reverter e nunca contraria [../DECISOES.md](../DECISOES.md).
- Quando o item é de negócio e o módulo dono já está pronto para receber o valor por configuração (por exemplo preço do plano Clínica), o `DP-XX` não bloqueia o código: bloqueia só a cobrança ou a publicação.

### 1.2 Números gerais

- **Decisões consolidadas:** 156 (`DP-01` a `DP-156`).
- **Itens de origem mapeados:** 226 (3 em `PEDIDO.md`, 7 em `MODULOS.md` §8 item 7, 6 em `ARQUITETURA.md` §9, 210 na seção 9 dos 21 módulos).
- **Duplicidades eliminadas na consolidação:** 70 itens (mesma decisão em mais de um documento ou repetida como dois bullets no mesmo arquivo), todos rastreados na seção 4.
- **Cobertura de origem:** 21 de 21 módulos, 100% dos itens da seção 9; `PEDIDO.md`, `MODULOS.md` e `ARQUITETURA.md` com 100% dos itens de pendência mapeados.

### 1.3 Por bloco temático

| Bloco | Tema | Faixa de IDs | Itens |
| :--- | :--- | :--- | :--- |
| 1 | Pendências já conhecidas do `PEDIDO.md` | DP-01 a DP-04 | 4 |
| 2 | Planos, preços, créditos e pagamentos | DP-05 a DP-17 | 13 |
| 3 | Privacidade, LGPD, guarda e retenção | DP-18 a DP-33 | 16 |
| 4 | Identidade, acesso e base técnica | DP-34 a DP-47 | 14 |
| 5 | Documentos, assinatura e prontuário | DP-48 a DP-59 | 12 |
| 6 | Crise e segurança do paciente | DP-60 a DP-67 | 8 |
| 7 | Canais e mensagens | DP-68 a DP-74 | 7 |
| 8 | Agenda, sessões e financeiro do consultório | DP-75 a DP-89 | 15 |
| 9 | Pacientes, vínculo, registros e protocolos | DP-90 a DP-96 | 7 |
| 10 | Tarefas e escalas | DP-97 a DP-104 | 8 |
| 11 | IA, embeddings, relógio e assistente | DP-105 a DP-123 | 19 |
| 12 | Briefing, histórico e relatório ao psiquiatra | DP-124 a DP-139 | 16 |
| 13 | Clínica | DP-140 a DP-150 | 11 |
| 14 | Administração interna e site público | DP-151 a DP-156 | 6 |
| **Total** | | **DP-01 a DP-156** | **156** |

### 1.4 Por momento/onda em que a decisão trava a implementação

| Momento (onda) | Módulos que travam | Itens | IDs |
| :--- | :--- | :--- | :--- |
| Onda 1 | `fundacao` | 10 | DP-01, DP-33, DP-42, DP-43, DP-44, DP-45, DP-46, DP-47, DP-106, DP-123 |
| Onda 2 | `contas-e-acesso` | 8 | DP-23, DP-34, DP-35, DP-36, DP-37, DP-38, DP-39, DP-40 |
| Onda 3 | `mensagens`, `assinatura-da-plataforma` | 17 | DP-02, DP-03, DP-05, DP-06, DP-07, DP-11, DP-12, DP-13, DP-14, DP-28, DP-68, DP-69, DP-70, DP-71, DP-72, DP-73, DP-74 |
| Onda 4 | `pacientes-e-vinculo` | 4 | DP-21, DP-84, DP-90, DP-91 |
| Onda 5 | `consentimento-e-lgpd` | 5 | DP-04, DP-18, DP-19, DP-22, DP-111 |
| Onda 6 | `ficha-contrato-e-documentos`, `crise-e-seguranca`, `ia-e-creditos`, `site-publico` | 25 | DP-08, DP-09, DP-10, DP-20, DP-24, DP-25, DP-48, DP-49, DP-50, DP-51, DP-52, DP-53, DP-54, DP-60, DP-61, DP-62, DP-63, DP-64, DP-65, DP-66, DP-67, DP-105, DP-107, DP-155, DP-156 |
| Onda 7 | `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario` | 27 | DP-26, DP-55, DP-56, DP-57, DP-58, DP-59, DP-75, DP-76, DP-77, DP-78, DP-79, DP-80, DP-81, DP-82, DP-92, DP-93, DP-94, DP-95, DP-96, DP-97, DP-98, DP-99, DP-100, DP-101, DP-102, DP-103, DP-104 |
| Onda 8 | `financeiro-do-consultorio`, `relogio-e-sono`, `assistente-do-paciente` | 24 | DP-15, DP-16, DP-31, DP-32, DP-83, DP-85, DP-86, DP-87, DP-88, DP-89, DP-108, DP-109, DP-110, DP-112, DP-113, DP-114, DP-115, DP-116, DP-117, DP-118, DP-119, DP-120, DP-121, DP-122 |
| Onda 9 | `briefing-e-historico`, `relatorio-para-psiquiatra`, `clinica` | 29 | DP-27, DP-29, DP-124, DP-125, DP-126, DP-127, DP-128, DP-129, DP-130, DP-131, DP-132, DP-133, DP-134, DP-135, DP-136, DP-137, DP-138, DP-139, DP-140, DP-141, DP-142, DP-143, DP-144, DP-145, DP-146, DP-147, DP-148, DP-149, DP-150 |
| Onda 10 | `administracao-interna` | 7 | DP-17, DP-30, DP-41, DP-151, DP-152, DP-153, DP-154 |
| **Total** | | **156** | |

Observações de momento:

- Itens do bloco 1 (DP-02, DP-03, DP-04) e os itens legais (DP-49, DP-155) têm também um portão de publicação em produção; a onda indicada é a primeira em que o item aparece.
- `site-publico` é Onda 6, mas DP-04, DP-155 e DP-156 só bloqueiam a publicação da versão final; em local, homologação ou pré-produção os rascunhos seguem com aviso explícito de pendência.
- Nenhum item usa data de calendário. Os prazos citados são contagens de tempo (horas, dias, anos), não datas.

### 1.5 Itens que não são decisão em aberto

Registrados para não confundir com pendência: os itens 1 a 6 e 8 da seção 8 de [./MODULOS.md](./MODULOS.md) são **portão de aprovação** do mapa (manter os 21 módulos, aplicação completa, ordem e ondas, resolução das divergências com o ROADMAP, fora de escopo, política de E2E, autorização da Onda 2) e estão resolvidos pelo próprio mapa aprovado. O único item de negócio daquela seção (item 7) foi decomposto em MOD-1 a MOD-7 e mapeado nos `DP-XX` correspondentes, listados na seção 4.

## 2. Índice rápido

| ID | Título | Momento | Módulos/changes impactados | Recomendação resumida |
| :--- | :--- | :--- | :--- | :--- |
| DP-01 | Nome do produto e símbolo definitivo | Onda 1 | `fundacao`, `site-publico` | Manter símbolo provisório isolado em token e nenhum nome em tela até a decisão |
| DP-02 | Preço do plano Clínica e forma de cobrança | Onda 3 | `assinatura-da-plataforma`, `clinica`, `site-publico` | Preço e assentos configuráveis no catálogo, sem cobrar antes da decisão expressa |
| DP-03 | Tamanho do plano grátis e volta ao grátis | Onda 3 | `assinatura-da-plataforma`, `pacientes-e-vinculo`, `clinica` | Confirmar 3 pacientes e 5 créditos como limite fechado e configurável; volta ao grátis bloqueia novos cadastros |
| DP-04 | Advogado para termos e política de privacidade | Onda 5 | `site-publico`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `crise-e-seguranca` | Contratar advogado; produção só publica com aprovação e versão registrada; rascunho com aviso fora de produção |
| DP-05 | Preço e regras comerciais do plano de topo | Onda 3 | `assinatura-da-plataforma`, `site-publico` | Preço e recursos em escopo configuráveis; cobrir só wearables e suporte prioritário |
| DP-06 | Nomes comerciais dos planos | Onda 3 | `assinatura-da-plataforma`, `site-publico` | Manter Grátis e Completo como no protótipo; nomear o topo só quando o preço fechar |
| DP-07 | Validade dos créditos e efeito de estorno ou cancelamento | Onda 3 | `ia-e-creditos`, `assinatura-da-plataforma`, `site-publico` | Guardar validade e origem desde a primeira migração; revogar saldo não usado pelo livro do módulo dono |
| DP-08 | Recarga automática: teto, frequência e limite por plano | Onda 6 | `ia-e-creditos`, `assinatura-da-plataforma` | Teto de valor e frequência configuráveis com limite por plano e corte pelo saldo |
| DP-09 | Consumo de créditos pelo registro falado e pelo briefing | Onda 6 | `ia-e-creditos`, `registros-do-paciente`, `briefing-e-historico` | Registro falado consome 1 crédito e nunca bloqueia o paciente; resumo, pergunta e pauta consomem com saldo visível |
| DP-10 | Limite de áudio e sessão acima de 60 minutos | Onda 6 | `ia-e-creditos`, `agenda-e-sessao` | Limite configurável com recusa antes de gravar e cobrança de bloco extra só com confirmação |
| DP-11 | Boleto e formas aceitas | Onda 3 | `assinatura-da-plataforma`, `financeiro-do-consultorio` | Pix Automático e cartão na assinatura; boleto só na porta para pacientes, por configuração |
| DP-12 | Roteamento da conta a receber do psicólogo no Asaas | Onda 3 | `assinatura-da-plataforma`, `financeiro-do-consultorio` | Subconta Asaas com KYC ou credencial própria do psicólogo; validar o desenho fiscal com o contador |
| DP-13 | Carência e efeito da inadimplência | Onda 3 | `assinatura-da-plataforma`, `contas-e-acesso`, `consentimento-e-lgpd` | Carência configurável; bloqueia uso operacional e novos registros, mantém exportação e nunca apaga dado clínico |
| DP-14 | Janela de exportação após o cancelamento | Onda 3 | `assinatura-da-plataforma`, `consentimento-e-lgpd` | Prazo configurável em `consentimento-e-lgpd`, avisado em tela e cumprido com expurgo depois do prazo |
| DP-15 | Estorno de cobrança de paciente e taxa do gateway | Onda 8 | `financeiro-do-consultorio`, `assinatura-da-plataforma` | Estorno auditado, revoga só saldo não usado e mostra o custo antes de confirmar |
| DP-16 | Validade e renovação de pacotes de sessões | Onda 8 | `financeiro-do-consultorio` | Validade configurável na contratação com aviso antes de expirar, sem expiração automática silenciosa |
| DP-17 | Política de estorno da plataforma | Onda 10 | `administracao-interna`, `assinatura-da-plataforma` | Estorno idempotente pelo gateway com motivo e segunda aprovação acima de limite configurável |
| DP-18 | Encarregado de dados (DPO), canal oficial do titular e contato do rodapé | Onda 5 | `consentimento-e-lgpd`, `site-publico` | Nomear encarregado e canal oficial com prazo de resposta; rodapé aponta para o mesmo canal, sem dado clínico |
| DP-19 | Granularidade final do consentimento | Onda 5 | `consentimento-e-lgpd` | Separar por tipo de dado e uso: diário, escalas, áudios, wearables, IA e compartilhamento por profissional |
| DP-20 | Consentimento de transferência internacional para transcrição no Groq | Onda 6 | `ia-e-creditos`, `consentimento-e-lgpd` | Consentimento específico e revogável, por vínculo e válido por sessão quando o paciente quiser |
| DP-21 | Paciente menor de idade e responsável legal | Onda 4 | `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `prontuario`, `briefing-e-historico`, `assistente-do-paciente` | Aceite duplo do responsável, responsável identificado na trilha e acesso do menor sempre com o vínculo ativo |
| DP-22 | Exclusão que colide com a guarda legal | Onda 5 | `consentimento-e-lgpd` | Anonimizar o que não tem guarda, bloquear e informar ao paciente o que ainda é retido e por quê |
| DP-23 | Retenção e anonimização do cadastro e da identidade | Onda 2 | `pacientes-e-vinculo`, `consentimento-e-lgpd`, `contas-e-acesso` | Anonimizar identidade após o pedido, manter mínimo legal e trilha por 5 anos e comprovar o descarte |
| DP-24 | Guarda dos registros clínicos do paciente, escalas e eventos de risco | Onda 6 | `registros-do-paciente`, `tarefas-e-escalas`, `crise-e-seguranca`, `consentimento-e-lgpd` | Guardar pelo vínculo e depois expurgar ou anonimizar conforme o consentimento; áudio apagado após transcrever |
| DP-25 | Guarda do rascunho de IA descartado e das versões intermediárias | Onda 6 | `ia-e-creditos`, `prontuario` | Expurgar rascunho descartado e versões intermediárias após a assinatura, mantendo só a trilha |
| DP-26 | Guarda de agenda, pedidos, links expirados e metadados de sincronização | Onda 7 | `agenda-e-sessao` | Guardar o que alimenta histórico, financeiro e obrigação legal; expurgar links e pedidos depois do prazo |
| DP-27 | Guarda de links de relatório, hash de senha e registro de abertura | Onda 9 | `relatorio-para-psiquiatra` | Guardar abertura por 5 anos; expurgar link e hash depois de expirados e do prazo definido |
| DP-28 | Guarda da caixa de saída, tentativas e opt-in | Onda 3 | `mensagens` | Metadados sem conteúdo clínico pelo prazo operacional e de auditoria; expurgar o restante |
| DP-29 | Guarda de perguntas, respostas, briefings descartados e padrões | Onda 9 | `briefing-e-historico` | Guardar o que compõe o histórico do paciente conforme consentimento e expurgar descartados por prazo curto |
| DP-30 | Guarda de metadados de falhas, pedidos LGPD e ações administrativas | Onda 10 | `administracao-interna` | Trilha por 5 anos; minimizar os demais metadados ao prazo legal de comprovação |
| DP-31 | Guarda do resumo de wearables e do histórico de autorização | Onda 8 | `relogio-e-sono` | Guardar pelo vínculo com prazos próprios e trilha de autorização e revogação por 5 anos |
| DP-32 | Guarda fiscal de lançamentos, comprovantes, recibos e notas | Onda 8 | `financeiro-do-consultorio` | Guardar no mínimo a guarda documental e o prazo fiscal aplicável, expurgando só depois dos dois |
| DP-33 | Trilha de auditoria, backups e granularidade da leitura sensível | Onda 1 | `fundacao`, `consentimento-e-lgpd` | Trilha por 5 anos, snapshots para recuperação e expurgo após prazo e bloqueio legal; leitura sensível por sessão agregada |
| DP-34 | Recuperação de senha e de segundo fator | Onda 2 | `contas-e-acesso` | Código de reserva de uso único e redefinição por e-mail com confirmação, sem suporte lendo segredo |
| DP-35 | Validade do link mágico do paciente | Onda 2 | `contas-e-acesso` | Token de uso único com expiração curta e reemissão pelo psicólogo, valor configurável |
| DP-36 | Regras de senha, tentativas e bloqueio | Onda 2 | `contas-e-acesso`, `relatorio-para-psiquiatra` | Limite progressivo com aviso e bloqueio temporário; senha do relatório escolhida pelo paciente com hash forte |
| DP-37 | Biometria no PWA e no app nativo | Onda 2 | `contas-e-acesso` | WebAuthn no PWA e API nativa no app, credencial vinculada ao aparelho e revogável, link mágico sempre como alternativa |
| DP-38 | Múltiplos papéis e acúmulo de vínculos na mesma conta | Onda 2 | `contas-e-acesso`, `clinica` | Um papel por vínculo; papel de gestão nunca abre cofre clínico e recepção nunca acumula papel clínico |
| DP-39 | CRP pendente: o que a conta pode fazer antes da conferência | Onda 2 | `contas-e-acesso`, `administracao-interna` | Permitir configurar a conta com pendência visível; bloquear só o que a operação decidir, sem exclusão automática |
| DP-40 | Duração máxima absoluta da sessão | Onda 2 | `contas-e-acesso` | Inatividade de 15 minutos como regra principal, com teto absoluto definido pela política de segurança |
| DP-41 | Separação de papéis internos | Onda 10 | `administracao-interna`, `contas-e-acesso` | Separar suporte somente leitura do administrador que muda plano, crédito ou suspensão |
| DP-42 | Gestão de chaves de criptografia | Onda 1 | `fundacao` | Chave gerenciada em São Paulo com rotação documentada, reavaliando chave própria sob exigência de cliente |
| DP-43 | Provedor de observabilidade, região e alertas | Onda 1 | `fundacao`, `mensagens` | Provedor com retenção em São Paulo ou garantia contratual equivalente, sem payload clínico |
| DP-44 | Ferramenta e limites da captura de tela | Onda 1 | `fundacao` | Playwright com captura local e artefato de CI sem dado real |
| DP-45 | Limites de upload, anexos e comprovantes | Onda 1 | `fundacao`, `ficha-contrato-e-documentos`, `financeiro-do-consultorio` | Limite por tipo configurável por módulo, recusa antes de gravar, tudo no storage em São Paulo |
| DP-46 | Escopo exato do CI automático | Onda 1 | `fundacao` | Lint, tipos, unitários, integração e build obrigatórios; E2E fora do automático |
| DP-47 | Autorização e agenda da execução E2E no CI | Onda 1 | `fundacao`, workflow de CI | Suíte local liberada; no CI só por label `e2e` ou execução manual autorizada pelo Lucas |
| DP-48 | Modelo de assinatura dos documentos e do prontuário e evidência mínima | Onda 6 | `ficha-contrato-e-documentos`, `prontuario` | Assinatura eletrônica simples com trilha e evidência mínima declarada; ICP-Brasil fica com a área futura do psiquiatra |
| DP-49 | Base jurídica dos prazos de guarda e classificação da ficha e anamnese | Onda 6 | `prontuario`, `ficha-contrato-e-documentos`, `consentimento-e-lgpd` | Confirmar 20 anos do prontuário formal, incluindo ficha e anamnese, e 5 anos do registro documental com apoio jurídico |
| DP-50 | Conferência automática do rascunho: avisa ou bloqueia | Onda 6 | `ia-e-creditos`, `prontuario` | Avisa, exige confirmação registrada e bloqueia só assinatura sem campo obrigatório |
| DP-51 | Campos obrigatórios e texto-base dos documentos e modelos de evolução | Onda 6 | `ficha-contrato-e-documentos`, `prontuario` | Conjunto mínimo de campos fixos por tipo com texto-base editável pelo psicólogo |
| DP-52 | Como impedir sintomas na declaração | Onda 6 | `ficha-contrato-e-documentos` | Campo bloqueado para trecho de sintoma, com validação automática e orientação no modelo |
| DP-53 | Paciente apagar ou substituir respostas da ficha após o envio | Onda 6 | `ficha-contrato-e-documentos` | Permitir substituição com histórico de versões; nada é apagado dentro da guarda legal |
| DP-54 | Transcrição da resposta por voz da ficha sem depender de ia-e-creditos | Onda 6 | `ficha-contrato-e-documentos`, `ia-e-creditos` | Anexar o áudio para revisão do psicólogo e plugar transcrição por slot quando houver crédito |
| DP-55 | Registro individual por pessoa em sessão de grupo no prontuário | Onda 7 | `prontuario`, `agenda-e-sessao` | Cada participante tem evolução própria encadeada por referência à sessão de grupo |
| DP-56 | Leitura do prontuário formal e do histórico pelo paciente e aviso de adendo | Onda 7 | `prontuario`, `briefing-e-historico` | Leitura do prontuário formal no app do paciente com aviso de adendo; `Meu histórico` reúne registros e evoluções assinadas |
| DP-57 | Exportação separada do registro documental privado | Onda 7 | `prontuario` | Exportação própria do registro documental privado, separada da exportação completa do psicólogo |
| DP-58 | Ditado pelo navegador em dispositivo compartilhado e consentimento de voz | Onda 7 | `prontuario` | Ditado local sem IA externa, com aviso de dispositivo compartilhado e registro do consentimento de captura |
| DP-59 | Bloqueio do uso de IA por consentimento recusado ou revogado | Onda 7 | `prontuario`, `ia-e-creditos`, `consentimento-e-lgpd` | Aviso na revisão com caminho para escrita manual e ditado, sem gerar rascunho sem consentimento ativo |
| DP-60 | Gatilhos e limiares padrão de crise | Onda 6 | `crise-e-seguranca`, `registros-do-paciente`, `tarefas-e-escalas` | Limiares configuráveis com padrão conservador, aplicados a qualquer escala com item de autoagressão |
| DP-61 | Horário comercial padrão dos avisos e quem pode alterar | Onda 6 | `crise-e-seguranca`, `mensagens` | Padrão em horário comercial, alterável só pelo psicólogo titular, sem plantão 24 horas |
| DP-62 | Quem edita o plano de segurança e revisão do plano | Onda 6 | `crise-e-seguranca` | Psicólogo edita; paciente sugere passos que dependem de revisão; painel avisa plano antigo e mostra CVV e SAMU mesmo sem plano |
| DP-63 | Conteúdo do aviso, do resumo e do painel de resposta de risco | Onda 6 | `crise-e-seguranca`, `mensagens` | Resumo mínimo com sinais e link, sem conteúdo clínico no canal, e registro do contato feito |
| DP-64 | Visibilidade do alerta para recepção e clínica | Onda 6 | `crise-e-seguranca`, `clinica` | Recepção não vê alerta nem conteúdo; no máximo indicador neutro de pendência para o psicólogo |
| DP-65 | Registro do toque em ligar para 188 ou 192 | Onda 6 | `crise-e-seguranca` | Registrar localmente o toque e mostrar ao paciente, sem afirmar que a ligação se completou |
| DP-66 | Canais e reenvio do aviso de risco | Onda 6 | `crise-e-seguranca`, `mensagens` | Notificação do app e e-mail, WhatsApp só como utilidade com link, reenvio limitado dentro da janela |
| DP-67 | Plano de segurança no assistente do paciente | Onda 6 | `assistente-do-paciente`, `crise-e-seguranca` | Assistente lê só números de emergência e contatos de confiança, e o paciente vê o que foi lido |
| DP-68 | Provedor de e-mail transacional e serviço de push | Onda 3 | `mensagens`, `fundacao` | Provedor nas Américas com retenção mínima, sem payload clínico, mantendo e-mail como fallback |
| DP-69 | Aprovação e manutenção dos modelos de utilidade do WhatsApp | Onda 3 | `mensagens` | Catálogo fechado de modelos de utilidade com campos permitidos e revisão antes de publicar |
| DP-70 | Política de envio: antecedência, janela, tentativas e teto de custo | Onda 3 | `mensagens` | Antecedência e janela configuráveis, teto de custo por ambiente, prioridade para risco e confirmação |
| DP-71 | Granularidade do opt-in e pedido de não receber | Onda 3 | `mensagens` | Opt-in por canal e tipo de utilidade ao paciente, sem valer para o aviso de risco ao psicólogo |
| DP-72 | Mensagem em grupo em Quem parou de vir | Onda 3 | `mensagens`, `pacientes-e-vinculo` | Envio individual em massa, sem lista visível entre pacientes e sem conteúdo clínico |
| DP-73 | Fallback sem app nem e-mail e entrega manual do link | Onda 3 | `mensagens`, `pacientes-e-vinculo` | Mostrar o link ao psicólogo para entrega manual e registrar a entrega na caixa de saída |
| DP-74 | Resposta do paciente no número oficial | Onda 3 | `mensagens` | Resposta automática de utilidade apontando o app e a ajuda, sem ler nem guardar conteúdo de saúde |
| DP-75 | Janela de abertura do link e sala de espera | Onda 7 | `agenda-e-sessao` | Manter 10 minutos, sala de espera como pré-entrada da plataforma com CVV 188, sem webhook do Meet |
| DP-76 | Provedor de vídeo, conta Google e fallback | Onda 7 | `agenda-e-sessao` | Manter Google Meet, invalidar link ao remarcar ou cancelar, fallback só na página da sessão dentro da janela |
| DP-77 | Duração, intervalo e antecedência padrão | Onda 7 | `agenda-e-sessao` | Padrões configuráveis globalmente e por sessão, com mínimo de antecedência também configurável |
| DP-78 | Limite e validade do link público de agendamento | Onda 7 | `agenda-e-sessao` | Link revogável pelo psicólogo, limite por origem e confirmação manual por padrão |
| DP-79 | Cobrança da falta e remarcação tardia | Onda 7 | `agenda-e-sessao`, `ficha-contrato-e-documentos`, `financeiro-do-consultorio` | Não inventar cobrança sem contrato; mostrar pendência e deixar a escolha do psicólogo |
| DP-80 | Sessão de grupo e de casal | Onda 7 | `agenda-e-sessao`, `financeiro-do-consultorio`, `prontuario` | Convite e confirmação por participante, falta cobrada por pessoa e histórico sem expor o outro |
| DP-81 | Visão da agenda e fuso | Onda 7 | `agenda-e-sessao` | Agendar em `America/Sao_Paulo` com fuso explícito e visão de mês quando a agenda crescer |
| DP-82 | Indicador de pagamento na agenda antes do financeiro | Onda 7 | `agenda-e-sessao`, `financeiro-do-consultorio` | Estado padrão sem indicador e extensão visível só depois que o financeiro entrar |
| DP-83 | Regras padrão de atraso, lembrete e multa | Onda 8 | `financeiro-do-consultorio` | Sem multa nem juros por padrão, lembretes configuráveis e nenhuma cobrança automática sem regra salva |
| DP-84 | Quando exigir CPF de pagador e beneficiário | Onda 4 | `financeiro-do-consultorio`, `pacientes-e-vinculo` | CPF do pagador no cadastro quando houver cobrança; bloquear só recibo e lote enquanto faltar |
| DP-85 | Abrangência da integração de nota fiscal | Onda 8 | `financeiro-do-consultorio` | Começar pelos municípios com demanda medida, adaptador configurável e sem troca silenciosa de fornecedor |
| DP-86 | Cancelamento de lote já importado no Carnê-Leão | Onda 8 | `financeiro-do-consultorio` | Registrar estado "Já importei" com orientação de desfazer, sem prometer cancelamento na Receita |
| DP-87 | Leitura agregada pela clínica e pelo contador | Onda 8 | `financeiro-do-consultorio`, `clinica` | Contador só por extrato gerado pelo psicólogo; clínica com agregados e sessões do repasse, sem CPF |
| DP-88 | Documentos da funcionalidade 60 no app do paciente | Onda 8 | `financeiro-do-consultorio`, `ficha-contrato-e-documentos` | Seção separada para documentos enviados e recebidos, ao lado dos recibos financeiros |
| DP-89 | Recibo de reembolso médico permanece fora de escopo | Onda 8 | `financeiro-do-consultorio` | Manter fora até a área futura do psiquiatra; recibos e notas do psicólogo sem TISS |
| DP-90 | Acesso do paciente ao histórico depois do encerramento | Onda 4 | `pacientes-e-vinculo`, `consentimento-e-lgpd` | Leitura do próprio histórico por prazo definido após o encerramento, com exportação disponível |
| DP-91 | Formatos e limites da importação de pacientes | Onda 4 | `pacientes-e-vinculo` | CSV e planilha com limite configurável de linhas e recusa antes de importar |
| DP-92 | Armazenamento offline no dispositivo e resolução de conflitos | Onda 7 | `registros-do-paciente` | Fila local criptografada, prazo de envio avisado e regra determinística de conflito por versão |
| DP-93 | Quem desliga protocolo já iniciado | Onda 7 | `registros-do-paciente`, `pacientes-e-vinculo` | Psicólogo liga e desliga com registro; paciente pode pausar e pedir revisão, sem apagar dado |
| DP-94 | Notificação no iPhone antes das lojas | Onda 7 | `registros-do-paciente`, `mensagens` | Lembrete no PWA com fallback por e-mail, sem prometer notificação nativa antes da loja |
| DP-95 | Itens do cartão DBT: catálogo padrão ou próprio | Onda 7 | `registros-do-paciente` | Catálogo padrão editável pelo psicólogo, com opção de criar itens próprios |
| DP-96 | Recorte das consultas dos próprios registros para Meu histórico | Onda 7 | `registros-do-paciente`, `briefing-e-historico` | Expor recorte de tempo e protocolos configurável, com adesão e gráfico no mesmo formato do psicólogo |
| DP-97 | Biblioteca inicial de tarefas e leituras guiadas | Onda 7 | `tarefas-e-escalas` | Biblioteca inicial com conteúdo próprio, curadoria do psicólogo e direitos autorais registrados |
| DP-98 | Escalas permitidas, traduções e licenças | Onda 7 | `tarefas-e-escalas` | Lista fechada de escalas de domínio aberto com licença e tradução registradas por instrumento |
| DP-99 | Pontuação e faixas de gravidade | Onda 7 | `tarefas-e-escalas`, `briefing-e-historico`, `relatorio-para-psiquiatra` | Regra e faixas presas à versão do instrumento, sem reinterpretar respostas antigas |
| DP-100 | Intervalo de repetição das escalas | Onda 7 | `tarefas-e-escalas` | Intervalo mínimo, padrão e máximo configuráveis; não responder não bloqueia o envio seguinte |
| DP-101 | Transcrição da resposta em áudio de tarefa | Onda 7 | `tarefas-e-escalas`, `ia-e-creditos` | Manter escuta direta pelo psicólogo e texto sempre disponível; transcrição só como decisão futura por evento neutro |
| DP-102 | Link de escala e entrada do paciente | Onda 7 | `tarefas-e-escalas`, `contas-e-acesso` | Exigir entrada pelo link mágico, com validade configurável e tela própria para link vencido |
| DP-103 | Prazo padrão da tarefa e o que conta como pendência | Onda 7 | `tarefas-e-escalas`, `briefing-e-historico` | Prazo padrão configurável, reabertura registrada e pendência igual a prazo vencido ou não respondida |
| DP-104 | Texto do aviso de escala e revisão do CFP | Onda 7 | `tarefas-e-escalas` | Texto fixo de que a escala não substitui avaliação em toda tela e gráfico, com revisão própria do enquadramento |
| DP-105 | Modelo do Bedrock e confirmação de inferência na região | Onda 6 | `ia-e-creditos` | Confirmar o modelo no catálogo de São Paulo com inferência na região e SDK multiprovedor |
| DP-106 | Modelo aberto de embeddings, operação e reindexação | Onda 1 | `fundacao`, `ia-e-creditos` | Modelo pequeno multilíngue em CPU ao lado do Postgres, com reindexação versionada |
| DP-107 | Ajuste manual de créditos pela administração interna | Onda 6 | `administracao-interna`, `ia-e-creditos` | Limite configurável, motivo obrigatório, trilha imutável e segunda aprovação acima do teto |
| DP-108 | Um ou dois assistentes conectados ao mesmo tempo | Onda 8 | `assistente-do-paciente` | Limite configurável testado para 1 e 2, sem fixar um único conector em código |
| DP-109 | O que entra em "orientações recebidas" | Onda 8 | `assistente-do-paciente`, `tarefas-e-escalas` | Somente tarefas, leituras e orientações registradas pelo psicólogo, com prazo de exposição definido |
| DP-110 | O que o psicólogo vê sobre o assistente e sua trilha | Onda 8 | `assistente-do-paciente`, `contas-e-acesso` | Psicólogo vê só ativação e o que o paciente já vê; sem resumo de conteúdo consultado |
| DP-111 | Granularidade de "Ver o que ele já consultou" e registro em Quem viu meus dados | Onda 5 | `assistente-do-paciente`, `consentimento-e-lgpd` | Registrar o item concreto consultado com data e hora, pelo prazo da trilha de auditoria |
| DP-112 | Protocolo de conexão de Claude e ChatGPT e transferência internacional | Onda 8 | `assistente-do-paciente`, `consentimento-e-lgpd` | Usar só o mecanismo oficial de cada provedor, com aviso específico de transferência internacional |
| DP-113 | Limiar de demanda do botão de interesse | Onda 8 | `assistente-do-paciente` | Contar cliques por paciente sem dado clínico e fixar o limiar antes de construir o conector |
| DP-114 | Próxima sessão no assistente: só data e hora ou também o link | Onda 8 | `assistente-do-paciente`, `agenda-e-sessao` | Só data, hora e modalidade; link da chamada não é exposto ao assistente |
| DP-115 | Variabilidade cardíaca no escopo e texto de consentimento | Onda 8 | `relogio-e-sono`, `consentimento-e-lgpd` | Incluir variabilidade cardíaca só com lista explícita na tela de consentimento e aceite do paciente |
| DP-116 | Efeito do fim do plano de topo ou da revogação sobre o dado do relógio | Onda 8 | `relogio-e-sono`, `assinatura-da-plataforma` | Sem novos resumos após o fim do gate; leitura do histórico autorizado até o fim do vínculo, com aviso ao paciente |
| DP-117 | Passos e atividade na linha do tempo e nos padrões descritivos | Onda 8 | `relogio-e-sono`, `briefing-e-historico` | Exibir passos só como contexto, fora dos padrões descritivos, para não gerar ruído clínico |
| DP-118 | Limiares dos padrões descritivos e consumo pelo briefing | Onda 8 | `relogio-e-sono`, `briefing-e-historico` | Limiar padrão fixo e ajustável pelo psicólogo, exposto ao briefing pelo contrato neutro de `fundacao` |
| DP-119 | Dia sem coleta e diferença entre não uso e permissão negada | Onda 8 | `relogio-e-sono` | Dia sem coleta fica em branco, sem zero nem média, e a tela distingue não uso de permissão negada |
| DP-120 | Leitura de Apple Health e Health Connect pelo PWA | Onda 8 | `relogio-e-sono` | No PWA, explicar a limitação e manter a conexão disponível quando o app nativo for publicado |
| DP-121 | Operação e contrato do Open Wearables | Onda 8 | `relogio-e-sono`, `fundacao` | Contrato de operador com backup, disponibilidade, segredos e tratamento de dados em São Paulo |
| DP-122 | Consentimento de wearables no relatório ao psiquiatra | Onda 8 | `relogio-e-sono`, `consentimento-e-lgpd`, `relatorio-para-psiquiatra` | Consentimento de wearables cobre o relatório, com escolha explícita do paciente ao gerar cada link |
| DP-123 | Ativação do terceiro cofre do psiquiatra | Onda 1 | `fundacao`, `consentimento-e-lgpd`, `clinica` | Não ativar nesta aplicação; registrar em change futuro as políticas e chaves sobre o tipo já reservado |
| DP-124 | Recorte do briefing: abertura automática, granularidade e disponibilidade | Onda 9 | `briefing-e-historico` | Gerar por sessão, abrir só quando o psicólogo pedir, descartar depois de prazo curto configurável |
| DP-125 | Fontes do briefing e da linha do tempo e liga/desliga por paciente | Onda 9 | `briefing-e-historico` | Todas as fontes consentidas ligadas por padrão, com chave por paciente |
| DP-126 | Número de trechos literais e critério de escolha | Onda 9 | `briefing-e-historico`, `ia-e-creditos` | Dois ou três trechos escolhidos por relevância ao período, sempre com link à origem |
| DP-127 | Opt-in explícito do registro documental privado nas perguntas | Onda 9 | `briefing-e-historico`, `prontuario` | Opt-in por pergunta, desligado por padrão, com registro de quem autorizou |
| DP-128 | Pauta compartilhada: visibilidade e aviso de leitura | Onda 9 | `briefing-e-historico` | Visível até a próxima sessão ou enquanto o paciente mantiver o compartilhamento, com aviso de leitura |
| DP-129 | Formato da imagem exportada da linha do tempo | Onda 9 | `briefing-e-historico`, `ficha-contrato-e-documentos` | Imagem com identificação e marca de origem, anexável a documento emitido, sem dado além do necessário |
| DP-130 | Opções de prazo do link do relatório | Onda 9 | `relatorio-para-psiquiatra` | Seguir o painel e o mapa: 24 horas, 72 horas e 7 dias, alinhando o protótipo |
| DP-131 | Frases dos áudios no relatório | Onda 9 | `relatorio-para-psiquiatra`, `consentimento-e-lgpd` | Não incluir frases de áudios; retirar a chave do protótipo até decisão própria com consentimento específico |
| DP-132 | Opções de período do relatório | Onda 9 | `relatorio-para-psiquiatra` | 30 e 90 dias como padrão, 1 ano configurável, com recorte mínimo e máximo por link |
| DP-133 | Revogação e gestão de links ativos do relatório | Onda 9 | `relatorio-para-psiquiatra`, `consentimento-e-lgpd` | Um link ativo por paciente, revogação na própria tela de envio e aviso de abertura em Quem viu meus dados |
| DP-134 | Conteúdo exato de "O que mudou" e sinais acompanhados | Onda 9 | `relatorio-para-psiquiatra` | Descrições literais com referência ao período e aos dados, sem IA generativa nem diagnóstico |
| DP-135 | Identificação exibida no relatório | Onda 9 | `relatorio-para-psiquiatra` | Nome do paciente, período e profissional com CRP só após autenticação válida, sem contato pessoal |
| DP-136 | Uso de IA na descrição do relatório | Onda 9 | `relatorio-para-psiquiatra`, `ia-e-creditos` | Manter o relatório sem IA generativa nesta aplicação |
| DP-137 | Formato de saída e impressão do relatório | Onda 9 | `relatorio-para-psiquiatra` | Leitura na página sem ação própria de download, com marca de somente leitura e registro de abertura |
| DP-138 | Nome do paciente antes da senha na abertura do relatório | Onda 9 | `relatorio-para-psiquiatra` | Título e mensagens genéricas em abertura, erro e link vencido; alinhar o protótipo |
| DP-139 | Rótulo do destinatário no link do relatório | Onda 9 | `relatorio-para-psiquiatra`, `consentimento-e-lgpd` | Campo opcional "Para quem é o link", gravado no link e repetido em cada abertura |
| DP-140 | Limites do plano Clínica | Onda 9 | `clinica`, `assinatura-da-plataforma` | Assinatura por clínica com limites explícitos de equipe, salas e unidades, sem misturar assinaturas individuais |
| DP-141 | Custódia e passagem de pacientes quando um profissional sai | Onda 9 | `clinica`, `consentimento-e-lgpd`, `prontuario` | Revogação só revoga acesso e nunca apaga o cofre; passagem só consentida com aceite do paciente e do profissional |
| DP-142 | Campos financeiros visíveis à recepção | Onda 9 | `clinica`, `financeiro-do-consultorio` | Só estado operacional e valor necessário ao agendamento, em leitura, sem recibo, despesa ou repasse |
| DP-143 | Fonte de validação do CNPJ da clínica | Onda 9 | `clinica` | Validar formato e registrar situação de conferência, sem bloquear por indisponibilidade externa |
| DP-144 | Regras de reserva de sala e limpeza | Onda 9 | `clinica` | Responsável e recepção reservam e alteram; profissional solicita; limpeza e antecedência configuráveis no conflito |
| DP-145 | Repasse: momento, encargos e estorno | Onda 9 | `clinica`, `financeiro-do-consultorio` | Calcular sobre o recebido, mostrar taxa, ajustar em vez de reescrever repasse pago e fechar por período |
| DP-146 | Despesas da clínica e permissão de lançamento | Onda 9 | `clinica`, `financeiro-do-consultorio` | Só responsável e recepção autorizada lançam despesa operacional da clínica, com categoria e trilha |
| DP-147 | Relatórios e exportações da clínica | Onda 9 | `clinica` | Responsável baixa todos os relatórios, recepção só os operacionais, arquivos com prazo curto e expurgo legal |
| DP-148 | Fila de espera da clínica entre profissionais | Onda 9 | `clinica`, `mensagens` | Oferta com prazo curto, registro da recusa e retorno à fila com motivo não clínico |
| DP-149 | Coluna "procura" na Fila de espera da clínica | Onda 9 | `clinica` | Mostrar só categoria operacional não clínica e recusar no teste qualquer queixa livre ou diagnóstico |
| DP-150 | Bloqueio da clínica por plano | Onda 9 | `clinica`, `assinatura-da-plataforma`, `consentimento-e-lgpd` | Bloquear só funcionalidades do plano, manter leitura e exportação e nunca apagar dado clínico |
| DP-151 | Reprocessamento de transcrição e crédito | Onda 10 | `administracao-interna`, `ia-e-creditos` | Falha técnica do provedor não debita; áudio inválido ou uso indevido seguem a regra do módulo dono |
| DP-152 | Efeito da suspensão de conta sobre pacientes e dados | Onda 10 | `administracao-interna`, `contas-e-acesso`, `consentimento-e-lgpd` | Bloquear entrada e novos envios, preservar dados e permitir exportação pelo titular |
| DP-153 | Aviso à conta em falhas: canal e conteúdo | Onda 10 | `administracao-interna`, `mensagens` | E-mail ou notificação operacional com o tipo de falha, sem qualquer dado do paciente |
| DP-154 | Prazo e prorrogação de pedidos LGPD | Onda 10 | `administracao-interna`, `consentimento-e-lgpd` | Mostrar recebimento e prazo na tela, registrar extensão com motivo e avisar o titular |
| DP-155 | Texto público sobre IA, áudio e "100% no Brasil" | Onda 6 | `site-publico`, `ia-e-creditos`, `consentimento-e-lgpd` | Alinhar ao contrato neutro: áudio apagado após transcrever, IA sem 100% no Brasil e sem promessa de residência total |
| DP-156 | Métrica e cookies do site | Onda 6 | `site-publico`, `consentimento-e-lgpd` | Métrica sem cookie de rastreio de saúde, com aviso na Política de privacidade e exclusão de dado clínico em log |

## 3. Decisões por bloco temático

Cada item abaixo traz Contexto com a origem em links relativos, Opções, Recomendação, Consequência da escolha e Módulos/changes impactados. Onde a mesma decisão apareceu em mais de um documento, todos os pontos de origem estão no campo Contexto.

### Bloco 1 — Pendências já conhecidas de PEDIDO.md

### DP-01 — Nome do produto e símbolo definitivo

- **Momento:** Onda 1 (isolar o símbolo em token), Onda 6 (`site-publico`) e antes de publicar a versão final em produção.
- **Contexto:** [./PEDIDO.md](./PEDIDO.md) lista "Nome do produto" em "Já se sabe que falta decidir"; [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Nome do produto e símbolo definitivo"); [./MODULOS.md](./MODULOS.md) §8 item 7 ("nome do produto e símbolo provisório"); [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 1; [./modulos/site-publico.md](./modulos/site-publico.md) §9 item 1. O símbolo do protótipo é provisório e o nome influencia tokens, UI kit, metadados, documentos legais e o site. Nada em [../DECISOES.md](../DECISOES.md) fecha o nome.
- **Opções:** (a) decidir o nome agora e trocar símbolo e nome em todos os pontos; (b) manter o símbolo provisório isolado em token e componente, sem escrever nome em tela, e trocar depois por configuração e asset; (c) adotar um nome de trabalho interno apenas em código, nunca em tela nem em documento legal.
- **Recomendação:** (b), com o símbolo de duas folhas em um único token e componente e nenhum nome inventado em título, texto, metadado, tela ou documento legal até a decisão do Lucas; a troca futura é de configuração e asset, sem redesenhar tela.
- **Consequência da escolha:** `site-publico`, design system, acessibilidade da marca e metadados ficam prontos para a troca; adiar não bloqueia nenhum módulo, mas o site não pode publicar nome próprio nem logotipo definitivo até a decisão. Optar por (a) antecipa um custo de troca em documentos legais já revisados pelo advogado.
- **Módulos/changes impactados:** `fundacao` (tokens e design system), `site-publico` (páginas, metadados, termos), `ficha-contrato-e-documentos` (cabeçalho de documentos), `assinatura-da-plataforma` (recibos e comunicações de marca).

### DP-02 — Preço do plano Clínica e forma de cobrança

- **Momento:** Onda 3 (catálogo configurável em `assinatura-da-plataforma`), Onda 6 (`Preços` em `site-publico`) e Onda 9 (`clinica`). Bloqueia só a cobrança e a publicação de preço, não a construção do módulo.
- **Contexto:** [./PEDIDO.md](./PEDIDO.md) lista "Preço do plano Clínica" em "Já se sabe que falta decidir"; [./MODULOS.md](./MODULOS.md) §8 item 7 e §6 item 18; [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Preço do plano Clínica, regras comerciais do plano de topo e validade dos créditos"); [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 itens 1 e 10 (preço e cobrança por clínica ou por profissional); [./modulos/clinica.md](./modulos/clinica.md) §9 item 1; [./modulos/site-publico.md](./modulos/site-publico.md) §9 item 4. O valor exibido no protótipo veio da pesquisa de preços, não de decisão do Lucas.
- **Opções:** (a) valor único por clínica; (b) valor por profissional ou por assento, com adição de membro cobrada; (c) valor único por clínica com limites de equipe explícitos e adição de membro bloqueada ou cobrada conforme configuração; (d) deixar o plano sem preço público e sem cobrança até a decisão.
- **Recomendação:** (c) com preço e limites configuráveis no catálogo, sem valor fixo no código; o plano Clínica pode existir com gate enquanto o preço não é fechado, sem cobrar antes da decisão expressa do Lucas, e a tela Dados da clínica lê o gate sem fixar preço.
- **Consequência da escolha:** o catálogo, o gate e o site leem configuração e não exigem migração quando o valor mudar; a cobrança da clínica fica separada das assinaturas individuais dos profissionais. Nenhuma opção afeta a regra de que o plano Clínica não altera o limite individual do plano grátis (ver DP-03 e DP-140).
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `clinica`, `site-publico`, `administracao-interna` (cobranças e mudança de plano).

### DP-03 — Tamanho do plano grátis e volta ao grátis

- **Momento:** Onda 3 (limite aplicado por `assinatura-da-plataforma`) e Onda 4 (`pacientes-e-vinculo`); Onda 9 (`clinica`).
- **Contexto:** [./PEDIDO.md](./PEDIDO.md) lista "tamanho do plano grátis" em "Já se sabe que falta decidir"; [./MODULOS.md](./MODULOS.md) §8 item 7 e §6 item 18; [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 2; [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 1 (limite de 3 pacientes e o que acontece ao voltar de plano pago para o grátis); [./modulos/clinica.md](./modulos/clinica.md) §9 item 3. [../DECISOES.md](../DECISOES.md) já escolheu grátis até 3 pacientes, sem IA e com 5 créditos de teste; o pedido pede confirmação.
- **Opções:** (a) confirmar 3 pacientes e 5 créditos de teste como limite fechado; (b) ampliar para mais pacientes; (c) reduzir para 1 paciente ou teste por tempo; e, para a volta ao grátis: (i) bloquear novos cadastros mantendo os existentes; (ii) ocultar excedentes até regularizar; (iii) encerrar o vínculo.
- **Recomendação:** (a) com (i): confirmar 3 pacientes e 5 créditos de teste como limite fechado em [../DECISOES.md](../DECISOES.md), mantendo o valor configurável para não exigir migração; ao voltar ao grátis, bloquear novos cadastros e manter os existentes visíveis, sem ocultar nem apagar dado clínico.
- **Consequência da escolha:** `pacientes-e-vinculo` aplica o limite na criação e no convite; `assinatura-da-plataforma` guarda o limite por plano; `clinica` deixa claro que o plano Clínica não altera o limite individual de cada profissional. A volta ao grátis nunca vira perda de dado clínico.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `pacientes-e-vinculo`, `clinica`, `site-publico` (página de preços).

### DP-04 — Advogado para termos e política de privacidade

- **Momento:** Onda 5 (`consentimento-e-lgpd`), Onda 6 (`site-publico`, `ficha-contrato-e-documentos`, `crise-e-seguranca`) e antes de publicar a versão final em produção.
- **Contexto:** [./PEDIDO.md](./PEDIDO.md) lista "Advogado para os termos e a política de privacidade"; [./MODULOS.md](./MODULOS.md) §8 item 7 ("revisão de advogado para termos e política de privacidade"); [./modulos/site-publico.md](./modulos/site-publico.md) §9 itens 2 e 11 (contratação do advogado e registro da aprovação); [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 8 (publicação só depois da revisão e versão vinculada a cada aceite); [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 8 (contratos, termos e textos de consentimento); [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 10 (texto dos termos de emergência). Em produção, Termos de uso e Política de privacidade só são publicados com aprovação do advogado e contato oficial.
- **Opções:** (a) contratar advogado especializado em saúde e LGPD e registrar a aprovação por versão antes de publicar em produção; (b) publicar os rascunhos com aviso de pendência jurídica indefinidamente; (c) publicar rascunho com aviso só em local, homologação e pré-produção e bloquear produção até a aprovação.
- **Recomendação:** (c) combinada com (a): em produção, publicação bloqueada sem aprovação e contato oficial; em local, homologação e pré-produção, rascunho exibido com aviso explícito de pendência; registrar quem revisou, a versão aprovada e vincular a versão aceita a cada aceite em `consentimento-e-lgpd`.
- **Consequência da escolha:** `site-publico` só libera a versão final com a aprovação registrada; `consentimento-e-lgpd` grava a versão aceita e permite reaceite quando o texto mudar. Adiar a contratação não bloqueia o desenvolvimento, mas bloqueia a publicação em produção de termos, política, contratos e textos de consentimento.
- **Módulos/changes impactados:** `site-publico`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `crise-e-seguranca`, `assinatura-da-plataforma` (texto de cancelamento).

### Bloco 2 — Planos, preços, créditos e pagamentos

### DP-05 — Preço e regras comerciais do plano de topo

- **Momento:** Onda 3 (`assinatura-da-plataforma`) e Onda 6 (`site-publico`). Bloqueia a cobrança do plano de topo.
- **Contexto:** [./MODULOS.md](./MODULOS.md) §8 item 7 ("preço e regras comerciais do plano de topo do psicólogo"); [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha do preço do plano Clínica, do plano de topo e da validade dos créditos); [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 3; [./modulos/site-publico.md](./modulos/site-publico.md) §9 item 4 (definir também se a página pública mostra o Plano de topo). [../DECISOES.md](../DECISOES.md) fixa preço só do plano base do psicólogo; a prescrição sem anúncios fica fora com a área do psiquiatra.
- **Opções:** (a) definir preço fechado e publicar o plano de topo no site; (b) preço e recursos configuráveis, cobrindo só wearables e suporte prioritário, com exibição pública decidida junto; (c) não oferecer plano de topo nesta aplicação.
- **Recomendação:** (b): preço configurável no catálogo e conjunto exato de recursos em escopo (wearables e suporte prioritário) definido antes de abrir a cobrança; manter o gate do Plano de topo funcionando para `relogio-e-sono` e decidir a exibição em `Preços` junto do preço.
- **Consequência da escolha:** `relogio-e-sono` depende do gate, não do preço; `site-publico` lê o catálogo. Sem decisão, o plano de topo não pode ser cobrado nem anunciado, mas o gate e o catálogo continuam configuráveis.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `site-publico`, `relogio-e-sono`, `administracao-interna`.

### DP-06 — Nomes comerciais dos planos

- **Momento:** Onda 3 (`assinatura-da-plataforma`) e Onda 6 (`site-publico`).
- **Contexto:** [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 6; [./modulos/site-publico.md](./modulos/site-publico.md) §9 item 5. O protótipo mostra Grátis, Completo e Clínica; o mapa fala em plano base e plano de topo.
- **Opções:** (a) manter Grátis e Completo como no protótipo, chamando o plano base de Completo; (b) renomear tudo para base, topo e Clínica; (c) manter Completo e só nomear o topo quando o preço for decidido (relacionado a DP-05).
- **Recomendação:** (c): manter Grátis e Completo para o que já existe no protótipo e não nomear o plano de topo antes da decisão de preço; o nome exibido vem do catálogo, não de constante em código.
- **Consequência da escolha:** `assinatura-da-plataforma`, `site-publico` e telas de plano do paciente leem o nome do catálogo; trocar depois é só configuração. Renomear agora exige alinhar protótipo, site e textos de ajuda de uma vez.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `site-publico`, `clinica` (Dados da clínica).

### DP-07 — Validade dos créditos e efeito de estorno ou cancelamento sobre créditos

- **Momento:** Onda 3 (`assinatura-da-plataforma`), com `ia-e-creditos` (Onda 6) e `site-publico` (Onda 6).
- **Contexto:** [./MODULOS.md](./MODULOS.md) §8 item 7 (validade dos créditos na compra); [./ARQUITETURA.md](./ARQUITETURA.md) §9; [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 9; [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 itens 5 e 7; [./modulos/site-publico.md](./modulos/site-publico.md) §9 itens 4 e 7 (preço do plano Clínica, regras do plano de topo, validade dos créditos, desistência e cancelamento nos termos). [../DECISOES.md](../DECISOES.md) fixa a faixa de validade de 6 a 12 meses e a recarga automática opcional.
- **Opções:** (a) validade fixa de 12 meses para todo pacote; (b) validade configurável por pacote ou por plano dentro da faixa de 6 a 12 meses; (c) créditos sem validade. E, para estorno, cancelamento ou suspensão: (i) revogar só o saldo não usado pelo livro do módulo dono; (ii) revogar todo o saldo; (iii) manter o saldo utilizável.
- **Recomendação:** (b) com (i): guardar validade e origem da compra desde a primeira migração, sem valor fixo no código; revogar ou estornar créditos pelo livro de `ia-e-creditos`, com trilha e conciliação visível em `administracao-interna` (ver DP-17), e confirmar os números dos termos com o advogado (DP-04).
- **Consequência da escolha:** o livro de créditos nasce com validade, origem e histórico de estorno; `site-publico` lê a validade pelo contrato neutro de `fundacao`; sem a decisão, a migração inicial precisa já prever os campos para não retrabalhar.
- **Módulos/changes impactados:** `ia-e-creditos`, `assinatura-da-plataforma`, `site-publico`, `administracao-interna`.

### DP-08 — Recarga automática: teto, frequência e limite por plano

- **Momento:** Onda 6 (`ia-e-creditos`), com leitura do plano em `assinatura-da-plataforma`.
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 6 (limite máximo da recarga automática, valor, frequência e teto por plano, em conjunto com `assinatura-da-plataforma`).
- **Opções:** (a) recarga automática com teto mensal de valor configurável pelo psicólogo; (b) teto por plano definido pelo catálogo, somado ao teto escolhido; (c) sem teto, cobrando até o saldo desejado.
- **Recomendação:** (a) com (b): teto de valor e frequência configuráveis pelo psicólogo, dentro de um teto por plano vindo de `assinatura-da-plataforma`, com corte por saldo e aviso antes de cada recarga; nenhuma cobrança surpresa.
- **Consequência da escolha:** `ia-e-creditos` precisa gravar limite, frequência e histórico de recargas; `assinatura-da-plataforma` expõe o teto do plano. Sem a decisão, a recarga automática não deve ser ligada em produção.
- **Módulos/changes impactados:** `ia-e-creditos`, `assinatura-da-plataforma`, `administracao-interna`.

### DP-09 — Consumo de créditos pelo registro falado e pelos recursos de IA do briefing

- **Momento:** Onda 6 (`ia-e-creditos`) e Onda 7 (`registros-do-paciente`); leitura em `briefing-e-historico` na Onda 9.
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 itens 3 e 4; [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 4; [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 7. A tabela de créditos é 1 crédito por sessão transcrita de até 60 minutos.
- **Opções:** (a) cada áudio curto do registro de pensamentos consome 1 crédito e o rascunho de estruturação entra junto; (b) o registro falado consome 1 crédito e o rascunho de estruturação é incluído, cobrado só depois de transcrever; (c) registro falado e rascunho não consomem crédito. Para briefing: (i) resumo, pergunta ao histórico e sugestão de pauta consomem crédito com saldo visível; (ii) não consomem; (iii) consomem só a pergunta ao histórico.
- **Recomendação:** (b) para o registro falado, com o áudio e o registro sempre salvos e o paciente nunca bloqueado em sofrimento nem vendo estado financeiro do psicólogo; (i) para o briefing, com saldo e custo mostrados antes da chamada e sem créditos o briefing e a linha do tempo continuarem disponíveis.
- **Consequência da escolha:** o livro de créditos precisa de dois tipos de débito (sessão e registro curto) e de registro do custo por recurso de IA; `registros-do-paciente` grava o áudio e o texto sempre, mesmo sem crédito; `briefing-e-historico` precisa de estado degradado explícito quando o saldo acaba.
- **Módulos/changes impactados:** `ia-e-creditos`, `registros-do-paciente`, `briefing-e-historico`, `prontuario` (conferência e carimbo de IA).

### DP-10 — Limite de áudio e sessão acima de 60 minutos

- **Momento:** Onda 6 (`ia-e-creditos`) e Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 8 (limite de duração e de tamanho do arquivo de áudio e o que acontece quando a sessão passa dos 60 minutos de 1 crédito).
- **Opções:** (a) sessão acima de 60 minutos consome 1 crédito por bloco iniciado de 60 minutos; (b) sessão acima de 60 minutos é recusada antes de gravar; (c) limite fixo de duração com corte do áudio e aviso.
- **Recomendação:** (a) com limite de duração e de tamanho configurável, recusa antes de gravar quando passar do limite técnico e cobrança de bloco extra só depois de mostrar o custo e o psicólogo confirmar.
- **Consequência da escolha:** a tela de gravação precisa mostrar duração, custo estimado e limite; a transcrição guarda quantos créditos cada áudio consumiu. Sem a decisão, o cálculo de débito acima de 60 minutos fica indefinido.
- **Módulos/changes impactados:** `ia-e-creditos`, `agenda-e-sessao`, `prontuario`.

### DP-11 — Boleto e formas aceitas

- **Momento:** Onda 3 (`assinatura-da-plataforma`, porta Asaas) e Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 7 (boleto na assinatura da plataforma); [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 3 (boleto e formas aceitas por paciente). [../DECISOES.md](../DECISOES.md) escolhe Pix Automático e cartão para a plataforma.
- **Opções:** (a) habilitar boleto em tudo; (b) manter Pix Automático e cartão na assinatura e habilitar boleto só na porta para cobrança de pacientes, por configuração; (c) manter boleto fora de tudo.
- **Recomendação:** (b): a porta de pagamento nasce com boleto compatível para `financeiro-do-consultorio`, habilitado pelo psicólogo só quando aceitar custo e prazo; reavaliar boleto na assinatura da plataforma só com demanda medida.
- **Consequência da escolha:** a porta Asaas mantém a abstração de formas de pagamento; o custo e o prazo de boleto por paciente não ficam fixos em código e aparecem antes de o psicólogo habilitar.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `financeiro-do-consultorio`.

### DP-12 — Roteamento da conta a receber do psicólogo no Asaas

- **Momento:** Onda 3 (`assinatura-da-plataforma`, integração Asaas) e Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 8; [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 4. O risco fiscal é misturar receita de terceiros com a receita da plataforma no Simples Anexo III de [../DECISOES.md](../DECISOES.md).
- **Opções:** (a) subconta Asaas com KYC do psicólogo; (b) credencial própria do psicólogo no Asaas; (c) split para a conta da plataforma com repasse ao psicólogo.
- **Recomendação:** (a) ou (b): a cobrança de pacientes fica sob titularidade do psicólogo, com a plataforma apenas como intermediária técnica quando houver split, e o desenho fiscal validado com o contador (regime do Anexo III de [../DECISOES.md](../DECISOES.md)) antes de habilitar cobrança de pacientes.
- **Consequência da escolha:** define o modelo de credenciais, o fluxo de saque e a conciliação em `financeiro-do-consultorio`; sem a decisão, a cobrança de pacientes não pode ser habilitada em produção por risco fiscal.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `financeiro-do-consultorio`, `administracao-interna` (estornos e conciliação).

### DP-13 — Carência e efeito da inadimplência

- **Momento:** Onda 3 (`assinatura-da-plataforma`) e Onda 2 (`contas-e-acesso`).
- **Contexto:** [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 4. O desenho já fechado afasta estender C9 de `contas-e-acesso` e reserva a suspensão total para fraude, abuso ou encerramento definitivo.
- **Opções:** (a) carência configurável, bloqueio de uso operacional e de novos registros, exportação e autorregularização sempre permitidas; (b) bloqueio total da conta ao primeiro atraso; (c) sem bloqueio, só aviso.
- **Recomendação:** (a): carência configurável, quantas tentativas definidas no mesmo parâmetro, estado próprio de inadimplência que mantém a conta autenticável, libera só a regularização e a exportação de dados e não apaga nenhum dado clínico.
- **Consequência da escolha:** `assinatura-da-plataforma` precisa de estado de inadimplência distinto de suspensão; `contas-e-acesso` não cria sessão restrita; `financeiro-do-consultorio` e `pacientes-e-vinculo` bloqueiam novos registros e cobranças para conta inadimplente sem ferir a guarda legal.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `contas-e-acesso`, `consentimento-e-lgpd`, `pacientes-e-vinculo`, `financeiro-do-consultorio`.

### DP-14 — Janela de exportação após o cancelamento

- **Momento:** Onda 3 (`assinatura-da-plataforma`, gancho de saída) e Onda 5 (`consentimento-e-lgpd`, execução).
- **Contexto:** [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 item 5; [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 3. É distinta da guarda legal de 20 anos do prontuário formal e de 5 anos do registro documental e cópias.
- **Opções:** (a) prazo comercial configurável em `consentimento-e-lgpd`, informado em tela, com aviso antes de expirar; (b) prazo fixo curto de poucos dias; (c) nenhuma janela, exportação só no ato do cancelamento.
- **Recomendação:** (a): prazo definido, persistido e executado por `consentimento-e-lgpd`, exibido por `assinatura-da-plataforma` na casca `Exportar e cancelar`, com aviso antes de expirar e expurgo só depois do prazo e das guardas legais.
- **Consequência da escolha:** o gancho de cancelamento precisa de prazo persistido e job de expurgo com aviso; `consentimento-e-lgpd` é dono da regra e `assinatura-da-plataforma` só dispara o evento e mostra o prazo.
- **Módulos/changes impactados:** `assinatura-da-plataforma`, `consentimento-e-lgpd`, `administracao-interna` (pedidos de dados).

### DP-15 — Estorno de cobrança de paciente e taxa do gateway

- **Momento:** Onda 8 (`financeiro-do-consultorio`), com a porta de `assinatura-da-plataforma` (Onda 3).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 5 (se o psicólogo absorve a taxa do Asaas no estorno e como o saldo do pacote se comporta quando o pagamento é estornado depois de sessões usadas).
- **Opções:** (a) psicólogo absorve a taxa e o saldo do pacote é revogado só no que não foi usado; (b) estorno devolve tudo e mantém o saldo; (c) estorno bloqueado quando já houve consumo.
- **Recomendação:** (a): registrar o estorno como evento auditado, revogar apenas o saldo não usado e mostrar o custo (incluindo a taxa) antes de confirmar.
- **Consequência da escolha:** o livro de pacotes precisa de evento de revogação parcial com trilha; a tela de pagamentos mostra o custo do estorno antes da confirmação.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `assinatura-da-plataforma`, `administracao-interna`.

### DP-16 — Validade e renovação de pacotes de sessões

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 6 (saldo e prazo de validade do pacote não definidos em [../DECISOES.md](../DECISOES.md)).
- **Opções:** (a) validade configurável na contratação, com aviso antes de expirar; (b) pacote sem validade; (c) validade fixa padrão.
- **Recomendação:** (a): validade configurável na contratação, aviso antes de expirar e nenhuma expiração automática sem aviso e registro; o saldo visível ao paciente e ao psicólogo.
- **Consequência da escolha:** o saldo do pacote precisa guardar data de expiração e histórico de avisos; o estado expirado precisa de tratamento no extrato e nos relatórios.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `administracao-interna` (conciliação).

### DP-17 — Política de estorno da plataforma

- **Momento:** Onda 10 (`administracao-interna`), com o gateway em `assinatura-da-plataforma` (Onda 3).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 3 (prazo, aprovação de valores altos e estorno parcial não definidos em [../DECISOES.md](../DECISOES.md)).
- **Opções:** (a) estorno pelo gateway com idempotência, motivo registrado e aprovação explícita acima de limite configurável; (b) estorno livre por qualquer operador; (c) sem estorno pela administração, só pelo psicólogo.
- **Recomendação:** (a): registrar motivo, trilha imutável e usar o mesmo limite configurável de aprovação em dois níveis de DP-107, incluindo estorno parcial.
- **Consequência da escolha:** `administracao-interna` precisa de alçada configurável e trilha de aprovação; `assinatura-da-plataforma` expõe operação idempotente de estorno; `ia-e-creditos` e `financeiro-do-consultorio` são avisados para revogar saldo (DP-07 e DP-15).
- **Módulos/changes impactados:** `administracao-interna`, `assinatura-da-plataforma`, `ia-e-creditos`, `financeiro-do-consultorio`.

### Bloco 3 — Privacidade, LGPD, guarda e retenção

### DP-18 — Encarregado de dados (DPO), canal oficial do titular e contato do rodapé

- **Momento:** Onda 5 (`consentimento-e-lgpd`) e Onda 6 (`site-publico`); antes de publicar a versão final em produção.
- **Contexto:** [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 1 (encarregado de dados e canal oficial do titular com prazo de resposta); [./modulos/site-publico.md](./modulos/site-publico.md) §9 itens 3 e 8 (protótipo traz `privacidade@exemplo.com` e o rodapé tem `Contato` sem destino).
- **Opções:** (a) nomear encarregado, publicar canal oficial e prazo de resposta; (b) usar só um formulário de contato; (c) manter o rodapé sem destino até a decisão.
- **Recomendação:** (a): definir encarregado, canal oficial (e-mail ou formulário próprio) e prazo de resposta junto de `consentimento-e-lgpd`; o rodapé de `site-publico` aponta para o mesmo canal, sem coletar dado clínico; só então publicar a versão final.
- **Consequência da escolha:** `consentimento-e-lgpd` e `administracao-interna` (tela Pedidos de dados) precisam do canal e do prazo para receber e responder pedidos; o rodapé do site deixa de ter link vazio. Sem a decisão, a Política de privacidade não pode ir a produção.
- **Módulos/changes impactados:** `consentimento-e-lgpd`, `site-publico`, `administracao-interna`.

### DP-19 — Granularidade final do consentimento

- **Momento:** Onda 5 (`consentimento-e-lgpd`); consumida por todos os módulos clínicos e de IA das ondas seguintes.
- **Contexto:** [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 4 (tipos do protótipo bastam ou precisam ser separados em diário, escalas, wearables, uso de IA e compartilhamento por profissional).
- **Opções:** (a) manter os tipos do protótipo (humor e sono, remédio, áudios, relógio e transcrição); (b) separar por tipo de dado e por uso: diário, escalas, áudios, wearables, uso de IA e compartilhamento por profissional; (c) consentimento único para tudo.
- **Recomendação:** (b): tipos separados por dado e uso, com mudança a qualquer momento, registro do que mudou e efeito só para frente, como já descrito no escopo do módulo.
- **Consequência da escolha:** define quantos aceites o paciente vê em `O que compartilhar`, quantas colunas a trilha grava e quantas checagens cada módulo faz antes de ler o dado; `ia-e-creditos`, `relogio-e-sono` e `relatorio-para-psiquiatra` dependem desses tipos.
- **Módulos/changes impactados:** `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `ia-e-creditos`, `relogio-e-sono`, `relatorio-para-psiquiatra`, `briefing-e-historico`, `assistente-do-paciente`.

### DP-20 — Consentimento de transferência internacional para transcrição no Groq

- **Momento:** Onda 6 (`ia-e-creditos`) e Onda 5 (`consentimento-e-lgpd`, tipo de consentimento).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 2 (redação e registro do consentimento de transferência internacional e se o paciente pode consentir só para uma sessão). [../DECISOES.md](../DECISOES.md) já decidiu Groq com consentimento e cláusulas-padrão; o item é a redação e o registro.
- **Opções:** (a) consentimento por vínculo, válido para todas as sessões, com opção de consentir só para uma sessão; (b) consentimento por sessão sempre; (c) consentimento único no cadastro.
- **Recomendação:** (a): texto claro de transferência internacional no consentimento de áudios e transcrição, registrado em `consentimento-e-lgpd`, com opção de consentir por sessão e revogação de efeito só para frente.
- **Consequência da escolha:** a tela de gravação precisa checar o consentimento do tipo específico; a trilha guarda versão do texto e escopo (vínculo ou sessão). Sem consentimento ativo, `ia-e-creditos` não chama o Groq (ver DP-59).
- **Módulos/changes impactados:** `ia-e-creditos`, `consentimento-e-lgpd`, `prontuario`, `agenda-e-sessao`.

### DP-21 — Paciente menor de idade e responsável legal

- **Momento:** Onda 4 (`pacientes-e-vinculo`), com `consentimento-e-lgpd` (Onda 5); consumida nas ondas 7 e 8.
- **Contexto:** [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 3; [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 5; [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 7; [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 9; [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 9; [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 11; [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 8.
- **Opções:** (a) aceite duplo do responsável e do menor quando houver idade para consentir, com responsável identificado na trilha; (b) só o responsável aceita; (c) menor entra como adulto.
- **Recomendação:** (a): responsável legal assina ficha, contrato e consentimento, recebe o convite e aparece na trilha de auditoria; para diário, cartão DBT, escalas, tarefas, prontuário formal, pauta, `Meu histórico` e assistente, o acesso do responsável depende do consentimento registrado e do vínculo ativo, com registro de quem acessou.
- **Consequência da escolha:** `pacientes-e-vinculo` precisa do campo de responsável e do vínculo de acesso; `consentimento-e-lgpd` grava o aceite duplo; os módulos clínicos checam o responsável nas rotas e na trilha; o menor nunca perde o próprio atendimento por falta de aceite do responsável.
- **Módulos/changes impactados:** `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `prontuario`, `briefing-e-historico`, `assistente-do-paciente`, `ficha-contrato-e-documentos`.

### DP-22 — Exclusão que colide com a guarda legal

- **Momento:** Onda 5 (`consentimento-e-lgpd`), com execução assistida em `administracao-interna` (Onda 10).
- **Contexto:** [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 2 (quem aprova e como o paciente é informado quando o pedido de exclusão colide com a guarda legal de 20 anos ou 5 anos).
- **Opções:** (a) anonimizar o que não tem guarda, bloquear o que tem e informar ao paciente o que fica retido e por quê; (b) recusar o pedido inteiro; (c) cumprir a exclusão ignorando a guarda.
- **Recomendação:** (a), com aprovação registrada de quem revisou o pedido, trilha imutável e resposta ao paciente explicando a base legal da retenção e o prazo; `administracao-interna` acompanha o pedido e fala a mesma língua na tela Pedidos de dados.
- **Consequência da escolha:** o fluxo de pedidos LGPD precisa de estado "parcialmente retido por obrigação legal"; a recusa só opera no que não tem guarda; o patiente recebe resposta do que foi anonimizado e do que ficou retido.
- **Módulos/changes impactados:** `consentimento-e-lgpd`, `administracao-interna`, `prontuario`, `ficha-contrato-e-documentos`.

### DP-23 — Retenção e anonimização do cadastro e da identidade

- **Momento:** Onda 2 (`contas-e-acesso`), com `consentimento-e-lgpd` (Onda 5) e `pacientes-e-vinculo` (Onda 4).
- **Contexto:** [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 6; [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 9; [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 8. A guarda legal do prontuário (20 anos) e do registro documental (5 anos) permanece intocada.
- **Opções:** (a) anonimizar a identidade depois do pedido e ao fim da guarda, mantendo só o mínimo legal e a trilha por 5 anos; (b) eliminar fisicamente todo o cadastro; (c) manter o cadastro completo indefinidamente.
- **Recomendação:** (a): depois do fim da guarda (ou do pedido de exclusão, para o que não tem guarda), anonimizar a identidade, manter apenas o mínimo legal e comprovar o descarte na trilha de auditoria; definir quem executa (job de `consentimento-e-lgpd` com aprovação registrada em `administracao-interna`) e guardar de 5 anos a prova da exclusão.
- **Consequência da escolha:** excluir uma conta deixa de exigir apagar dado clínico sob guarda; a trilha precisa de evento de anonimização; `contas-e-acesso` marca o titular como anonimizado e bloqueia login novo; `pacientes-e-vinculo` mantém o vínculo visível só para a guarda legal.
- **Módulos/changes impactados:** `pacientes-e-vinculo`, `consentimento-e-lgpd`, `contas-e-acesso`, `administracao-interna`, `prontuario`.

### DP-24 — Guarda dos registros clínicos do paciente, escalas e eventos de risco

- **Momento:** Onda 6 (`crise-e-seguranca`), com `registros-do-paciente` (Onda 7) e `tarefas-e-escalas` (Onda 7).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 itens 1 e 2 (prazo do diário, do áudio do registro de pensamentos, da transcrição, e se o psicólogo recebe o áudio original para sempre ou só até a sessão seguinte); [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 8 (respostas de escala e áudios de tarefa); [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 6 (abertura do plano, sinal, aviso e contato feito). O mapa só fixa 20 anos do prontuário formal e 5 anos do registro documental e cópias.
- **Opções:** (a) cada tipo tem prazo próprio em configuração, guardado enquanto durar o vínculo e expurgado ou anonimizado depois, com áudio apagado após transcrever; (b) tudo guardado por 20 anos; (c) tudo apagado no fim do vínculo.
- **Recomendação:** (a): áudio original apagado após transcrever, mantendo só o texto revisado; diário, transcrição, respostas de escala, áudios de tarefa e eventos de risco guardados enquanto durar o vínculo e por prazo configurável depois dele, alinhado a `consentimento-e-lgpd` e distinto das guardas de 20 e 5 anos; áudio original no painel do psicólogo só até a sessão seguinte; o paciente vê esse histórico em `quem viu meus dados` quando for evento de risco.
- **Consequência da escolha:** cada módulo precisa de campo de expiração e de job de expurgo com trilha; o áudio apagado após transcrever precisa estar coerente com o texto público do site (DP-155); os eventos de risco passam a aparecer na visão de acesso do paciente.
- **Módulos/changes impactados:** `registros-do-paciente`, `tarefas-e-escalas`, `crise-e-seguranca`, `consentimento-e-lgpd`, `ia-e-creditos` (transcrição), `briefing-e-historico`.

### DP-25 — Guarda do rascunho de IA descartado e das versões intermediárias

- **Momento:** Onda 6 (`ia-e-creditos`) e Onda 7 (`prontuario`).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 9 (retenção do texto transcrito e do rascunho descartado, com `prontuario` e `consentimento-e-lgpd`, e quem executa a exclusão); [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 5 (rascunho descartado e versões intermediárias editadas antes da assinatura).
- **Opções:** (a) expurgar rascunho descartado e versões intermediárias depois da assinatura, mantendo só o texto assinado e a trilha; (b) guardar tudo por 20 anos junto do prontuário; (c) apagar imediatamente ao descartar, sem trilha.
- **Recomendação:** (a): rascunho descartado e versões intermediárias expurgados depois da assinatura, com prazo curto configurável e registro na trilha de que houve descarte; a exclusão é executada pelo módulo dono do dado (`ia-e-creditos` para o rascunho, `prontuario` para as versões), com aprovação registrada quando houver pedido LGPD.
- **Consequência da escolha:** `prontuario` guarda só o assinado e o adendo; `ia-e-creditos` não é fonte de verdade de prontuário; a trilha registra o descarte para auditoria (NGS2).
- **Módulos/changes impactados:** `ia-e-creditos`, `prontuario`, `consentimento-e-lgpd`.

### DP-26 — Guarda de agenda, pedidos, links expirados e metadados de sincronização

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 7 (por quanto tempo ficam guardados agenda, pedidos da página pública, links expirados, histórico de acesso à página da sessão e à sala de espera e metadados de sincronização, com `consentimento-e-lgpd`).
- **Opções:** (a) guardar o que alimenta histórico, financeiro e obrigação legal e expurgar links e pedidos depois de prazo definido; (b) guardar tudo por 20 anos; (c) apagar tudo ao fim do vínculo.
- **Recomendação:** (a): sessões, faltas e pedidos que alimentam financeiro e histórico seguem o prazo do vínculo e das guardas legais; links expirados, histórico de acesso à página e metadados de sincronização são expurgados depois de prazo configurável, preservada a trilha mínima de 5 anos.
- **Consequência da escolha:** `agenda-e-sessao` precisa distinguir dado financeiro/assistencial de metadata de link; a visão `Quem viu meus dados` segue funcionando pelo prazo da trilha.
- **Módulos/changes impactados:** `agenda-e-sessao`, `consentimento-e-lgpd`, `financeiro-do-consultorio`, `briefing-e-historico`.

### DP-27 — Guarda de links de relatório, hash de senha e registro de abertura

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 8 (prazo do link expirado ou revogado, do hash da senha e do registro de abertura e tentativas, com `consentimento-e-lgpd`).
- **Opções:** (a) guardar o registro de abertura pelo prazo de auditoria e expurgar link e hash depois de expirados e do prazo; (b) guardar tudo por 20 anos; (c) apagar o registro de abertura junto do link.
- **Recomendação:** (a): registro de abertura preservado por 5 anos (NGS2) e visível em `Quem viu meus dados`; link expirado ou revogado e hash da senha expurgados depois de expirados e de prazo configurável.
- **Consequência da escolha:** o relatório separa tabela de link/hash (descartável) do registro de abertura (auditável); o paciente vê a abertura mesmo depois de o link expirar.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `consentimento-e-lgpd`, `fundacao` (trilha).

### DP-28 — Guarda da caixa de saída, tentativas e opt-in

- **Momento:** Onda 3 (`mensagens`).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 7 (metadados de envio, motivos de falha, links já expirados e histórico de opt-in, com `consentimento-e-lgpd`, preservado o mínimo de 5 anos da trilha NGS2).
- **Opções:** (a) guardar metadados sem conteúdo clínico pelo prazo necessário à operação e à auditoria e expurgar o restante; (b) guardar tudo por 20 anos; (c) apagar junto com a mensagem enviada.
- **Recomendação:** (a): metadados de envio, falha, reenvio e opt-in guardados por prazo configurável e mínimo de 5 anos para a trilha de auditoria; links expirados expurgados depois do prazo; nunca há conteúdo clínico guardado em `mensagens`.
- **Consequência da escolha:** a caixa de saída guarda status sem texto clínico; o histórico de opt-in continua disponível para prova; `consentimento-e-lgpd` e `administracao-interna` leem o mesmo prazo.
- **Módulos/changes impactados:** `mensagens`, `consentimento-e-lgpd`, `administracao-interna`.

### DP-29 — Guarda de perguntas, respostas, briefings descartados e padrões

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 8 (prazo de retenção das perguntas, respostas, briefings descartados e padrões descritivos, e se entram no `Baixar meus dados` do paciente).
- **Opções:** (a) guardar o que compõe o histórico do paciente conforme consentimento, expurgar descartados e perguntas por prazo curto e incluir o que é dado do paciente no `Baixar meus dados`; (b) guardar tudo indefinidamente; (c) não guardar perguntas nem respostas.
- **Recomendação:** (a): briefing descartado e perguntas expurgados por prazo curto configurável; padrões descritivos recalculados a partir das fontes, sem cópia permanente; o que for dado do paciente entra no `Baixar meus dados` (funcionalidade 2), como já previsto no módulo.
- **Consequência da escolha:** `briefing-e-historico` não vira segundo prontuário; a exportação do paciente precisa incluir o que for dismissível; o cálculo descritivo pode ser repetido sem guardar cópia.
- **Módulos/changes impactados:** `briefing-e-historico`, `consentimento-e-lgpd`, `registros-do-paciente`.

### DP-30 — Guarda de metadados de falhas, pedidos e ações administrativas

- **Momento:** Onda 10 (`administracao-interna`).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 6 (por quanto tempo um item resolvido fica visível no painel e na trilha).
- **Opções:** (a) manter a trilha por 5 anos (NGS2) e minimizar os demais metadados ao prazo legal de comprovação; (b) guardar tudo por 5 anos no painel; (c) apagar ao resolver.
- **Recomendação:** (a): trilha de ações administrativas e de pedidos LGPD por 5 anos; metadados operacionais de falhas e itens resolvidos minimizados ao prazo legal de comprovação, sem conteúdo clínico.
- **Consequência da escolha:** o painel mostra item resolvido só pelo prazo definido; a trilha permanece para auditoria; nada clínico é guardado aqui.
- **Módulos/changes impactados:** `administracao-interna`, `fundacao` (trilha), `consentimento-e-lgpd`.

### DP-31 — Guarda do resumo de wearables e do histórico de autorização

- **Momento:** Onda 8 (`relogio-e-sono`).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 itens 2 e 10 (prazo do resumo diário de sono e atividade depois do fim do vínculo ou da revogação; prazo do histórico de autorização e revogação).
- **Opções:** (a) resumo guardado pelo vínculo e por prazo configurável depois dele, com autorização e revogação na trilha por 5 anos; (b) resumo guardado por 20 anos; (c) resumo apagado na revogação.
- **Recomendação:** (a): resumo diário guardado enquanto durar o vínculo e por prazo configurável depois, distinto das guardas de 20 e 5 anos; histórico de autorização e revogação acompanha a trilha de auditoria de `fundacao` e `consentimento-e-lgpd` por 5 anos.
- **Consequência da escolha:** o paciente vê na trilha quando autorizou e revogou; o resumo expira sem apagar o histórico de consentimento; `relatorio-para-psiquiatra` só mostra o que ainda está dentro do prazo.
- **Módulos/changes impactados:** `relogio-e-sono`, `consentimento-e-lgpd`, `relatorio-para-psiquiatra`, `briefing-e-historico`.

### DP-32 — Guarda fiscal de lançamentos, comprovantes, recibos e notas

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 1 (prazo fiscal exato de recibos, notas, arquivos da Receita Saúde e comprovantes de despesa precisa de confirmação contábil e jurídica).
- **Opções:** (a) guardar no mínimo a guarda documental de 5 anos e o prazo fiscal aplicável, expurgando só depois dos dois; (b) guardar só 5 anos; (c) guardar para sempre.
- **Recomendação:** (a), com o prazo fiscal confirmado por contador e advogado antes de ligar o expurgo automático; o bloqueio legal é preservado mesmo em pedido de exclusão (ver DP-22).
- **Consequência da escolha:** `financeiro-do-consultorio` precisa de tabela de prazos por tipo de documento; o expurgo só roda com prazo fiscal confirmado; a exclusão de conta não apaga recibo e nota sob obrigação legal.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `consentimento-e-lgpd`, `administracao-interna`.

### DP-33 — Trilha de auditoria, backups e granularidade da leitura sensível

- **Momento:** Onda 1 (`fundacao`); granularidade consumida em `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 3 (a trilha segue o mínimo de 5 anos do NGS2; o prazo dos snapshots e o expurgo após pedido de exclusão não estão fechados); [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 6 (a trilha registra cada leitura sensível ou agrega por sessão).
- **Opções:** (a) trilha por 5 anos, snapshots com retenção suficiente para recuperação de 1 hora, expurgo só depois do prazo e do bloqueio legal, leitura sensível agregada por sessão; (b) leitura sensível por cada acesso individual; (c) trilha e backups sem prazo definido.
- **Recomendação:** (a): trilha imutável por 5 anos; snapshots com retenção suficiente para recuperação de 1 hora e para cumprir guarda legal; expurgo só depois de esgotados prazo e bloqueio legal; leitura sensível agregada por sessão, com exceção de aberturas de relatório, risco e compartilhamento, que ficam por item.
- **Consequência da escolha:** `fundacao` entrega a trilha e o backup com política de expurgo; `consentimento-e-lgpd` mostra leitura agregada em `Quem viu meus dados` e itens específicos para os casos sensíveis; a exclusão de dados respeita o snapshot até o próximo ciclo.
- **Módulos/changes impactados:** `fundacao`, `consentimento-e-lgpd`, `administracao-interna`, todos os módulos que registram leitura sensível.

### Bloco 4 — Identidade, acesso e base técnica

### DP-34 — Recuperação de senha e de segundo fator

- **Momento:** Onda 2 (`contas-e-acesso`).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 1. O protótipo tem "Esqueci a senha" e "Usar um código de reserva", mas o fluxo completo não está definido.
- **Opções:** (a) código de reserva de uso único mais redefinição por e-mail com confirmação de identidade; (b) recuperação só por suporte; (c) recuperação só por e-mail.
- **Recomendação:** (a): código de reserva de uso único gerado na criação do segundo fator + redefinição por e-mail com confirmação de identidade; o suporte interno nunca lê nem revela segredo.
- **Consequência da escolha:** `contas-e-acesso` entrega geração, uso único e expiração do código de reserva, e a trilha de auditoria registra recuperação; `administracao-interna` não recebe rota para resetar segredo de cliente.
- **Módulos/changes impactados:** `contas-e-acesso`, `administracao-interna`.

### DP-35 — Validade do link mágico do paciente

- **Momento:** Onda 2 (`contas-e-acesso`), consumido na Onda 4 (`pacientes-e-vinculo`).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 2 (não há prazo em [../DECISOES.md](../DECISOES.md); o valor exato precisa ser decidido antes da fatia C5).
- **Opções:** (a) token de uso único com expiração curta e reemissão pelo psicólogo; (b) validade longa (dias); (c) token sem expiração.
- **Recomendação:** (a): uso único, expiração curta configurável em minutos ou horas, reemissão pelo psicólogo em `pacientes-e-vinculo`, sem senha; o paciente sempre pode pedir novo link.
- **Consequência da escolha:** o convite e o link de entrada guardam emissão e expiração; reemitir invalida o anterior; a trilha registra emissão, uso e expiração.
- **Módulos/changes impactados:** `contas-e-acesso`, `pacientes-e-vinculo`, `mensagens` (entrega do link).

### DP-36 — Regras de senha, tentativas e bloqueio

- **Momento:** Onda 2 (`contas-e-acesso`) e Onda 9 (`relatorio-para-psiquiatra`, senha do link).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 3 (erros de senha e de código de seis dígitos e duração do bloqueio temporário); [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 4 (tamanho e composição da senha do relatório, se é gerada ou escolhida, tentativas e tempo de bloqueio).
- **Opções:** (a) limite progressivo com aviso ao titular e bloqueio temporário, senha do relatório escolhida pelo paciente com regra mínima e hash forte; (b) bloqueio permanente automático; (c) sem limite de tentativas.
- **Recomendação:** (a): limite progressivo e configurável de tentativas para senha, código de seis dígitos e senha do relatório, com aviso ao titular e bloqueio temporário, sem bloqueio permanente automático; senha do relatório escolhida pelo paciente com regra mínima simples, hash forte e nova tentativa permitida depois do bloqueio.
- **Consequência da escolha:** `contas-e-acesso` e `relatorio-para-psiquiatra` compartilham a mesma política de tentativas; a trilha registra bloqueio e liberação; o paciente é avisado sem revelar dados do relatório.
- **Módulos/changes impactados:** `contas-e-acesso`, `relatorio-para-psiquiatra`.

### DP-37 — Biometria no PWA e no app nativo

- **Momento:** Onda 2 (`contas-e-acesso`).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 4 (se a entrada biométrica usa WebAuthn no PWA e a API nativa equivalente no app, e como a credencial é revogada na troca de aparelho).
- **Opções:** (a) WebAuthn no PWA e API nativa equivalente no app, credencial vinculada ao aparelho e revogável pelo psicólogo ou pelo paciente, com link mágico sempre como alternativa; (b) biometria só no app nativo; (c) sem biometria.
- **Recomendação:** (a): credencial vinculada ao aparelho, listada e revogável na conta, com o link mágico sempre como alternativa e queda automática para o link quando a biometria falha ou o aparelho muda.
- **Consequência da escolha:** `contas-e-acesso` precisa de tabela de credenciais de aparelho com revogação e trilha; a troca de aparelho exige novo vínculo; o suporte não acessa segredo biométrico.
- **Módulos/changes impactados:** `contas-e-acesso`, `pacientes-e-vinculo` (convite).

### DP-38 — Múltiplos papéis e acúmulo de vínculos na mesma conta

- **Momento:** Onda 2 (`contas-e-acesso`) e Onda 9 (`clinica`).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 5 (uma pessoa pode acumular papéis, como profissional da clínica e administração interna, ou cada vínculo tem um papel); [./modulos/clinica.md](./modulos/clinica.md) §9 item 5 (se o responsável pode ser também profissional com cofre clínico na mesma clínica e se a mesma pessoa pode ter mais de um vínculo).
- **Opções:** (a) um papel por vínculo, gestão separada do vínculo clínico e nenhum vínculo operacional com acesso clínico; (b) uma pessoa pode acumular vários papéis livremente; (c) conta única com papel global.
- **Recomendação:** (a): um papel por vínculo; se a mesma pessoa acumular gestão e clínica, o papel de gestão nunca abre cofre clínico por rota de clínica; a recepção nunca acumula papel clínico; nenhum vínculo operacional tem acesso clínico.
- **Consequência da escolha:** `contas-e-acesso` separa vínculo de papel na autorização; `clinica` checa o papel da rota, não só o da pessoa; a prova de acesso fica por vínculo na trilha.
- **Módulos/changes impactados:** `contas-e-acesso`, `clinica`, `consentimento-e-lgpd` (quem viu meus dados).

### DP-39 — CRP pendente: o que a conta pode fazer antes da conferência

- **Momento:** Onda 2 (`contas-e-acesso`), com ação em `administracao-interna` (Onda 10).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 6 (se o psicólogo com CRP ainda não conferido pode convidar pacientes e usar o plano grátis, ou se a conta fica limitada até a conferência).
- **Opções:** (a) permitir configurar a conta com pendência visível e bloquear só o que a operação decidir, sem exclusão automática; (b) bloquear tudo até a conferência; (c) liberar tudo sem conferência.
- **Recomendação:** (a): o psicólogo configura a conta e vê a pendência de CRP em destaque; convite a paciente e uso do plano grátis ficam bloqueados ou liberados por regra explícita de `administracao-interna`, sem exclusão automática; a conferência de CRP tem prazo e trilha.
- **Consequência da escolha:** `administracao-interna` ganha estado de conferência com fila e aviso; `pacientes-e-vinculo` consulta a pendência antes de convidar; o fluxo de conferência não apaga conta.
- **Módulos/changes impactados:** `contas-e-acesso`, `administracao-interna`, `pacientes-e-vinculo`, `assinatura-da-plataforma`.

### DP-40 — Duração máxima absoluta da sessão

- **Momento:** Onda 2 (`contas-e-acesso`).
- **Contexto:** [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 item 7 (a regra de 15 minutos sem uso é certa; falta decidir se existe teto absoluto além da inatividade). [../DECISOES.md](../DECISOES.md) não tem item sobre teto.
- **Opções:** (a) só inatividade de 15 minutos, com teto absoluto definido pela política de segurança; (b) teto absoluto curto (por exemplo, poucas horas) além da inatividade; (c) sem teto absoluto.
- **Recomendação:** (a): expiração por inatividade de 15 minutos como regra principal, com teto absoluto configurável definido pela política de segurança e reautenticação para continuar; nunca trocar a regra de 15 minutos.
- **Consequência da escolha:** `contas-e-acesso` implementa dois relógios de sessão; a reautenticação alimenta a trilha de auditoria; o teto absoluto não pode conflitar com a sessão de 15 minutos já decidida.
- **Módulos/changes impactados:** `contas-e-acesso`.

### DP-41 — Separação de papéis internos

- **Momento:** Onda 10 (`administracao-interna`), com papéis em `contas-e-acesso` (Onda 2).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 1 (se existe só o papel `administracao-interna` ou se suporte somente leitura e administrador são papéis distintos).
- **Opções:** (a) separar suporte somente leitura do administrador que muda plano, crédito ou suspensão; (b) um único papel interno com todas as ações; (c) três papéis (leitura, financeiro, administrador).
- **Recomendação:** (a): dois papéis internos, um de leitura de suporte e um de administração com ação sobre dinheiro, plano, crédito e suspensão, ambos sem acesso a conteúdo clínico; a ação sensível exige o segundo papel.
- **Consequência da escolha:** `contas-e-acesso` define os dois papéis; `administracao-interna` checa o papel por ação; a trilha registra quem agiu; o suporte não consegue mudar plano nem estornar.
- **Módulos/changes impactados:** `administracao-interna`, `contas-e-acesso`.

### DP-42 — Gestão de chaves de criptografia

- **Momento:** Onda 1 (`fundacao`).
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 6 (chave gerenciada pelo provedor em São Paulo ou chave própria com rotação).
- **Opções:** (a) chave gerenciada em São Paulo com rotação documentada, reavaliando se algum cliente exigir chave própria; (b) chave própria com rotação já na fundação; (c) sem criptografia além do padrão do provedor.
- **Recomendação:** (a): chave gerenciada pelo provedor em São Paulo, rotação documentada e registro de qual chave protege o quê; um envelope de chave por cofre prepara o terceiro cofre (DP-123) sem ativá-lo.
- **Consequência da escolha:** `fundacao` define o cofre de chaves e o procedimento de rotação; backup e restauração precisam da mesma chave; a opção (b) aumenta custo e operação cedo.
- **Módulos/changes impactados:** `fundacao`, `consentimento-e-lgpd` (cofres), `ficha-contrato-e-documentos` (arquivos), `prontuario`.

### DP-43 — Provedor de observabilidade, região e alertas

- **Momento:** Onda 1 (`fundacao`), com alertas de envio em `mensagens` (Onda 3).
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 2 (provedor de observabilidade e região, sem payload clínico); [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 10 (provedor e alertas de falha de envio e de custo, junto com a fundação).
- **Opções:** (a) provedor com retenção em São Paulo ou com garantia contratual adequada, sempre sem payload clínico; (b) provedor nos EUA com retenção longa; (c) só logs locais do provedor de nuvem.
- **Recomendação:** (a): provedor com retenção em São Paulo ou garantia contratual equivalente, sem payload clínico, registrando só identificadores pseudonimizados; alertas por taxa de falha de envio, fila parada e custo, definidos antes de ligar produção.
- **Consequência da escolha:** `fundacao` configura métricas, logs e alertas sem dado clínico; `mensagens` publica taxa de falha e fila parada; o provedor entra na lista de fornecedores e no contrato.
- **Módulos/changes impactados:** `fundacao`, `mensagens`, `ia-e-creditos` (falhas de transcrição), `administracao-interna` (Falhas).

### DP-44 — Ferramenta e limites da captura de tela

- **Momento:** Onda 1 (`fundacao`).
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 4 (Playwright é a referência do stack, mas o escopo de telas capturadas e o armazenamento dos artefatos no CI dependem de [./ARQUITETURA.md](./ARQUITETURA.md)).
- **Opções:** (a) captura local e artefato de CI sem dado real, com lista de telas por fatia; (b) captura só local; (c) captura completa em CI a cada push.
- **Recomendação:** (a): Playwright como ferramenta, captura local liberada e artefato de CI sem dado real e com retenção curta, escopo de telas definido junto da fatia F8 e respeitando a política de E2E de DP-47.
- **Consequência da escolha:** `fundacao` entrega o harness e a pasta de artefatos; nenhum dado real vai para imagem de CI; a captura não substitui teste de integração e não roda E2E automático.
- **Módulos/changes impactados:** `fundacao`.

### DP-45 — Limites de upload, anexos e comprovantes

- **Momento:** Onda 1 (`fundacao`) e limites por módulo nas ondas 6 (`ficha-contrato-e-documentos`) e 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 5 (limites de upload do storage configuráveis); [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 6 (limites de tamanho, formatos e quantidade de arquivos por paciente, e se o paciente pode apagar um arquivo que ele mesmo enviou); [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 13 (limites, tipos e antivírus para comprovantes e arquivos de despesa).
- **Opções:** (a) limite por tipo configurável por módulo, com recusa antes de gravar, antivírus na varredura e nenhum arquivo fora do storage em São Paulo; (b) limite único e alto; (c) sem limite.
- **Recomendação:** (a): `fundacao` define o padrão de upload configurável e a varredura antivírus; cada módulo define tipos, tamanhos, quantidade e, no caso do paciente, se ele pode apagar o arquivo que enviou (com trilha, sem apagar resposta de ficha sob guarda, ver DP-53).
- **Consequência da escolha:** a recusa acontece antes da gravação com mensagem clara; `ficha-contrato-e-documentos` e `financeiro-do-consultorio` herdam o mesmo contrato; arquivos entram na exportação completa.
- **Módulos/changes impactados:** `fundacao`, `ficha-contrato-e-documentos`, `financeiro-do-consultorio`, `consentimento-e-lgpd`.

### DP-46 — Escopo exato do CI automático

- **Momento:** Onda 1 (`fundacao`), fechado junto da fatia F8.
- **Contexto:** [./modulos/fundacao.md](./modulos/fundacao.md) §9 item 7 (quais verificações são obrigatórias para merge: lint, tipos, unitários, integração, build e captura).
- **Opções:** (a) todos os testes que não são E2E e o build são obrigatórios, com captura fora do automático; (b) só lint, tipos e unitários obrigatórios, com integração e build em job informativo; (c) todos os testes que não são E2E, o build e a captura de tela obrigatórios para merge.
- **Recomendação:** (a): lint, tipos, unitários, integração e build obrigatórios para merge; captura e E2E fora do automático, conforme a política de E2E já decidida em [./MODULOS.md](./MODULOS.md) §3.1 e DP-47.
- **Consequência da escolha:** o workflow de CI roda os testes não E2E, e a captura/E2E só entra por autorização; o merge fica protegido pelos testes unitários e de integração.
- **Módulos/changes impactados:** `fundacao`, workflow de CI.

### DP-47 — Autorização e agenda da execução E2E no CI

- **Momento:** Onda 1 (`fundacao`).
- **Contexto:** [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Autorização e agenda da execução E2E no CI"); [./MODULOS.md](./MODULOS.md) §3.1 (política de E2E aprovada pelo Lucas: suíte local liberada e fora do CI automático).
- **Opções:** (a) manter a suíte local liberada e, no CI, só por label `e2e` ou execução manual autorizada pelo Lucas; (b) manter a suíte local liberada e, no CI, apenas por execução manual disparada pelo Lucas; (c) manter a suíte local liberada e, no CI, por label `e2e` restrita a pull request de release, com execução manual como alternativa.
- **Recomendação:** (a): a alteração do workflow entra na `fundacao` apenas quando o Lucas autorizar; nada roda por push ou pull request sem a label; nesta onda nenhum E2E é executado.
- **Consequência da escolha:** o CI normal não roda E2E; a execução fica dependente de ação explícita do Lucas; a suíte local continua liberada para quem tiver acesso.
- **Módulos/changes impactados:** `fundacao`, workflow de CI.

### Bloco 5 — Documentos, assinatura e prontuário

### DP-48 — Modelo de assinatura dos documentos e do prontuário e evidência mínima

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`) e Onda 7 (`prontuario`); portão do mapa a confirmar.
- **Contexto:** [./MODULOS.md](./MODULOS.md) §8 item 7 e §6 item 19 (ponto vai ao portão para confirmação); [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Modelo de assinatura dos documentos do psicólogo"); [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 2; [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 2. ICP-Brasil fica fora de escopo com a área do psiquiatra, sem reabrir [../DECISOES.md](../DECISOES.md).
- **Opções:** (a) assinatura eletrônica simples com trilha de auditoria e evidência mínima definida (hash do conteúdo, identificação do dispositivo, código de confirmação por e-mail ou WhatsApp, ou reautenticação com segundo fator); (b) ICP-Brasil para o psicólogo; (c) assinatura só com senha da conta.
- **Recomendação:** (a): assinatura eletrônica simples com trilha de auditoria, com evidência mínima documentada por tipo (hash do conteúdo, dispositivo e código de confirmação ou reautenticação), aceita para contrato, documentos psicológicos e prontuário; ICP-Brasil reservado à área futura do psiquiatra.
- **Consequência da escolha:** define o formato do documento emitido, o registro de quem assinou e o teste de verificação; a confirmação usada na assinatura também alimenta DP-36; sem a decisão, documentos e evoluções não podem ser assinados.
- **Módulos/changes impactados:** `ficha-contrato-e-documentos`, `prontuario`, `consentimento-e-lgpd` (trilha).

### DP-49 — Base jurídica dos prazos de guarda e classificação da ficha e anamnese

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`), Onda 7 (`prontuario`) e Onda 5 (`consentimento-e-lgpd`).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 1 (base do prazo de 20 anos do prontuário formal, em linha com a Lei 13.787/2018, e da guarda mínima de 5 anos do registro documental privado); [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 3 (classificação da ficha e da anamnese como parte do prontuário formal de 20 anos e guarda mínima de 5 anos para documentos emitidos, contratos e `Testes aplicados`).
- **Opções:** (a) confirmar 20 anos para o prontuário formal, incluindo ficha e anamnese (avaliação da demanda), e 5 anos para o registro documental privado, contratos, documentos emitidos e cópia de `Testes aplicados`; (b) confirmar os mesmos prazos e contar a guarda do registro documental privado a partir da última alteração do documento, nunca abaixo de 5 anos; (c) confirmar os mesmos prazos e contar a guarda do prontuário formal a partir da última evolução assinada, nunca abaixo de 20 anos, com registro da base jurídica por camada.
- **Recomendação:** (a), confirmada com orientação jurídica; manter `Testes aplicados` fora da exportação do paciente (funcionalidade 2), como já descrito no módulo; os prazos são os do mapa e só podem subir, nunca cair, em caso de dúvida jurídica.
- **Consequência da escolha:** `prontuario` e `ficha-contrato-e-documentos` aplicam prazos distintos por camada; a exclusão respeita o bloqueio legal (DP-22); o texto legal do site reflete esses prazos.
- **Módulos/changes impactados:** `prontuario`, `ficha-contrato-e-documentos`, `consentimento-e-lgpd`, `site-publico`.

### DP-50 — Conferência automática do rascunho: avisa ou bloqueia

- **Momento:** Onda 6 (`ia-e-creditos`) e Onda 7 (`prontuario`).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 12; [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 3 (se a conferência automática de medicação, dose, risco e campos obrigatórios apenas avisa e registra confirmação ou bloqueia a assinatura até o campo ser preenchido).
- **Opções:** (a) avisa, exige confirmação registrada e bloqueia só assinatura sem campo obrigatório; (b) só avisa sem bloquear; (c) bloqueia a assinatura em qualquer alerta, inclusive suspeita de medicação.
- **Recomendação:** (a): campos obrigatórios bloqueiam a assinatura até o preenchimento; alertas de medicação, dose e risco apenas avisam, exigem confirmação explícita do psicólogo e ficam gravados na trilha; nada da IA tem valor legal antes da assinatura humana.
- **Consequência da escolha:** `prontuario` precisa do estado "campo obrigatório pendente" que desabilita o botão de assinar; `ia-e-creditos` devolve o resultado da conferência junto do rascunho; a trilha guarda confirmação e alertas.
- **Módulos/changes impactados:** `ia-e-creditos`, `prontuario`.

### DP-51 — Campos obrigatórios e texto-base dos documentos e modelos de evolução

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`) e Onda 7 (`prontuario`).
- **Contexto:** [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 4 (campos obrigatórios e texto-base de cada tipo de documento psicológico e o que é fixo ou editável); [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 8 (campos obrigatórios e texto-base de cada modelo de evolução livre, SOAP, DAP e BIRP).
- **Opções:** (a) conjunto mínimo de campos fixos por tipo com texto-base editável pelo psicólogo em `Modelos`; (b) tudo livre; (c) tudo fixo, sem edição.
- **Recomendação:** (a): cada tipo (declaração, atestado, relatório, laudo, parecer; evolução livre, SOAP, DAP, BIRP) tem campos obrigatórios e um texto-base fornecido pelo sistema, editável pelo psicólogo em `Modelos`; campos estruturais (finalidade, solicitante, destinatário, data, assinatura) não são editáveis na estrutura.
- **Consequência da escolha:** `Modelos` guarda texto-base e versão por tipo; `prontuario` valida campos obrigatórios (DP-50); a emissão recusa documento sem os campos estruturais.
- **Módulos/changes impactados:** `ficha-contrato-e-documentos`, `prontuario`.

### DP-52 — Como impedir sintomas na declaração

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`).
- **Contexto:** [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 5 (validação automática de conteúdo, campo bloqueado ou orientação no modelo para impedir sintomas na declaração).
- **Opções:** (a) campo bloqueado para trecho de sintoma, com validação automática e orientação no modelo; (b) só orientação textual; (c) validação automática de texto com recusa.
- **Recomendação:** (a) com (b): a declaração não possui campo de sintoma nem de diagnóstico; o editor aplica validação automática que impede trecho de sintoma e o modelo traz orientação clara, com a razão da regra.
- **Consequência da escolha:** o tipo declaração tem editor restrito e teste que recusa conteúdo de sintoma; o psicólogo não consegue emitir declaração com diagnóstico; a regra fica documentada no próprio modelo.
- **Módulos/changes impactados:** `ficha-contrato-e-documentos`.

### DP-53 — Paciente apagar ou substituir respostas da ficha após o envio

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`).
- **Contexto:** [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 7 (se o paciente pode apagar ou substituir respostas da ficha depois de enviadas e qual parte fica na guarda legal).
- **Opções:** (a) permitir substituição com histórico de versões, sem apagar nada dentro da guarda legal; (b) permitir apagar livremente; (c) travar a resposta depois de enviada.
- **Recomendação:** (a): o paciente pode reenviar ou corrigir respostas gerando nova versão; a versão anterior fica na guarda legal (DP-49) e visível na trilha de revisão; o pedido de exclusão segue DP-22.
- **Consequência da escolha:** a ficha precisa de versionamento por resposta; o psicólogo vê a versão atual e o histórico; nada é apagado fisicamente dentro da guarda.
- **Módulos/changes impactados:** `ficha-contrato-e-documentos`, `consentimento-e-lgpd`, `prontuario`.

### DP-54 — Transcrição da resposta por voz da ficha sem depender de ia-e-creditos

- **Momento:** Onda 6 (`ficha-contrato-e-documentos`), com `ia-e-creditos` na mesma onda.
- **Contexto:** [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 item 1 (como a resposta por voz da ficha e da anamnese é transcrita sem criar dependência com `ia-e-creditos`).
- **Opções:** (a) anexar o áudio para revisão do psicólogo e plugar a transcrição por slot quando houver crédito; (b) depender sempre de `ia-e-creditos` para transcrever; (c) só aceitar resposta escrita.
- **Recomendação:** (a): a ficha grava o áudio e o texto quando houver; o psicólogo ouve o áudio e pode revisar; se houver crédito e consentimento, a transcrição entra pelo slot do registro central de `fundacao`, sem dependência direta entre os módulos e sem bloquear a entrada do paciente por falta de crédito.
- **Consequência da escolha:** o paciente sempre consegue responder por áudio; o psicólogo nunca fica sem a resposta esperando transcrição; a resposta por voz não consome crédito obrigatoriamente.
- **Módulos/changes impactados:** `ficha-contrato-e-documentos`, `ia-e-creditos`, `fundacao` (registro de slots).

### DP-55 — Registro individual por pessoa em sessão de grupo no prontuário

- **Momento:** Onda 7 (`prontuario`) e Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 4 (como o registro individual por pessoa em sessão de grupo aparece encadeado no prontuário formal de cada participante).
- **Opções:** (a) cada participante tem evolução própria encadeada por referência à sessão de grupo; (b) uma evolução única compartilhada entre participantes; (c) sem vínculo entre as evoluções e a sessão de grupo.
- **Recomendação:** (a): cada participante tem evolução formal própria, vinculada por referência à sessão de grupo de `agenda-e-sessao`, sem que um participante leia ou veja a evolução do outro; o psicólogo vê o conjunto na sessão.
- **Consequência da escolha:** `agenda-e-sessao` expõe o identificador da sessão de grupo; `prontuario` grava evolução por paciente com referência cruzada; a exportação de um paciente não leva dado do outro.
- **Módulos/changes impactados:** `prontuario`, `agenda-e-sessao`, `briefing-e-historico`.

### DP-56 — Leitura do prontuário formal e do histórico pelo paciente e aviso de adendo

- **Momento:** Onda 7 (`prontuario`), com `briefing-e-historico` (Onda 9), `mensagens` (Onda 3) e `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 6 (como o paciente lê o próprio prontuário formal: tela própria, leitura em `Meu histórico` ou só por `Baixar meus dados`; e se um adendo novo avisa o paciente); [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 6 (o que `Meu histórico` mostra: só registros do paciente ou também as evoluções assinadas).
- **Opções:** (a) leitura do prontuário formal no app do paciente, com aviso de adendo; `Meu histórico` reúne registros do paciente e evoluções assinadas do prontuário formal; (b) `Meu histórico` mostra só registros e o prontuário formal só sai por `Baixar meus dados`; (c) paciente não lê o prontuário formal.
- **Recomendação:** (a): o paciente lê o prontuário formal em tela própria de `prontuario` e o `Meu histórico` de `briefing-e-historico` reúne registros do paciente e evoluções assinadas, sem expor o registro documental privado; adendo novo gera aviso ao paciente na próxima abertura.
- **Consequência da escolha:** `prontuario` expõe consulta de leitura ao paciente (só camada formal); `briefing-e-historico` não duplica tela de prontuário; o aviso de adendo entra no canal de notificação do app; o registro privado de 5 anos nunca aparece.
- **Módulos/changes impactados:** `prontuario`, `briefing-e-historico`, `mensagens` (notificação), `consentimento-e-lgpd` (quem viu).

### DP-57 — Exportação separada do registro documental privado

- **Momento:** Onda 7 (`prontuario`), com execução de exportação em `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 7 (forma de exportação separada do registro documental privado de 5 anos, além da exportação completa do psicólogo, funcionalidade 52).
- **Opções:** (a) exportação própria do registro documental privado, separada da exportação completa; (b) só junto da exportação completa; (c) sem exportação do registro privado.
- **Recomendação:** (a): o psicólogo gera a exportação do registro documental privado em arquivo próprio, com marca de camada e trilha de auditoria; a exportação completa (funcionalidade 52) leva as duas camadas rotuladas, e o pedido LGPD do paciente nunca inclui o registro privado.
- **Consequência da escolha:** `prontuario` e `consentimento-e-lgpd` precisam do mesmo formato de exportação com rótulo de camada; `Quem viu meus dados` registra a exportação do psicólogo.
- **Módulos/changes impactados:** `prontuario`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`.

### DP-58 — Ditado pelo navegador em dispositivo compartilhado e consentimento de voz

- **Momento:** Onda 7 (`prontuario`).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 8, segunda parte (como o ditado pelo navegador lida com dispositivo compartilhado e com consentimento do paciente para captura de voz).
- **Opções:** (a) ditado local sem IA externa e sem créditos, com aviso de dispositivo compartilhado e registro do consentimento de captura de voz; (b) ditado local sem IA externa e sem créditos, com aviso e limpeza do buffer ao sair do dispositivo compartilhado; (c) ditado local sem IA externa e sem créditos, habilitado só com consentimento de captura de voz ativo, com escrita manual como alternativa.
- **Recomendação:** (a): o ditado usa o reconhecimento de voz local do navegador, sem IA externa e sem créditos; em dispositivo compartilhado, avisar e limpar o buffer ao sair; a captura de voz na sessão respeita o consentimento registrado em `consentimento-e-lgpd`, e a falta de consentimento cai para escrita manual.
- **Consequência da escolha:** `prontuario` precisa de aviso de dispositivo compartilhado e de limpeza de buffer; `consentimento-e-lgpd` ganha tipo de consentimento para captura de voz; falha do navegador cai para escrita manual sem bloquear a evolução.
- **Módulos/changes impactados:** `prontuario`, `consentimento-e-lgpd`.

### DP-59 — Bloqueio do uso de IA por consentimento recusado ou revogado

- **Momento:** Onda 7 (`prontuario`), com `ia-e-creditos` (Onda 6) e `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/prontuario.md](./modulos/prontuario.md) §9 item 10 (como o bloqueio por consentimento recusado ou revogado aparece para o psicólogo antes de gerar o rascunho).
- **Opções:** (a) aviso na revisão com o caminho para a escrita manual e para o ditado pelo navegador; (b) erro genérico ao tentar gerar o rascunho; (c) permitir o rascunho e sò avisar depois.
- **Recomendação:** (a): a IA nunca gera rascunho sem consentimento ativo; na tela de revisão aparece o aviso de consentimento ausente ou revogado, com botão para escrita manual e para o ditado local; nenhum crédito é debitado na tentativa bloqueada.
- **Consequência da escolha:** `prontuario` precisa do estado "IA indisponível por consentimento"; `ia-e-creditos` checa o consentimento antes de gastar crédito; `consentimento-e-lgpd` informa ao paciente que a revogação tem efeito só para frente.
- **Módulos/changes impactados:** `prontuario`, `ia-e-creditos`, `consentimento-e-lgpd`.

### Bloco 6 — Crise e segurança do paciente

### DP-60 — Gatilhos e limiares padrão de crise

- **Momento:** Onda 6 (`crise-e-seguranca`), consumido por `registros-do-paciente` e `tarefas-e-escalas` (Onda 7).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 1 (quantos dias seguidos de depressão −4, qual combinação dos 3 sinais precoces e se vale para qualquer escala com item de autoagressão ou só o PHQ-9); [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 3 (limiares dos gatilhos que saem do diário).
- **Opções:** (a) limiares configuráveis com padrão conservador e gatilho de autoagressão valendo para qualquer escala com item de autoagressão; (b) só o PHQ-9 dispara; (c) limiares fixos em código.
- **Recomendação:** (a): valores padrão documentados (dias seguidos de depressão no extremo negativo, combinação dos 3 sinais precoces) em configuração por psicólogo com padrão conservador, e qualquer escala com item de autoagressão positivo dispara o sinal na hora e mostra o plano de segurança.
- **Consequência da escolha:** `crise-e-seguranca` guarda a configuração de gatilhos por paciente; `registros-do-paciente` e `tarefas-e-escalas` só emitem sinais; a alteração do limiar não reinterpreta o passado sem registro.
- **Módulos/changes impactados:** `crise-e-seguranca`, `registros-do-paciente`, `tarefas-e-escalas`.

### DP-61 — Horário comercial padrão dos avisos e quem pode alterar

- **Momento:** Onda 6 (`crise-e-seguranca`), com `mensagens` (Onda 3) e `clinica` (Onda 9) quando houver política própria.
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 2 (confirmar o horário comercial padrão de fábrica e quem pode alterá-lo, sem aviso fora do horário e sem plantão). [../DECISOES.md](../DECISOES.md) e [./MODULOS.md](./MODULOS.md) §6 item 14 já fixaram janela configurável pelo psicólogo, padrão em horário comercial, aviso retido fora da janela e sem plantão 24 horas.
- **Opções:** (a) padrão de fábrica em horário comercial em `America/Sao_Paulo`, alterável só pelo psicólogo titular, com retenção do aviso fora da janela até o próximo horário útil; (b) mesmo padrão de fábrica em horário comercial, com início e fim configuráveis pelo psicólogo titular e registro de quem alterou; (c) mesmo padrão de fábrica em horário comercial, com retenção do aviso fora da janela e reenvio opcional ao paciente quando a janela abrir.
- **Recomendação:** (a): padrão de fábrica em horário comercial em `America/Sao_Paulo`, alterável só pelo psicólogo titular em `Configurações` (seção plugada por `crise-e-seguranca`), aviso fora da janela retido até o próximo horário útil, paciente sempre vendo o plano, CVV 188 e SAMU 192 na hora.
- **Consequência da escolha:** `mensagens` entrega o aviso só dentro da janela; o padrão não pode ser lido como plantão; a seção de horário na casca `Configurações` registra quem mudou e quando.
- **Módulos/changes impactados:** `crise-e-seguranca`, `mensagens`, `clinica` (se a clínica tiver política própria).

### DP-62 — Quem edita o plano de segurança e revisão do plano

- **Momento:** Onda 6 (`crise-e-seguranca`).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 itens 3 e 4 (se o paciente pode alterar os passos sozinho, se só o psicólogo edita e se toda mudança do paciente precisa de revisão antes de valer no botão fixo; periodicidade de revisão sugerida, aviso de plano antigo e o que aparece quando o paciente ainda não tem plano).
- **Opções:** (a) psicólogo edita; paciente sugere passos que dependem de revisão; painel avisa plano antigo e mostra CVV 188 e SAMU 192 mesmo sem plano; (b) paciente edita livremente; (c) só o psicólogo vê o plano.
- **Recomendação:** (a): o psicólogo edita e publica o plano; o paciente pode propor alterações que só valem depois de revisão; o painel sugere revisão periódica configurável e avisa quando está antigo; sem plano preenchido o botão fixo ainda mostra CVV 188 e SAMU 192.
- **Consequência da escolha:** o plano precisa de estado rascunho, publicado e proposto pelo paciente; o botão fixo nunca fica vazio; a revisão sugerida usa contagem de tempo desde a última publicação, sem data fixa.
- **Módulos/changes impactados:** `crise-e-seguranca`, `registros-do-paciente` (botão fixo), `assistente-do-paciente`.

### DP-63 — Conteúdo do aviso, do resumo e do painel de resposta de risco

- **Momento:** Onda 6 (`crise-e-seguranca`) e `mensagens` (Onda 3).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 5 (o que aparece no quadro de avisos, no painel de resposta de risco e no resumo entregue ao psicólogo, confirmando que o canal leva só link de utilidade, sem conteúdo clínico).
- **Opções:** (a) resumo mínimo com tipo de sinal, data e link para o painel, sem conteúdo clínico no canal, com registro do contato feito; (b) resumo mínimo com tipo de sinal e link para o painel, sem data no texto e com registro do contato feito; (c) resumo mínimo com tipo de sinal, horário e link para o painel, sem conteúdo clínico no canal, com registro do contato feito.
- **Recomendação:** (a): o canal de `mensagens` leva só link de utilidade; o quadro de avisos e o painel de resposta de risco mostram sinal, horário, quem viu e o registro do contato feito, com o mínimo necessário para o psicólogo agir; todo o detalhe fica trancado no cofre do psicólogo.
- **Consequência da escolha:** `mensagens` não guarda conteúdo clínico; `crise-e-seguranca` é dono do quadro e do painel; a trilha registra quem abriu e o contato feito; o paciente pode ver esse registro em `quem viu meus dados` (DP-33).
- **Módulos/changes impactados:** `crise-e-seguranca`, `mensagens`, `briefing-e-historico` (quadro de avisos em Hoje), `consentimento-e-lgpd`.

### DP-64 — Visibilidade do alerta para recepção e clínica

- **Momento:** Onda 6 (`crise-e-seguranca`) e Onda 9 (`clinica`).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 7 (se a recepção ou outro profissional da clínica vê que existe alerta pendente, sem conteúdo clínico, ou se não vê nada).
- **Opções:** (a) recepção não vê alerta nem conteúdo; no máximo um indicador neutro de pendência para o próprio psicólogo; (b) recepção não vê alerta nem conteúdo; o indicador neutro de pendência aparece só na visão do psicólogo e não é exposto em rota operacional; (c) recepção não vê alerta nem conteúdo; nenhum indicador aparece para a recepção e o psicólogo recebe o aviso apenas pelos canais de `mensagens` dentro da janela.
- **Recomendação:** (a): a recepção não vê alerta de risco nem qualquer conteúdo clínico; o mapa garante que a recepção nunca vê conteúdo clínico, e o indicador neutro, se existir, só aparece para o próprio psicólogo.
- **Consequência da escolha:** `clinica` e `administracao-interna` não expõem alerta em rota operacional; o teste de payload da recepção recusa campo de risco; o psicólogo é o único destinatário do aviso.
- **Módulos/changes impactados:** `crise-e-seguranca`, `clinica`, `contas-e-acesso` (papel da recepção).

### DP-65 — Registro do toque em ligar para 188 ou 192

- **Momento:** Onda 6 (`crise-e-seguranca`).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 8 (se o toque no botão de ligar para 188 ou 192 é registrado localmente e se isso aparece ao paciente, sabendo que o app não verifica se a ligação se completou).
- **Opções:** (a) registrar localmente o toque e mostrar ao paciente, sem afirmar que a ligação se completou; (b) não registrar; (c) registrar e mostrar ao psicólogo como se a ligação tivesse ocorrido.
- **Recomendação:** (a): registrar no dispositivo o toque no botão de ligar, exibir ao paciente o que foi registrado e deixar claro que o app não sabe se a ligação se completou; o registro pode aparecer em `Quem viu meus dados` como evento local, sem virar prova de ligação.
- **Consequência da escolha:** `crise-e-seguranca` grava evento local sem depender de rede; o texto do plano e do painel deixa claro o limite do registro; o psicólogo não vê falso positivo de ligação.
- **Módulos/changes impactados:** `crise-e-seguranca`, `registros-do-paciente` (uso offline), `consentimento-e-lgpd`.

### DP-66 — Canais e reenvio do aviso de risco

- **Momento:** Onda 6 (`crise-e-seguranca`) e Onda 3 (`mensagens`).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 9 (em quais canais o aviso é entregue, quantas tentativas de reenvio e o que acontece se todas falharem dentro do horário comercial configurado).
- **Opções:** (a) notificação do app e e-mail, WhatsApp só como utilidade com link, reenvio limitado dentro da janela, com estado de falha visível; (b) só WhatsApp; (c) reenvio indefinido até entregar.
- **Recomendação:** (a): o aviso usa notificação do app e e-mail como canais primários, WhatsApp só como utilidade com link, reenvio com limite e intervalo configuráveis dentro da janela de DP-61; se todas as tentativas falharem dentro da janela, o aviso fica visível no quadro de avisos de risco e entra em `Falhas` de `administracao-interna` para reprocessamento.
- **Consequência da escolha:** `mensagens` precisa de prioridade para aviso de risco; `crise-e-seguranca` mostra o estado de entrega no painel; nada sai fora da janela configurada pelo psicólogo.
- **Módulos/changes impactados:** `crise-e-seguranca`, `mensagens`, `administracao-interna`.

### DP-67 — Plano de segurança no assistente do paciente

- **Momento:** Onda 6 (`crise-e-seguranca`), com `assistente-do-paciente` (Onda 8) e `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 item 11; [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 3 (o assistente lê o plano inteiro ou apenas os números de emergência e os contatos de confiança, e como o paciente vê o que foi lido).
- **Opções:** (a) o assistente lê só os números de emergência e os contatos de confiança, sem passos de estratégias e sinais de alerta; (b) lê o plano completo; (c) não lê nada de crise.
- **Recomendação:** (a): o assistente do paciente recebe só CVV 188, SAMU 192 e contatos de confiança; o paciente vê na tela o que o assistente acessa e pode desligar (ver DP-111), sem expor diário, escalas ou prontuário.
- **Consequência da escolha:** `crise-e-seguranca` publica um recorte mínimo de leitura para o assistente; `assistente-do-paciente` não recebe nem repassa o restante do plano; o teste de escopo recusa campo fora do mínimo.
- **Módulos/changes impactados:** `assistente-do-paciente`, `crise-e-seguranca`, `consentimento-e-lgpd`.

### Bloco 7 — Canais e mensagens

### DP-68 — Provedor de e-mail transacional e serviço de push

- **Momento:** Onda 3 (`mensagens`), com a base em `fundacao` (Onda 1).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 1 (o provedor de e-mail transacional e o serviço de push não estão fixados em [../DECISOES.md](../DECISOES.md)).
- **Opções:** (a) provedor com região nas Américas e retenção mínima, sempre sem payload clínico, mantendo o e-mail como fallback; (b) provedor global com retenção longa; (c) só notificação do app, sem e-mail nem push.
- **Recomendação:** (a): escolher fornecedor de e-mail transacional e de push com região nas Américas e retenção mínima configurada, sem payload clínico, com o e-mail como fallback de todos os canais; credenciais no servidor e nunca no cliente.
- **Consequência da escolha:** `mensagens` isola os provedores em um contrato de canal; trocar de provedor é configuração; a retenção mínima é verificada no contrato.
- **Módulos/changes impactados:** `mensagens`, `fundacao` (segredos e contratos).

### DP-69 — Aprovação e manutenção dos modelos de utilidade do WhatsApp

- **Momento:** Onda 3 (`mensagens`).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 2 (quem aprova os textos junto da Meta, como o psicólogo edita o template sem sair da categoria de utilidade e o que acontece quando a Meta rejeita ou altera um modelo).
- **Opções:** (a) catálogo fechado de modelos de utilidade com campos permitidos e revisão antes de publicar, sem depender de `ficha-contrato-e-documentos`; (b) o psicólogo escreve texto livre; (c) só a plataforma escreve, sem edição.
- **Recomendação:** (a): catálogo fechado de modelos de utilidade com campos permitidos, revisão antes de publicar, registro do status junto da Meta e queda para outro canal ou link manual quando um modelo for rejeitado ou alterado; o template de utilidade fica em `mensagens`, não em `ficha-contrato-e-documentos`.
- **Consequência da escolha:** o psicólogo não consegue escrever conteúdo livre no canal oficial; a rejeição da Meta vira estado tratado com fallback; a caixa de saída registra a versão do modelo enviado.
- **Módulos/changes impactados:** `mensagens`, `administracao-interna` (falhas), `ficha-contrato-e-documentos` (textos de mensagem fora do canal oficial).

### DP-70 — Política de envio: antecedência, janela, tentativas e teto de custo

- **Momento:** Onda 3 (`mensagens`).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 itens 3 e 4 (antecedência padrão do lembrete de sessão, janela de horário para utilidade comum, número de tentativas, intervalo entre reenvios, teto de mensagens ou custo por conta e prioridade quando o teto chega).
- **Opções:** (a) antecedência e janela configuráveis pelo psicólogo, teto de custo por ambiente, prioridade para aviso de risco e confirmação de sessão; (b) valores fixos em código; (c) sem teto de custo.
- **Recomendação:** (a): antecedência padrão de um dia antes (como no protótipo) e janela de horário configuráveis; número de tentativas, intervalo e teto de custo configuráveis por ambiente, com o custo por mensagem fora do código; prioridade absoluta para aviso de risco e confirmação de sessão quando o teto chega.
- **Consequência da escolha:** a caixa de saída precisa de fila prioritária e contador de custo; sem a decisão, o teto de custo e o reenvio não podem ser ligados em produção; o valor do custo por mensagem de [../DECISOES.md](../DECISOES.md) entra como configuração.
- **Módulos/changes impactados:** `mensagens`, `agenda-e-sessao` (lembretes), `crise-e-seguranca` (prioridade), `administracao-interna`.

### DP-71 — Granularidade do opt-in e pedido de não receber

- **Momento:** Onda 3 (`mensagens`), consumido em `pacientes-e-vinculo` e `agenda-e-sessao` (Onda 7).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 5 (opt-in por canal e por tipo de mensagem, ou só ligar e desligar o WhatsApp; nunca se aplica ao aviso de risco de `crise-e-seguranca`).
- **Opções:** (a) opt-in por canal e por tipo de utilidade ao paciente, sem estender ao aviso de risco; (b) só um liga e desliga geral de WhatsApp; (c) opt-in único por paciente.
- **Recomendação:** (a): opt-in por canal e por tipo de utilidade ao paciente (convite, confirmação, lembrete de registro, oferta de fila, cobrança), com `Não lembrar` e pausa; o pedido de não receber nunca se aplica ao aviso de risco, cujo destinatário é sempre o psicólogo.
- **Consequência da escolha:** `mensagens` guarda preferência por tipo; cada módulo dono consulta o tipo certo; o aviso de risco não é afetado pelo opt-in do paciente; a regra do módulo dono prevalece.
- **Módulos/changes impactados:** `mensagens`, `pacientes-e-vinculo`, `agenda-e-sessao`, `registros-do-paciente`, `tarefas-e-escalas`, `financeiro-do-consultorio`, `crise-e-seguranca`.

### DP-72 — Mensagem em grupo em Quem parou de vir

- **Momento:** Onda 3 (`mensagens`), com `pacientes-e-vinculo` (Onda 4) e `agenda-e-sessao` (Onda 7).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 6 (como o grupo é montado sem expor a lista de pacientes entre si e quem aprova o texto).
- **Opções:** (a) envio individual em massa, sem lista visível entre pacientes e sem conteúdo clínico; (b) grupo real de WhatsApp; (c) sem mensagem em grupo.
- **Recomendação:** (a): envio individual em massa, sem lista visível entre pacientes, sem conteúdo clínico e com texto de utilidade aprovado conforme DP-69; a recepção ou o psicólogo confirmam o envio.
- **Consequência da escolha:** `pacientes-e-vinculo` dispara N mensagens individuais; nenhum paciente descobre outro; a caixa de saída registra cada envio separadamente.
- **Módulos/changes impactados:** `mensagens`, `pacientes-e-vinculo`, `agenda-e-sessao`.

### DP-73 — Fallback sem app nem e-mail e entrega manual do link

- **Momento:** Onda 3 (`mensagens`) e Onda 4 (`pacientes-e-vinculo`).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 8 (o que acontece com convite, oferta de fila e confirmação quando o paciente só tem telefone e o WhatsApp oficial está fora do ar, e se o psicólogo pode copiar um link para entregar manualmente).
- **Opções:** (a) mostrar o link ao psicólogo para entrega manual e registrar a entrega manual na caixa de saída; (b) mostrar o link ao psicólogo para entrega manual, com registro da entrega e prazo de expiração próprio para o envio manual; (c) mostrar o link apenas na tela de convite ou de fila, sem cópia automática, registrando a entrega manual na caixa de saída.
- **Recomendação:** (a): o psicólogo vê e copia o link de utilidade (convite, oferta de fila, confirmação) para entregar por outro meio, com a entrega manual registrada na caixa de saída, sem conteúdo clínico; nunca se usa canal não oficial.
- **Consequência da escolha:** a tela de convite e de fila ganha a ação de copiar link; a caixa de saída registra "entrega manual"; o link obedece expiração de DP-35.
- **Módulos/changes impactados:** `mensagens`, `pacientes-e-vinculo`, `agenda-e-sessao`.

### DP-74 — Resposta do paciente no número oficial

- **Momento:** Onda 3 (`mensagens`).
- **Contexto:** [./modulos/mensagens.md](./modulos/mensagens.md) §9 item 9 (se o número oficial responde com mensagem fixa de que o canal não é atendimento clínico e como respostas do paciente são tratadas sem que conteúdo clínico seja lido ou guardado por `mensagens`).
- **Opções:** (a) resposta automática de utilidade apontando o app e a ajuda, sem ler nem armazenar conteúdo de saúde; (b) resposta humana de suporte; (c) nenhuma resposta.
- **Recomendação:** (a): resposta automática fixa de utilidade apontando o app, o plano de segurança e o CVV 188, sem ler nem armazenar o conteúdo da resposta; o número oficial não é canal clínico.
- **Consequência da escolha:** `mensagens` descarta o corpo da resposta sem persistir; o teste de privacidade garante que nada de saúde fica na caixa de saída; o texto fica no catálogo de utilidade (DP-69).
- **Módulos/changes impactados:** `mensagens`.

### Bloco 8 — Agenda, sessões e financeiro do consultório

### DP-75 — Janela de abertura do link e sala de espera

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 1 (o protótipo mostra o link 10 minutos antes; definir o valor padrão e se é configurável por psicólogo, e o papel da sala de espera).
- **Opções:** (a) manter a janela de 10 minutos para o botão `Entrar na chamada` e o link do Meet na página da sessão, com a sala de espera como tela de pré-entrada da plataforma exibindo aviso de espera e CVV 188, sem webhook de admissão do Google Meet; (b) liberar o link desde a criação da sessão; (c) abrir a chamada direto no Google Meet.
- **Recomendação:** (a): janela padrão de 10 minutos configurável, sala de espera como tela de pré-entrada da plataforma com aviso e CVV 188, sem webhook de admissão do Meet e sem link em mensagem.
- **Consequência da escolha:** `agenda-e-sessao` controla a exibição do botão e do link pelo relógio da sessão; nenhum link vaza antes da janela; a sala de espera respeita o design system e o CVV 188 de `crise-e-seguranca`.
- **Módulos/changes impactados:** `agenda-e-sessao`, `crise-e-seguranca`, `mensagens`.

### DP-76 — Provedor de vídeo, conta Google e fallback

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 2 (responsabilidade pela sala quando o psicólogo troca de conta, o que acontece com o link de sessões antigas e o texto de fallback quando o Google Meet está fora do ar). [../DECISOES.md](../DECISOES.md) já fixou Google Meet como sala de vídeo.
- **Opções:** (a) manter Google Meet, invalidar o link ao remarcar ou cancelar e exibir fallback só na página da sessão dentro da janela, sem link direto em mensagem; (b) manter Google Meet, invalidar o link ao remarcar ou cancelar e mostrar aviso de conta Google desconectada ao psicólogo, sem fallback automático na página; (c) manter Google Meet, invalidar o link ao remarcar ou cancelar e exibir na página da sessão um botão de nova tentativa de abertura da sala antes de mostrar o fallback.
- **Recomendação:** (a): a conta Google é do psicólogo e a sessão usa a credencial dele; ao trocar de conta ou remarcar, os links antigos são invalidados e a página da sessão mostra aviso; se o Meet estiver fora do ar, a página exibe orientação de fallback somente dentro da janela, sem link direto em mensagem nem conteúdo clínico.
- **Consequência da escolha:** `agenda-e-sessao` guarda o vínculo de cada sessão com a conta Google e invalida links; a mensagem de lembrete nunca leva link de vídeo; o estado de erro do provedor é tratado.
- **Módulos/changes impactados:** `agenda-e-sessao`, `mensagens`, `prontuario` (sessão online).

### DP-77 — Duração, intervalo e antecedência padrão

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 3 (valores padrão de duração da sessão, intervalo entre sessões e antecedência mínima da página pública e do remarcar, e se o psicólogo pode mudar por sessão ou só na configuração global).
- **Opções:** (a) padrões configuráveis globalmente e por sessão, com mínimo de antecedência configurável; (b) tudo fixo em código; (c) sem antecedência mínima.
- **Recomendação:** (a): duração e intervalo padrão configuráveis na agenda, com ajuste por sessão; antecedência mínima configurável para a página pública e para o remarcar, com valor padrão definido pelo psicólogo.
- **Consequência da escolha:** o formulário de sessão e a página pública leem a configuração; o cálculo de conflito usa duração e intervalo; a mudança não altera sessões já passadas.
- **Módulos/changes impactados:** `agenda-e-sessao`, `financeiro-do-consultorio` (valor médio e horários ocupados).

### DP-78 — Limite e validade do link público de agendamento

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 4 (por quanto tempo o link público fica válido, como o psicólogo o revoga, limite de pedidos por origem e se a página pode ficar aberta sem aprovação manual em conta nova).
- **Opções:** (a) link revogável pelo psicólogo, limite por origem e confirmação manual por padrão; (b) link permanente sem limite; (c) confirmação automática por padrão.
- **Recomendação:** (a): link revogável e com validade configurável, limite de pedidos por origem, confirmação manual por padrão e sugestão de fila de espera quando nenhum horário serve.
- **Consequência da escolha:** `agenda-e-sessao` guarda o link público com estado e limites; o pedido entra como pendente na agenda; o CVV 188 aparece na página pública (DP-75 e `crise-e-seguranca`).
- **Módulos/changes impactados:** `agenda-e-sessao`, `mensagens`, `crise-e-seguranca`, `pacientes-e-vinculo` (fila).

### DP-79 — Cobrança da falta e remarcação tardia

- **Momento:** Onda 7 (`agenda-e-sessao`), com `ficha-contrato-e-documentos` (Onda 6) e `financeiro-do-consultorio` (Onda 8).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 5 (o que a agenda sugere quando o contrato não fala de falta, prazo de aviso padrão, remarcação sem aprovação e quantas remarcações são aceitas por sessão).
- **Opções:** (a) não inventar cobrança sem contrato, mostrar a pendência e deixar a escolha do psicólogo; (b) cobrar sempre a falta; (c) nunca sugerir cobrança.
- **Recomendação:** (a): sem regra no contrato de `ficha-contrato-e-documentos`, a agenda só mostra a pendência e deixa o psicólogo decidir; o prazo de aviso padrão e o número de remarcações são configuráveis; remarcação sem aprovação só se o psicólogo configurar.
- **Consequência da escolha:** `agenda-e-sessao` registra falta e remarcação com o combinado lido do contrato; `financeiro-do-consultorio` só cobra com regra salva; o histórico do paciente mostra a decisão.
- **Módulos/changes impactados:** `agenda-e-sessao`, `ficha-contrato-e-documentos`, `financeiro-do-consultorio`, `briefing-e-historico`.

### DP-80 — Sessão de grupo e de casal

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 6 (como participantes são convidados, quem confirma por cada pessoa, como falta de um participante aparece no financeiro e o que cada participante vê no próprio histórico sem expor o outro).
- **Opções:** (a) convite e confirmação por participante, falta cobrada por pessoa e histórico sem expor o outro; (b) convite único para o grupo; (c) sessão de grupo sem controle por pessoa.
- **Recomendação:** (a): cada participante recebe confirmação individual, a falta é registrada por pessoa e o financeiro cobra por participante; no próprio histórico, cada participante vê só a própria presença e a sessão, sem evolução nem dado do outro (ver DP-55).
- **Consequência da escolha:** `agenda-e-sessao` e `financeiro-do-consultorio` tratam a sessão de grupo como múltiplas participações; `prontuario` grava evolução individual; a confirmação e o lembrete saem por pessoa.
- **Módulos/changes impactados:** `agenda-e-sessao`, `financeiro-do-consultorio`, `prontuario`, `mensagens`.

### DP-81 — Visão da agenda e fuso

- **Momento:** Onda 7 (`agenda-e-sessao`).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 8 (visão de mês além de dia e semana, tratamento de fuso e horário de verão e fuso padrão do consultório).
- **Opções:** (a) agendar sempre em `America/Sao_Paulo` com fuso explícito na sessão e permitir visão de mês quando a agenda crescer; (b) visão de dia e semana com fuso do navegador; (c) guardar horário local sem fuso.
- **Recomendação:** (a): todo horário é gravado com o fuso `America/Sao_Paulo` explícito; o painel abre em `Semana` como no protótipo e a visão de mês entra como extensão quando a agenda crescer; o cálculo de horário de verão usa a biblioteca de fuso.
- **Consequência da escolha:** nenhuma sessão muda de horário com mudança de fuso do dispositivo; a página pública mostra horário correto; a visão de mês é uma fatia de extensão.
- **Módulos/changes impactados:** `agenda-e-sessao`, `financeiro-do-consultorio`, `mensagens` (horário de envio).

### DP-82 — Indicador de pagamento na agenda antes do financeiro

- **Momento:** Onda 7 (`agenda-e-sessao`), com `financeiro-do-consultorio` (Onda 8).
- **Contexto:** [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 item 9 (o que a agenda mostra quando o financeiro ainda não entrou e se o paciente pode ver o estado de pagamento em `Minha sessão` pelo mesmo slot).
- **Opções:** (a) estado padrão sem indicador e extensão visível só depois que o financeiro estiver ativo; (b) indicador obrigatório desde a Onda 7; (c) paciente nunca vê o estado de pagamento.
- **Recomendação:** (a): enquanto o plugue de `financeiro-do-consultorio` não existe, a casca mostra o estado padrão sem indicador; depois de ativo, o indicador aparece na agenda e o paciente pode ver o estado de pagamento em `Minha sessão`, se o psicólogo habilitar.
- **Consequência da escolha:** a casca da agenda não depende de `financeiro-do-consultorio`; o slot é registrado em `fundacao`; o teste de casca cobre o estado sem plugue.
- **Módulos/changes impactados:** `agenda-e-sessao`, `financeiro-do-consultorio`, `fundacao` (registro de slots).

### DP-83 — Regras padrão de atraso, lembrete e multa

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 2 (valores padrão e momento de aviso de atraso, lembrete e multa).
- **Opções:** (a) padrão sem multa ou juros, lembretes configuráveis pelo psicólogo e nenhuma cobrança automática sem regra salva; (b) multa e juros padrão; (c) lembrete fixo em código.
- **Recomendação:** (a): atraso e lembrete configuráveis pelo psicólogo, sem multa nem juros por padrão, e nenhuma cobrança automática antes de o psicólogo salvar a regra; o aviso antes de vencer é configurável.
- **Consequência da escolha:** o sistema não cobra nada que o psicólogo não tenha configurado; o histórico guarda a regra vigente em cada cobrança; a multa só entra se o contrato e o psicólogo definirem.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `mensagens`, `ficha-contrato-e-documentos`.

### DP-84 — Quando exigir CPF de pagador e beneficiário

- **Momento:** Onda 4 (`pacientes-e-vinculo`) e Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 7; [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 2 (se o CPF de quem paga é obrigatório no cadastro ou só quando houver cobrança, já que o Receita Saúde exige os dois CPFs).
- **Opções:** (a) pedir no cadastro quando a cobrança for criada, bloquear apenas a emissão de recibo e lote enquanto faltar, sem impedir o atendimento; (b) exigir os dois CPFs no cadastro desde o início; (c) CPF opcional sempre.
- **Recomendação:** (a): o CPF do paciente atendido é coletado no cadastro; o CPF de quem paga é pedido quando a primeira cobrança é criada; enquanto faltar CPF, a emissão de recibo e o lote da Receita Saúde ficam bloqueados com pendência visível, sem impedir o atendimento.
- **Consequência da escolha:** `pacientes-e-vinculo` guarda os dois CPFs com marca de obrigatoriedade por contexto; `financeiro-do-consultorio` lista pendências antes de emitir; o atendimento nunca fica bloqueado por CPF.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `pacientes-e-vinculo`.

### DP-85 — Abrangência da integração de nota fiscal

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 8 (quais municípios ou provedor de emissão serão atendidos e como guardar credenciais municipais).
- **Opções:** (a) começar pelos municípios onde houver demanda medida, com adaptador configurável, registro de recusa e nenhuma troca silenciosa de fornecedor; (b) todos os municípios de uma vez; (c) sem nota fiscal.
- **Recomendação:** (a): adaptador por município com credenciais no servidor, começando pelos municípios com demanda medida, registrando motivo de recusa da prefeitura e sem trocar de fornecedor sem decisão expressa.
- **Consequência da escolha:** `financeiro-do-consultorio` isola a emissão municipal em contrato próprio; a tela mostra o motivo da recusa; sem cobertura no município, o psicólogo continua emitindo recibo e Receita Saúde.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `fundacao` (segredos).

### DP-86 — Cancelamento de lote já importado no Carnê-Leão

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 9 (o manual prevê "Desfazer escrituração", mas o produto não controla o que o psicólogo já importou).
- **Opções:** (a) registrar o estado "Já importei" com orientação de desfazer no Carnê-Leão, sem prometer cancelamento automático na Receita; (b) tentar cancelar automaticamente na Receita; (c) ignorar o estado.
- **Recomendação:** (a): registrar o estado informado pelo psicólogo e mostrar a orientação de desfazer no Carnê-Leão; nunca prometer cancelamento automático na Receita.
- **Consequência da escolha:** o recibo mostra o que ainda pode ser cancelado e o que já foi importado; o texto é honesto sobre o limite do produto; o estado entra na trilha.
- **Módulos/changes impactados:** `financeiro-do-consultorio`.

### DP-87 — Leitura agregada pela clínica e pelo contador

- **Momento:** Onda 8 (`financeiro-do-consultorio`) e Onda 9 (`clinica`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 10 (se o contador recebe extrato automaticamente ou só por download do psicólogo e qual o nível mínimo de agregação que a clínica pode ver por profissional).
- **Opções:** (a) contador só por exportação gerada pelo psicólogo e clínica com agregados por profissional e sessões necessárias ao repasse, sem detalhe de cobrança nem CPF; (b) contador com acesso direto; (c) clínica vendo cada cobrança e CPF.
- **Recomendação:** (a): o contador recebe o extrato só quando o psicólogo gera a exportação; a clínica vê agregados por profissional e as sessões necessárias ao repasse, sem detalhe de cobrança nem CPF.
- **Consequência da escolha:** `clinica` não acessa o financeiro individual do profissional; o extrato do contador é arquivo gerado com trilha; o teste de payload da clínica recusa CPF e detalhe de cobrança.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `clinica`, `consentimento-e-lgpd`.

### DP-88 — Documentos da funcionalidade 60 no app do paciente

- **Momento:** Onda 8 (`financeiro-do-consultorio`) e Onda 6 (`ficha-contrato-e-documentos`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 11 (a área de pagamentos e documentos do paciente combina recibos deste módulo com documentos de `ficha-contrato-e-documentos`; falta fechar se o mesmo botão serve aos dois escopos ou se cada tipo aparece em seção própria).
- **Opções:** (a) seção separada para documentos enviados e recebidos, com dono e permissão explícitos, ao lado dos recibos financeiros; (b) um único botão de download para tudo; (c) só recibos no app.
- **Recomendação:** (a): seções separadas no app do paciente (documentos enviados e recebidos de `ficha-contrato-e-documentos` e recibos e arquivos de imposto de `financeiro-do-consultorio`), cada uma com dono e permissão explícitos, sem misturar escopos no mesmo botão.
- **Consequência da escolha:** o app do paciente distingue origem e permissão de cada arquivo; a exportação completa leva os dois; a tela de documentos de `ficha-contrato-e-documentos` e a de pagamentos de `financeiro-do-consultorio` registram seus plugues no contrato de `fundacao`.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `ficha-contrato-e-documentos`, `fundacao` (slots).

### DP-89 — Recibo de reembolso médico permanece fora de escopo

- **Momento:** Onda 8 (`financeiro-do-consultorio`).
- **Contexto:** [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 item 12 (confirmar que `Recibo para reembolso` com CRM, RQE e TUSS permanece fora de escopo e que os recibos e notas deste módulo servem ao psicólogo sem integração TISS). [../DECISOES.md](../DECISOES.md) e [./MODULOS.md](./MODULOS.md) §7 já decidem isso.
- **Opções:** (a) manter fora até a área futura do psiquiatra, sem TISS, com recibos e notas do psicólogo (CPF e dados do profissional) aceitos para reembolso; (b) manter fora e só documentar no texto de ajuda do financeiro que o recibo do psicólogo serve para reembolso, sem campos adicionais; (c) manter fora e reservar o tipo de documento para a área futura do psiquiatra, sem expor campo ou tela nesta aplicação.
- **Recomendação:** (a): confirmar a decisão já registrada em [../DECISOES.md](../DECISOES.md) e [./MODULOS.md](./MODULOS.md) §7, sem reabrir; recibos e notas do psicólogo com CPF e dados do profissional bastam para reembolso.
- **Consequência da escolha:** nenhum campo de CRM, RQE ou TUSS entra no financeiro do psicólogo; a área futura do psiquiatra fica reservada; o escopo não infla.
- **Módulos/changes impactados:** `financeiro-do-consultorio`, `administracao-interna`.

### Bloco 9 — Pacientes, vínculo, registros e protocolos

### DP-90 — Acesso do paciente ao histórico depois do encerramento

- **Momento:** Onda 4 (`pacientes-e-vinculo`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 4 (como o paciente acessa o próprio histórico depois de encerrado e por quanto tempo o vínculo permanece visível para ele no app).
- **Opções:** (a) leitura do próprio histórico por prazo definido após o encerramento, com exportação disponível; (b) acesso encerrado junto do vínculo; (c) acesso permanente.
- **Recomendação:** (a): depois do encerramento, o paciente mantém leitura do próprio histórico e exportação por prazo configurável (com aviso de expiração), alinhado aos prazos de `consentimento-e-lgpd`; o psicólogo mantém o cofre sob guarda legal.
- **Consequência da escolha:** `pacientes-e-vinculo` cria estado de vínculo encerrado com prazo de leitura; `consentimento-e-lgpd` informa o prazo; `briefing-e-historico` e o app do paciente respeitam o estado encerrado.
- **Módulos/changes impactados:** `pacientes-e-vinculo`, `consentimento-e-lgpd`, `briefing-e-historico`.

### DP-91 — Formatos e limites da importação de pacientes

- **Momento:** Onda 4 (`pacientes-e-vinculo`).
- **Contexto:** [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 item 5 (formatos e tamanho máximo aceitos na importação de pacientes e o limite de linhas por planilha).
- **Opções:** (a) CSV e planilha com limite configurável de linhas e recusa antes de importar; (b) só CSV com limite fixo; (c) sem limite.
- **Recomendação:** (a): aceitar CSV e planilha com limite de linhas e tamanho configurável, recusa antes de processar com mensagem clara e conferência de colunas, CPF e repetidos antes de gravar; o arquivo segue a regra de storage de DP-45.
- **Consequência da escolha:** a tela de importação valida e apresenta o erro antes de gravar; o limite não fica fixo em código; o processamento é idempotente por linha.
- **Módulos/changes impactados:** `pacientes-e-vinculo`, `fundacao` (upload).

### DP-92 — Armazenamento offline no dispositivo e resolução de conflitos

- **Momento:** Onda 7 (`registros-do-paciente`).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 5 (se a fila local é criptografada, prazo para o registro subir antes de avisar o paciente e o que fazer se o mesmo dia existir offline e no servidor).
- **Opções:** (a) fila local criptografada, prazo de envio avisado e regra determinística de conflito por versão; (b) fila local sem criptografia; (c) bloqueia registro offline.
- **Recomendação:** (a): fila local criptografada no aparelho, prazo configurável para subir com aviso ao paciente, reenvio idempotente e resolução de conflito determinística (mantém a versão do servidor e guarda a versão offline como conflito visível, sem descartar nenhuma das duas).
- **Consequência da escolha:** o app do paciente precisa de fila criptografada e de mensagem de conflito; o registro offline nunca é perdido em silêncio; o prazo é configurável.
- **Módulos/changes impactados:** `registros-do-paciente`, `fundacao` (criptografia do aparelho).

### DP-93 — Quem desliga protocolo já iniciado

- **Momento:** Onda 7 (`registros-do-paciente`), com `pacientes-e-vinculo` (Onda 4).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 6 (se o paciente pode desligar um diário que o psicólogo ligou e se o psicólogo pode desligar sem conversar com o paciente).
- **Opções:** (a) psicólogo liga e desliga com registro; paciente pode pausar e pedir revisão, sem apagar dado; (b) paciente desliga livremente; (c) ninguém desliga depois de ligado.
- **Recomendação:** (a): a configuração vem do combinado em sessão; o psicólogo liga e desliga com registro e aviso ao paciente; o paciente pode pausar lembretes e pedir revisão; o que já foi registrado nunca é apagado.
- **Consequência da escolha:** a tela de configuração de protocolos (extensão em `pacientes-e-vinculo`) registra quem mudou; o lembrete pausa sem excluir o protocolo; a trilha guarda a mudança.
- **Módulos/changes impactados:** `registros-do-paciente`, `pacientes-e-vinculo`, `mensagens` (lembretes).

### DP-94 — Notificação no iPhone antes das lojas

- **Momento:** Onda 7 (`registros-do-paciente`), com `mensagens` (Onda 3).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 8 (como fica o lembrete no PWA do iPhone antes da publicação do app nativo nas lojas e qual é o fallback por e-mail).
- **Opções:** (a) lembrete no PWA com fallback por e-mail, sem prometer notificação nativa antes da loja; (b) esperar as lojas para ligar lembretes; (c) só notificação nativa.
- **Recomendação:** (a): no PWA do iPhone, o lembrete usa o que o PWA oferece e cai para e-mail quando a notificação não estiver disponível, com a tela explicando a diferença; a notificação nativa entra quando o app for publicado nas lojas, conforme [../DECISOES.md](../DECISOES.md).
- **Consequência da escolha:** `mensagens` precisa do canal de e-mail como fallback; o paciente entende por que o lembrete mudou de canal; o teste de canal cobre a ausência de push no PWA.
- **Módulos/changes impactados:** `registros-do-paciente`, `mensagens`.

### DP-95 — Itens do cartão DBT: catálogo padrão ou próprio

- **Momento:** Onda 7 (`registros-do-paciente`).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 9 (se os itens de impulsos e emoções vêm de um catálogo padrão editável pelo psicólogo ou se cada psicólogo cria os seus desde o primeiro uso).
- **Opções:** (a) catálogo padrão editável pelo psicólogo, com opção de criar itens próprios; (b) cada psicólogo cria desde o início; (c) catálogo fixo sem edição.
- **Recomendação:** (a): catálogo padrão de itens de impulsos e emoções (0 a 5) editável pelo psicólogo, com possibilidade de criar itens próprios por paciente; o catálogo usado fica registrado na configuração do paciente.
- **Consequência da escolha:** o cartão DBT funciona na primeira sessão sem configuração e aceita personalização; o histórico mantém os itens vigentes na data do registro.
- **Módulos/changes impactados:** `registros-do-paciente`.

### DP-96 — Recorte das consultas dos próprios registros para Meu histórico

- **Momento:** Onda 7 (`registros-do-paciente`), com `briefing-e-historico` (Onda 9).
- **Contexto:** [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 item 10 (recorte de tempo e de protocolos que essas consultas expõem para `Meu histórico` e se o paciente vê a própria adesão e o gráfico de efeito por horário no mesmo formato do psicólogo).
- **Opções:** (a) recorte de tempo e protocolos configurável, com adesão e gráfico no mesmo formato do psicólogo; (b) só dados brutos; (c) sem consulta de registros próprios.
- **Recomendação:** (a): `registros-do-paciente` publica em `fundacao` as consultas dos próprios registros com recorte de tempo e de protocolos configurável; `Meu histórico` de `briefing-e-historico` exibe adesão e gráfico no mesmo formato do psicólogo, sem tela concorrente de histórico em `registros-do-paciente`.
- **Consequência da escolha:** o paciente vê os próprios dados sem depender do psicólogo abrir o painel; `briefing-e-historico` é o dono único da tela `Meu histórico`; o recorte evita sobrecarga.
- **Módulos/changes impactados:** `registros-do-paciente`, `briefing-e-historico`.

### Bloco 10 — Tarefas e escalas

### DP-97 — Biblioteca inicial de tarefas e leituras guiadas

- **Momento:** Onda 7 (`tarefas-e-escalas`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 1 (quem cuida do conteúdo, quais itens entram de partida e como ficam direitos autorais, textos de terceiros e sugestões de leitura).
- **Opções:** (a) biblioteca inicial com conteúdo próprio, curadoria do psicólogo e direitos autorais registrados; (b) começar vazia, só com criação pelo psicólogo; (c) importar conteúdo de terceiros sem licença.
- **Recomendação:** (a): biblioteca inicial pequena de conteúdo próprio (texto do psicólogo e leituras guiadas simples), com registro de autoria e licença por item; o psicólogo pode criar itens próprios e ocultar os da biblioteca; nada de terceiro entra sem licença clara.
- **Consequência da escolha:** `tarefas-e-escalas` precisa de campo de licença e origem por item; o módulo funciona mesmo sem biblioteca; o conteúdo da biblioteca entra na exportação como dado do paciente quando enviado.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `ficha-contrato-e-documentos` (modelos).

### DP-98 — Escalas permitidas, traduções e licenças

- **Momento:** Onda 7 (`tarefas-e-escalas`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 2 (lista exata de escalas de domínio aberto permitidas, traduções e licenças de uso e como o catálogo é atualizado sem reabrir a norma do SATEPSI).
- **Opções:** (a) lista fechada de escalas de domínio aberto com licença e tradução registradas por instrumento; (b) catálogo aberto com qualquer escala; (c) só as escalas citadas no mapa (PHQ-9, GAD-7, ASRS, MDQ, HCL-32).
- **Recomendação:** (a): catálogo fechado com PHQ-9, GAD-7, ASRS, MDQ e HCL-32 como ponto de partida, cada instrumento com versão, tradução, licença e fonte registradas; atualizar o catálogo exige licença registrada e não reabre a norma do SATEPSI (escalas restritas ficam fora, como já decidido no módulo).
- **Consequência da escolha:** `tarefas-e-escalas` precisa de catálogo versionado com licença; nenhuma escala sem licença pode ser enviada; a resposta guarda a versão do instrumento (DP-99).
- **Módulos/changes impactados:** `tarefas-e-escalas`, `briefing-e-historico`, `relatorio-para-psiquiatra`.

### DP-99 — Pontuação e faixas de gravidade

- **Momento:** Onda 7 (`tarefas-e-escalas`), consumido em `briefing-e-historico` e `relatorio-para-psiquiatra` (Onda 9).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 3 (regra de pontuação e faixas de cada escala, com versão do instrumento presa à resposta, para que uma mudança de faixa não reinterprete respostas antigas).
- **Opções:** (a) regra e faixas presas à versão do instrumento, sem reinterpretar respostas antigas; (b) faixas calculadas sempre com a versão atual; (c) sem faixas de gravidade.
- **Recomendação:** (a): pontuação e faixas de cada escala vivem no catálogo versionado; cada resposta guarda a versão do instrumento e a faixa calculada na época; o gráfico mostra a versão vigente sem recalcular o passado.
- **Consequência da escolha:** o gráfico de evolução precisa indicar quebra de versão; `briefing-e-historico` e `relatorio-para-psiquiatra` leem a faixa gravada; nenhuma resposta antiga muda de interpretação.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `briefing-e-historico`, `relatorio-para-psiquiatra`.

### DP-100 — Intervalo de repetição das escalas

- **Momento:** Onda 7 (`tarefas-e-escalas`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 4 (intervalo mínimo, padrão e máximo de repetição de cada escala e o que acontece quando o paciente não responde no prazo antes do envio seguinte).
- **Opções:** (a) intervalo mínimo, padrão e máximo configuráveis; não responder não bloqueia o envio seguinte; (b) intervalo fixo em código; (c) repetição bloqueada até responder a anterior.
- **Recomendação:** (a): intervalo mínimo, padrão e máximo por escala, configuráveis pelo psicólogo; se o paciente não responder no prazo, a escala anterior aparece como pendência no briefing e a repetição seguinte pode ser enviada, com o motivo registrado.
- **Consequência da escolha:** `tarefas-e-escalas` precisa de regra de repetição por escala e de estado de não resposta; o briefing mostra a pendência; a escala vencida não bloqueia o cuidado.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `briefing-e-historico`, `mensagens`.

### DP-101 — Transcrição da resposta em áudio de tarefa

- **Momento:** Onda 7 (`tarefas-e-escalas`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 5 (o módulo não usa IA e a resposta em áudio fica guardada para escuta direta do psicólogo; definir como decisão futura se haverá transcrição por evento neutro e confirmar que o paciente sempre pode responder por texto).
- **Opções:** (a) manter escuta direta pelo psicólogo e texto sempre disponível, com transcrição só como decisão futura por evento neutro; (b) transcrever tudo com IA já na Onda 7; (c) não aceitar resposta em áudio.
- **Recomendação:** (a): o paciente sempre pode responder por texto ou áudio; o áudio fica para escuta do psicólogo; no futuro, transcrição por evento neutro via contrato de `fundacao`, sem criar dependência de `ia-e-creditos` no módulo agora.
- **Consequência da escolha:** `tarefas-e-escalas` não depende de IA nem de crédito; o áudio segue o prazo de guarda de DP-24; a extensão futura entra por evento, sem refazer o módulo.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `fundacao` (evento neutro), `ia-e-creditos` (futuro).

### DP-102 — Link de escala e entrada do paciente

- **Momento:** Onda 7 (`tarefas-e-escalas`) e Onda 2 (`contas-e-acesso`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 6 (se o link de escala exige o paciente autenticado pelo link mágico ou se pode abrir sem sessão, a validade do link e o que o paciente vê quando ele vence).
- **Opções:** (a) exigir entrada pelo link mágico, com validade configurável e tela própria para link vencido; (b) abrir sem sessão; (c) login com senha.
- **Recomendação:** (a): a escala só abre depois da entrada do paciente pelo link mágico (com a validade de DP-35); o link de escala tem validade configurável e, se vencido, mostra tela neutra pedindo novo link ao psicólogo, sem revelar dado clínico.
- **Consequência da escolha:** o link de escala nunca expõe pergunta nem resposta sem autenticação; o paciente que já está no app entra direto; o vencimento é estado tratado e testável.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `contas-e-acesso`, `mensagens`.

### DP-103 — Prazo padrão da tarefa e o que conta como pendência

- **Momento:** Onda 7 (`tarefas-e-escalas`), consumido em `briefing-e-historico` (Onda 9).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 7 (prazo padrão de tarefa, se o psicólogo pode reabrir tarefa já marcada como feita e o que conta como pendência que vai ao briefing).
- **Opções:** (a) prazo padrão configurável, reabertura registrada e pendência igual a prazo vencido ou não respondida; (b) sem prazo padrão; (c) pendência só quando o paciente não responde nunca.
- **Recomendação:** (a): prazo padrão configurável na criação (com valor sugerido), reabertura pelo psicólogo registrada na trilha, e pendência que vai ao briefing sendo tarefa com prazo vencido sem resposta; tarefas sem prazo não viram pendência vencida.
- **Consequência da escolha:** o briefing lista pendências consistentes; reabrir não apaga a resposta anterior; o prazo é sugestão editável na criação.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `briefing-e-historico`.

### DP-104 — Texto do aviso de escala e revisão do CFP

- **Momento:** Onda 7 (`tarefas-e-escalas`).
- **Contexto:** [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 item 10 (texto exato do aviso de que o instrumento não substitui avaliação em cada tela e no gráfico, e confirmação com revisão própria do enquadramento das escalas de domínio aberto).
- **Opções:** (a) texto fixo de que a escala não substitui avaliação em toda tela e gráfico, com revisão própria do enquadramento; (b) aviso só no fim da escala; (c) sem aviso.
- **Recomendação:** (a): texto fixo e curto em cada tela de escala e no gráfico de evolução ("Este instrumento não substitui avaliação clínica"), com revisão própria do enquadramento das escalas de domínio aberto registrada antes de publicar.
- **Consequência da escolha:** o aviso vira componente compartilhado de `fundacao`; o catálogo só publica escala com revisão registrada; o texto nunca promete diagnóstico.
- **Módulos/changes impactados:** `tarefas-e-escalas`, `fundacao` (componente), `relatorio-para-psiquiatra`.

### Bloco 11 — IA, embeddings, relógio e assistente

### DP-105 — Modelo do Bedrock e confirmação de inferência na região

- **Momento:** Onda 6 (`ia-e-creditos`).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 1 (modelo escolhido no catálogo da AWS Bedrock em São Paulo e confirmação de inferência dentro da região). [../DECISOES.md](../DECISOES.md) já decidiu Bedrock em São Paulo, só com inferência na região.
- **Opções:** (a) confirmar o modelo no catálogo de São Paulo com inferência na região e SDK multiproveedor; (b) escolher dois modelos do catálogo de São Paulo elegíveis por caso de uso (rascunho, briefing, pergunta), sempre com inferência na região; (c) fixar um único modelo do catálogo de São Paulo para todos os usos, com inferência na região, e trocar só por configuração depois de nova decisão.
- **Recomendação:** (a), sem reabrir [../DECISOES.md](../DECISOES.md): escolher o modelo disponível no catálogo de São Paulo depois de confirmar que a inferência roda dentro da região, mantendo o SDK multiproveedor para trocar por configuração, e registrar no README o modelo e a região efetivos.
- **Consequência da escolha:** define o SDK, o contrato de prompts e o teste de região; se o modelo não estiver disponível na região, o item volta ao Lucas antes de qualquer troca de fornecedor; prompts e avaliação de qualidade em português clínico dependem desse modelo.
- **Módulos/changes impactados:** `ia-e-creditos`, `prontuario`, `briefing-e-historico`.

### DP-106 — Modelo aberto de embeddings, operação e reindexação

- **Momento:** Onda 1 (`fundacao`, servidor de embeddings) e Onda 6 (`ia-e-creditos`).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 10 (modelo aberto de embeddings escolhido na `fundacao` e procedimento de reindexação quando mudar); [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Provedor e operação do servidor de embeddings em São Paulo").
- **Opções:** (a) modelo pequeno multilíngue em CPU ao lado do Postgres em São Paulo, com reindexação versionada e observabilidade; (b) mesmo modelo aberto em CPU com índice HNSW no pgvector e reindexação em segundo plano disparada pela versão do modelo; (c) mesmo modelo aberto em CPU com índice IVFFlat no pgvector e recálculo gradual em lotes fora do horário de pico.
- **Recomendação:** (a): serviço pequeno em CPU ao lado do Postgres em São Paulo, com o modelo aberto escolhido na `fundacao`, versão do modelo gravada em cada vetor, procedimento de reindexação em segundo plano sem bloquear a busca e cobertura na observabilidade e no backup.
- **Consequência da escolha:** `fundacao` entrega o serviço e o backup; `ia-e-creditos` guarda modelo e versão no registro do vetor; trocar o modelo exige reindexação versionada, não migração destrutiva.
- **Módulos/changes impactados:** `fundacao`, `ia-e-creditos`, `briefing-e-historico`.

### DP-107 — Ajuste manual de créditos pela administração interna

- **Momento:** Onda 6 (`ia-e-creditos`), com `administracao-interna` (Onda 10).
- **Contexto:** [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 item 11 (se a administração interna pode ajustar créditos discricionariamente e qual motivo e registro são exigidos); [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 8 (limite máximo e quantidade de ajustes sem aprovação superior).
- **Opções:** (a) limite configurável, motivo obrigatório, trilha imutável e segunda aprovação acima do teto; (b) ajuste livre; (c) sem ajuste manual.
- **Recomendação:** (a): ajuste manual permitido dentro de limite configurável, com motivo obrigatório por escrito, trilha imutável e segunda aprovação acima do teto; o mesmo limite e o mesmo mecanismo valem para estorno de DP-17.
- **Consequência da escolha:** `administracao-interna` precisa de alçada de aprovação e trilha; `ia-e-creditos` registra o ajuste no livro como evento de origem administrativa; o teto não fica em código.
- **Módulos/changes impactados:** `administracao-interna`, `ia-e-creditos`.

### DP-108 — Um ou dois assistentes conectados ao mesmo tempo

- **Momento:** Onda 8 (`assistente-do-paciente`).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 1 (o protótipo mostra Claude ligado e ChatGPT com `Ligar`; confirmar se o paciente pode manter os dois conectados ou só um por vez).
- **Opções:** (a) limite configurável testado para 1 e 2, sem fixar 1 em código; (b) só um conector ativo por vez; (c) até dois conectores sempre.
- **Recomendação:** (a): limite de conectores simultâneos configurável, com testes cobrindo os valores 1 e 2, sem fixar um único conector em código até a decisão do Lucas.
- **Consequência da escolha:** a tela `Conectar assistente` respeita o limite configurado; a autorização por provedor é independente; trocar o limite depois é configuração.
- **Módulos/changes impactados:** `assistente-do-paciente`, `consentimento-e-lgpd`.

### DP-109 — O que entra em orientações recebidas

- **Momento:** Onda 8 (`assistente-do-paciente`), com `tarefas-e-escalas` (Onda 7).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 2 (fonte exata das orientações: texto do psicólogo em `tarefas-e-escalas`, leitura guiada, combinado de sessão, e por quanto tempo ficam expostas).
- **Opções:** (a) somente tarefas, leituras guiadas e orientações registradas pelo psicólogo, com prazo de exposição definido; (b) somente tarefas, leituras guiadas e orientações registradas pelo psicólogo e marcadas como visíveis ao paciente, com prazo de exposição configurável por item; (c) somente tarefas, leituras guiadas e orientações registradas pelo psicólogo, expostas enquanto abertas e por prazo configurável depois do encerramento.
- **Recomendação:** (a): entram tarefas, leituras guiadas e orientações registradas pelo psicólogo em `tarefas-e-escalas` e visíveis ao paciente; ficam expostas enquanto a tarefa estiver aberta e por prazo configurável depois; nunca entra prontuário nem diário.
- **Consequência da escolha:** o assistente lê só o que o paciente já vê; o teste de escopo recusa qualquer dado de prontuário ou diário; o prazo de exposição é configurável.
- **Módulos/changes impactados:** `assistente-do-paciente`, `tarefas-e-escalas`.

### DP-110 — O que o psicólogo vê sobre o assistente e sua trilha

- **Momento:** Onda 8 (`assistente-do-paciente`), com `contas-e-acesso` (Onda 2).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 4 (se o psicólogo vê apenas a ativação ou também um resumo do que o assistente consultou, e se isso aparece na trilha de auditoria).
- **Opções:** (a) psicólogo vê só ativação e o que o paciente já vê, sem resumo de conteúdo consultado; (b) psicólogo vê tudo o que o assistente consultou; (c) psicólogo não vê nada.
- **Recomendação:** (a): o psicólogo vê que o paciente ativou o assistente e o escopo mínimo; o que o assistente consultou fica para o paciente na visão de acesso (DP-111), sem entrar na trilha do psicólogo; a ativação e a revogação ficam na trilha de `contas-e-acesso`.
- **Consequência da escolha:** a visão do psicólogo não vira vigilância; o paciente é o dono da visão de acesso do assistente; a trilha registra só evento de ligar e desligar.
- **Módulos/changes impactados:** `assistente-do-paciente`, `contas-e-acesso`, `consentimento-e-lgpd`.

### DP-111 — Granularidade de Ver o que ele já consultou e registro em Quem viu meus dados

- **Momento:** Onda 5 (`consentimento-e-lgpd`), com `assistente-do-paciente` (Onda 8).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 itens 5 e 10; [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 item 7 (como o acesso do assistente conectado pelo paciente aparece em `Quem viu meus dados` e qual é o escopo mínimo registrado).
- **Opções:** (a) registrar o item concreto consultado com data e hora, pelo prazo da trilha de auditoria; (b) registrar só o escopo macro; (c) não registrar.
- **Recomendação:** (a): `Ver o que ele já consultou` e `Quem viu meus dados` mostram o item concreto consultado (por exemplo, qual tarefa), com data e hora e rótulo do provedor; o registro segue o prazo da trilha de auditoria de 5 anos.
- **Consequência da escolha:** o assistente precisa registrar cada consulta com identificador do item; o paciente vê o que foi lido; o volume de eventos entra na política de leitura sensível de DP-33.
- **Módulos/changes impactados:** `assistente-do-paciente`, `consentimento-e-lgpd`, `fundacao` (trilha).

### DP-112 — Protocolo de conexão de Claude e ChatGPT e transferência internacional

- **Momento:** Onda 8 (`assistente-do-paciente`).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 6 (qual mecanismo de autorização e leitura Claude e ChatGPT oferecem para um conector do lado do paciente, como os termos tratam dado de saúde fora do Brasil e se o paciente precisa de aviso específico).
- **Opções:** (a) usar só o mecanismo oficial de cada provedor, com aviso específico de transferência internacional; (b) integração por credencial do paciente; (c) desistir do conector.
- **Recomendação:** (a): usar somente o mecanismo oficial de autorização de cada provedor, sem armazenar credencial de sessão do paciente, com aviso específico de que o dado sai do Brasil e consentimento próprio em `consentimento-e-lgpd`; a primeira fatia segue sendo o botão de interesse (DP-113).
- **Consequência da escolha:** o conector só é construído se houver mecanismo oficial viável nos dois provedores; o paciente entende o que sai do país; a integração não cria conta nem credencial no servidor.
- **Módulos/changes impactados:** `assistente-do-paciente`, `consentimento-e-lgpd`.

### DP-113 — Limiar de demanda do botão de interesse

- **Momento:** Onda 8 (`assistente-do-paciente`).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 7 (o que o botão de interesse registra, sem dado clínico, e qual demanda medida autoriza construir e ligar o conector completo). [../DECISOES.md](../DECISOES.md) já decidiu medir interesse antes com botão no PWA.
- **Opções:** (a) contar cliques por paciente sem dado clínico e fixar o limiar antes de construir o conector; (b) contar cliques por paciente sem dado clínico e fixar o limiar como percentual de pacientes ativos com interesse antes de construir o conector; (c) contar cliques por paciente sem dado clínico e fixar o limiar como número absoluto de pacientes com interesse antes de construir o conector.
- **Recomendação:** (a): o botão registra só o evento de interesse (paciente, data e versão do app, sem dado clínico) e o limiar de demanda (por exemplo, percentual de pacientes ativos) é definido pelo Lucas antes de construir o conector completo.
- **Consequência da escolha:** a fatia 2 do módulo só começa com demanda medida e aprovação expressa; nenhum dado clínico é coletado pelo botão; o limiar fica registrado e visível na administração.
- **Módulos/changes impactados:** `assistente-do-paciente`, `fundacao` (evento), `administracao-interna` (métricas).

### DP-114 — Próxima sessão no assistente: só data e hora ou também o link

- **Momento:** Onda 8 (`assistente-do-paciente`), com `agenda-e-sessao` (Onda 7).
- **Contexto:** [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 item 9 (delimitar o que de `agenda-e-sessao` o assistente pode responder na próxima sessão, para não alargar o escopo para pagamento, confirmação ou chamada).
- **Opções:** (a) só data, hora e modalidade; link da chamada não é exposto ao assistente; (b) data, hora e link do Meet; (c) nada da agenda.
- **Recomendação:** (a): o assistente responde data, hora e modalidade (online ou presencial) da próxima sessão; o link da chamada, a confirmação e o estado de pagamento nunca são expostos, seguindo a janela de DP-75.
- **Consequência da escolha:** `agenda-e-sessao` publica um recorte mínimo de leitura; o link do Meet continua só na página da sessão; o teste de escopo recusa campo de pagamento e de chamada.
- **Módulos/changes impactados:** `assistente-do-paciente`, `agenda-e-sessao`.

### DP-115 — Variabilidade cardíaca no escopo e texto de consentimento

- **Momento:** Onda 8 (`relogio-e-sono`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 1. [./MODULOS.md](./MODULOS.md) §3.16 cita horas de sono, variabilidade cardíaca e passos, mas o protótipo de `paciente-relogio.html` lista só horas de sono e passos.
- **Opções:** (a) incluir variabilidade cardíaca só com lista explícita na tela de consentimento e aceite do paciente; (b) retirar variabilidade cardíaca do escopo; (c) coletar sem aviso.
- **Recomendação:** (a), mantendo que em nenhuma hipótese há coleta silenciosa: o backend só coleta e guarda os tipos explicitamente listados e aceitos na tela, e o texto de consentimento lista variabilidade cardíaca, sono e passos por nome.
- **Consequência da escolha:** a tela de consentimento e a de `Conectar relógio` listam o mesmo conjunto; o backend recusa tipo não consentido; alinhar [./MODULOS.md](./MODULOS.md) e o protótipo fica registrado como divergência resolvida pela lista aceita.
- **Módulos/changes impactados:** `relogio-e-sono`, `consentimento-e-lgpd`, `briefing-e-historico`, `relatorio-para-psiquiatra`.

### DP-116 — Efeito do fim do plano de topo ou da revogação sobre o dado do relógio

- **Momento:** Onda 8 (`relogio-e-sono`), com `assinatura-da-plataforma` (Onda 3).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 3 (confirmar que o psicólogo deixa de ver novos resumos após o fim do gate, se mantém leitura do histórico já autorizado até o fim do vínculo e como o paciente é informado).
- **Opções:** (a) sem novos resumos após o fim do gate; leitura do histórico autorizado até o fim do vínculo, com aviso ao paciente; (b) apaga tudo no fim do gate; (c) mantém coleta e leitura.
- **Recomendação:** (a): fim do plano de topo ou revogação do consentimento interrompe novos resumos e coleta; o psicólogo mantém leitura do histórico já autorizado até o fim do vínculo; o paciente é avisado do que muda e do que continua visível.
- **Consequência da escolha:** `relogio-e-sono` separa estado de coleta do estado de leitura; `assinatura-da-plataforma` expõe o gate; `consentimento-e-lgpd` registra a revogação e o aviso.
- **Módulos/changes impactados:** `relogio-e-sono`, `assinatura-da-plataforma`, `consentimento-e-lgpd`.

### DP-117 — Passos e atividade na linha do tempo e nos padrões descritivos

- **Momento:** Onda 8 (`relogio-e-sono`), com `briefing-e-historico` (Onda 9).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 4 (se passos entram no gráfico e nos padrões descritivos ou se só o sono, e a variabilidade cardíaca se incluída, é exibido ao lado do humor).
- **Opções:** (a) exibir passos só como contexto, fora dos padrões descritivos; (b) passos nos padrões descritivos; (c) não exibir passos.
- **Recomendação:** (a): sono (e variabilidade cardíaca, se DP-115 a incluir) entra no gráfico e nos padrões descritivos; passos e atividade aparecem só como contexto na linha do tempo, sem virar padrão descritivo, para não gerar ruído clínico.
- **Consequência da escolha:** `relogio-e-sono` marca no contrato de leitura quais métricas podem entrar em padrão; `briefing-e-historico` não correlaciona passos com humor; o texto de privacidade reflete o uso.
- **Módulos/changes impactados:** `relogio-e-sono`, `briefing-e-historico`, `site-publico`.

### DP-118 — Limiares dos padrões descritivos e consumo pelo briefing

- **Momento:** Onda 8 (`relogio-e-sono`), com `briefing-e-historico` (Onda 9).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 5 (se o limiar como sono abaixo de 5 horas antes de irritabilidade alta é fixo ou configurável e como o cálculo descritivo é consumido por `briefing-e-historico`); [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 4 (limiares dos padrões descritivos e se o psicólogo pode ajustar).
- **Opções:** (a) limiar padrão fixo e ajustável pelo psicólogo, exposto ao briefing pelo contrato neutro de `fundacao`; (b) limiar fixo em código, sem ajuste; (c) limiar definido por IA.
- **Recomendação:** (a): limiar padrão documentado (por exemplo, sono abaixo de 5 horas antes de irritabilidade alta em 60 dias), ajustável pelo psicólogo, calculado sem IA generativa em `relogio-e-sono` e consumido por `briefing-e-historico` pelo contrato neutro de `fundacao`.
- **Consequência da escolha:** o mesmo limiar vale para a linha do tempo e o briefing; o ajuste fica visível; o cálculo é reproduzível e não usa IA.
- **Módulos/changes impactados:** `relogio-e-sono`, `briefing-e-historico`, `fundacao` (contrato neutro).

### DP-119 — Dia sem coleta e diferença entre não uso e permissão negada

- **Momento:** Onda 8 (`relogio-e-sono`).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 6 (confirmar que ausência de dado aparece em branco, sem zero e sem preenchimento pela média, e como o paciente vê a diferença entre dia sem uso do relógio e dia com permissão negada).
- **Opções:** (a) dia sem coleta fica em branco, sem zero nem média, e a tela distingue não uso de permissão negada; (b) preencher com zero; (c) interpolar pela média.
- **Recomendação:** (a): ausência de dado aparece em branco no gráfico e na linha do tempo, nunca como zero nem média; a tela do paciente mostra o estado de permissão e o de não uso de forma distinta, com rótulo e não só cor (design system).
- **Consequência da escolha:** o cálculo de padrão ignora dia sem coleta; o paciente entende o próprio gráfico; o teste de gráfico cobre dia vazio sem zero.
- **Módulos/changes impactados:** `relogio-e-sono`, `briefing-e-historico` (linha do tempo).

### DP-120 — Leitura de Apple Health e Health Connect pelo PWA

- **Momento:** Onda 8 (`relogio-e-sono`).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 7 (como fica a leitura de Apple Health e Health Connect enquanto o app não estiver publicado nas lojas e qual é o estado mostrado ao paciente no PWA).
- **Opções:** (a) no PWA, explicar a limitação e manter a conexão disponível quando o app nativo for publicado; (b) tentar ler no PWA; (c) esconder a tela no PWA.
- **Recomendação:** (a): no PWA, a tela `Conectar relógio` explica que a leitura de Apple Health e Health Connect depende do app nativo nas lojas e mostra o estado de espera; nada de coleta silenciosa nem botão que não funciona; a conexão é liberada quando o app nativo for publicado.
- **Consequência da escolha:** `relogio-e-sono` tem estado "aguardando app nativo"; o gate do Plano de topo só é cobrado quando houver coleta efetiva; o texto do site e da tela são coerentes.
- **Módulos/changes impactados:** `relogio-e-sono`, `site-publico`, `assinatura-da-plataforma`.

### DP-121 — Operação e contrato do Open Wearables

- **Momento:** Onda 8 (`relogio-e-sono`), com `fundacao` (Onda 1).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 8 (responsabilidades de operação, backup, disponibilidade, segredos e tratamento como operador de dados do Open Wearables hospedado em São Paulo, sem trocar o fornecedor decidido em [../DECISOES.md](../DECISOES.md)).
- **Opções:** (a) contrato de operador com backup, disponibilidade, segredos e tratamento de dados em São Paulo; (b) contrato de operador com SLA de disponibilidade e backup diário, com política de segredos e tratamento de dados em São Paulo; (c) operação própria em São Paulo com contrato de tratamento de dados, runbook de backup testado e segredos rotacionados na `fundacao`.
- **Recomendação:** (a): contrato e documentação de operação com disponibilidade, backup, rotação de segredos, log sem dado clínico e responsabilidade de operador de dados em São Paulo, sem reabrir a escolha de Open Wearables.
- **Consequência da escolha:** o fornecedor entra no inventário de terceiros e na política de privacidade; backup e recuperação são testados; o custo e a operação ficam sob responsabilidade documentada.
- **Módulos/changes impactados:** `relogio-e-sono`, `fundacao`, `site-publico`.

### DP-122 — Consentimento de wearables no relatório ao psiquiatra

- **Momento:** Onda 8 (`relogio-e-sono`), com `relatorio-para-psiquiatra` (Onda 9).
- **Contexto:** [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 item 9 (confirmar se o consentimento de wearables já cobre a exibição do sono no relatório de `relatorio-para-psiquiatra` ou se o paciente escolhe isso ao gerar cada link).
- **Opções:** (a) o consentimento de wearables cobre o relatório, com escolha explícita do paciente ao gerar cada link; (b) o relatório sempre inclui sono se houver consentimento; (c) o relatório nunca inclui sono.
- **Recomendação:** (a): ao gerar o link, o paciente escolhe se o sono entra no relatório; o consentimento de wearables de `consentimento-e-lgpd` é a base e a escolha por link é registrada junto da autorização.
- **Consequência da escolha:** `relatorio-para-psiquiatra` ganha a escolha na tela `Enviar ao psiquiatra`; o relatório só mostra sono quando escolhido; o teste de escopo cobre os dois estados.
- **Módulos/changes impactados:** `relogio-e-sono`, `relatorio-para-psiquiatra`, `consentimento-e-lgpd`.

### DP-123 — Ativação do terceiro cofre do psiquiatra

- **Momento:** Onda 1 (`fundacao`, reserva no desenho), com `consentimento-e-lgpd` (Onda 5) e `clinica` (Onda 9).
- **Contexto:** [./ARQUITETURA.md](./ARQUITETURA.md) §9 (linha "Procedimento de ativação do terceiro cofre do psiquiatra"); [./modulos/clinica.md](./modulos/clinica.md) §9 item 14. [../DECISOES.md](../DECISOES.md) mantém a área própria do psiquiatra fora de escopo.
- **Opções:** (a) não ativar nesta aplicação; registrar no change do módulo futuro as políticas e chaves que serão acrescentadas ao tipo já reservado; (b) não ativar nesta aplicação; deixar a reserva do tipo e o teste de isolamento no esquema e na arquitetura, com o plano de políticas e chaves registrado em documento próprio; (c) não ativar nesta aplicação; criar já o change de especificação do cofre futuro com o plano de políticas e chaves, sem conta, linha clínica nem política ativa nesta aplicação.
- **Recomendação:** (a), sem reabrir [../DECISOES.md](../DECISOES.md): o tipo de cofre, as políticas e o teste de isolamento do terceiro cofre já nascem na `fundacao`, mas nenhuma conta, linha clínica ou política ativa é criada nesta aplicação; a ativação entra em change próprio quando a área do psiquiatra for aprovada.
- **Consequência da escolha:** o desenho evita migração destrutiva e mistura de cofres; `clinica` recusa membro com papel de psiquiatra como fora de escopo; o teste de isolamento já existe.
- **Módulos/changes impactados:** `fundacao`, `consentimento-e-lgpd`, `clinica`.

### Bloco 12 — Briefing, histórico e relatório ao psiquiatra

### DP-124 — Recorte do briefing: abertura automática, granularidade e disponibilidade

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 1 (quanto antes do horário da sessão o briefing abre sozinho, se é gerado por sessão ou por paciente e por quanto tempo fica disponível antes de ser descartado).
- **Opções:** (a) gerar por sessão, abrir só quando o psicólogo pedir, descartar depois de prazo curto configurável; (b) abrir sozinho um tempo antes da sessão; (c) gerar um por paciente e manter para sempre.
- **Recomendação:** (a): o briefing é gerado por sessão, aberto a partir da agenda ou de `Hoje` quando o psicólogo pedir, e descartado depois de prazo curto configurável; pode haver sugestão de geração antecipada sem abrir sozinho nem notificar com conteúdo.
- **Consequência da escolha:** o briefing não vira dado permanente (DP-29); a agenda ganha o botão de abrir; o custo de IA só acontece quando o psicólogo pede (DP-09).
- **Módulos/changes impactados:** `briefing-e-historico`, `agenda-e-sessao`, `ia-e-creditos`.

### DP-125 — Fontes do briefing e da linha do tempo e liga/desliga por paciente

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 2 (quais fontes entram no briefing e na linha do tempo por padrão e se o psicólogo pode ligar e desligar cada fonte por paciente).
- **Opções:** (a) todas as fontes consentidas ligadas por padrão, com chave por paciente; (b) todas as fontes sempre ligadas; (c) só diário e sessão por padrão.
- **Recomendação:** (a): por padrão entram sessões, diário, tarefas e escalas, evoluções assinadas, wearables e alertas de risco, sempre respeitando o consentimento de cada tipo; o psicólogo pode ligar e desligar fontes por paciente, com o ajuste registrado.
- **Consequência da escolha:** o briefing e a linha do tempo respeitam `consentimento-e-lgpd` e a chave do psicólogo; fonte desligada não aparece nem gera custo de IA; o ajuste fica visível ao psicólogo.
- **Módulos/changes impactados:** `briefing-e-historico`, `consentimento-e-lgpd`, `registros-do-paciente`, `relogio-e-sono`.

### DP-126 — Número de trechos literais e critério de escolha

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 3 (número de trechos literais no briefing, dois ou três, e o critério de escolha entre o que o paciente registrou).
- **Opções:** (a) dois ou três trechos escolhidos por relevância ao período, sempre com link à origem; (b) um trecho fixo; (c) citação livre sem link.
- **Recomendação:** (a): dois ou três trechos literais, sem edição, escolhidos pelo critério de mudança ou intensidade no período e sempre com origem e link para o registro original; o psicólogo pode descartar o briefing inteiro.
- **Consequência da escolha:** o briefing mostra as palavras do paciente em Literata e sem parafrasear; a citação vem com data e link; o critério fica no prompt e no teste de fidelidade.
- **Módulos/changes impactados:** `briefing-e-historico`, `ia-e-creditos`, `registros-do-paciente`.

### DP-127 — Opt-in explícito do registro documental privado nas perguntas

- **Momento:** Onda 9 (`briefing-e-historico`), com `prontuario` (Onda 7).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 5 (como o psicólogo dá o opt-in explícito para o registro documental privado nas perguntas, mantendo fechado que ele entra desligado por padrão e nunca é lido sem opt-in explícito).
- **Opções:** (a) opt-in por pergunta, desligado por padrão, com registro de quem autorizou; (b) opt-in geral do consultório; (c) sempre incluído.
- **Recomendação:** (a): o registro documental privado entra desligado por padrão; o psicólogo marca o opt-in por pergunta (com opção de lembrar a escolha para o mesmo paciente) e a trilha registra quem autorizou, quando e o que foi lido.
- **Consequência da escolha:** cada pergunta guarda o escopo autorizado; sem opt-in o `Perguntar ao histórico` devolve "não encontrei" para o privado; o paciente não vê o privado em `Meu histórico`.
- **Módulos/changes impactados:** `briefing-e-historico`, `prontuario`, `consentimento-e-lgpd`.

### DP-128 — Pauta compartilhada: visibilidade e aviso de leitura

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 9 (se a pauta compartilhada fica visível no briefing apenas até a próxima sessão ou enquanto o paciente mantiver o compartilhamento, e como ele é avisado de que o psicólogo a leu).
- **Opções:** (a) visível até a próxima sessão ou enquanto o paciente mantiver o compartilhamento, com aviso de leitura; (b) sempre visível depois de compartilhada; (c) visível só durante a sessão.
- **Recomendação:** (a): a pauta compartilhada fica visível no briefing até a próxima sessão ou enquanto o paciente mantiver o compartilhamento, o que vier por último; o paciente recebe aviso de que o psicólogo a leu (notificação do app, sem conteúdo clínico).
- **Consequência da escolha:** a pauta aparece separada do resumo automático (como descrito no módulo); o botão de parar de compartilhar vale de imediato; o aviso de leitura usa o canal de notificação.
- **Módulos/changes impactados:** `briefing-e-historico`, `mensagens`, `registros-do-paciente`.

### DP-129 — Formato da imagem exportada da linha do tempo

- **Momento:** Onda 9 (`briefing-e-historico`).
- **Contexto:** [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 item 10 (identificação do paciente, marca d'água e se pode ser anexada a documento emitido em `ficha-contrato-e-documentos`).
- **Opções:** (a) imagem com identificação e marca de origem, anexável a documento emitido, sem dado além do necessário; (b) imagem sem identificação; (c) sem exportação de imagem.
- **Recomendação:** (a): imagem exportada com nome do paciente, período, marca de origem e rodapé de que é ilustrativa; pode ser anexada a documento emitido em `ficha-contrato-e-documentos`, que registra a origem no seu próprio histórico; nunca inclui registro documental privado.
- **Consequência da escolha:** o arquivo gerado é consistente com o documento emitido; a exportação registra a ação na trilha; o rodapé não vira diagnóstico nem promessa.
- **Módulos/changes impactados:** `briefing-e-historico`, `ficha-contrato-e-documentos`, `consentimento-e-lgpd`.

### DP-130 — Opções de prazo do link do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 1. O painel e [./MODULOS.md](./MODULOS.md) dizem 24 horas, 72 horas ou 7 dias; o protótipo mostra `1 dia`, `7 dias` e `30 dias`.
- **Opções:** (a) seguir o painel e o mapa: 24 horas, 72 horas e 7 dias, alinhando o protótipo; (b) seguir o protótipo com 30 dias; (c) prazo único.
- **Recomendação:** (a): aplicar 24 horas, 72 horas e 7 dias, que são prazos mais curtos para dado de saúde, e corrigir o protótipo quando a tela for implementada.
- **Consequência da escolha:** o teste de prazo do link cobre as três opções; o protótipo muda para refletir a decisão; não há opção maior que 7 dias sem nova decisão.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `consentimento-e-lgpd`.

### DP-131 — Frases dos áudios no relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 2. O protótipo oferece a chave `Frases dos áudios`, mas a matriz de permissões de [./ARQUITETURA.md](./ARQUITETURA.md) só autoriza ciclagem, sono, medicação, escalas e sinais precoces.
- **Opções:** (a) não incluir frases de áudios e retirar a chave do protótipo; (b) incluir com consentimento específico; (c) incluir por padrão.
- **Recomendação:** (a): não incluir frases de áudios nesta aplicação e remover a chave do protótipo até que exista decisão própria com consentimento específico e revisão de privacidade.
- **Consequência da escolha:** a matriz de permissões e o pedido coincidem; o psiquiatra recebe só ciclagem, sono, medicação, escalas e sinais precoces; o teste de escopo recusa campo de áudio no relatório.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `consentimento-e-lgpd`, `registros-do-paciente`.

### DP-132 — Opções de período do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 3 (o protótipo mostra 30 dias, 90 dias e 1 ano; o resumo do painel fala em 30 ou 90 dias).
- **Opções:** (a) 30 e 90 dias como padrão, 1 ano configurável, com recorte mínimo e máximo por link; (b) só 30 dias; (c) qualquer período livre.
- **Recomendação:** (a): 30 e 90 dias como opções padrão, 1 ano como opção configurável, com recorte mínimo e máximo fixados por link e versão do relatório registrada.
- **Consequência da escolha:** o teste de período cobre os três recortes; o link guarda o período escolhido; o relatório mostra o recorte no rodapé.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`.

### DP-133 — Revogação e gestão de links ativos do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 5 (onde o paciente vê e revoga os links ativos, se pode haver mais de um link ativo por paciente e se o paciente é avisado quando um link é aberto).
- **Opções:** (a) um link ativo por paciente, revogação na própria tela de envio e aviso de abertura em `Quem viu meus dados`; (b) vários links ativos; (c) sem revogação.
- **Recomendação:** (a): um link ativo por paciente, revogação na própria tela `Enviar ao psiquiatra` (sem tela concorrente), e a abertura aparece em `Quem viu meus dados` com o rótulo do destinatário, data e hora (ver DP-139).
- **Consequência da escolha:** novo link invalida o anterior; a revogação tem efeito só para frente (F5 do módulo); o aviso de abertura é visível ao paciente.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `consentimento-e-lgpd`.

### DP-134 — Conteúdo exato de O que mudou e sinais acompanhados

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 6 (regra descritiva de comparação do período, como variação de sono, extremos de humor e dias sem medicação, e quais sinais precoces entram).
- **Opções:** (a) descrições literais com referência ao período e aos dados, sem IA generativa nem diagnóstico; (b) texto gerado por IA; (c) só gráficos sem texto.
- **Recomendação:** (a): `O que mudou` usa descrições literais e numéricas com o período e os dados que as sustentam, sem IA generativa e sem diagnóstico, previsão de surto ou conduta; os sinais acompanhados são os mesmos do diário e das escalas, com a regra de comparação documentada.
- **Consequência da escolha:** o relatório sai igual para o mesmo conjunto de dados; o teste de texto recusa diagnóstico e previsão; o psiquiatra vê a fonte de cada frase.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `registros-do-paciente`, `tarefas-e-escalas`.

### DP-135 — Identificação exibida no relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 7 (o protótipo mostra nome, idade, profissional responsável e CRP no relatório já autenticado; definir o que entra, se o paciente pode ocultar algo e se mostra contato do psicólogo).
- **Opções:** (a) nome do paciente, período e profissional com CRP só após autenticação válida, sem contato pessoal; (b) incluir idade e contato; (c) só dados clínicos, sem identificação.
- **Recomendação:** (a): depois da autenticação válida, o relatório mostra nome do paciente, período, profissional responsável e CRP; não mostra contato pessoal nem dado além do necessário; idade só se o paciente optar por mostrar; nada disso aparece antes da senha (DP-138).
- **Consequência da escolha:** o teste de conteúdo garante que identificação só existe depois da autenticação; o paciente controla a idade; o contato do psicólogo não vaza para o psiquiatra.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`.

### DP-136 — Uso de IA na descrição do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 9 (hoje o módulo não depende de `ia-e-creditos`; definir se no futuro uma descrição assistida por IA entra, com pseudonimização, citação da fonte e revisão humana).
- **Opções:** (a) manter o relatório sem IA generativa nesta aplicação; (b) usar IA na descrição desde já; (c) IA só no futuro, via `ia-e-creditos`.
- **Recomendação:** (a): manter o relatório sem IA generativa nesta aplicação; se um dia entrar, será por `ia-e-creditos` com pseudonimização, citação da fonte, rascunho marcado e revisão humana, em decisão própria.
- **Consequência da escolha:** `relatorio-para-psiquiatra` continua sem dependência de `ia-e-creditos`; nenhum crédito é gasto no relatório; a decisão futura não exige refazer o módulo.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `ia-e-creditos` (futuro).

### DP-137 — Formato de saída e impressão do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 10 (escopo é leitura na página web; definir se o psiquiatra pode imprimir ou salvar PDF pelo navegador, se isso deve ser bloqueado e como o rodapé de origem e a marca de somente leitura aparecem em qualquer impressão).
- **Opções:** (a) leitura na página sem ação própria de download, com marca de somente leitura e registro de abertura, tratando a impressão do navegador como responsabilidade do usuário; (b) botão próprio de PDF; (c) bloquear impressão.
- **Recomendação:** (a): o produto oferece leitura na página, sem ação própria de download nem PDF; a página mostra marca de somente leitura e registro de abertura; a impressão pelo navegador é responsabilidade do usuário e não é bloqueada, conforme a descrição do módulo.
- **Consequência da escolha:** o psiquiatra lê o relatório na página; a abertura continua registrada; não há download gerenciado pelo produto que precise de pipeline próprio.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`.

### DP-138 — Nome do paciente antes da senha na abertura do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`), com ajuste de protótipo.
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 11. O protótipo `docs/prototipo/telas/relatorio-abrir.html` mostra o nome da paciente no título e no erro de senha, e `docs/prototipo/telas/relatorio-vencido.html` repete o nome; isso conflita com a LGPD, art. 11, e com os cenários do módulo.
- **Opções:** (a) título e mensagens genéricas em abertura, erro e link vencido, alinhando o protótipo; (b) manter o nome no protótipo; (c) mostrar o nome só no link vencido.
- **Recomendação:** (a): a implementação nunca mostra nome do paciente, período, profissional ou conteúdo clínico na abertura, no erro de senha ou no link vencido ou revogado; usar título e mensagens genéricas e corrigir os dois arquivos do protótipo quando a tela for implementada.
- **Consequência da escolha:** o teste de tela garante título e erro genéricos; o nome só aparece depois da senha correta; os protótipos ficam coerentes com a LGPD.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, protótipo em `docs/prototipo/telas/`.

### DP-139 — Rótulo do destinatário no link do relatório

- **Momento:** Onda 9 (`relatorio-para-psiquiatra`).
- **Contexto:** [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 item 12. O protótipo `docs/prototipo/telas/paciente-enviar-psiquiatra.html` não tem campo de nome do destinatário, mas `Quem viu meus dados` precisa mostrar quem acessou.
- **Opções:** (a) campo opcional `Para quem é o link`, gravado no link e repetido em cada abertura, com rótulo padrão `Destinatário do link` quando vazio; (b) exigir o nome do destinatário; (c) não gravar rótulo.
- **Recomendação:** (a): incluir no `Enviar ao psiquiatra` o campo opcional `Para quem é o link` (nome ou rótulo), gravar no link e repetir em cada abertura com data, hora e metadados; sem preenchimento, exibir `Destinatário do link`, sem inventar identidade e sem criar conta para o psiquiatra.
- **Consequência da escolha:** `Quem viu meus dados` mostra um rótulo útil; o psiquiatra não precisa criar conta; o rótulo nunca vira validação de identidade.
- **Módulos/changes impactados:** `relatorio-para-psiquiatra`, `consentimento-e-lgpd`.

### Bloco 13 — Clínica

### DP-140 — Limites do plano Clínica

- **Momento:** Onda 9 (`clinica`), com `assinatura-da-plataforma` (Onda 3).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 2 (quantos profissionais, salas e recepções o plano Clínica inclui e como cobrar membros adicionais).
- **Opções:** (a) assinatura por clínica com limites explícitos de equipe, salas e unidades, sem misturar assinaturas individuais; (b) cobrar por profissional; (c) ilimitado.
- **Recomendação:** (a), complementando DP-02: o plano Clínica tem limites explícitos de profissionais, salas e perfis de recepção, configuráveis no catálogo de `assinatura-da-plataforma`; adicionar membro acima do limite é bloqueado ou cobrado conforme configuração, sem misturar com a assinatura individual de cada profissional.
- **Consequência da escolha:** `clinica` checa o limite antes de convidar membro; o preço e os limites são lidos do catálogo; o profissional que sai da clínica mantém a própria assinatura.
- **Módulos/changes impactados:** `clinica`, `assinatura-da-plataforma`, `site-publico`.

### DP-141 — Custódia e passagem de pacientes quando um profissional sai

- **Momento:** Onda 9 (`clinica`).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 4 (os dados clínicos ficam no cofre do profissional e não podem ser copiados para a clínica nem para outro profissional sem consentimento).
- **Opções:** (a) revogação só revoga acesso e nunca apaga o cofre; passagem só consentida com aceite do paciente e do profissional que assume; (b) transferir pacientes junto do profissional; (c) apagar o cofre quando o profissional sai.
- **Recomendação:** (a): sair da clínica só revoga o acesso; o cofre do profissional nunca é apagado nem copiado; a passagem é um fluxo consentido com exportação e aceite do paciente e do profissional que assume, ou orientação ao paciente para escolher outro profissional.
- **Consequência da escolha:** o paciente nunca perde o vínculo nem o dado de forma silenciosa; `consentimento-e-lgpd` registra a passagem; `clinica` não ganha leitura de cofre.
- **Módulos/changes impactados:** `clinica`, `consentimento-e-lgpd`, `prontuario`, `pacientes-e-vinculo`.

### DP-142 — Campos financeiros visíveis à recepção

- **Momento:** Onda 9 (`clinica`), com `financeiro-do-consultorio` (Onda 8).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 6 (a arquitetura diz que a recepção tem apenas leitura operacional de pagamentos sem dado clínico, via projeção operacional de FC11 de `financeiro-do-consultorio`, mas falta fechar se ela vê valor em aberto, recibos ou apenas o estado pago/em aberto).
- **Opções:** (a) só estado operacional em somente leitura e valor necessário ao agendamento, sem recibo, histórico financeiro, despesa, relatório ou repasse; (b) ver todos os valores e recibos; (c) não ver nada de financeiro.
- **Recomendação:** (a): a recepção vê apenas o estado operacional (pago ou em aberto) e o valor necessário ao agendamento, em somente leitura; não vê recibo, histórico financeiro, despesa, relatório nem repasse; o mínimo é confirmado com o Lucas.
- **Consequência da escolha:** a projeção de `financeiro-do-consultorio` expõe só esses campos; o teste de payload da recepção recusa recibo e despesa; a recepção nunca altera pagamento.
- **Módulos/changes impactados:** `clinica`, `financeiro-do-consultorio`, `contas-e-acesso`.

### DP-143 — Fonte de validação do CNPJ da clínica

- **Momento:** Onda 9 (`clinica`).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 7 (se o CNPJ da clínica é validado por consulta pública, por documento enviado ou apenas por dígito verificador).
- **Opções:** (a) validar formato e registrar situação de conferência, sem bloquear por indisponibilidade de site externo; (b) exigir consulta pública em tempo real; (c) exigir documento enviado.
- **Recomendação:** (a): validar formato e dígito verificador na entrada e registrar a situação de conferência (pendente, conferido por documento ou por consulta) sem bloquear a operação por indisponibilidade externa.
- **Consequência da escolha:** a clínica pode operar com CNPJ pendente de conferência; `administracao-interna` acompanha a conferência; nenhuma chamada externa bloqueia o cadastro.
- **Módulos/changes impactados:** `clinica`, `administracao-interna`, `fundacao` (integração externa).

### DP-144 — Regras de reserva de sala e limpeza

- **Momento:** Onda 9 (`clinica`).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 8 (regras de intervalo de limpeza, cancelamento, recorrência e quem pode reservar ou alterar salas).
- **Opções:** (a) responsável e recepção reservam e alteram; profissional vê a ocupação e solicita reserva; limpeza e antecedência configuráveis e sempre checadas no conflito; (b) todos reservam livremente; (c) só o responsável reserva.
- **Recomendação:** (a): responsável e recepção reservam e alteram salas; o profissional vê a ocupação e solicita reserva; intervalo de limpeza, antecedência e política de cancelamento são configuráveis e entram no cálculo de conflito.
- **Consequência da escolha:** a tela `Reservar sala` valida conflito com limpeza inclusa; a ocupação por hora e profissional vira o dado do repasse (DP-145); nenhuma reserva dupla passa.
- **Módulos/changes impactados:** `clinica`, `agenda-e-sessao`.

### DP-145 — Repasse: momento, encargos e estorno

- **Momento:** Onda 9 (`clinica`), com `financeiro-do-consultorio` (Onda 8).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 9 (se o repasse é calculado na hora do recebimento ou no fechamento do período, se a taxa do Asaas entra antes ou depois da divisão e como tratar estorno ou pagamento recebido depois de atraso).
- **Opções:** (a) calcular sobre o valor efetivamente recebido, mostrar a taxa com transparência, registrar ajuste em vez de reescrever repasse pago e fechar por período definido pelo responsável; (b) dividir sobre o valor bruto; (c) repasse manual sem cálculo.
- **Recomendação:** (a): o repasse incide sobre o valor efetivamente recebido, com a taxa do gateway mostrada em separado; o fechamento é por período definido pelo responsável; estorno ou recebimento tardio gera ajuste auditado no período seguinte, nunca reescreve repasse já pago; a regra é por porcentagem ou por hora de sala, como já descrito no módulo.
- **Consequência da escolha:** `clinica` separa cálculo de repasse pago e pendente; a trilha registra ajustes; a clínica nunca repassa dinheiro que não recebeu.
- **Módulos/changes impactados:** `clinica`, `financeiro-do-consultorio`, `administracao-interna`.

### DP-146 — Despesas da clínica e permissão de lançamento

- **Momento:** Onda 9 (`clinica`), com `financeiro-do-consultorio` (Onda 8).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 10 (quem lança despesa da clínica e quais categorias entram no repasse ou no livro-caixa).
- **Opções:** (a) só responsável e recepção autorizada lançam despesa operacional da clínica, com categoria e trilha; despesa do profissional continua no financeiro do consultório; (b) qualquer profissional lança; (c) clínica não lança despesa.
- **Recomendação:** (a): responsável e recepção autorizada lançam despesa operacional da clínica, com categoria e trilha; despesa do profissional continua em `financeiro-do-consultorio`; o repasse é calculado só sobre o recebido, e a despesa da clínica aparece separada no financeiro da clínica.
- **Consequência da escolha:** as duas camadas financeiras não misturam; a despesa da clínica não reduz o repasse do profissional por engano; a categoria entra no livro-caixa.
- **Módulos/changes impactados:** `clinica`, `financeiro-do-consultorio`.

### DP-147 — Relatórios e exportações da clínica

- **Momento:** Onda 9 (`clinica`).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 11 (quem pode baixar cada relatório, por quanto tempo a planilha gerada fica disponível e como tratar pedido de exclusão de dados operacionais com obrigação legal de guarda).
- **Opções:** (a) responsável baixa todos os relatórios da clínica, recepção só os operacionais necessários à agenda e às salas, arquivos com prazo curto e expurgo após os prazos legais; (b) todos baixam tudo; (c) só o responsável baixa.
- **Recomendação:** (a): o responsável baixa todos os relatórios da clínica; a recepção baixa só os operacionais; a planilha gerada fica disponível por prazo curto e é expurgada depois; pedido de exclusão de dado operacional respeita a obrigação legal de guarda, como em DP-22.
- **Consequência da escolha:** a exportação da clínica não vaza dado individual de profissional nem de paciente; o arquivo temporário tem prazo e trilha; o pedido LGPD de dado operacional tem resposta clara.
- **Módulos/changes impactados:** `clinica`, `consentimento-e-lgpd`, `administracao-interna`.

### DP-148 — Fila de espera da clínica entre profissionais

- **Momento:** Onda 9 (`clinica`), com `mensagens` (Onda 3).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 12 (prioridade entre profissionais, prazo da oferta de horário e o que acontece se a pessoa recusar ou não responder).
- **Opções:** (a) oferta com prazo curto via `mensagens`, registro da recusa e retorno à fila com o motivo, sem expor motivo clínico; (b) primeiro que responder leva; (c) sem fila da clínica.
- **Recomendação:** (a): a oferta tem prazo curto e sai pelo canal de `mensagens`; recusa ou silêncio registram o motivo e devolvem a pessoa à fila, sem expor motivo clínico; a prioridade entre profissionais é configurável pelo responsável.
- **Consequência da escolha:** a recepção opera a fila sem dado clínico; o paciente não fica preso a uma oferta esquecida; o histórico de ofertas fica registrado.
- **Módulos/changes impactados:** `clinica`, `mensagens`, `pacientes-e-vinculo`.

### DP-149 — Coluna procura na Fila de espera da clínica

- **Momento:** Onda 9 (`clinica`), com ajuste de protótipo.
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 13. O protótipo `docs/prototipo/telas/clinica-pacientes-espera.html` exibiu "Ansiedade" na coluna "procura", o que é queixa clínica e não pode ser mostrado à recepção nem ao gestor.
- **Opções:** (a) exibir apenas categoria operacional não clínica (modalidade, turno ou faixa etária), manter a queixa clínica restrita ao cofre do profissional e recusar no teste de payload qualquer queixa livre ou diagnóstico; (b) exibir apenas categoria operacional não clínica derivada do cadastro (modalidade, turno ou faixa etária), com campo livre desabilitado na fila da clínica; (c) exibir apenas categoria operacional não clínica (modalidade, turno ou faixa etária) e manter a coluna "procura" como rótulo neutro, sem qualquer texto livre ou diagnóstico.
- **Recomendação:** (a): a coluna "procura" passa a mostrar categoria operacional não clínica (modalidade, turno ou faixa etária), e o teste de payload da recepção recusa qualquer queixa livre ou diagnóstico; corrigir o protótipo.
- **Consequência da escolha:** a fila da clínica continua útil sem violar o sigilo; o teste de payload protege a rota; a divergência com o protótipo fica resolvida.
- **Módulos/changes impactados:** `clinica`, `pacientes-e-vinculo`, `contas-e-acesso`.

### DP-150 — Bloqueio da clínica por plano

- **Momento:** Onda 9 (`clinica`), com `assinatura-da-plataforma` (Onda 3).
- **Contexto:** [./modulos/clinica.md](./modulos/clinica.md) §9 item 15 (se o bloqueio do plano Clínica atinge a recepção e a agenda ou apenas as telas de equipe, financeiro e repasses, e como a clínica continua exportando dados).
- **Opções:** (a) bloquear apenas as funcionalidades do plano, manter leitura e exportação e nunca apagar nem ocultar dado clínico dos profissionais; (b) bloquear a clínica inteira; (c) não bloquear nada.
- **Recomendação:** (a): o bloqueio do plano Clínica atinge só as funcionalidades do plano (equipe acima do limite, financeiro consolidado, repasses e relatórios); a agenda e a recepção no limite contratado continuam operando; leitura e exportação permanecem e nenhum dado clínico é apagado ou ocultado, em linha com DP-13.
- **Consequência da escolha:** o bloqueio nunca interrompe o cuidado do paciente; a clínica pode regularizar e exportar; o teste de plano cobre cada tela bloqueada e liberada.
- **Módulos/changes impactados:** `clinica`, `assinatura-da-plataforma`, `consentimento-e-lgpd`.

### Bloco 14 — Administração interna e site público

### DP-151 — Reprocessamento de transcrição e crédito

- **Momento:** Onda 10 (`administracao-interna`), com `ia-e-creditos` (Onda 6).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 2 (se a nova tentativa de transcrição que falhou por culpa do provedor é cortesia ou debita crédito do psicólogo).
- **Opções:** (a) falha técnica do provedor não debita; áudio inválido ou uso indevido seguem a regra do módulo dono, com o custo mostrado antes de confirmar; (b) todo reprocessamento debita; (c) todo reprocessamento é cortesia.
- **Recomendação:** (a): falha técnica do provedor não debita crédito e o reprocessamento é cortesia registrada; áudio inválido ou uso indevido seguem a regra de `ia-e-creditos`, com o custo mostrado antes de confirmar; o livro de créditos registra o motivo do reprocessamento.
- **Consequência da escolha:** `administracao-interna` precisa de ação de reprocessar com motivo; `ia-e-creditos` precisa do tipo de débito e de cortesia; o psicólogo não paga duas vezes pela mesma falha.
- **Módulos/changes impactados:** `administracao-interna`, `ia-e-creditos`.

### DP-152 — Efeito da suspensão de conta sobre pacientes e dados

- **Momento:** Onda 10 (`administracao-interna`), com `contas-e-acesso` (Onda 2) e `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 4 (se suspender uma conta interrompe envios de mensagens e lembretes aos pacientes, mantém exportação e se o psicólogo pode baixar dados durante a suspensão).
- **Opções:** (a) bloquear nova entrada e novos envios, preservar dados e permitir exportação pelo próprio titular conforme a LGPD; (b) bloquear tudo inclusive exportação; (c) não suspender envios.
- **Recomendação:** (a): a suspensão bloqueia nova entrada e novos envios de mensagens e lembretes aos pacientes; os dados clínicos são preservados e o titular pode exportar; a distinção entre suspensão (fraude, abuso ou encerramento definitivo) e inadimplência fica clara, como em DP-13.
- **Consequência da escolha:** pacientes não ficam recebendo mensagens de conta suspensa; o psicólogo nunca fica sem os próprios dados; a trilha registra a suspensão e a exportação.
- **Módulos/changes impactados:** `administracao-interna`, `contas-e-acesso`, `consentimento-e-lgpd`, `mensagens`.

### DP-153 — Aviso à conta em falhas: canal e conteúdo

- **Momento:** Onda 10 (`administracao-interna`), com `mensagens` (Onda 3).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 5 (se o aviso sai por e-mail, notificação do app ou ambos e se o texto pode citar o tipo de falha sem conteúdo clínico).
- **Opções:** (a) e-mail ou notificação operacional com o tipo de falha, sem qualquer dado do paciente; (b) e-mail e notificação operacional com o tipo de falha e a ação sugerida, sem qualquer dado do paciente; (c) e-mail ou notificação operacional apenas com o tipo de falha, apontando a tela de falhas sem citar paciente nem dado clínico.
- **Recomendação:** (a): o aviso usa e-mail ou notificação operacional do app, com o tipo de falha (por exemplo, transcrição não concluída), a ação sugerida e o caminho para a tela de falhas, sem qualquer dado do paciente.
- **Consequência da escolha:** o psicólogo é avisado sem expor paciente; o texto é neutro e testável; `mensagens` entrega sem conteúdo clínico.
- **Módulos/changes impactados:** `administracao-interna`, `mensagens`.

### DP-154 — Prazo e prorrogação de pedidos LGPD

- **Momento:** Onda 10 (`administracao-interna`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 item 7 (o prazo legal de 15 dias é referência; decidir se a administração interna pode registrar prorrogação e como o titular acompanha o estado).
- **Opções:** (a) mostrar recebimento e prazo na tela, registrar qualquer extensão com motivo e notificar o titular pelo canal de `consentimento-e-lgpd`; (b) sem registro de prorrogação; (c) prorrogação livre.
- **Recomendação:** (a): a tela `Pedidos de dados` mostra data de recebimento, prazo e estado; a prorrogação é registrada com motivo e limite, e o titular é notificado pelo canal oficial de DP-18 a cada mudança de estado.
- **Consequência da escolha:** o titular acompanha o próprio pedido; o prazo fica visível e auditável; a execução começa em `consentimento-e-lgpd` e a administração acompanha sem conteúdo clínico.
- **Módulos/changes impactados:** `administracao-interna`, `consentimento-e-lgpd`.

### DP-155 — Texto público sobre IA, áudio e 100% no Brasil

- **Momento:** Onda 6 (`site-publico`), com `ia-e-creditos`, `consentimento-e-lgpd` e `fundacao` (contrato neutro de conteúdo).
- **Contexto:** [./modulos/site-publico.md](./modulos/site-publico.md) §9 itens 6 e 10. O protótipo de `Segurança e privacidade` e de `Política de privacidade` diz que o áudio é apagado quando a evolução é assinada, enquanto `ia-e-creditos` e [../DECISOES.md](../DECISOES.md) definem o áudio apagado depois de transcrever; o texto sobre IA e 100% no Brasil precisa sair coerente com [../DECISOES.md](../DECISOES.md) (100% no Brasil não será oferecido, transcrição no Groq com consentimento).
- **Opções:** (a) alinhar ao contrato neutro: áudio apagado após transcrever, IA sem 100% no Brasil e sem promessa de residência total; (b) alinhar ao contrato neutro e concentrar a redação de áudio, IA e residência em um único texto versionado de `fundacao`, lido por Segurança e privacidade, Política de privacidade e Termos de uso; (c) alinhar ao contrato neutro e detalhar o fluxo de transcrição no Groq com consentimento na Política de privacidade, mantendo o resumo na página Segurança e privacidade.
- **Recomendação:** (a): o texto de `Segurança e privacidade`, `Política de privacidade` e `Termos de uso` lê o contrato neutro de conteúdo de `fundacao` e diz que o áudio é apagado depois de transcrever, que a transcrição vai para o Groq com consentimento e que não há promessa de processamento 100% no Brasil; confirmar com `ia-e-creditos` e `consentimento-e-lgpd` antes de publicar a versão final.
- **Consequência da escolha:** o site nunca contradiz a decisão do produto nem a prática do módulo; o texto fica versionado no contrato neutro; a correção do protótipo entra quando a tela for implementada.
- **Módulos/changes impactados:** `site-publico`, `ia-e-creditos`, `consentimento-e-lgpd`, `fundacao` (contrato neutro).

### DP-156 — Métrica e cookies do site

- **Momento:** Onda 6 (`site-publico`), com `consentimento-e-lgpd` (Onda 5).
- **Contexto:** [./modulos/site-publico.md](./modulos/site-publico.md) §9 item 9 (decidir se o site usa alguma métrica ou cookie de audiência, como isso é informado na Política de privacidade e como evitar qualquer dado clínico ou de paciente em log).
- **Opções:** (a) métrica sem cookie de rastreio de saúde, com aviso na Política de privacidade e exclusão de dado clínico em log; (b) métrica completa com cookies de terceiros; (c) sem métrica nem cookie.
- **Recomendação:** (a): usar métrica de audiência própria ou sem cookie de terceiros, sem qualquer dado clínico ou de paciente, informada na Política de privacidade e com anonimização de IP nos logs; o site nunca carrega script de terceiro que leia dado de saúde.
- **Consequência da escolha:** o site coleta o mínimo para medir conversão; a Política de privacidade reflete o que existe de fato; o teste de privacidade do site recusa script de terceiro com dado clínico.
- **Módulos/changes impactados:** `site-publico`, `consentimento-e-lgpd`.

## 4. Matriz de rastreabilidade de origem

A matriz parte de cada documento de origem e chega a um ou mais `DP-XX`. Nenhum item de origem fica sem destino e todo `DP-XX` tem pelo menos uma origem. Itens repetidos em mais de um documento foram consolidados no mesmo `DP-XX` e aparecem em todas as linhas de origem correspondentes.

### 4.1 PEDIDO.md (3 itens)

| Item em [./PEDIDO.md](./PEDIDO.md) | Seção de origem | DP-XX |
| :--- | :--- | :--- |
| Nome do produto | Já se sabe que falta decidir | DP-01 |
| Preço do plano Clínica e tamanho do plano grátis | Já se sabe que falta decidir | DP-02, DP-03 |
| Advogado para os termos e a política de privacidade | Já se sabe que falta decidir | DP-04 |

### 4.2 MODULOS.md (7 itens de negócio da seção 8 item 7, decompostos)

| Item em [./MODULOS.md](./MODULOS.md) | Seção de origem | DP-XX |
| :--- | :--- | :--- |
| MOD-1 Nome do produto e símbolo provisório | §8 item 7 | DP-01 |
| MOD-2 Preço do plano Clínica | §8 item 7; §6 item 18 | DP-02 |
| MOD-3 Preço e regras comerciais do plano de topo do psicólogo | §8 item 7 | DP-05 |
| MOD-4 Tamanho do plano grátis | §8 item 7; §6 item 18 | DP-03 |
| MOD-5 Revisão de advogado para termos e política de privacidade | §8 item 7 | DP-04 |
| MOD-6 Modelo de assinatura dos documentos do psicólogo (eletrônica simples x ICP-Brasil) | §8 item 7; §6 item 19 | DP-48 |
| MOD-7 Validade dos créditos na compra | §8 item 7 | DP-07 |

Os itens 1 a 6 e 8 da seção 8 de [./MODULOS.md](./MODULOS.md) são portão de aprovação do mapa, não pendências de decisão, e estão registrados na seção 1.5.

### 4.3 ARQUITETURA.md §9 (6 linhas)

| Linha em [./ARQUITETURA.md](./ARQUITETURA.md) §9 | DP-XX |
| :--- | :--- |
| 1 Nome do produto e símbolo definitivo | DP-01 |
| 2 Preço do plano Clínica, regras comerciais do plano de topo e validade dos créditos na compra | DP-02, DP-05, DP-07 |
| 3 Modelo de assinatura dos documentos do psicólogo | DP-48 |
| 4 Provedor e operação do servidor de embeddings em São Paulo | DP-106 |
| 5 Procedimento de ativação do terceiro cofre do psiquiatra | DP-123 |
| 6 Autorização e agenda da execução E2E no CI | DP-47 |

### 4.4 Fundação — [./modulos/fundacao.md](./modulos/fundacao.md) §9 (7 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Nome do produto e símbolo | DP-01 |
| 2 | Provedor de observabilidade e região | DP-43 |
| 3 | Retenção de backups e da trilha de auditoria | DP-33 |
| 4 | Ferramenta e limites da captura de tela | DP-44 |
| 5 | Limites de upload do storage | DP-45 |
| 6 | Gestão de chaves de criptografia | DP-42 |
| 7 | Escopo exato do CI automático | DP-46 |

### 4.5 Contas e acesso — [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 (8 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Recuperação de senha e de segundo fator | DP-34 |
| 2 | Validade do link mágico do paciente | DP-35 |
| 3 | Limite de tentativas e bloqueio | DP-36 |
| 4 | Biometria no PWA e no app nativo | DP-37 |
| 5 | Múltiplos papéis na mesma conta | DP-38 |
| 6 | CRP pendente | DP-39 |
| 7 | Duração máxima absoluta da sessão | DP-40 |
| 8 | Retenção de dados de conta após exclusão | DP-23 |

### 4.6 Mensagens — [./modulos/mensagens.md](./modulos/mensagens.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Provedor de e-mail e serviço de push | DP-68 |
| 2 | Aprovação e manutenção dos modelos de utilidade do WhatsApp | DP-69 |
| 3 | Prazo das mensagens e janela de envio | DP-70 |
| 4 | Limite de tentativas, intervalo e teto de custo | DP-70 |
| 5 | Granularidade do opt-in e do pedido de não receber | DP-71 |
| 6 | Mensagem em grupo em `Quem parou de vir` | DP-72 |
| 7 | Retenção da caixa de saída, tentativas e opt-in | DP-28 |
| 8 | Fallback quando o paciente não tem app instalado nem e-mail | DP-73 |
| 9 | Resposta do paciente no número oficial | DP-74 |
| 10 | Observabilidade e alertas de falha | DP-43 |

### 4.7 Assinatura da plataforma — [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Preço do plano Clínica | DP-02 |
| 2 | Tamanho do plano grátis | DP-03 |
| 3 | Preço e regras comerciais do plano de topo | DP-05 |
| 4 | Carência e efeito da inadimplência | DP-13 |
| 5 | Janela de exportação após o cancelamento | DP-14 |
| 6 | Nomes exibidos dos planos | DP-06 |
| 7 | Boleto na assinatura da plataforma | DP-11 |
| 8 | Roteamento da "Conta para receber" dos psicólogos no Asaas | DP-12 |
| 9 | Validade dos créditos na compra e estorno de pacote | DP-07 |
| 10 | Cobrança do plano Clínica por clínica ou por profissional | DP-02 |

### 4.8 Pacientes e vínculo — [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 (6 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Limite do plano grátis em 3 pacientes e volta de plano pago para o grátis | DP-03 |
| 2 | CPF de quem paga obrigatório no cadastro ou só na cobrança | DP-84 |
| 3 | Consentimento para paciente menor ou sob responsável legal | DP-21 |
| 4 | Acesso do paciente ao próprio histórico depois de encerrado | DP-90 |
| 5 | Formatos e tamanho máximo da importação de pacientes | DP-91 |
| 6 | Política de retenção do cadastro após o fim da guarda legal | DP-23 |

### 4.9 Consentimento e LGPD — [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 (9 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Encarregado de dados (DPO) e canal oficial do titular | DP-18 |
| 2 | Pedido de exclusão que colide com a guarda legal | DP-22 |
| 3 | Prazo comercial de disponibilidade do arquivo após o cancelamento | DP-14 |
| 4 | Granularidade final do consentimento | DP-19 |
| 5 | Consentimento de paciente menor ou sob responsabilidade legal | DP-21 |
| 6 | Trilha registra cada leitura sensível ou agrega por sessão | DP-33 |
| 7 | Acesso do assistente conectado em `Quem viu meus dados` | DP-111 |
| 8 | Política de privacidade e textos de consentimento só depois da revisão de advogado | DP-04 |
| 9 | Regra de eliminação ou anonimização ao fim da guarda legal | DP-23 |

### 4.10 Ficha, contrato e documentos — [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 (8 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Transcrição da resposta por voz da ficha sem depender de `ia-e-creditos` | DP-54 |
| 2 | Evidência mínima da assinatura eletrônica simples | DP-48 |
| 3 | Classificação da ficha e da anamnese como prontuário formal de 20 anos | DP-49 |
| 4 | Campos obrigatórios e texto-base de cada documento psicológico | DP-51 |
| 5 | Como impedir sintomas na declaração | DP-52 |
| 6 | Limites de tamanho, formatos e quantidade de arquivos por paciente | DP-45 |
| 7 | Paciente pode apagar ou substituir respostas da ficha | DP-53 |
| 8 | Revisão de advogado dos contratos, termos e textos de consentimento | DP-04 |

### 4.11 Crise e segurança — [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 (11 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Gatilhos e limiares padrão | DP-60 |
| 2 | Horário comercial padrão dos avisos | DP-61 |
| 3 | Quem edita o plano | DP-62 |
| 4 | Revisão do plano | DP-62 |
| 5 | Conteúdo do aviso e do resumo | DP-63 |
| 6 | Prazo de guarda dos eventos de risco e das aberturas | DP-24 |
| 7 | Recepção e clínica | DP-64 |
| 8 | Registro da ligação | DP-65 |
| 9 | Canais e reenvio do aviso | DP-66 |
| 10 | Texto legal e revisão de advogado | DP-04 |
| 11 | Plano e assistente do paciente | DP-67 |

### 4.12 IA e créditos — [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 (12 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Modelo escolhido no catálogo da AWS Bedrock em São Paulo | DP-105 |
| 2 | Redação e registro do consentimento de transferência internacional (Groq) | DP-20 |
| 3 | Áudio curto do registro de pensamentos consome crédito | DP-09 |
| 4 | Resumo do briefing, pergunta ao histórico e sugestão de pauta consomem créditos | DP-09 |
| 5 | Validade de cada pacote de créditos na compra | DP-07 |
| 6 | Limite máximo da recarga automática | DP-08 |
| 7 | Créditos já comprados em reembolso, cancelamento ou suspensão | DP-07 |
| 8 | Limite de duração e tamanho do áudio; sessão acima de 60 minutos | DP-10 |
| 9 | Retenção do texto transcrito e do rascunho descartado | DP-25 |
| 10 | Modelo aberto de embeddings e procedimento de reindexação | DP-106 |
| 11 | Administração interna pode ajustar créditos discricionariamente | DP-107 |
| 12 | Conferência automática avisa ou bloqueia a assinatura | DP-50 |

### 4.13 Site público — [./modulos/site-publico.md](./modulos/site-publico.md) §9 (11 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Nome do produto e símbolo definitivo | DP-01 |
| 2 | Revisão de advogado para Termos de uso e Política de privacidade | DP-04 |
| 3 | Encarregado de dados (DPO) e canal oficial do titular | DP-18 |
| 4 | Preço do plano Clínica, regras do plano de topo e validade dos créditos | DP-02, DP-05, DP-07 |
| 5 | Nome público do plano base | DP-06 |
| 6 | Texto do áudio da sessão | DP-155 |
| 7 | Validade dos créditos, desistência e cancelamento nos termos | DP-07 |
| 8 | Conteúdo e canais do rodapé | DP-18 |
| 9 | Métrica e cookies do site | DP-156 |
| 10 | Texto sobre IA e sobre "100% no Brasil" | DP-155 |
| 11 | Contratação do advogado e registro da aprovação | DP-04 |

### 4.14 Registros do paciente — [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Prazo de guarda do diário e do áudio original | DP-24 |
| 2 | Áudio original no painel do psicólogo | DP-24 |
| 3 | Limiares dos gatilhos que saem do diário | DP-60 |
| 4 | Crédito pelo registro de pensamentos falado | DP-09 |
| 5 | Armazenamento offline | DP-92 |
| 6 | Quem desliga protocolo já iniciado | DP-93 |
| 7 | Menor de idade | DP-21 |
| 8 | Notificação no iPhone antes das lojas | DP-94 |
| 9 | Itens do cartão DBT | DP-95 |
| 10 | Consultas dos próprios registros para `Meu histórico` | DP-96 |

### 4.15 Tarefas e escalas — [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Biblioteca inicial de tarefas e leituras guiadas | DP-97 |
| 2 | Lista fechada de escalas e licenças | DP-98 |
| 3 | Pontuação e faixas de gravidade | DP-99 |
| 4 | Intervalo de repetição | DP-100 |
| 5 | Transcrição da resposta em áudio | DP-101 |
| 6 | Link de escala e entrada do paciente | DP-102 |
| 7 | Prazo e resposta esperada | DP-103 |
| 8 | Prazo de guarda das respostas e dos áudios | DP-24 |
| 9 | Menor de idade e responsável | DP-21 |
| 10 | Texto do aviso e revisão do CFP | DP-104 |

### 4.16 Agenda e sessão — [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 (9 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Janela de abertura do link e da sala de espera | DP-75 |
| 2 | Provedor de vídeo e conta Google | DP-76 |
| 3 | Duração, intervalo e antecedência padrão | DP-77 |
| 4 | Limite e validade do link público de agendamento | DP-78 |
| 5 | Regra de cobrança da falta e remarcação tardia | DP-79 |
| 6 | Sessão de grupo e casal | DP-80 |
| 7 | Retenção dos registros de agenda, pedidos, faltas e links | DP-26 |
| 8 | Visão da agenda e fuso | DP-81 |
| 9 | Indicador de pagamento na agenda | DP-82 |

### 4.17 Prontuário — [./modulos/prontuario.md](./modulos/prontuario.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Base do prazo de 20 anos e guarda mínima de 5 anos | DP-49 |
| 2 | Evidência mínima da assinatura humana | DP-48 |
| 3 | Conferência automática avisa ou bloqueia | DP-50 |
| 4 | Registro individual por pessoa em sessão de grupo no prontuário | DP-55 |
| 5 | Retenção do rascunho descartado e das versões intermediárias | DP-25 |
| 6 | Como o paciente lê o próprio prontuário formal e aviso de adendo | DP-56 |
| 7 | Exportação separada do registro documental privado | DP-57 |
| 8 | Campos obrigatórios e texto-base dos modelos de evolução; ditado em dispositivo compartilhado | DP-51, DP-58 |
| 9 | Acesso do responsável legal ao prontuário de menor | DP-21 |
| 10 | Bloqueio do uso de IA por consentimento recusado ou revogado | DP-59 |

### 4.18 Financeiro do consultório — [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 (13 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Retenção fiscal dos lançamentos e comprovantes | DP-32 |
| 2 | Regras padrão de atraso, lembrete e multa | DP-83 |
| 3 | Boleto e formas aceitas por paciente | DP-11 |
| 4 | Roteamento da "Conta para receber" de cada psicólogo no Asaas | DP-12 |
| 5 | Estorno de cobrança de paciente e taxa do gateway | DP-15 |
| 6 | Validade e renovação de pacotes de sessões | DP-16 |
| 7 | Quando exigir CPF de pagador e beneficiário | DP-84 |
| 8 | Abrangência da integração de nota fiscal | DP-85 |
| 9 | Cancelamento de lote já importado no Carnê-Leão | DP-86 |
| 10 | Leitura agregada pela clínica e pelo contador | DP-87 |
| 11 | Documentos da funcionalidade 60 no app | DP-88 |
| 12 | Recibo de reembolso médico | DP-89 |
| 13 | Comprovantes e anexos | DP-45 |

### 4.19 Relógio e sono — [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Inclusão e texto da tela sobre variabilidade cardíaca | DP-115 |
| 2 | Prazo de guarda do resumo diário | DP-31 |
| 3 | O que acontece com o dado já gravado quando o plano sai do Plano de topo ou o paciente revoga | DP-116 |
| 4 | Uso de passos e atividade na linha do tempo | DP-117 |
| 5 | Limiares dos padrões descritivos | DP-118 |
| 6 | Dia sem coleta | DP-119 |
| 7 | Acesso ao Apple Health pelo PWA | DP-120 |
| 8 | Operação e contrato do Open Wearables | DP-121 |
| 9 | Consentimento no relatório ao psiquiatra | DP-122 |
| 10 | Retenção do histórico de autorização e revogação | DP-31 |

### 4.20 Assistente do paciente — [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 (10 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Um ou dois assistentes ligados ao mesmo tempo | DP-108 |
| 2 | O que entra em "orientações recebidas" | DP-109 |
| 3 | Plano de segurança completo ou só números e contatos | DP-67 |
| 4 | O que o psicólogo vê sobre o assistente | DP-110 |
| 5 | Granularidade de `Ver o que ele já consultou` | DP-111 |
| 6 | Protocolo de conexão de cada provedor | DP-112 |
| 7 | Limiar do botão de interesse | DP-113 |
| 8 | Paciente menor de idade | DP-21 |
| 9 | Próxima sessão: só data e horário ou também o link da chamada | DP-114 |
| 10 | Aparecimento do assistente em `Quem viu meus dados` | DP-111 |

### 4.21 Briefing e histórico — [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 (11 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Recorte do briefing | DP-124 |
| 2 | Fontes do briefing e da linha do tempo | DP-125 |
| 3 | Número de trechos literais e critério de escolha | DP-126 |
| 4 | Limiares dos padrões descritivos e ajuste pelo psicólogo | DP-118 |
| 5 | Opt-in explícito do registro documental privado nas perguntas | DP-127 |
| 6 | O que `Meu histórico` mostra | DP-56 |
| 7 | Resumo do briefing, pergunta e pauta consomem créditos | DP-09 |
| 8 | Prazo de retenção das perguntas, respostas, briefings descartados e padrões | DP-29 |
| 9 | Visibilidade da pauta compartilhada e aviso de leitura | DP-128 |
| 10 | Formato da imagem exportada da linha do tempo | DP-129 |
| 11 | Responsável legal na pauta e no `Meu histórico` | DP-21 |

### 4.22 Relatório para o psiquiatra — [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 (12 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Opções do prazo do link | DP-130 |
| 2 | Frases dos áudios no relatório | DP-131 |
| 3 | Opções de período do relatório | DP-132 |
| 4 | Regra de senha e limite de tentativas | DP-36 |
| 5 | Revogação e gestão de links ativos | DP-133 |
| 6 | Conteúdo exato de `O que mudou` e dos sinais acompanhados | DP-134 |
| 7 | Identificação exibida no relatório | DP-135 |
| 8 | Retenção de links, hash de senha e registro de abertura | DP-27 |
| 9 | Uso de IA na descrição do relatório | DP-136 |
| 10 | Formato de saída e impressão | DP-137 |
| 11 | Nome do paciente antes da senha no protótipo | DP-138 |
| 12 | Nome ou rótulo do destinatário no link | DP-139 |

### 4.23 Clínica — [./modulos/clinica.md](./modulos/clinica.md) §9 (15 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Preço do plano Clínica | DP-02 |
| 2 | Limites do plano Clínica | DP-140 |
| 3 | Tamanho do plano grátis do profissional | DP-03 |
| 4 | Custódia e passagem de pacientes quando um profissional sai da clínica | DP-141 |
| 5 | Quem pode ser responsável e acúmulo de papéis | DP-38 |
| 6 | Campos financeiros operacionais visíveis à recepção | DP-142 |
| 7 | Fonte de validação do CNPJ | DP-143 |
| 8 | Regras de reserva de sala e limpeza | DP-144 |
| 9 | Repasse: momento, encargos e estorno | DP-145 |
| 10 | Despesas da clínica e permissão de lançamento | DP-146 |
| 11 | Relatórios e exportações | DP-147 |
| 12 | Fila de espera da clínica entre profissionais | DP-148 |
| 13 | Coluna "procura" na Fila de espera (divergência do protótipo) | DP-149 |
| 14 | Clínica híbrida com psiquiatra no futuro | DP-123 |
| 15 | Bloqueio da clínica por plano | DP-150 |

### 4.24 Administração interna — [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 (8 itens)

| # | Pendência na seção 9 | DP-XX |
| :--- | :--- | :--- |
| 1 | Separação de papéis internos | DP-41 |
| 2 | Reprocessamento de transcrição e crédito | DP-151 |
| 3 | Política de estorno | DP-17 |
| 4 | Efeito da suspensão sobre pacientes | DP-152 |
| 5 | Gatilho de "Avisar a conta" em falhas | DP-153 |
| 6 | Retenção de metadados de falhas e de pedidos de dados | DP-30 |
| 7 | Prazo e prorrogação de pedidos LGPD | DP-154 |
| 8 | Limite de ajuste manual de créditos | DP-107 |

### 4.25 Conferência de cobertura

| Documento de origem | Itens de origem | Itens mapeados | Destinos únicos |
| :--- | :--- | :--- | :--- |
| [./PEDIDO.md](./PEDIDO.md) | 3 | 3 | DP-01 a DP-04 |
| [./MODULOS.md](./MODULOS.md) §8 item 7 | 7 | 7 | DP-01, DP-02, DP-03, DP-04, DP-05, DP-07, DP-48 |
| [./ARQUITETURA.md](./ARQUITETURA.md) §9 | 6 | 6 | DP-01, DP-02, DP-05, DP-07, DP-47, DP-48, DP-106, DP-123 |
| [./modulos/fundacao.md](./modulos/fundacao.md) §9 | 7 | 7 | DP-01, DP-33, DP-42, DP-43, DP-44, DP-45, DP-46 |
| [./modulos/contas-e-acesso.md](./modulos/contas-e-acesso.md) §9 | 8 | 8 | DP-23, DP-34 a DP-40 |
| [./modulos/mensagens.md](./modulos/mensagens.md) §9 | 10 | 10 | DP-28, DP-43, DP-68 a DP-74 |
| [./modulos/assinatura-da-plataforma.md](./modulos/assinatura-da-plataforma.md) §9 | 10 | 10 | DP-02, DP-03, DP-05, DP-06, DP-07, DP-11, DP-12, DP-13, DP-14 |
| [./modulos/pacientes-e-vinculo.md](./modulos/pacientes-e-vinculo.md) §9 | 6 | 6 | DP-03, DP-21, DP-23, DP-84, DP-90, DP-91 |
| [./modulos/consentimento-e-lgpd.md](./modulos/consentimento-e-lgpd.md) §9 | 9 | 9 | DP-04, DP-14, DP-18, DP-19, DP-21, DP-22, DP-23, DP-33, DP-111 |
| [./modulos/ficha-contrato-e-documentos.md](./modulos/ficha-contrato-e-documentos.md) §9 | 8 | 8 | DP-04, DP-45, DP-48, DP-49, DP-51, DP-52, DP-53, DP-54 |
| [./modulos/crise-e-seguranca.md](./modulos/crise-e-seguranca.md) §9 | 11 | 11 | DP-04, DP-24, DP-60 a DP-67 |
| [./modulos/ia-e-creditos.md](./modulos/ia-e-creditos.md) §9 | 12 | 12 | DP-07, DP-08, DP-09, DP-10, DP-20, DP-25, DP-50, DP-105, DP-106, DP-107 |
| [./modulos/site-publico.md](./modulos/site-publico.md) §9 | 11 | 11 | DP-01, DP-02, DP-04, DP-05, DP-06, DP-07, DP-18, DP-155, DP-156 |
| [./modulos/registros-do-paciente.md](./modulos/registros-do-paciente.md) §9 | 10 | 10 | DP-09, DP-21, DP-24, DP-60, DP-92 a DP-96 |
| [./modulos/tarefas-e-escalas.md](./modulos/tarefas-e-escalas.md) §9 | 10 | 10 | DP-21, DP-24, DP-97 a DP-104 |
| [./modulos/agenda-e-sessao.md](./modulos/agenda-e-sessao.md) §9 | 9 | 9 | DP-26, DP-75 a DP-82 |
| [./modulos/prontuario.md](./modulos/prontuario.md) §9 | 10 | 10 | DP-21, DP-25, DP-48, DP-49, DP-50, DP-51, DP-55, DP-56, DP-57, DP-58, DP-59 |
| [./modulos/financeiro-do-consultorio.md](./modulos/financeiro-do-consultorio.md) §9 | 13 | 13 | DP-11, DP-12, DP-15, DP-16, DP-32, DP-45, DP-83 a DP-89 |
| [./modulos/relogio-e-sono.md](./modulos/relogio-e-sono.md) §9 | 10 | 10 | DP-31, DP-115 a DP-122 |
| [./modulos/assistente-do-paciente.md](./modulos/assistente-do-paciente.md) §9 | 10 | 10 | DP-21, DP-67, DP-108 a DP-114 |
| [./modulos/briefing-e-historico.md](./modulos/briefing-e-historico.md) §9 | 11 | 11 | DP-09, DP-21, DP-29, DP-56, DP-118, DP-124 a DP-129 |
| [./modulos/relatorio-para-psiquiatra.md](./modulos/relatorio-para-psiquiatra.md) §9 | 12 | 12 | DP-27, DP-36, DP-130 a DP-139 |
| [./modulos/clinica.md](./modulos/clinica.md) §9 | 15 | 15 | DP-02, DP-03, DP-38, DP-123, DP-140 a DP-150 |
| [./modulos/administracao-interna.md](./modulos/administracao-interna.md) §9 | 8 | 8 | DP-17, DP-30, DP-41, DP-107, DP-151 a DP-154 |
| **Total** | **226** | **226** | **156 DPs distintos, nenhum órfão** |


