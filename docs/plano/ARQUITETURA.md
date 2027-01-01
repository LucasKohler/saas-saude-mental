# Arquitetura base

Base técnica comum aos 21 módulos de [MODULOS.md](MODULOS.md). Este documento é da Onda 2 do change `plano-modulos`: descreve estrutura do repositório, modelo de dados, permissões por papel e RLS, ambientes, testes, captura de tela, design system em código e decisões técnicas em aberto. Não há código de produto neste change.

Fontes de leitura: [README.md](../../README.md), [DECISOES.md](../DECISOES.md), [MODULOS.md](MODULOS.md), [PEDIDO.md](PEDIDO.md), [design system](../design-system/README.md), [movimento](../design-system/movimento.md), [DESIGN.md](../prototipo/DESIGN.md), [INVENTARIO.md](../prototipo/INVENTARIO.md) e [normas e preços](../pesquisas/04-normas-e-precos.md). Quando [ROADMAP.md](../ROADMAP.md) divergir de `DECISOES.md` ou do inventário, prevalecem os dois últimos, como já resolvido em `MODULOS.md`.

Regras que valem para todo o documento:

- Sem marcos de calendário e sem estimativa de prazo. A ordem de construção é a das ondas de `MODULOS.md`.
- Nenhuma troca de stack ou de fornecedor de `README.md` e `DECISOES.md`. Dúvida ou problema vira decisão para o Lucas, nunca mudança silenciosa.
- Nenhum módulo é cortado por MVP; os 21 slugs canônicos são a única forma de citar módulos.
- A área própria do psiquiatra fica fora de escopo. O desenho reserva estruturalmente o terceiro cofre sem criá-lo.
- A opção "100% processado no Brasil" não é oferecida e não pode ser prometida em tela ou texto público.
- Nenhum conector de casos do psicólogo com Claude ou ChatGPT; a conexão com assistente é só do lado do paciente, restrita, em `assistente-do-paciente`.

## 1. Pilares técnicos

Os sete pilares que a `fundacao` entrega e que todos os módulos herdam:

1. **Estrutura do repositório** alinhada à stack decidida, aos 21 módulos e ao contrato central de slots e ganchos.
2. **Modelo de dados** com isolamento por cofre, duas camadas separadas do psicólogo e terceiro cofre reservado.
3. **Permissões por papel e RLS** no banco, com negação por padrão e testes reais de cada papel.
4. **Ambientes** local, homologação e produção com a mesma migração e credenciais separadas.
5. **Estratégia de testes** com unitários e integração no CI normal e suíte E2E local, fora do CI automático.
6. **Captura de tela** para gate visual das telas alteradas.
7. **Design system em código** com as regras verde e azul de `docs/design-system`, incluindo o movimento.

As decisões técnicas ainda abertas estão na seção 9.

## 2. Estrutura do repositório

Repositório único, com npm workspaces na raiz e `npm test` como validador único quando a `fundacao` criar o `package.json`. A raiz guarda `docs/`, `.github/`, `opencode.jsonc` e o próprio `AGENTS.md`; nenhum código de produto existe ainda.

```text
.
├── apps/
│   ├── painel/            # Next.js: psicólogo, clínica, administração interna, site público e abertura do relatório ao psiquiatra
│   └── app/               # Expo (React Native): PWA e, depois, lojas; telas do paciente e coleta de saúde
├── packages/
│   ├── design-system/     # tokens, componentes, tipografia, estados e molas compartilhados
│   ├── registro-central/  # contrato tipado de slots de telas compostas e ganchos de eventos (neutro, sem domínio)
│   └── contratos/         # tipos e contratos públicos entre módulos e com o servidor
├── supabase/
│   ├── migrations/        # esquema e políticas RLS versionados
│   ├── functions/         # bordas do servidor: webhooks, integrações e trabalhos assíncronos
│   └── storage/           # regras de bucket privado, criptografia e cópia guardada
├── tests/
│   ├── unit/              # regras puras
│   ├── integracao/        # banco e HTTP reais, RLS real
│   └── e2e/               # suíte E2E implementada, execução local liberada e fora do CI automático
├── docs/
├── .github/workflows/
└── AGENTS.md
```

### 2.1 Onde cada módulo vive

Cada módulo é identificado pelo seu slug canônico em qualquer pasta, tipo ou rota. Nenhum módulo importa o interior de outro: a conversa entre módulos acontece pelo contrato público em `packages/contratos`, pelo registro central de slots ou por evento de domínio. O dono da casca é o módulo citado primeiro em `MODULOS.md`.

