# Fundação

Slug: `fundacao` · Onda 1 · Ordem 1 · Depende de: nenhuma.

## 1. Problema e quem usa

Sem uma base técnica comum, cada módulo resolveria do zero isolamento de dados, armazenamento criptografado, trilha de auditoria, ambientes, estilos visuais e testes. Isso multiplicaria o risco de vazamento entre cofres, de retrabalho visual e de divergência entre as telas do psicólogo e do paciente, além de contrariar os requisitos técnicos NGS2 e a LGPD para dados sensíveis de saúde.

Quem usa a fundação:

- **Equipes de todos os módulos** — consomem o repositório, o banco com RLS, o storage, o design system em código, a trilha de auditoria, o contrato de slots e o pipeline de CI.
- **Psicólogo, paciente e clínica** — usam a base indiretamente: a pessoa vê consistência visual, estados de carregamento, vazio e erro padronizados, e dados guardados em São Paulo com isolamento correto.
- **Operação interna e responsável por dados** — precisam de trilha de auditoria imutável, backup recuperável e isolamento verificável para atender LGPD, CFP e controles NGS2.
- **Lucas e revisão técnica** — aprovam as fatias que tocam CI, permissões e contratos de dados.

Fronteiras: autenticação, segundo fator, sessão curta, papéis e histórico de acessos ficam em [contas-e-acesso](./contas-e-acesso.md). A camada consentida, o consentimento granular e a exportação LGPD ficam em [consentimento-e-lgpd](./consentimento-e-lgpd.md). As telas de cada área ficam no módulo dono e o site público fica em [site-publico](./site-publico.md). A fundação não guarda conteúdo clínico específico de nenhum módulo.

## 2. Funcionalidades cobertas

Os nomes abaixo são os do painel de funcionalidades e estão de acordo com a tabela de rastreabilidade de `docs/plano/MODULOS.md`:

| # | Funcionalidade | Papel de `fundacao` | O que entrega |
| :--- | :--- | :--- | :--- |
| 64 | **Dados no Brasil e criptografados** | responsável | Banco, arquivos e backup em São Paulo; TLS em trânsito e criptografia em repouso; isolamento por linha (RLS) por profissional e por cofre; trilha de auditoria de acessos; backup com recuperação de até 1 hora. |
| 67 | **Controles NGS2** | parceria com [contas-e-acesso](./contas-e-acesso.md) e [prontuario](./prontuario.md) | Não é o responsável do painel: entrega a parte de base — registros imutáveis na base, trilha de auditoria completa, criptografia e RLS. Segundo fator, sessão de 15 minutos e papéis ficam em `contas-e-acesso`; adendos e versionamento do prontuário ficam em `prontuario`. |
| 66 | **Três cofres de sigilo** | parceria com [consentimento-e-lgpd](./consentimento-e-lgpd.md) | Não é o responsável do painel: entrega o modelo de RLS e de dados extensível a três cofres. Ficam ativos o cofre do psicólogo e a camada consentida; o cofre do psiquiatra fica apenas reservado no desenho, sem ser criado nesta aplicação. |

Também fazem parte do escopo-base, sem nome próprio no painel: estrutura do repositório (painel Next.js e app Expo gerando PWA e nativo), ambientes local e de produção, observabilidade sem conteúdo clínico, CI, captura de tela, design system verde/azul em código (tokens, componentes, tipografia Literata para as palavras do paciente e sublinhado pontilhado para rascunho de IA), padrões de estado vazio, carregando e erro, e o registro central e tipado de slots e ganchos descrito na seção 8.

## 3. Telas do protótipo cobertas

A fundação não tem tela de fluxo própria no inventário. Seus artefatos visuais são o UI kit e os padrões de estado que os outros módulos reutilizam:

