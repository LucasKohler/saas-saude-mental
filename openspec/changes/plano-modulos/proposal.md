Orquestrador: agy · Revisor: agy
Trilha: Completa
Dependências novas: nenhuma
Migração: nenhuma

# Proposal: plano-modulos

## Why

O repositório já consolida 29 decisões de produto (`docs/DECISOES.md`), o roadmap por etapas (`docs/ROADMAP.md`), 67 funcionalidades (`docs/funcionalidades/painel.html`), 125 artefatos de protótipo (`docs/prototipo/INVENTARIO.md`) e o design system (`docs/design-system/README.md`), mas ainda não existe um plano modular unificado que traduza esse material em módulos de engenharia com fronteiras claras, dependências acíclicas, cenários verificáveis, base técnica comum, cobertura completa e decisões pendentes centralizadas. Sem esse plano aprovado, não é possível derivar os changes individuais de implementação de cada módulo com segurança e sem retrabalho.

## What Changes

Criar o planejamento completo de todos os módulos da aplicação em `docs/plano/`, sem código de produto, sem criação de contas externas e sem custos:

1. **Mapa dos módulos** (`docs/plano/MODULOS.md`): revisão dos 21 módulos de partida do pedido, definindo escopo, slugs canônicos, grafo de dependências acíclico, paralelismo, ordem recomendada com justificativa e divergências encontradas em relação a `docs/ROADMAP.md`. **Portão obrigatório:** aguardar aprovação do Lucas sobre o mapa antes de detalhar os módulos.
2. **Base técnica comum** (`docs/plano/ARQUITETURA.md`): estrutura do repositório, modelo de dados de alto nível (com separação das duas camadas do psicólogo e preparo estrutural para o terceiro cofre futuro do psiquiatra), permissões por papel e RLS, ambientes, estratégia de testes (incluindo suíte E2E implementada para execução local e fora do CI automático — rodando no CI apenas quando o Lucas autorizar, por exemplo por label `e2e` ou execução manual), captura de tela e design system em código.
3. **Detalhamento por módulo** (`docs/plano/modulos/<modulo>.md`): uma página padronizada por módulo aprovado, cobrindo problema e usuários, funcionalidades do painel, telas do protótipo (com caminhos exatos), cenários de aceite (WHEN/THEN incluindo erro, limite e permissão negada), dados e retenção/LGPD, integrações externas e degradação, riscos e reversão, fatias de implementação com trilha prevista, e decisões em aberto.
4. **Matriz de cobertura** (`docs/plano/COBERTURA.md`): mapeamento 100% rastreável de cada uma das 67 funcionalidades do painel e de cada um dos 125 itens do inventário do protótipo (91 telas, 19 painéis laterais e 15 estados) para o módulo responsável ou para "fora" com motivo.
5. **Lista consolidada de decisões** (`docs/plano/DECISOES-PENDENTES.md`): documento único com todas as decisões em aberto para o Lucas, cada uma com contexto, recomendação, consequência e módulos afetados.

### Fora de escopo

- Qualquer código de produto (`src/`, `apps/`, `packages/`, migrações SQL executáveis ou `package.json`).
- Criação de contas em serviços externos (Supabase, AWS, Groq, Asaas, Meta/WhatsApp, Google, Open Wearables) ou qualquer gasto.
- Alteração de CI (`.github/workflows/`), `.agents/validadores.txt` ou permissões (`opencode.jsonc`).
- Área própria do psiquiatra (exame do estado mental, prescrição Memed/Prescri/SNCR, alertas de exames, nota de handoff, teleconsulta médica, ICP-Brasil, registro médico de IA e recibo de reembolso) — apenas garantindo na arquitetura de dados que ela possa entrar depois com cofre separado.
- Opção "100% processado no Brasil" e conector MCP/Claude/ChatGPT para o psicólogo (já descartados em `docs/DECISOES.md`).
- Redesenho de telas do protótipo ou troca de stack/fornecedores já decididos.
- Execução automática de testes E2E no CI (o plano prevê a suíte E2E implementada para rodar localmente e no CI apenas quando o Lucas autorizar, por label `e2e` ou disparo manual; este change em si não escreve código nem executa E2E).

### Risco e como desfazer

- **Risco:** divergência entre o plano escrito e as decisões já fechadas (`docs/DECISOES.md` e `docs/prototipo/INVENTARIO.md`), omissão de funcionalidades/telas, dependências circulares entre módulos ou corte inadequado de fatias. Mitigação: portão explícito do Lucas no mapa (`MODULOS.md`), validação determinística de cobertura em `COBERTURA.md` e revisão cruzada por sessão nova do revisor (`agy --effort high`).
- **Como desfazer:** `git revert` dos commits/PRs das fatias em `docs/plano/` basta, pois não há código de produção, migração de banco nem efeito externo.

### Lista de fatias

- **Onda 1 (portão do Lucas ao final):**
  - `1.1` Mapa dos módulos (`docs/plano/MODULOS.md`).
- **Onda 2 (em paralelo após aprovação do mapa):**
  - `2.1` Base técnica comum (`docs/plano/ARQUITETURA.md`).
  - `2.2` Módulos de fundação, acesso e administração (`fundacao`, `contas-e-acesso`, `administracao-interna`).
  - `2.3` Módulos de vínculo, LGPD e documentação (`pacientes-e-vinculo`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`).
  - `2.4` Módulos de espaço clínico do paciente (`registros-do-paciente`, `tarefas-e-escalas`, `crise-e-seguranca`).
  - `2.5` Módulos de atendimento e comunicação (`agenda-e-sessao`, `mensagens`, `relatorio-para-psiquiatra`).
  - `2.6` Módulos de prontuário e inteligência clínica (`prontuario`, `briefing-e-historico`, `ia-e-creditos`).
  - `2.7` Módulos financeiros e de clínica (`financeiro-do-consultorio`, `assinatura-da-plataforma`, `clinica`).
  - `2.8` Módulos de integrações do paciente e site (`relogio-e-sono`, `assistente-do-paciente`, `site-publico`).
- **Onda 3 (em paralelo após Onda 2):**
  - `3.1` Matriz de cobertura completa (`docs/plano/COBERTURA.md`).
  - `3.2` Lista consolidada de decisões pendentes (`docs/plano/DECISOES-PENDENTES.md`).

## Capabilities

### New Capabilities
- `planejamento-modulos`: Estrutura, conteúdo obrigatório, rastreabilidade de cobertura, aciclicidade de dependências e governança de decisões dos documentos de planejamento em `docs/plano/`.

### Modified Capabilities
<!-- Nenhuma capability existente em openspec/specs/ -->

## Impact

- **Arquivos criados:** `docs/plano/MODULOS.md`, `docs/plano/ARQUITETURA.md`, `docs/plano/modulos/<modulo>.md` (um por módulo aprovado), `docs/plano/COBERTURA.md` e `docs/plano/DECISOES-PENDENTES.md`.
- **Referências lidas (somente leitura):** `README.md`, `docs/plano/PEDIDO.md`, `docs/DECISOES.md`, `docs/ROADMAP.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/prototipo/REVISAO.md`, `docs/prototipo/telas/`, `docs/design-system/README.md`, `docs/design-system/movimento.md` e `docs/pesquisas/`.
- **Desdobramento futuro:** Após aprovação e merge deste plano na `dev`, cada módulo em `docs/plano/MODULOS.md` será aberto como um change OpenSpec próprio na fila da fábrica no Orca.