- `apps/painel` expõe as telas de psicólogo, clínica, administração interna e site público, mais a página pública de abertura do relatório ao psiquiatra.
- `apps/app` expõe as telas do paciente, incluindo o botão de ajuda fixo, o plano de segurança offline e a entrada por link mágico.
- `supabase/` concentra o que precisa de RLS ou segredo de servidor: dados clínicos, cofres, consentimento, créditos, financeiro, mensagens, auditoria e integrações.
- `packages/design-system` é a única fonte de tokens e componentes visuais; `docs/design-system` é a especificação de referência, não uma cópia paralela.
- `packages/registro-central` nasce na `fundacao` como contrato neutro, sem lógica de domínio, e é a única dependência compartilhada entre cascas e plugues.

Os 21 módulos, sem juntar nem dividir, permanecem com os slugs canônicos: `fundacao`, `contas-e-acesso`, `mensagens`, `assinatura-da-plataforma`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `crise-e-seguranca`, `ia-e-creditos`, `site-publico`, `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario`, `financeiro-do-consultorio`, `relogio-e-sono`, `assistente-do-paciente`, `briefing-e-historico`, `relatorio-para-psiquiatra`, `clinica` e `administracao-interna`. Cada módulo tem uma pasta com seu slug na app em que expõe tela e uma pasta de servidor com o mesmo slug em `supabase/`.

### 2.2 Contrato central de slots e ganchos

Regra de `MODULOS.md`, seção 2.4: o registro central é um contrato tipado de slots de telas compostas e de ganchos de eventos entre módulos. Ele não tem lógica de domínio, não conhece regra de negócio e não substitui o módulo dono do fato.

- Um slot declara: identificador estável, tela ou casca dona, posição, contrato de dados de entrada e de saída, estado padrão quando não há plugue e módulo plugue esperado.
- Um gancho declara: evento, módulo emissor, módulo ouvinte e carga útil sem conteúdo clínico. Conteúdo clínico continua no cofre do módulo dono; o gancho carrega identificador e referência.
- O módulo posterior registra sua seção, aba, cartão ou ação no slot e pode depender do dono da casca, nunca o contrário.
- Um plugue registrado antes de a casca montar fica inerte até a casca carregar o slot; sem plugue, a casca mostra o estado padrão daquele ponto.
- Na mesma onda, cada módulo depende só do contrato em `fundacao`, sem depender do worktree do outro módulo.

Cascas e plugues já previstos no mapa, que o contrato precisa suportar desde a Onda 1:

| Casca (dona) | Slot ou gancho | Plugue que entra depois |
| :--- | :--- | :--- |
| `Convite` (`contas-e-acesso`) | dados do convite | `pacientes-e-vinculo` |
| `Histórico de acessos` (`contas-e-acesso`) | compartilhamento e quem viu o quê | `consentimento-e-lgpd` |
| `Exportar e cancelar` (`assinatura-da-plataforma`) | destino da exportação completa ao cancelar | `consentimento-e-lgpd` |
| `Assinatura e créditos` (`assinatura-da-plataforma`) | saldo e pacotes | `ia-e-creditos` |
| `Configurações` (`mensagens`) | horário dos alertas; Google Meet e Google Agenda | `crise-e-seguranca`; `agenda-e-sessao` |
| `Em atendimento` (`pacientes-e-vinculo`) | humor e registros; próxima sessão e faltas; pagamento e valor em aberto | `registros-do-paciente`; `agenda-e-sessao`; `financeiro-do-consultorio` |
| `Encerrar atendimento` e `Encerrados` (`pacientes-e-vinculo`) | guarda; aviso de pagamento em aberto | `prontuario`; `financeiro-do-consultorio` |
| `Sem sessão marcada` e `Oferecer horário` (`pacientes-e-vinculo`) | detecção de inatividade e oferta de horário livre | `agenda-e-sessao` |
| `Sessão` (`agenda-e-sessao`) | evolução e rascunho; gravação e saldo | `prontuario`; `ia-e-creditos` |
| Agenda (`agenda-e-sessao`) | pagamento por Pix, recibo e indicador de quem pagou | `financeiro-do-consultorio` |
| `Hoje (âncora)` do paciente (`registros-do-paciente`) | próxima sessão; tarefa pendente | `agenda-e-sessao`; `tarefas-e-escalas` |
| Telas de paciente (`pacientes-e-vinculo`) | ativação do assistente; guarda; parada de lembretes e protocolos | `assistente-do-paciente`; `prontuario`; `registros-do-paciente` e `ia-e-creditos` |

### 2.3 Fronteiras de integração externa

Cada integração externa fica isolada no seu módulo, atrás de uma porta que permite troca por configuração sem alterar o mapa:

- `ia-e-creditos`: transcrição no Groq, LLM na AWS Bedrock em São Paulo só com inferência na região e embeddings em modelo aberto no servidor próprio em São Paulo com vetores no pgvector.
- `mensagens`: API oficial do WhatsApp, só com mensagens de utilidade e link, notificação do app e e-mail.
- `assinatura-da-plataforma`: Asaas com Pix Automático e cartão, como porta de pagamento reutilizável.
- `agenda-e-sessao`: Google Agenda e Google Meet.
- `relogio-e-sono`: Open Wearables hospedado em São Paulo.
- `financeiro-do-consultorio`: Receita Saúde em lote, nota fiscal e o mesmo gateway da assinatura.
- `pacientes-e-vinculo` e demais módulos donos do fato: decidem texto e momento; `mensagens` só entrega, com status, reenvio e fallback.

Memed e qualquer integração médica ficam fora desta aplicação, reservados para a área futura do psiquiatra.

## 3. Modelo de dados de alto nível

O modelo é organizado por domínio e por cofre. O banco fica no Supabase em São Paulo, com RLS e pgvector. Nenhuma decisão deste documento cria tabela executável; nomes abaixo são conceituais e a `fundacao` fixa o esquema na migração inicial.

### 3.1 Identidade, vínculo e operação

- **Contas e acesso:** conta do psicólogo com nome, CRP e abordagem; conta do paciente criada por link mágico e biometria, sem senha; segundo fator; sessão curta; papéis; convite de equipe; trilha de autenticação e sessão.
- **Clínica:** clínica, equipe, papéis por profissional, pacientes da clínica, agenda multi-profissional, salas e repasses. A recepção tem acesso operacional sem conteúdo clínico.
- **Vínculo terapêutico:** paciente, profissional responsável e cofre do profissional; responsável legal, contato de emergência, etiquetas, formato, dia fixo e valor combinado; status, motivo de encerramento e reabertura.
- **Assinatura e créditos:** catálogo de planos e limites, assinatura recorrente, porta Asaas, livro de créditos e compras de créditos. `assinatura-da-plataforma` cuida do dinheiro da plataforma; `ia-e-creditos` cuida do saldo e do consumo.
- **Mensagens:** caixa de saída, canal, status de entrega, tentativas, reenvio, opt-in e preferências. Não guarda conteúdo clínico; o texto do modelo fica em `ficha-contrato-e-documentos` e a decisão do envio fica no módulo dono do fato.
- **Auditoria e registros imutáveis:** trilha append-only de acesso, leitura, escrita, compartilhamento e ação administrativa; sem edição nem exclusão pela aplicação.

### 3.2 Dados clínicos e camada consentida

- **Registros do paciente:** diários, cartão DBT, registro de pensamentos, medicação e foco, lembretes, histórico e sincronização posterior; guarda também o original em áudio até a transcrição e a exclusão do áudio depois de transcrever.
- **Tarefas e escalas:** biblioteca, envio, respostas, escalas abertas e faixas de gravidade. Resposta positiva no item de autoagressão aciona `crise-e-seguranca`.
- **Crise e segurança:** plano de segurança em seis passos, gatilhos, sinais recebidos de qualquer módulo, aberturas registradas e painel de resposta de risco. Não é plantão e não usa IA.
- **Agenda e sessão:** horários, bloqueios, sessões, pedidos, confirmação, remarcação, faltas, cancelamento e gravação opcional.
- **Ficha, contrato e documentos:** anamnese, contrato e termos assinados pelo celular, documentos psicológicos com assinatura eletrônica simples e trilha, arquivos e testes com pasta exclusiva do psicólogo, modelos editáveis.
- **Relógio e sono:** apenas o resumo diário de sono, variabilidade cardíaca e passos, com autorização e revogação registradas.
- **IA:** rascunhos com citação da fonte, pseudonimização antes de qualquer chamada externa, carimbo de que houve apoio de IA e conferência de campos obrigatórios, medicação, dose e risco. Rascunho não tem valor legal e nunca é escrito no prontuário sem revisão e assinatura humana.
- **Camada consentida:** registro de consentimento granular por tipo de dado (diário, áudios, escalas, wearables, uso de IA e compartilhamento), com mudança a qualquer momento, registro do que mudou e efeito só para frente. Cada compartilhamento aponta para o registro de origem e para o destinatário; não copia o dado clínico para fora do cofre.

### 3.3 Cofres e o terceiro cofre reservado

O isolamento por cofre é uma dimensão do modelo, não uma cópia de esquema. Existe uma entidade de cofre com tipo enumerado em três valores: **cofre do psicólogo**, **camada consentida** e **cofre do psiquiatra**. Só os dois primeiros são ativos nesta aplicação; o terceiro fica reservado no tipo, nas políticas-molde e na chave de isolamento de toda linha clínica, sem nenhuma linha criada e sem nenhuma política que conceda acesso a ele.