| Nome no INVENTARIO.md | Caminho real | Anotação |
| :--- | :--- | :--- |
| UI kit | `docs/prototipo/telas/ui-kit.html` | Reúne os componentes e regras do design system verde/azul: cor e letra, ações, entrada, bloco do paciente, linha, abas, cabeçalho do app, painel lateral (`#MovPainel`), faixa de risco, estado vazio e movimento. É a referência de código dos tokens e componentes da fundação. |
| Carregando: lista | `docs/prototipo/telas/estado-carregando-lista.html` | Estado de carregamento de lista. No arquivo, a tela é a lista de pacientes em esqueleto; o padrão visual é da fundação e a lista concreta pertence ao módulo dono. |
| Carregando: gráfico | `docs/prototipo/telas/estado-carregando-grafico.html` | Estado de carregamento de gráfico. No arquivo, a tela é a linha do tempo de Marina Lopes com o texto "Carregando" no lugar da anotação do gráfico; o gráfico concreto é de [briefing-e-historico](./briefing-e-historico.md), [relogio-e-sono](./relogio-e-sono.md) ou [financeiro-do-consultorio](./financeiro-do-consultorio.md). |

Não há painel lateral próprio da fundação no inventário. O padrão de painel lateral (abre ao lado, com veu atrás, foco no primeiro campo e retorno do foco ao fechar) está no UI kit, em `docs/prototipo/telas/ui-kit.html`, e é reutilizado pelos arquivos de painel lateral dos módulos donos, como `docs/prototipo/telas/painel-convidar-equipe.html`.

## 4. Cenários de aceite

Cada cenário abaixo vira teste automatizado de unidade, integração ou componente; testes de integração usam banco e HTTP reais. E2E não é executado nesta onda.

**Cenário 1 — Isolamento por linha entre profissionais (permissão negada)**
- **WHEN** um usuário autenticado do cofre do psicólogo A consulta uma linha do cofre do psicólogo B por qualquer rota da API ou do painel.
- **THEN** a consulta retorna zero linhas ou 404, sem dado, contagem ou metadado de B, e a tentativa negada é registrada na trilha de auditoria com o recurso e o cofre alvo.

**Cenário 2 — Papel sem acesso clínico (permissão negada)**
- **WHEN** um usuário com papel de recepção da clínica tenta ler uma tabela ou rota do cofre do psicólogo, mesmo conhecendo o identificador do registro.
- **THEN** a política de RLS e o guarda de rota recusam a leitura com 403, nenhum campo clínico aparece na resposta e a recusa fica registrada na trilha.

**Cenário 3 — Escrita em registro imutável (limite/validação)**
- **WHEN** algum processo ou papel tenta alterar ou apagar um evento da trilha de auditoria ou um registro imutável da base.
- **THEN** o banco rejeita a operação, o registro original permanece intacto e a correção só é aceita como novo evento ou novo registro de adendo, sem sobrescrita.

**Cenário 4 — Slot sem plugue e plugue registrado antes da casca (limite/validação)**
- **WHEN** uma casca monta um slot sem nenhum plugue registrado, ou um módulo registra um plugue antes de a casca montar.
- **THEN** no primeiro caso a casca renderiza o estado padrão do slot; no segundo o plugue fica inerte até a casca carregar o slot, sem erro. Um registro com id de slot desconhecido ou payload fora do contrato tipado é rejeitado com erro de validação, e a casca continua no estado padrão.

**Cenário 5 — Terceiro cofre reservado (limite/validação)**
- **WHEN** uma rota ou migração tenta gravar ou consultar dados no cofre do psiquiatra, que está apenas reservado no desenho.
- **THEN** não existe cofre ativo para esse alvo; a operação é rejeitada com erro de validação e os cofres do psicólogo e da camada consentida continuam funcionando sem migração destrutiva.

**Cenário 6 — Storage ou banco em São Paulo indisponível (erro operacional/integração)**
- **WHEN** o serviço de banco ou o storage criptografado em São Paulo falha ou estoura o tempo de resposta durante uma leitura ou gravação.
- **THEN** a API responde com erro tratado, a interface mostra o estado de erro padronizado sem exibir dado parcial, nenhuma gravação é marcada como concluída e a observabilidade registra a falha sem conteúdo clínico. Quando o serviço volta, a operação pode ser repetida com segurança.

