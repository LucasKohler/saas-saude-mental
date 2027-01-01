# Tasks: plano-modulos

## Onda 1

- [x] 1.1 [worker] Produzir o mapa revisado dos módulos em `docs/plano/MODULOS.md` (escopo, slugs canônicos, dependências em grafo acíclico, o que pode andar em paralelo, ordem recomendada com motivo, divergências de `docs/ROADMAP.md` frente a `docs/DECISOES.md` e `docs/prototipo/INVENTARIO.md`, e o que fica fora), sem datas/meses e sem código de produto.
  - ALVOS: `docs/plano/MODULOS.md`
  - DEPENDE DE: nada
  - REF: `docs/plano/PEDIDO.md`, `README.md`, `docs/DECISOES.md`, `docs/ROADMAP.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar aciclicidade do grafo, ausência de datas/meses, slugs kebab-case e registro explícito de divergências do roadmap e itens fora de escopo)

> **Portão obrigatório entre Onda 1 e Onda 2:** após o merge de `1.1` na `dev`, o orquestrador abre portão `DECISÃO:` (e avisa a fábrica) aguardando aprovação do Lucas sobre `docs/plano/MODULOS.md` antes de lançar qualquer tarefa da Onda 2. Se o Lucas juntar, dividir ou renomear módulos, ajustar os `ALVOS` da Onda 2 antes de despachar os workers.

## Onda 2

- [ ] 2.1 [worker] Redigir a base técnica comum em `docs/plano/ARQUITETURA.md` cobrindo estrutura do repositório, modelo de dados de alto nível (com as duas camadas separadas do psicólogo — prontuário 20 anos e registro documental 5 anos — e preparo estrutural para o terceiro cofre futuro do psiquiatra), matriz de permissões por papel e RLS, ambientes, estratégia de testes (incluindo E2E implementado com execução local liberada e fora do CI automático, rodando no CI apenas quando o Lucas autorizar por label `e2e` ou execução manual), captura de tela e design system em código.
  - ALVOS: `docs/plano/ARQUITETURA.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `README.md`, `docs/DECISOES.md`, `docs/design-system/README.md`, `docs/design-system/movimento.md`, `docs/pesquisas/04-normas-e-precos.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar aderência à stack de `README.md`/`docs/DECISOES.md`, separação dos cofres, RLS por papel, política de E2E implementado local + sob autorização no CI e ausência de código de produto)

- [ ] 2.2 [worker] Detalhar os módulos de fundação, contas/acesso e administração interna seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite e permissão negada), dados/retenção, degradação, riscos, fatias (incluindo em `fundacao.md` a estrutura da suíte E2E local + gatilho manual/label no CI fora do CI automático) e pendências.
  - ALVOS: `docs/plano/modulos/fundacao.md`, `docs/plano/modulos/contas-e-acesso.md`, `docs/plano/modulos/administracao-interna.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/design-system/README.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/` e cenários de erro, limite e permissão negada)

- [ ] 2.3 [worker] Detalhar os módulos de pacientes/vínculo, consentimento/LGPD e ficha/contrato/documentos seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite e permissão negada), dados/retenção, degradação, riscos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/pacientes-e-vinculo.md`, `docs/plano/modulos/consentimento-e-lgpd.md`, `docs/plano/modulos/ficha-contrato-e-documentos.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/pesquisas/04-normas-e-precos.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/` e cenários de erro, limite e permissão negada)

- [ ] 2.4 [worker] Detalhar os módulos do espaço clínico do paciente (registros do paciente, tarefas/escalas e crise/segurança) seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite, uso offline e permissão negada), dados/retenção, degradação, riscos clínicos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/registros-do-paciente.md`, `docs/plano/modulos/tarefas-e-escalas.md`, `docs/plano/modulos/crise-e-seguranca.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/prototipo/REVISAO.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/`, acesso fixo ao plano de segurança e avisos só no horário do psicólogo)

- [ ] 2.5 [worker] Detalhar os módulos de agenda/sessão, mensagens e relatório para o psiquiatra seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite, link/senha expirados e permissão negada), dados/retenção, degradação, riscos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/agenda-e-sessao.md`, `docs/plano/modulos/mensagens.md`, `docs/plano/modulos/relatorio-para-psiquiatra.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/`, WhatsApp oficial só utilidade sem conteúdo clínico e relatório somente leitura)