Regras que garantem o terceiro cofre sem refatoração destrutiva:

- Todo registro clínico ou pessoal carrega o cofre de origem, o paciente e o profissional ou clínica responsável. O cofre é atributo da linha desde a primeira migração.
- A RLS é escrita por tipo de cofre e por vínculo, então habilitar o cofre do psiquiatra é acrescentar cofres e políticas específicas, não renomear tabela, separar coluna ou migrar dado do psicólogo.
- Nenhum dado clínico do psicólogo é copiado ou misturado ao cofre do psiquiatra. A ponte entre eles é a camada consentida e o relatório somente leitura de `relatorio-para-psiquiatra`, que não cria registro no prontuário do psicólogo.
- A ativação futura do terceiro cofre tem um change próprio e um procedimento de ativação documentado, com o desenho já preservado aqui e em `consentimento-e-lgpd`.
- `clinica` já aceita o papel de profissional psiquiatra no futuro sem misturar cofres; cada profissional tem o próprio cofre.

### 3.4 As duas camadas separadas do psicólogo

Obrigação do CFP (Resolução 01/2009, entre outras): prontuário e registro documental são coisas diferentes. As duas camadas nascem separadas, no mesmo cofre do psicólogo, mas com agregados, permissões, exportação e guarda próprios. Nunca são a mesma tabela nem o mesmo fluxo de leitura.

| Camada | Conteúdo | Quem acessa | Exportação | Guarda |
| :--- | :--- | :--- | :--- | :--- |
| **Prontuário formal** | evoluções assinadas, adendos, carimbo de apoio de IA, registro de atendimento e de encaminhamento ou encerramento | psicólogo responsável; paciente com acesso integral ao próprio prontuário; profissional autorizado do mesmo cofre; nunca a recepção, o responsável da clínica, a administração interna nem o psiquiatra | entra na exportação completa e na exportação do paciente | **20 anos** |
| **Registro documental privado** | anotações de trabalho do psicólogo, hipóteses e rascunhos internos, com permissões próprias | restrito exclusivamente ao psicólogo responsável pelo cofre; o paciente não acessa e não há permissão de leitura a terceiros | exportação própria, separada do prontuário formal; não entra na visão do paciente | **5 anos** |

Regras das duas camadas:

- Evolução só entra no prontuário formal depois de revisada e assinada pelo psicólogo. Correção é só por adendo, sem apagar o original, com registro imutável; o rascunho de IA não tem valor legal até a assinatura.
- O registro documental privado tem tabela, permissão e política de RLS próprias; não é um campo escondido do prontuário formal.
- A guarda de 20 anos do prontuário formal e a de 5 anos do registro documental privado e das cópias de documentos são prazos de retenção, não de calendário de projeto. Pedidos de exclusão e prazos ficam em `consentimento-e-lgpd`, que só define consentimento, prazos e exportação; a guarda das duas camadas fica em `prontuario`.
- O cancelamento da assinatura mantém os dados disponíveis para download por um prazo definido em `consentimento-e-lgpd`, acionado pelo gancho de saída de `assinatura-da-plataforma`.
- `ficha-contrato-e-documentos` guarda documentos emitidos, contratos e arquivos de teste por 5 anos, em pasta exclusiva de testes que só o psicólogo abre; não se confunde com o prontuário formal nem com o registro privado.

### 3.5 Financeiro e operação

- **Financeiro do consultório:** cobranças, Pix, pacotes de sessões, despesas, livro-caixa, extrato, relatórios, recibos, Receita Saúde em lote e nota fiscal. É o dinheiro entre psicólogo e paciente; a assinatura da plataforma e os créditos de IA não entram aqui.
- **Clínica:** financeiro consolidado, salas, repasses por porcentagem ou por hora de sala, cálculo só sobre o recebido, relatórios por profissional e dados da clínica.
- **Administração interna:** contas, conferência de CRP, planos, créditos, cobranças falhas, estornos, reprocessamento de mensagens e transcrições e acompanhamento de pedidos LGPD. Nunca lê conteúdo clínico; trabalha só com dados de conta, plano, crédito, canal, cobrança e clínica.
- **Observabilidade:** métricas, logs e alertas sem conteúdo clínico, com identificadores pseudonimizados; falha de integração externa vira estado tratado no módulo dono e aparece para reprocessamento quando for o caso.

## 4. Papéis, permissões e RLS

### 4.1 Papéis