**Cenário 7 — Upload acima do limite ou arquivo recusado (limite/validação)**
- **WHEN** um módulo envia ao storage um arquivo acima do limite configurado para o seu tipo ou com conteúdo fora do tipo permitido.
- **THEN** o storage recusa o envio antes de gravar, devolve erro de validação com o motivo e o arquivo não aparece em nenhuma listagem nem na exportação.

**Cenário 8 — Restauração de backup (erro operacional/integração)**
- **WHEN** um backup é restaurado em ambiente isolado após uma falha simulada.
- **THEN** os dados restaurados preservam as relações e o isolamento por cofre, a perda fica dentro da meta de recuperação de até 1 hora e o teste falha se o backup estiver incompleto ou corrompido.

**Cenário 9 — CI automático sem E2E, execução local liberada e E2E no CI sob autorização (limite/validação)**
- **WHEN** a suíte E2E é executada no ambiente local pelo desenvolvedor.
- **THEN** ela roda de forma liberada, sem autorização prévia a cada rodada, contra banco e serviços locais isolados, com massa sintética. **WHEN** um pull request comum é aberto ou atualizado sem a label `e2e`, **THEN** o CI automático roda lint, tipos, testes unitários, testes de integração com banco real e build, e não executa a suíte E2E. **WHEN** o Lucas autoriza aquele PR pela label `e2e` ou por execução manual do workflow (`workflow_dispatch`), **THEN** a suíte E2E é executada no runner do CI (GitHub Actions) em ambiente isolado; sem essa autorização, o job de E2E não roda.

**Cenário 10 — Design system em código (limite/validação)**
- **WHEN** um componente de tela renderiza uma ação, um registro do paciente ou um rascunho de IA.
- **THEN** a ação usa o token verde, o registro do paciente usa o token azul e a tipografia Literata, o rascunho de IA usa sublinhado pontilhado até a revisão humana, e o teste de componentes recusa cor fora dos tokens, rosa, roxo, gradiente e sombra fora do painel lateral.

## 5. Dados, acessos e retenção

**Dados que a fundação guarda:** estrutura de banco e migrações; eventos da trilha de auditoria (quando, quem, cofre, recurso, ação, resultado); registros imutáveis e seus adendos; objetos do storage criptografado em São Paulo; snapshots de backup; métricas e logs operacionais sem payload clínico.

**Quem lê e quem escreve:**

- Todos os módulos escrevem na trilha de auditoria e nos registros imutáveis por uma API central; nenhum módulo cliente recebe a credencial de serviço do banco.
- A leitura da trilha é restrita a funções de auditoria e de operação autorizada; a visão de acesso do psicólogo fica em [contas-e-acesso](./contas-e-acesso.md) e a visão do paciente e do compartilhamento fica em [consentimento-e-lgpd](./consentimento-e-lgpd.md).
- A RLS é negada por padrão e separada por cofre: cofre do psicólogo, camada consentida e o cofre do psiquiatra apenas reservado no modelo. A recepção da clínica e a administração interna nunca leem conteúdo clínico.
- Acesso ao ambiente de produção é restrito e registrado; credenciais de serviço ficam apenas no servidor.

**Retenção e normas:**

