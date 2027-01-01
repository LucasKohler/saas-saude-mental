# planejamento-modulos Specification

## Purpose

Define a estrutura, o conteúdo obrigatório, a rastreabilidade de cobertura, a aciclicidade de dependências e a governança de decisões dos documentos de planejamento modular em `docs/plano/`.

## Requirements

### Requirement: Mapa dos módulos e ordem acíclica
The planning suite SHALL provide `docs/plano/MODULOS.md` defining all modules of the application, their boundaries, dependencies, parallelism, and recommended build order without calendar dates, and SHALL require Lucas's approval before module detailing begins.

#### Scenario: Mapa revisado sem ciclos nem datas
- **WHEN** `docs/plano/MODULOS.md` é inspecionado
- **THEN** cada módulo possui slug canônico (kebab-case), escopo claro, dependências explícitas, indicação do que pode rodar em paralelo e posição na ordem recomendada com motivo
- **AND** nenhum módulo depende direta ou transitivamente de outro que venha depois dele na ordem recomendada (grafo acíclico)
- **AND** não há estimativas em meses ou datas de calendário
- **AND** eventuais divergências encontradas em relação a `docs/ROADMAP.md` (em face de `docs/DECISOES.md` e `docs/prototipo/INVENTARIO.md`) estão registradas explicitamente

#### Scenario: Portão de aprovação antes do detalhamento
- **WHEN** `docs/plano/MODULOS.md` é entregue na Onda 1
- **THEN** nenhuma página em `docs/plano/modulos/<modulo>.md` é iniciada antes de o Lucas aprovar o mapa (ou aprovar ajustes nos módulos)

### Requirement: Estrutura obrigatória de cada página de módulo
The planning suite SHALL provide one Markdown file at `docs/plano/modulos/<modulo>.md` for every module approved in `docs/plano/MODULOS.md`, containing all required engineering planning sections.

#### Scenario: Página de módulo completa
- **WHEN** qualquer arquivo `docs/plano/modulos/<modulo>.md` é verificado
- **THEN** o arquivo contém todas as seções obrigatórias:
  1. Problema e quem usa
  2. Funcionalidades cobertas (com o nome exato usado em `docs/funcionalidades/painel.html`)
  3. Telas do protótipo cobertas (com o caminho exato do arquivo em `docs/prototipo/telas/` e referência ao `INVENTARIO.md`)
  4. Cenários de aceite em formato `WHEN` / `THEN`, incluindo explicitamente casos de erro, limite e permissão negada
  5. Dados guardados, quem lê, quem escreve e prazos de retenção/guarda (LGPD e normas CFP)
  6. Integrações externas e comportamento degradado quando cada integração cair
  7. Riscos (sigilo, dinheiro, crise, norma) e estratégia de reversão (como desfazer)
  8. Fatias de implementação com dependências e trilha prevista (Mínima, Direta, Curta ou Completa)
  9. O que ficou sem decisão (ou registro explícito de "nenhuma pendência")

#### Scenario: Cenários negativos obrigatórios
- **WHEN** a seção de cenários de aceite de um módulo é revisada
- **THEN** há pelo menos um cenário `WHEN` / `THEN` para erro operacional ou de integração, um para limite/validação e um para permissão negada

### Requirement: Base técnica comum
The planning suite SHALL provide `docs/plano/ARQUITETURA.md` establishing the shared technical foundation aligned with `README.md` and `docs/DECISOES.md`.

#### Scenario: Cobertura dos pilares arquiteturais
- **WHEN** `docs/plano/ARQUITETURA.md` é inspecionado
- **THEN** define estrutura do repositório, modelo de dados de alto nível, matriz de permissões por papel com RLS, ambientes (local, homologação, produção), estratégia de testes (incluindo E2E implementado com execução local liberada e fora do CI automático, rodando no CI apenas quando o Lucas autorizar por label `e2e` ou execução manual), captura de tela para gate visual e estratégia do design system em código (verde e azul de `docs/design-system/README.md`)
- **AND** preserva explicitamente as duas camadas separadas do psicólogo (prontuário com guarda de 20 anos e registro documental privado com guarda de 5 anos)
- **AND** demonstra que o desenho de dados permite adicionar futuramente a área própria do psiquiatra em um terceiro cofre separado, sem refatoração destrutiva

### Requirement: Rastreabilidade total na matriz de cobertura
The planning suite SHALL provide `docs/plano/COBERTURA.md` mapping every feature in `docs/funcionalidades/painel.html` and every prototype artifact in `docs/prototipo/INVENTARIO.md` either to a module or to "fora" with a documented reason.

#### Scenario: Cobertura de 100% sem órfãos
- **WHEN** `docs/plano/COBERTURA.md` é conferido contra `docs/funcionalidades/painel.html` e `docs/prototipo/INVENTARIO.md`
- **THEN** todas as 67 funcionalidades do painel e todos os 125 arquivos do inventário (91 telas, 19 painéis laterais e 15 estados) aparecem na matriz
- **AND** cada item aponta para um módulo existente em `docs/plano/modulos/<modulo>.md` ou para `fora` acompanhado do motivo explícito
- **AND** não há itens órfãos nem links quebrados para arquivos inexistentes

### Requirement: Lista consolidada de decisões pendentes
The planning suite SHALL provide `docs/plano/DECISOES-PENDENTES.md` aggregating all open decisions into a single list with recommendation and consequence.

#### Scenario: Consolidação de decisões conhecidas e descobertas
- **WHEN** `docs/plano/DECISOES-PENDENTES.md` é inspecionado
- **THEN** inclui obrigatoriamente as pendências já conhecidas do pedido (nome do produto, preço do plano Clínica e tamanho do plano grátis, advogado para termos e política de privacidade) e todas as pendências levantadas em `MODULOS.md`, `ARQUITETURA.md` e nas páginas de módulos
- **AND** cada item apresenta contexto, recomendação, consequência da escolha e quais módulos/changes futuros dependem da decisão

### Requirement: Limites de escopo e fidelidade às decisões fechadas
The planning suite MUST NOT introduce product code, external accounts, costs, or contradictions with already decided product constraints.

#### Scenario: Respeito às restrições do pedido
- **WHEN** o conjunto de arquivos produzidos pelo change é verificado
- **THEN** nenhum arquivo de código de produto, configuração de conta externa ou gasto é criado
- **AND** a área própria do psiquiatra, a opção "100% processado no Brasil" e o conector de casos do psicólogo com Claude/ChatGPT permanecem explicitamente fora de escopo
- **AND** a stack e fornecedores definidos em `README.md` e `docs/DECISOES.md` não são substituídos (eventuais problemas encontrados são registrados como decisão em `DECISOES-PENDENTES.md`)
- **AND** o visual permanece fiel ao design system verde e azul sem redesenho de telas
- **AND** a estratégia de E2E está prevista para implementação nos módulos futuros, com execução local permitida e fora do CI automático (rodando no CI somente mediante autorização do Lucas, ex.: label `e2e` ou execução manual)