- **Paciente:** entra por link mágico e biometria, sem senha, e acessa apenas os próprios dados e o que foi compartilhado com ele.
- **Psicólogo:** profissional responsável pelo próprio cofre; cria conta com CRP e abordagem, segundo fator e sessão curta.
- **Profissional da clínica:** psicólogo membro de uma clínica, com o próprio cofre e os próprios pacientes; não lê o cofre de outro profissional.
- **Responsável da clínica:** responde pela clínica e acessa agenda da clínica, financeiro consolidado, salas, repasses, equipe, relatórios e dados da clínica; nunca lê o cofre clínico de nenhum profissional nem conteúdo clínico.
- **Recepção da clínica:** marca e remarca por profissional, busca paciente por profissional e pendência de cadastro, organiza a fila e opera salas e pagamentos operacionais; nunca vê conteúdo clínico.
- **Administração interna:** opera contas, CRP, planos, créditos, cobranças, falhas e pedidos de dados; nunca vê conteúdo clínico, nem para suporte.
- **Psiquiatra (reservado):** fora desta aplicação; o único acesso previsto é abrir o relatório somente leitura de `relatorio-para-psiquiatra` por link com senha e prazo, sem criar conta e sem cofre ativo.
- **Visitante do site e abertura do relatório:** sem login no site público; a abertura do relatório exige o link com senha e prazo e registra quem abriu e quando.

### 4.2 Matriz de permissões por papel

Legenda: **próprio** = somente dados do próprio paciente ou do próprio cofre (inclusive o cofre da clínica para o responsável); **consentido** = somente com consentimento granular ativo para aquele tipo de dado; **operacional** = dados de agenda, cadastro, salas e pagamentos necessários à operação da clínica, sem conteúdo clínico; **negado** = sem leitura nem escrita; **agregado** = totais e valores sem conteúdo clínico.

| Área de dados | Paciente | Psicólogo (dono do cofre) | Outro profissional da clínica | Responsável da clínica | Recepção | Administração interna | Psiquiatra (futuro) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Cadastro do paciente e vínculo | próprio | próprio cofre | próprio cofre | operacional | operacional | dados de conta, sem clínica | negado |
| Diário, tarefas, escalas, sono e registros | próprio | próprio cofre | negado, salvo cofre próprio | negado | negado | negado | somente os dados do relatório consentido: ciclagem, sono, medicação, escalas e sinais precoces do diário |
| Plano de segurança e sinais de crise | próprio | próprio cofre | negado | negado | negado | negado | negado |
| Prontuário formal (20 anos) | próprio, com acesso integral | próprio cofre | negado | negado | negado | negado | negado |
| Registro documental privado (5 anos) | negado | próprio cofre | negado | negado | negado | negado | negado |
| Ficha, contrato, documentos e testes | próprio em ficha, contrato e documentos; negado na pasta exclusiva de testes psicológicos | próprio cofre; testes só o psicólogo | negado | negado | negado | negado | negado |
| Financeiro do consultório | próprio, só o que lhe diz respeito (Pix, recibos) | próprio cofre | negado | negado | operacional, sem dado clínico | negado | negado |
| Financeiro, salas e repasses da clínica | negado | próprio cofre e repasse próprio | próprio cofre e repasse próprio | própria clínica: consolidado, salas, repasses e relatórios, sem conteúdo clínico | operacional em salas e pagamentos, sem dado clínico | agregado da clínica, sem clínica | negado |
| Assinatura, créditos e conta da plataforma | negado | próprio | próprio | plano e cobrança da clínica, sem créditos dos profissionais | negado | sim, gestão de plano, crédito e cobrança | negado |
| Mensagens e caixa de saída | próprio, com opt-in | próprio cofre | próprio cofre | operacional, sem conteúdo clínico | operacional, sem conteúdo clínico | status e falhas, sem conteúdo clínico | negado |
| Trilha de auditoria | próprio histórico de quem viu | próprio cofre | próprio cofre | negado | negado | trilha das ações administrativas | negado |
| Camada consentida e exportação LGPD | próprio, com registro de consentimento | próprio cofre | próprio cofre | negado | negado | acompanha pedido LGPD sem ler conteúdo clínico | somente o que o paciente consentir no relatório |

### 4.3 Regras de RLS