- A fundação não encurta nem amplia prazos do módulo dono. Prontuário formal tem guarda de 20 anos (Lei 13.787 e regras do CFP); registro documental privado e cópias de documentos têm guarda de 5 anos (Resolução CFP 01 e Resolução CFP 06); a base precisa suportar essas retenções e o bloqueio legal de exclusão.
- A trilha de auditoria e os registros imutáveis são mantidos por, no mínimo, 5 anos, conforme requisitos técnicos NGS2, e não podem ser editados nem apagados por interface comum.
- Backup e restauração seguem a meta de recuperação de até 1 hora; a política de retenção dos snapshots e o expurgo após pedido de exclusão estão entre as decisões em aberto.
- LGPD: dados de saúde são dados pessoais sensíveis. A base aplica minimização (logs sem conteúdo clínico), finalidade, criptografia TLS em trânsito e AES-256 em repouso, armazenamento em São Paulo e isolamento por linha. Pedidos de acesso, correção, exportação e exclusão são executados por [consentimento-e-lgpd](./consentimento-e-lgpd.md), com acompanhamento da [administracao-interna](./administracao-interna.md). Incidentes relevantes seguem o plano de resposta e o prazo legal de comunicação à ANPD de 3 dias úteis.
- CFP: a base garante o sigilo por cofre e por profissional; nenhuma equipe interna, inclusive suporte, recebe caminho de leitura de conteúdo clínico. A opção "100% processado no Brasil" não é oferecida: a base fica em São Paulo, mas integrações de outros módulos (por exemplo, transcrição) são externas e consentidas no módulo dono.

## 6. Integrações externas e degradação

| Integração | Uso na fundação | Quando cai ou falha |
| :--- | :--- | :--- |
| Supabase em São Paulo (Postgres, storage e serviço de identidade) | Banco relacional com RLS e pgvector, arquivos criptografados e autenticação base usada por [contas-e-acesso](./contas-e-acesso.md). | Leitura e gravação falham com erro tratado; a interface mostra estado de erro sem dado parcial. Não há failover automático para outra região, para preservar a residência em São Paulo; a recuperação usa backup em ambiente isolado dentro da meta de 1 hora. |
| Storage de arquivos em São Paulo | Guarda arquivos criptografados dos módulos donos. | Upload ou download devolve erro operacional, o arquivo não é listado como existente e a operação pode ser repetida; nenhum arquivo é servido de cache não autorizado. |
| CI do repositório (GitHub Actions) | Roda lint, tipos, testes unitários, testes de integração e build; guarda o gatilho manual/label do E2E. | Falha de job bloqueia o merge; indisponibilidade do CI não altera produção e o pipeline pode ser reexecutado. E2E nunca entra no gatilho automático. |
| Captura de tela local (Playwright) | Gera imagens de referência das telas para revisão visual. | Falha de navegador ou de captura falha o comando local e não publica imagem; não afeta o app em produção nem o CI automático. |
| Observabilidade (provedor a definir) | Métricas, logs e alertas sem conteúdo clínico. | A aplicação continua funcionando; eventos ficam no buffer local do ambiente quando possível e a ausência de telemetria é registrada. O provedor e a região são decisão em aberto. |

## 7. Riscos e como desfazer

| Risco | Como previne | Como desfazer ou conter |
| :--- | :--- | :--- |
| Vazamento entre cofres ou profissionais por RLS mal configurada (sigilo) | RLS negada por padrão, testes de integração com banco real, revisão de migração, proibição de credencial de serviço no cliente e teste de payload sem campo clínico para papéis sem acesso. | Reverter a política para a versão anterior, revogar sessões e chaves, apurar a trilha de auditoria e conter o incidente; se houver dado pessoal exposto, acionar o plano de resposta à ANPD e a avaliação jurídica. |
| Gravação externa fora de São Paulo ou conteúdo clínico em log (LGPD) | Configuração de região fixa, revisão de egresso, logs sem payload clínico e testes que recusam campo clínico em telemetria. | Desligar a rota ou integração por configuração, rotacionar credenciais, expurgar o log afetado e registrar o incidente; a base de dados em São Paulo permanece intacta. |
| Registro imutável sobrescrito ou apagado (NGS2/CFP) | Permissões de banco sem UPDATE/DELETE para a aplicação, correção apenas por novo evento ou adendo e teste de rejeição. | Não há restauração do original apagado; restaurar do backup mais recente se necessário, registrar o incidente e manter o novo evento corretivo. |
| Migração destrutiva no terceiro cofre ou em dados existentes | Terceiro cofre apenas reservado no desenho, migrações aditivas e ensaio de restauração antes de aplicar. | Restaurar o backup anterior à migração e reaplicar a migração corrigida; nenhum cofre novo é ativado por engano. |
| Drift visual entre telas e design system | Tokens e componentes centralizados, UI kit como referência e captura de tela na revisão. | Reverter a versão dos tokens ou do componente e regerar as capturas; o visual anterior volta sem migração de dados. |
| E2E rodar no CI automático e gerar custo ou falha falsa | Workflow automático sem passo de E2E; E2E em workflow separado com gatilho manual e label `e2e`. | Desabilitar o workflow de E2E, manter a suíte só local e reverter o gatilho; nenhum dado de produção é usado. |
| Contrato de slots acoplar módulos e criar dependência reversa | Registro neutro e tipado em `fundacao`, sem lógica de domínio; casca não importa plugue e módulo da mesma onda só depende do contrato. | Remover o registro do plugue ou voltar o slot ao estado padrão; a casca continua funcionando sem o plugue. |
| Backup corrompido ou não restaurável | Teste periódico de restauração em ambiente isolado e alerta de falha do job de backup. | Restaurar o último snapshot válido, registrar a perda dentro da meta de 1 hora e bloquear liberações até o backup voltar a passar no teste. |