- [ ] 2.6 [worker] Detalhar os módulos de prontuário, briefing/histórico e IA/créditos seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite, falta de créditos e permissão negada), dados/retenção (20 anos e 5 anos), degradação, riscos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/prontuario.md`, `docs/plano/modulos/briefing-e-historico.md`, `docs/plano/modulos/ia-e-creditos.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/pesquisas/04-normas-e-precos.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/`, IA opcional revisável antes da assinatura e ausência de "100% no Brasil")

- [ ] 2.7 [worker] Detalhar os módulos de financeiro do consultório, assinatura da plataforma e clínica seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro de pagamento, limite de plano grátis, recepção sem dado clínico e permissão negada), dados/retenção, degradação, riscos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/financeiro-do-consultorio.md`, `docs/plano/modulos/assinatura-da-plataforma.md`, `docs/plano/modulos/clinica.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/pesquisas/04-normas-e-precos.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/`, Asaas/Pix Automático, Receita Saúde e isolamento clínico da recepção)

- [ ] 2.8 [worker] Detalhar os módulos de relógio/sono, assistente do paciente e site público seguindo exatamente as 9 seções padronizadas do `design.md`, com cenários `WHEN`/`THEN` (incluindo erro, limite, escopo restrito do assistente e permissão negada), dados/retenção, degradação, riscos, fatias e pendências.
  - ALVOS: `docs/plano/modulos/relogio-e-sono.md`, `docs/plano/modulos/assistente-do-paciente.md`, `docs/plano/modulos/site-publico.md`
  - DEPENDE DE: 1.1
  - REF: `docs/plano/MODULOS.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`, `openspec/changes/plano-modulos/design.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar as 9 seções H2 obrigatórias em cada arquivo, caminhos reais em `docs/prototipo/telas/`, assistente só do paciente sem prontuário/escalas e rascunhos jurídicos pendentes de advogado)

## Onda 3

- [ ] 3.1 [worker] Produzir a matriz de cobertura completa em `docs/plano/COBERTURA.md`, mapeando todas as 67 funcionalidades de `docs/funcionalidades/painel.html` e todos os 125 artefatos de `docs/prototipo/INVENTARIO.md` (91 telas, 19 painéis laterais e 15 estados) para o módulo em `docs/plano/modulos/<modulo>.md` ou para `fora` com motivo explícito, verificando 100% de cobertura sem órfãos nem links quebrados.
  - ALVOS: `docs/plano/COBERTURA.md`
  - DEPENDE DE: 1.1, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8
  - REF: `docs/plano/MODULOS.md`, `docs/plano/modulos/`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/prototipo/telas/`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; conferir contagem exata de 67/67 funcionalidades e 125/125 itens do inventário mapeados e existência de todos os links relativos)

- [ ] 3.2 [worker] Consolidar todas as decisões em aberto em `docs/plano/DECISOES-PENDENTES.md`, reunindo as pendências já conhecidas do pedido e todas as levantadas em `MODULOS.md`, `ARQUITETURA.md` e nos 21 arquivos de `docs/plano/modulos/`, com contexto, opções, recomendação, consequência e módulos/changes impactados.
  - ALVOS: `docs/plano/DECISOES-PENDENTES.md`
  - DEPENDE DE: 1.1, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8
  - REF: `docs/plano/PEDIDO.md`, `docs/plano/MODULOS.md`, `docs/plano/ARQUITETURA.md`, `docs/plano/modulos/`, `docs/DECISOES.md`, `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md`
  - VALIDADOR: `npm test` (sem `package.json` ainda; verificar presença das 3 pendências conhecidas do `PEDIDO.md`, consolidação completa da seção 9 de todos os módulos, recomendação e consequência em cada item)

## Workflow follow-up

- Arquivar o change `plano-modulos` após o merge de todas as fatias na `dev` e registrar 1 `retain` no Hindsight.
- Abrir um change OpenSpec próprio para cada módulo aprovado em `docs/plano/MODULOS.md`, seguindo a ordem recomendada.

Próximo passo: sessão nova de agy neste worktree, pedindo: aplicar plano-modulos.