- **Negação por padrão:** toda tabela com dado pessoal ou clínico tem RLS habilitada; sem política que permita, a linha não é visível nem gravável. A aplicação nunca usa papel de serviço no cliente.
- **Predicado por cofre e vínculo:** a política resolve sessão, papel, vínculo ativo entre profissional e paciente e cofre dono da linha. Trocar de papel ou encerrar o vínculo muda o resultado na próxima consulta.
- **Cofre do psicólogo:** leitura e escrita restritas ao profissional dono do cofre e aos membros autorizados do mesmo cofre. A clínica não atravessa cofres; o responsável da clínica, a recepção e a administração interna não têm política de leitura clínica.
- **Camada consentida:** toda leitura compartilhada exige consentimento ativo do tipo de dado específico, aponta para o registro de origem e vale só para frente; revogar corta leituras futuras sem apagar o histórico do que foi compartilhado.
- **Prontuário formal:** inserir evolução assinada é permitido ao profissional do cofre; alterar ou apagar registro assinado é negado para todos; correção entra como adendo novo. O paciente lê o próprio prontuário formal e nunca o registro documental privado; o psiquiatra não lê o prontuário formal do psicólogo.
- **Registro documental privado:** política própria, restrita exclusivamente ao psicólogo responsável, sem exceção para paciente, clínica, administração interna ou psiquiatra, separada da política do prontuário formal, inclusive na exportação.
- **Arquivos e testes:** bucket privado, com URL assinada de curta duração; a pasta de testes só abre para o psicólogo do cofre e nunca para o paciente, o responsável da clínica, a recepção ou a administração interna.
- **Operação da clínica:** o responsável da clínica opera agenda, financeiro consolidado, salas, repasses, equipe, relatórios e dados da clínica sem ler cofre clínico de profissional; a recepção acessa apenas dados operacionais de agenda, cadastro, salas e pagamentos, sem conteúdo clínico. O financeiro do consultório é do profissional e nega acesso à administração interna, que só trata cobranças da plataforma na linha de assinatura e créditos.
- **Auditoria:** somente inserção; atualização e exclusão negadas para todos os papéis da aplicação.
- **Terceiro cofre:** o tipo existe reservado e as políticas são escritas por tipo de cofre; nenhuma política concede acesso ao cofre do psiquiatra nesta aplicação. Ativar o terceiro cofre acrescenta linhas e políticas, sem alterar as colunas de isolamento nem os dados do psicólogo.
- **Operações sensíveis:** funções de servidor que precisam ler mais de um registro usam caminho estreito, auditado e sem expor o dado ao cliente; reprocessamento e ações administrativas nunca devolvem conteúdo clínico.
- **Teste obrigatório:** cada linha da matriz vira teste de integração com Postgres real e RLS ligada, cobrindo o caso permitido e o negado, inclusive o papel que tenta ler o cofre alheio.

## 5. Ambientes

Três ambientes com o mesmo código e as mesmas migrações, credenciais e dados separados. Nenhum dado real de produção é copiado para local ou homologação.

| Ambiente | Uso | Banco e arquivos | Dados | Integrações externas | Execução de E2E |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Local** | desenvolvimento e suíte E2E local liberada; testes de integração com banco e HTTP reais | Supabase local em contêiner, com as mesmas migrações e RLS | dados sintéticos de demonstração; relógio fixo injetado quando o cenário precisar | adaptadores de desenvolvimento sem credenciais reais; serviço externo simulado só no teste, com o motivo em uma linha | liberada, por comando local, sem CI |
| **Homologação** | gate visual, conferência manual e E2E quando o Lucas autorizar | projeto Supabase separado em São Paulo, mesma migração e RLS | dados sintéticos ou anonimizados; nunca paciente real | sandbox ou modo de teste quando o fornecedor oferecer; segredos próprios | somente sob autorização do Lucas, por label `e2e` no pull request ou execução manual |
| **Produção** | uso real | Supabase em São Paulo, storage privado criptografado, backup com recuperação testada | dados reais | credenciais de produção no cofre de segredos; transcrição no Groq só com consentimento e cláusulas-padrão; LLM em São Paulo; embeddings no servidor próprio em São Paulo | nunca automático; só por autorização expressa do Lucas, com cuidado redobrado e dados controlados |

Regras de ambiente:

- Promoção local, homologação e produção segue a mesma migração versionada; migração em produção é aditiva ou reversível e nunca destrutiva em dado clínico. Backup é conferido antes de migração que toque cofre, prontuário ou financeiro.
- Segredos e variáveis de ambiente ficam em cofre próprio por ambiente; nada de segredo em repositório, log ou captura de tela.
- Produção só recebe código da branch principal depois do validador e do gate visual aprovados; homologação acompanha a branch de integração.
- Observabilidade e logs não carregam conteúdo clínico e usam identificadores pseudonimizados.
- O site público e as telas de segurança descrevem onde ficam banco, arquivos, LLM e embeddings (São Paulo) e que a transcrição é externa com consentimento, sem prometer processamento 100% no Brasil.
- CI automático de `.github/workflows/validar.yml` roda o validador, os testes unitários e os testes de integração. A suíte E2E não está no gatilho automático; a alteração autorizada de workflow para a label `e2e` e a execução manual entra na `fundacao` quando o Lucas autorizar.

## 6. Estratégia de testes

Cada cenário de aceite WHEN / THEN dos módulos vira teste. O teste é escrito antes, roda e falha pelo motivo certo; só então o comportamento é implementado. Nenhum teste existente é apagado, pulado ou afrouxado; se um teste contradizer o objetivo, o trabalho para e a contradição vai para o Lucas.