## 8. Fatias de implementação

Legenda de trilha: **Mínima** é ajuste pequeno e reversível sem contrato novo; **Direta** é implementação linear de um fluxo reversível; **Curta** é a spec curta para fluxo com contrato novo moderado; **Completa** é proposta OpenSpec com cenários, revisão e cuidado redobrado, obrigatória em identidade, dinheiro, integridade de dados, permissão e CI. Cada fatia entrega código e testes e deixa a linha de base funcionando.

| Fatia | Escopo | Depende de | Trilha | Sai quando |
| :--- | :--- | :--- | :--- | :--- |
| F1 — Estrutura do repositório e ambientes | Layout do painel Next.js e do app Expo (PWA e nativo), pacotes compartilhados, ambiente local com banco real, health check e scripts de desenvolvimento. | nada | Curta | Painel e app sobem localmente, health check responde e o build de ambos passa. |
| F2 — Banco em São Paulo, RLS e storage | Migrações iniciais, RLS negada por padrão, separação em cofres com o terceiro apenas reservado, storage criptografado, backup e restauração testada. | F1 | Completa | Testes de integração com banco real provam isolamento por profissional e por cofre, recusa de papel sem acesso clínico e restauração dentro da meta de 1 hora. |
| F3 — Trilha de auditoria e registros imutáveis | API central de eventos de auditoria, registros sem UPDATE/DELETE, correção por novo evento/adendo e leitura restrita. | F2 | Completa | Evento gravado, alteração e exclusão rejeitadas e leitura da trilha restrita a papel autorizado, com teste de integração. |
| F4 — Design system em código | Tokens verde/azul e tipografia, componentes do UI kit, Literata nas palavras do paciente, sublinhado pontilhado de rascunho de IA e padrões de vazio, carregando e erro. | F1 | Direta | Testes de componentes e captura local mostram os tokens e padrões aplicados e recusam cor ou estilo fora do design system. |
| F5 — Contrato central de slots e ganchos | Registro tipado e neutro de slots de telas compostas e ganchos de eventos, sem lógica de domínio, com estado padrão e lifecycle. | F1, F4 | Curta | Testes provam slot sem plugue no estado padrão, plugue registrado antes da casca inerte, id/schema inválido recusado e nenhuma dependência reversa entre módulos. |
| F6 — Observabilidade e captura de tela | Métricas e logs sem conteúdo clínico, alertas básicos e comando local de captura com Playwright. | F1, F4 | Direta | Comando local gera capturas determinísticas sem dado real e a falha de captura não publica arquivo. |
| F7 — Suíte E2E local e executável no CI sob autorização | Estrutura da suíte, configuração, dados sintéticos, apoio de limpeza e primeiros fluxos-base de fumaça, executáveis localmente de forma liberada e no runner do CI somente quando o Lucas autorizar por label `e2e` ou execução manual, fora do CI automático. | F1, F2, F4 | Curta | `npm run e2e:local` roda localmente de forma liberada; o mesmo conjunto roda no runner do CI com label `e2e` ou `workflow_dispatch`; nenhum segredo ou dado de produção é usado. |
| F8 — Workflow de CI e gatilho do E2E | Job automático de lint, tipos, unitários, integração com banco real e build; workflow separado de E2E com gatilho manual e label `e2e`. | F1, F2, F7 | Completa | PR comum não executa E2E; execução manual e label `e2e` disparam o workflow protegido; o merge desta fatia é do Lucas e mexe em CI. |

