# Design: plano-modulos

## Context

Veja `proposal.md` para motivação e escopo, e `specs/planejamento-modulos/spec.md` para os requisitos verificáveis.

O repositório hoje contém apenas documentação de produto e protótipos (`README.md`, `docs/DECISOES.md`, `docs/ROADMAP.md`, `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, `docs/prototipo/telas/*.html`, `docs/design-system/`, `docs/pesquisas/`). Ainda não existe `package.json` nem código de produto. O CI (`.github/workflows/validar.yml`) reconhece mudanças exclusivas em `docs/` e `openspec/` como fora de `codigo` e pula `npm test` até a Fundação existir.

## Goals / Non-Goals

**Goals:**
- Estabelecer um contrato fixo de formato e nomenclatura (slugs, seções e links relativos) para que até 8 fatias da Onda 2 sejam escritas em paralelo por workers independentes sem conflito de arquivos nem desalinhamento terminológico.
- Garantir a parada explícita para aprovação do Lucas após a Onda 1 (`docs/plano/MODULOS.md`) antes de iniciar a Onda 2.
- Permitir verificação determinística de integridade (seções obrigatórias, links relativos válidos, grafo de dependências acíclico e cobertura 100% das 67 funcionalidades e 125 itens do inventário).

**Non-Goals:**
- Definir implementação de código, schemas SQL executáveis ou infraestrutura provisionada (isso pertence aos changes futuros de cada módulo, começando por `fundacao`).
- Alterar `docs/DECISOES.md`, `docs/ROADMAP.md`, `docs/prototipo/` ou `.github/workflows/`.

## Decisions

1. **Contrato de slugs canônicos fixado na Onda 1 (`docs/plano/MODULOS.md`)**
   - *Escolha:* Os 21 módulos de partida do `docs/plano/PEDIDO.md` recebem slugs kebab-case previsíveis em `docs/plano/MODULOS.md` (`fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `registros-do-paciente`, `tarefas-e-escalas`, `crise-e-seguranca`, `agenda-e-sessao`, `mensagens`, `prontuario`, `briefing-e-historico`, `ia-e-creditos`, `financeiro-do-consultorio`, `assinatura-da-plataforma`, `clinica`, `relatorio-para-psiquiatra`, `relogio-e-sono`, `assistente-do-paciente`, `site-publico`, `administracao-interna`). Se o Lucas aprovar junção, divisão ou renomeação no portão da Onda 1, o orquestrador atualiza os ALVOS das tarefas da Onda 2 antes de lançá-las.
   - *Alternativa descartada:* Cada worker escolher nomes de arquivos por conta própria — causaria links quebrados em `COBERTURA.md` e `ARQUITETURA.md`.

2. **Agrupamento de 3 módulos por fatia na Onda 2**
   - *Escolha:* Agrupar os 21 módulos em 7 fatias coesas de 3 módulos cada (`2.2` a `2.8`), rodando em paralelo com `2.1` (`ARQUITETURA.md`).
   - *Motivo:* Evita 21 ciclos separados de PR/CI/revisão para arquivos puramente documentais, mantém cada worker bem abaixo de ~100 chamadas e preserva zero sobreposição de arquivos entre tarefas da mesma onda.
   - *Alternativa descartada:* 1 módulo por fatia (overhead excessivo de PR e revisão) ou todos os 21 módulos numa única fatia (ultrapassaria o orçamento de contexto e chamadas de um único worker).

3. **Arquivo dedicado para a lista consolidada de decisões**
   - *Escolha:* Salvar a lista única de decisões em `docs/plano/DECISOES-PENDENTES.md` (separado de `docs/DECISOES.md`, que é a exportação versionada das 29 decisões já tomadas).
   - *Alternativa descartada:* Editar `docs/DECISOES.md` — misturaria pendências novas com o registro exportado do painel interativo.

4. **Validação sem código executável e política de E2E no plano**
   - *Escolha:* Não modificar `.agents/validadores.txt` nem `.github/workflows/validar.yml` neste change. Cada PR declara `Sem prova de falha: documentação pura de planejamento, sem código de produto nem mudança de comportamento executável`, e o aceite verifica deterministamente presença das seções obrigatórias, caminhos reais em `docs/prototipo/telas/`, aciclicidade do grafo e contagem 67/67 funcionalidades + 125/125 artefatos de protótipo.
   - *Política de E2E a documentar em `ARQUITETURA.md` e nas fatias dos módulos:* a aplicação prevê suíte E2E implementada para os fluxos críticos, liberada para execução local e **fora do CI automático**, sendo acionada no CI apenas quando o Lucas autorizar (por exemplo, via label `e2e`, `workflow_dispatch` / execução manual ou autorização registrada no PR).

## Paralelismo

1. **Arquivos que cada fatia toca:**
   - `1.1`: `docs/plano/MODULOS.md`
   - `2.1`: `docs/plano/ARQUITETURA.md`
   - `2.2`: `docs/plano/modulos/fundacao.md`, `docs/plano/modulos/contas-e-acesso.md`, `docs/plano/modulos/administracao-interna.md`
   - `2.3`: `docs/plano/modulos/pacientes-e-vinculo.md`, `docs/plano/modulos/consentimento-e-lgpd.md`, `docs/plano/modulos/ficha-contrato-e-documentos.md`
   - `2.4`: `docs/plano/modulos/registros-do-paciente.md`, `docs/plano/modulos/tarefas-e-escalas.md`, `docs/plano/modulos/crise-e-seguranca.md`
   - `2.5`: `docs/plano/modulos/agenda-e-sessao.md`, `docs/plano/modulos/mensagens.md`, `docs/plano/modulos/relatorio-para-psiquiatra.md`
   - `2.6`: `docs/plano/modulos/prontuario.md`, `docs/plano/modulos/briefing-e-historico.md`, `docs/plano/modulos/ia-e-creditos.md`
   - `2.7`: `docs/plano/modulos/financeiro-do-consultorio.md`, `docs/plano/modulos/assinatura-da-plataforma.md`, `docs/plano/modulos/clinica.md`
   - `2.8`: `docs/plano/modulos/relogio-e-sono.md`, `docs/plano/modulos/assistente-do-paciente.md`, `docs/plano/modulos/site-publico.md`
   - `3.1`: `docs/plano/COBERTURA.md`
   - `3.2`: `docs/plano/DECISOES-PENDENTES.md`

2. **Arquivos disputados e saída:**
   - `docs/plano/MODULOS.md` (mapa e lista de slugs): resolvido inteiro na Onda 1 (`1.1`) antes de qualquer detalhamento.
   - `docs/plano/COBERTURA.md` (matriz global) e `docs/plano/DECISOES-PENDENTES.md` (lista global de decisões): em vez de cada fatia da Onda 2 editar esses índices compartilhados, cada página em `docs/plano/modulos/<modulo>.md` declara localmente suas funcionalidades, telas e pendências, e as tarefas `3.1` e `3.2` consolidam tudo na Onda 3 sem disputa de arquivo.
   - Nenhuma tarefa na mesma onda compartilha caminho em `ALVOS`.

3. **Contratos entre as partes:**
   - Cada arquivo em `docs/plano/modulos/<modulo>.md` segue exatamente os 9 títulos H2 padronizados:
     1. `## 1. Problema e quem usa`
     2. `## 2. Funcionalidades cobertas`
     3. `## 3. Telas do protótipo cobertas`
     4. `## 4. Cenários de aceite`
     5. `## 5. Dados, acessos e retenção`
     6. `## 6. Integrações externas e degradação`
     7. `## 7. Riscos e como desfazer`
     8. `## 8. Fatias de implementação`
     9. `## 9. Decisões em aberto`
   - Referências cruzadas entre módulos usam sempre o slug canônico definido em `docs/plano/MODULOS.md` e links relativos `./<slug>.md` (ou `../ARQUITETURA.md`).
   - Referências a telas usam o nome do inventário (`docs/prototipo/INVENTARIO.md`) seguido do caminho exato `docs/prototipo/telas/<arquivo>.html` (ou nota explícita quando for painel lateral/estado embutido em arquivo específico).

4. **O que é sequencial mesmo e por quê:**
   - **Onda 1 (`1.1`) tem 1 tarefa só:** o `docs/plano/PEDIDO.md` exige explicitamente entregar `docs/plano/MODULOS.md` primeiro e aguardar aprovação do Lucas antes de detalhar os módulos. Todas as tarefas da Onda 2 dependem dos slugs, fronteiras e ordem aprovados em `1.1`.
   - **Onda 3 (`3.1` e `3.2`) espera a Onda 2 inteira:** a matriz de cobertura (`3.1`) e a lista consolidada de decisões (`3.2`) precisam ler `ARQUITETURA.md` e todas as páginas de `docs/plano/modulos/*.md` já mergeadas na `dev` para auditar 100% de cobertura e evitar lacunas.

## Risks / Trade-offs

- **[Risco] Lucas alterar a divisão de módulos no portão após a Onda 1** → *Mitigação:* Onda 2 só começa após o portão resolvido; se algum módulo for fundido ou dividido, o orquestrador ajusta os ALVOS das tarefas da Onda 2 antes de despachar os workers.
- **[Risco] Alinhamento entre `ARQUITETURA.md` (`2.1`) e os módulos (`2.2`–`2.8`) rodando em paralelo na Onda 2** → *Mitigação:* Ambos seguem a mesma fonte única de verdade (`docs/DECISOES.md`, `README.md` e `docs/plano/MODULOS.md`); divergências residuais são apontadas e corrigidas na revisão cruzada ou na Onda 3.
- **[Risco] Painéis laterais ou estados do inventário não terem arquivo `.html` isolado** → *Mitigação:* Os workers verificam os arquivos reais em `docs/prototipo/telas/` antes de citar caminhos, registrando o arquivo real onde o painel/estado aparece e validando em `COBERTURA.md`.