### 6.1 Camadas

- **Unitário:** regras puras de domínio, cálculo de permissão, formatação, validade de crédito, regra de falta, faixa de escala e molas do design system. Roda rápido e sem banco.
- **Integração:** banco e HTTP próprios e reais no teste. Postgres local com as migrações e a RLS reais, servidor da aplicação real e chamada real do chamador. Mock só para serviço externo, relógio ou falha difícil de provocar, sempre com o motivo em uma linha no próprio teste. Cobre a matriz de papéis e RLS, imutabilidade de assinado e adendo, consentimento granular e revogação, guarda das duas camadas, terceiro cofre sem acesso e isolamento do cofre alheio.
- **E2E:** suíte implementada na `fundacao`, com roteiros de jornada do psicólogo, do paciente, da clínica, da administração interna, do site e da abertura do relatório ao psiquiatra. Verifica o que a pessoa vê e faz, inclusive erro, limite e permissão negada.

### 6.2 Política de E2E

Decisão aprovada pelo Lucas e registrada em `MODULOS.md`:

- A suíte E2E é implementada para **execução local liberada**, por comando do desenvolvedor, sem depender de autorização a cada rodada.
- A suíte E2E fica **fora do CI automático**. Push e pull request não disparam E2E.
- No CI, a suíte E2E roda somente quando o Lucas autorizar: por label `e2e` em um pull request ou por execução manual. Sem essa autorização, nenhum job de E2E executa.
- Os testes unitários e de integração rodam no CI normal.
- Nesta onda não se executa E2E, nenhum cenário Playwright e nenhum workflow de ponta a ponta.

### 6.3 Objeto do teste

O teste verifica o resultado que o usuário ou o chamador vê, não a chamada interna nem uma cópia da implementação. Em integração, a asserção olha a resposta HTTP, o estado persistido que o chamador consulta e a decisão de permissão que o papel recebe.

## 7. Captura de tela e gate visual

A captura de tela nasce na `fundacao` como ferramenta de renderização das telas reais com dados sintéticos e relógio fixo injetado, nos viewports de referência do design system: web em 1280x720 e celular em 390x760, com conferência também no mínimo de 360px de largura para a ação principal continuar à vista. Onde a tela depender de fluxo E2E, a captura segue a mesma política da seção 6.2.

Uso no gate visual:

- Cada mudança que toca tela gera capturas das telas alteradas e dos estados relevantes: vazio, carregando, erro, limite e sucesso. As capturas vão como artefato de revisão, local ou de CI normal quando a captura não depender de E2E.
- O gate visual compara a captura com a direção do design system e reprova o que desviar: cor de marca em página inteira, botão azul ou link azul, Literata fora das palavras do paciente, mais de um botão cheio por tela, sombra, bloco contornado dentro de bloco contornado, rosa, roxo ou gradiente, ícone sem texto, emoji, avatar, caixa alta, rascunho de IA sem sublinhado pontilhado, tela de risco com movimento ou cor de risco usada para atraso de pagamento.
- O gate também confere acessibilidade visível: contraste de texto de pelo menos 4,5:1, contorno de controle de pelo menos 3:1, foco de 2px em verde afastado 2px, alvo de toque de pelo menos 48px no app e a ação principal visível na abertura da tela.
- A captura não aprova sozinha: a revisão humana confere as regras e o resultado. Nenhum módulo redesenha tela; o padrão visual é o da `fundacao`.
- Ninguém commita captura com dado real de paciente; só dado sintético de demonstração.

## 8. Design system em código

O design system é entregue em `packages/design-system` como tokens e componentes em código, consumidos pelo Next.js e pelo Expo. `docs/design-system` é a especificação; o código não cria um segundo padrão.

### 8.1 Três marcas

- **Verde é ação:** botão, link, aba atual e interruptor ligado nos dois lados.
- **Azul é o que o paciente registrou:** linha de gráfico, resposta escolhida e pedido de horário. Nenhum botão e nenhum link é azul.
- **Literata são as palavras do paciente:** tudo o que ele escreveu ou falou. O resto usa Schibsted Grotesk.

O que não é ação nem registro do paciente fica em texto ou texto secundário. Cor nunca é o único sinal: gráfico tem rótulo e traço diferente, opção marcada tem contorno mais grosso, pendência tem palavra.

### 8.2 Tokens