### Estrutura da suíte E2E local e gatilho no CI

A política aprovada pelo Lucas é explícita: a suíte E2E é implementada para rodar localmente de forma liberada (sem autorização prévia a cada rodada) e também executável no runner do CI (GitHub Actions) exclusivamente quando o Lucas autorizar aquele PR, por label `e2e` ou por execução manual; fica **fora do CI automático**. Os testes unitários e de integração rodam no CI normal. Nesta onda não se executa E2E.

- **Pasta e organização:** `e2e/` na estrutura do repositório definida em [ARQUITETURA.md](../ARQUITETURA.md), com `e2e/fluxos/` dividido por área (`entrada/`, `paciente/`, `psicologo/`, `clinica/`, `admin/`), `e2e/apoio/` para massa sintética, autenticação de teste e limpeza entre cenários, e `e2e/relatorios/` ignorada no versionamento.
- **Dados:** somente massa sintética criada e limpa pela própria suíte contra o banco local; nunca aponta para produção, nunca usa dado real de paciente e nunca reutiliza credenciais de produção.
- **Configuração local:** `playwright.config.ts` (ou equivalente do stack definido em [ARQUITETURA.md](../ARQUITETURA.md)) com servidor local do painel e do app, banco local real e `npm run e2e:local` como comando único. Falha de captura de tela ou de locator mostra o artefato local, sem publicar em serviço externo.
- **CI automático:** o workflow principal roda em push e pull request comuns, executa lint, tipos, testes unitários, integração com banco real e build, e não contém passo de E2E.
- **Gatilho do E2E no CI:** workflow separado (por exemplo `.github/workflows/e2e.yml`, a ser criado na fatia F8) com `workflow_dispatch` para execução manual e `pull_request` do tipo `labeled` restrito à label `e2e`, com condição de autorização e ambiente protegido. Sem label ou disparo manual, o workflow não roda. O merge de qualquer alteração de CI é do Lucas.
- **Unidade e integração:** cada cenário das seções 4 dos módulos vira teste unitário, de integração ou de componente; banco e HTTP do teste de integração são reais. Mock fica restrito a serviço externo, relógio ou falha difícil de provocar, com o motivo registrado no teste.

### Contrato central de slots e ganchos (MODULOS.md, seção 2.4)

O registro nasce em `fundacao` como contrato neutro e tipado, sem lógica de domínio, e é a única dependência compartilhada entre cascas e plugues:

- **Definições tipadas:** `SlotId` canônico; `SlotSpec` com `{ id, cascaDono, contratoDeProps, estadoPadrao }`; `SlotRegistro` com `{ slotId, modulo, componente, ordem }`; `HookSpec` com `{ evento, payload }`. O contrato de props e de payload é validado na borda.
- **Regras de uso:** uma casca pode ser de onda anterior ou da mesma onda do plugue. Em extensão entre ondas, o módulo posterior registra seção, aba, cartão ou ação no slot e pode depender do dono da casca, nunca o contrário. Na mesma onda, cada módulo depende só do contrato em `fundacao`, sem depender do outro worktree.
- **Sem plugin:** quando um slot não tem plugue registrado, a casca renderiza o estado padrão daquele ponto. Quando um plugue se registra antes de a casca montar, fica inerte até a casca carregar o slot. Um erro isolado de plugue não derruba a casca.
- **Ganchos de eventos:** produtores publicam eventos com payload tipado; consumidores assinam pelo contrato, sem importar código do outro módulo e sem criar dependência reversa.
- **Slots previstos no mapa:** `Convite` (casca `contas-e-acesso`, dados do convite de `pacientes-e-vinculo`); `Histórico de acessos` (casca `contas-e-acesso`, seções de compartilhamento e de quem viu o quê de `consentimento-e-lgpd`); `Exportar e cancelar` (casca `assinatura-da-plataforma`, destino do gancho de exportação de `consentimento-e-lgpd`); `Assinatura e créditos` (casca `assinatura-da-plataforma`, saldo e pacotes de `ia-e-creditos`); `Configurações` (casca `mensagens`, horário dos avisos de `crise-e-seguranca` e Google Meet/Google Agenda de `agenda-e-sessao`); `Em atendimento`, `Oferecer horário`, `Sem sessão marcada`, `Encerrar atendimento`, `Encerrados` e `Acompanhamento / Novo paciente, acompanhamento` (cascas de [pacientes-e-vinculo](./pacientes-e-vinculo.md): a última com extensões de configuração de protocolos e lembretes de [registros-do-paciente](./registros-do-paciente.md), abordagem de IA de [ia-e-creditos](./ia-e-creditos.md) e ativação do assistente de [assistente-do-paciente](./assistente-do-paciente.md); as demais com plugues de agenda, registros, financeiro e prontuário); `Sessão` e `Agenda` (cascas de `agenda-e-sessao`, com evolução/rascunho de `prontuario`, gravação/saldo de `ia-e-creditos` e pagamento/recibo/indicador de quem pagou de [financeiro-do-consultorio](./financeiro-do-consultorio.md)); `Hoje (âncora)` do paciente (casca de `registros-do-paciente`, com próxima sessão de `agenda-e-sessao` e tarefa pendente de `tarefas-e-escalas`).

## 9. Decisões em aberto

- **Nome do produto e símbolo:** o símbolo do protótipo é provisório; o nome influencia tokens, UI kit, metadados e o site. Recomendação: manter o símbolo provisório isolado em um token/componente até a decisão do Lucas.
- **Provedor de observabilidade e região:** não está definido em `docs/DECISOES.md`. Recomendação: provedor com retenção em São Paulo ou com garantia contratual adequada, sempre sem payload clínico; registrar a escolha antes de ligar alertas de produção.
- **Retenção de backups e da trilha de auditoria:** a trilha segue o mínimo de 5 anos do NGS2; o prazo dos snapshots e o expurgo após pedido de exclusão não estão fechados. Recomendação: snapshots com retenção suficiente para a recuperação de 1 hora e para o cumprimento de guarda legal, com expurgo só depois do prazo e do bloqueio legal.
- **Ferramenta e limites da captura de tela:** Playwright é a referência do stack, mas o escopo de telas capturadas e o armazenamento dos artefatos no CI dependem de [ARQUITETURA.md](../ARQUITETURA.md). Recomendação: captura local e artefato de CI sem dado real.
- **Limites de upload do storage:** cada módulo define tipos e tamanhos; a fundação precisa de um padrão configurável. Recomendação: limite por módulo com recusa antes da gravação e mensagem clara, sem valor fixo inventado aqui.
- **Gestão de chaves de criptografia:** não está decidido se usa chave gerenciada pelo provedor em São Paulo ou chave própria com rotação. Recomendação: chave gerenciada em São Paulo com rotação documentada, reavaliando se algum cliente exigir chave própria.
- **Escopo exato do CI automático:** quais verificações são obrigatórias para merge (lint, tipos, unitários, integração, build e captura) precisa fechar junto com a fatia F8. Recomendação: todos os testes que não são E2E e o build são obrigatórios; E2E fica fora do automático.