- Cores semânticas: superfície da web e bloco aberto brancos; fundo do app neutro; verde de ação `verde`, verde de menu `verde-menu` em um lugar por tela, verde claro para o que vem do psicólogo e para a escolha marcada na web, azul do paciente `azul` e azul claro em no máximo um bloco por tela, texto e texto secundário, linha, contorno de controle, risco reservado a risco à vida, erro de campo e ação sem volta, pendente só em texto. Proibido rosa, roxo e gradiente.
- Tipografia: Schibsted Grotesk na interface, Literata só nas palavras do paciente; tamanhos e entrelinhas de `docs/prototipo/DESIGN.md`; peso não muda ao selecionar; maiúscula só inicial, nada em caixa alta.
- Forma e espaço: grade de 8px; raio de bloco em todos os cantos do bloco e raio de controle em botões, campos e opções; sem sombra; profundidade só no painel lateral com véu; uma tela tem no máximo um bloco aberto com contorno de linha e nunca bloco contornado dentro de bloco contornado; margem lateral do app e recuo do conteúdo na web conforme o design system.
- Estados: padrões de vazio, carregando e erro da `fundacao`, reutilizados pelos módulos; o estado concreto da lista ou gráfico pertence ao módulo dono.
- AI: rascunho com sublinhado pontilhado verde até assinar ou reescrever; toda frase mostra a origem com link para o dia ou o trecho; sem botão de aceitar tudo; sem ícone de brilho.
- Marca: símbolo de duas folhas provisório até o produto ter nome, tamanho mínimo, cores fixas, sem giro e sem enfeite.

### 8.3 Componentes e movimento

- Os 37 componentes e prévias de `docs/design-system` são implementados uma vez em `packages/design-system`, com adaptação de plataforma quando necessário; web e app compartilham tokens, medidas, tipografia, estados e regras de acessibilidade.
- A ação principal é uma por tela, visível na abertura em notebook e celular; as outras são contorno ou link; o nome do botão diz o que acontece; depois de agir, o resultado aparece no mesmo lugar com como mudar.
- Movimento em código usa as quatro molas de `movimento.md`: Toque (rigidez 520, atrito 46), Troca (320, 36), Entrada (190, 28) e Cena (120, 22), massa 1, sem passar do lugar. No Expo os números entram direto no `withSpring`; na web as molas viram curva linear a partir do mesmo token.
- Limites do movimento: bloco anda no máximo 8px, painel 24px, nada gira, nada dá zoom nem cobre a tela; troca de tela, aba ou menu só muda opacidade em 240ms; no risco nada se mexe; só gravação e esqueleto repetem; a pessoa desliga o movimento no perfil ou nas configurações e o sistema respeita menos movimento.
- Acessibilidade: contraste mínimo de texto 4,5:1 e de contorno 3:1; foco visível; alvo de toque de 48px no app; teclado na mesma ordem de leitura; nome para leitor de tela nas setas e no telefone que aparecem sozinhos.
- Vibração no app só em seleção, ação concluída, assinatura e pagamento; nunca em tela de risco.

## 9. Decisões técnicas em aberto

Não são trocas de stack nem de fornecedor; são pontos de execução ou de negócio que tocam o desenho técnico e seguem para o Lucas com recomendação.

| Decisão | Recomendação | Consequência |
| :--- | :--- | :--- |
| Nome do produto e símbolo definitivo | manter o símbolo provisório de duas folhas até a decisão do Lucas; não escrever nome de produto em tela | `site-publico` e acessibilidade da marca ficam prontos para troca de nome; a troca de símbolo é só de asset e token |
| Preço do plano Clínica, regras comerciais do plano de topo e validade dos créditos na compra | deixar preço, limites e validade configuráveis em `assinatura-da-plataforma` e `ia-e-creditos` | o livro de créditos precisa guardar validade e origem da compra desde a primeira migração, sem valor fixo no código |
| Modelo de assinatura dos documentos do psicólogo | confirmar assinatura eletrônica simples com trilha de auditoria, em vez de ICP-Brasil, como no portão de `MODULOS.md` | define o formato do documento emitido e o registro de quem assinou; ICP-Brasil fica reservado à área futura do psiquiatra |
| Provedor e operação do servidor de embeddings em São Paulo | serviço pequeno em CPU ao lado do Postgres em São Paulo, com o modelo aberto escolhido na `fundacao` | custo fixo baixo e dado bruto fora de provedor externo; entra na observabilidade e no backup |
| Procedimento de ativação do terceiro cofre do psiquiatra | não ativar nesta aplicação; registrar no change do módulo futuro as políticas e chaves que serão acrescentadas ao tipo já reservado | evita migração destrutiva e mistura de cofres; o teste de isolamento do terceiro cofre já nasce na `fundacao` |
| Autorização e agenda da execução E2E no CI | manter a suíte local liberada e, no CI, só por label `e2e` ou execução manual autorizada pelo Lucas | a alteração do workflow entra na `fundacao` apenas quando o Lucas autorizar; nada roda por push ou pull request sem a label |
