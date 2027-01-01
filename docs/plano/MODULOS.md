# Mapa dos módulos

Onda 1 do change plano-modulos. Este arquivo é o mapa revisado dos módulos da aplicação completa, para o portão de aprovação do Lucas antes do detalhamento de cada módulo na Onda 2. Não há código de produto nesta onda: só a fronteira, as dependências, as ondas de execução paralela e a ordem recomendada de construção.

Base de leitura: `docs/plano/PEDIDO.md`, `README.md`, `docs/DECISOES.md`, `docs/ROADMAP.md`, `docs/funcionalidades/painel.html` e `docs/prototipo/INVENTARIO.md`. Quando `docs/ROADMAP.md` divergir de `docs/DECISOES.md` ou do inventário, prevalecem os dois últimos e a divergência está registrada na seção 6.

Regras deste mapa:

- É a aplicação completa, não um MVP. Nenhum módulo foi cortado por motivo de MVP.
- Sem datas, sem marcos de calendário e sem estimativas de prazo. A ordem depende apenas de dependências técnicas e de metas de saída.
- Todos os slugs são canônicos, em kebab-case, e são a única forma de citar módulos nas dependências.
- Nenhum módulo depende de outro que venha igual ou depois dele na ordem recomendada.

## 1. Decisão sobre os 21 módulos de partida

Os 21 módulos de partida foram **mantidos, um a um, sem juntar nem dividir**. Os slugs canônicos são exatamente os da referência do pedido.

**Por que manter os 21:**

- Cada módulo já corresponde a um limite coeso de responsabilidade, de guarda ou de integração externa. Juntar `prontuario` com `ficha-contrato-e-documentos`, por exemplo, misturaria as duas camadas de guarda (prontuário e registro documental, com prazos e permissões diferentes) com os documentos emitidos e os arquivos de teste, que têm regras próprias de emissão e cópia. Juntar `financeiro-do-consultorio` com `assinatura-da-plataforma` misturaria o dinheiro do psicólogo com o dinheiro da plataforma e dois fluxos de cobrança distintos. Juntar `administracao-interna` com qualquer módulo clínico quebraria a regra de que a equipe interna nunca vê conteúdo clínico.
- Dividir qualquer um deles criaria módulos artificiais sem fronteira de dados ou de permissão própria. Por exemplo, `mensagens` é um módulo de canal (saída, status, reenvio, opt-in) e não deve ser fatiado por caso de uso; `ia-e-creditos` é a capacidade de IA mais o livro de créditos, e não deve ser fatiado por tipo de rascunho.
- O que foi ajustado é a **clareza de fronteira** e a **ordem**. Os 21 nomes ficam; três fronteiras foram explicitadas para evitar ciclos e ambiguidade:
  - `mensagens` é só canal e caixa de saída: não guarda conteúdo clínico nem decide o que enviar. Quem decide o texto e o momento é o módulo dono do fato (`agenda-e-sessao`, `registros-do-paciente`, `tarefas-e-escalas`, `crise-e-seguranca`, `pacientes-e-vinculo`), e `ficha-contrato-e-documentos` guarda os modelos de texto editáveis.
  - `ia-e-creditos` é capacidade de IA mais o livro de créditos e compra de créditos: não é dono de diário, prontuário, briefing nem evolução. Recebe dados pseudonimizados, devolve rascunho com citações e debita créditos. `assinatura-da-plataforma` é dona de planos, assinatura recorrente, gateway Asaas e cancelamento; `ia-e-creditos` usa a porta de pagamento dela.
  - `consentimento-e-lgpd` é dona da camada consentida, do registro de consentimento granular, da exportação LGPD e das visões "o que é compartilhado" e "quem viu meus dados". O `fundacao` entrega a trilha de auditoria e o isolamento por linha; `contas-e-acesso` é dona da autenticação, do segundo fator, da sessão curta e dos papéis.
- **Reordenação:** a ordem de partida do pedido era uma lista de escopo, não uma ordem de construção. Este mapa reordena por dependência real: `mensagens` e `assinatura-da-plataforma` sobem para a Onda 3 porque vários módulos dependem do canal e da porta de pagamento; `site-publico` sobe para a Onda 6 porque só depende de base, contas, consentimento e catálogo de planos, e não precisa esperar o núcleo clínico; `financeiro-do-consultorio` vem depois de `agenda-e-sessao` porque cobra sessões, faltas e pacotes; `clinica` vem depois de agenda e financeiro porque a recepção e os repasses dependem deles; `administracao-interna` fecha a fila porque audita contas, planos, falhas e clínicas de todos os módulos anteriores.
- **Terceiro cofre:** o desenho de `fundacao`, `contas-e-acesso` e `consentimento-e-lgpd` já nasce com isolamento por cofre extensível a três cofres, embora só dois fiquem ativos neste mapa (cofre do psicólogo e camada consentida). O cofre do psiquiatra é fora de escopo e está detalhado na seção 7.

## 2. Resumo dos módulos, dependências e ondas

A ordem recomendada é a concatenação das ondas na ordem em que aparecem. Dentro de uma mesma onda, os módulos podem ser construídos em paralelo, porque nenhum depende de outro da mesma onda.

| # | Onda | Slug canônico | Nome | Depende de (somente slugs canônicos) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | `fundacao` | Fundação | nenhuma |
| 2 | 2 | `contas-e-acesso` | Contas e acesso | `fundacao` |
| 3 | 3 | `mensagens` | Mensagens | `fundacao`, `contas-e-acesso` |
| 4 | 3 | `assinatura-da-plataforma` | Assinatura da plataforma | `fundacao`, `contas-e-acesso` |
| 5 | 4 | `pacientes-e-vinculo` | Pacientes e vínculo | `fundacao`, `contas-e-acesso`, `mensagens`, `assinatura-da-plataforma` |
| 6 | 5 | `consentimento-e-lgpd` | Consentimento e LGPD | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `assinatura-da-plataforma` |
| 7 | 6 | `ficha-contrato-e-documentos` | Ficha, contrato e documentos | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens` |
| 8 | 6 | `crise-e-seguranca` | Crise e segurança | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens` |
| 9 | 6 | `ia-e-creditos` | IA e créditos | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `assinatura-da-plataforma` |
| 10 | 6 | `site-publico` | Site público | `fundacao`, `contas-e-acesso`, `consentimento-e-lgpd`, `assinatura-da-plataforma` |
| 11 | 7 | `registros-do-paciente` | Registros do paciente | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `crise-e-seguranca`, `ia-e-creditos` |
| 12 | 7 | `tarefas-e-escalas` | Tarefas e escalas | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `crise-e-seguranca` |
| 13 | 7 | `agenda-e-sessao` | Agenda e sessão | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `ficha-contrato-e-documentos`, `crise-e-seguranca`, `ia-e-creditos` |
| 14 | 7 | `prontuario` | Prontuário | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `ia-e-creditos` |
| 15 | 8 | `financeiro-do-consultorio` | Financeiro do consultório | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `ficha-contrato-e-documentos`, `agenda-e-sessao` |
| 16 | 8 | `relogio-e-sono` | Relógio e sono | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `assinatura-da-plataforma`, `registros-do-paciente` |
| 17 | 8 | `assistente-do-paciente` | Assistente do paciente | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `crise-e-seguranca`, `tarefas-e-escalas`, `agenda-e-sessao` |
| 18 | 9 | `briefing-e-historico` | Briefing e histórico | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario`, `relogio-e-sono`, `ia-e-creditos`, `crise-e-seguranca` |
| 19 | 9 | `relatorio-para-psiquiatra` | Relatório para o psiquiatra | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono` |
| 20 | 9 | `clinica` | Clínica | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `agenda-e-sessao`, `financeiro-do-consultorio` |
| 21 | 10 | `administracao-interna` | Administração interna | `fundacao`, `contas-e-acesso`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `ia-e-creditos`, `clinica` |

### 2.1 Ondas de execução paralela, motivos e metas de saída

| Onda | Módulos em paralelo | Pré-requisito | Motivo da onda | Meta de saída (sem calendário) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `fundacao` | nada | Todo módulo depende de repositório, banco em São Paulo, RLS, design system em código, CI, captura de tela e trilha de auditoria. | Base técnica de pé, com RLS testada, design system verde/azul em código e CI rodando os testes que não são E2E. |
| 2 | `contas-e-acesso` | Onda 1 | Não há paciente, psicólogo nem painel interno sem identidade, segundo fator, sessão curta e papéis. | Psicólogo cria conta com CRP e segundo fator; sessão expira por inatividade; paciente entra por link mágico; papéis e trilha de acesso funcionando. |
| 3 | `mensagens`, `assinatura-da-plataforma` | Onda 2 | O canal oficial de mensagens e o gateway Asaas são infraestrutura compartilhada por vários módulos; não têm dependência entre si. | WhatsApp oficial só com mensagem de utilidade, notificação do app e e-mail entregando com status e reenvio; plano grátis e assinatura base com Pix Automático e cartão ativos; exportação e saldo de créditos entram por extensão nas Ondas 5 e 6. |
| 4 | `pacientes-e-vinculo` | Ondas 2 e 3 | O paciente é o centro de quase todos os módulos clínicos, financeiros e de consentimento; o convite usa o canal de mensagens e o limite do plano grátis vem da assinatura. | Cadastro completo, convite sem senha, importação com conferência, fila de espera base e status/encerramento base; "Sem sessão marcada"/"Quem parou de vir", oferta de horário, configuração de protocolos, guarda, avisos e ativação do assistente entram por extensão nas ondas seguintes. |
| 5 | `consentimento-e-lgpd` | Ondas 2, 3 e 4 | Só faz sentido pedir consentimento granular e controlar cofres depois que existe paciente e vínculo, e o destino do gancho de saída depende da casca da assinatura. | Consentimento por tipo registrado e revogável, camada compartilhada explícita, exportação do paciente, pedidos LGPD e terceiro cofre reservado no desenho. |
| 6 | `ficha-contrato-e-documentos`, `crise-e-seguranca`, `ia-e-creditos`, `site-publico` | Ondas 1 a 5 | Quatro frentes independentes entre si: documentos e modelos; plano de segurança e avisos; transcrição, pseudonimização e créditos; páginas públicas e catálogo de preços. | Ficha e anamnese pelo link, contrato assinado, documentos psicológicos e modelos; plano de segurança de 6 passos com CVV 188 e SAMU 192 e alertas no horário do psicólogo; transcrição opcional com pseudonimização e ledger de créditos; site, preços, segurança, termos e privacidade publicados. |
| 7 | `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario` | Ondas 2 a 6 | É o núcleo clínico e a ponte com o paciente. As quatro frentes são independentes entre si: diários e DBT; tarefas e escalas; agenda, sessão e faltas; prontuário em duas camadas; cascas e slots seguem o contrato 2.4. | Paciente registra entre sessões; psicólogo envia tarefas e escalas; agenda, confirmação, remarcação, Google Agenda e Google Meet funcionam; evolução só entra no prontuário depois de revisada e assinada, com adendo e camada privada. |
| 8 | `financeiro-do-consultorio`, `relogio-e-sono`, `assistente-do-paciente` | Ondas 2 a 7 (cada um com seu recorte) | Frentes independentes: dinheiro do psicólogo; sono e atividade de wearables; assistente restrito do paciente. O financeiro depende de sessões e faltas já registradas na agenda. | Cobranças, Pix, pacotes, despesas, extrato, relatórios, recibos, Receita Saúde e nota fiscal; resumo diário de sono e atividade via Open Wearables em São Paulo; assistente do paciente só com agenda, tarefas, orientações e plano de segurança. |
| 9 | `briefing-e-historico`, `relatorio-para-psiquiatra`, `clinica` | Ondas 2 a 8 | Frentes independentes: resumo antes da sessão, linha do tempo e perguntas; ponte com o psiquiatra; operação multi-profissional da clínica. | Briefing curto com trechos literais e citações, linha do tempo com padrões descritivos, perguntas ao histórico com fonte; relatório somente leitura com senha e prazo; clínica com equipe, recepção sem dado clínico, agenda, salas, financeiro e repasses. |
| 10 | `administracao-interna` | Ondas 1 a 9 | Só depois de existirem contas, planos, créditos, canais e clínicas há o que conferir, cobrar, reprocessar e atender em pedidos de dados. | Painel interno busca psicólogos e clínicas, confere CRP, muda plano, ajusta créditos, suspende, resolve cobranças e estornos, reprocessa falhas e atende pedidos LGPD, sem nunca exibir conteúdo clínico. |

### 2.2 Ordem recomendada de construção, com motivo

1. **`fundacao`** — sem base de repositório, banco em São Paulo, RLS, design system, CI e captura de tela, nenhum outro módulo começa sem retrabalho.
2. **`contas-e-acesso`** — identidade, segundo fator, sessão de 15 minutos e papéis são pré-requisito de qualquer área logada e dos controles NGS2.
3. **`mensagens`** — o canal oficial de WhatsApp, a notificação do app e o e-mail são usados por convite, agenda, lembretes, fila de espera e crise; precisa nascer antes deles.
4. **`assinatura-da-plataforma`** — o catálogo de planos, o gateway Asaas e o plano grátis são pré-requisito do livro de créditos e dos limites de recursos; a base (planos, gateway e cancelamento) não depende das Ondas 5 e 6, que plugam exportação e saldo de créditos por extensão; pode andar em paralelo com `mensagens`.
5. **`pacientes-e-vinculo`** — o cadastro, o convite sem senha, a importação e a fila de espera base são a porta de entrada do cuidado; depende do canal de mensagens para convidar e de `assinatura-da-plataforma` para o limite de 3 pacientes do plano grátis.
6. **`consentimento-e-lgpd`** — consentimento granular, camada compartilhada, exportação e prazos de guarda precisam existir antes de qualquer registro clínico, de IA ou de compartilhamento com o psiquiatra; depende de paciente e vínculo, da casca `Histórico de acessos` de `contas-e-acesso` e da casca `Exportar e cancelar` de `assinatura-da-plataforma`, onde registra o destino do gancho #52.
7. **`ficha-contrato-e-documentos`** — a anamnese pelo link, o contrato, os documentos psicológicos, os arquivos, os testes e os modelos são pré-requisito da agenda (regras de falta) e do prontuário (modelos de evolução).
8. **`crise-e-seguranca`** — o plano de segurança, os números de emergência e os gatilhos precisam existir antes de diários, escalas e assistente do paciente, porque esses módulos acionam ou exibem o plano.
9. **`ia-e-creditos`** — transcrição, pseudonimização, rascunhos com citações e livro de créditos são usados por registros, prontuário e briefing; nasce antes deles para que a IA seja sempre opcional e revisável.
10. **`site-publico`** — só depende de base, contas, consentimento e catálogo de planos; pode ser feito em paralelo com os módulos clínicos da Onda 6 sem bloquear ninguém.
11. **`registros-do-paciente`** — os diários, o cartão DBT, o registro de pensamentos, os lembretes e o uso sem internet são a fonte primária do núcleo clínico; dependem de crise e IA já existirem.
12. **`tarefas-e-escalas`** — tarefas e escalas abertas alimentam o briefing e disparam o plano de segurança; dependem de crise para o item de autoagressão e de mensagens para o envio do link.
13. **`agenda-e-sessao`** — agenda, página de agendamento, confirmação, remarcação, faltas, Google Agenda e Google Meet organizam o encontro e alimentam o financeiro; depende de `ficha-contrato-e-documentos` (regras de falta), `mensagens` (lembretes), `crise-e-seguranca` (CVV 188 na página pública) e `ia-e-creditos` (gravação opcional e saldo). Não depende de `prontuario` nem de `financeiro-do-consultorio`: a casca de Sessão e o ponto de status de pagamento são extensões plugadas por eles.
14. **`prontuario`** — as duas camadas, a evolução, o ditado, o adendo e a assinatura são o destino final do cuidado; dependem de modelos e de IA já existirem, e pluga o slot de evolução/rascunho na casca de `Sessão` sem criar dependência reversa com agenda.
15. **`financeiro-do-consultorio`** — cobranças, Pix, pacotes, despesas, extrato, relatórios, recibos, Receita Saúde e nota fiscal cobram sessões e faltas da agenda, leem as regras de falta do contrato de `ficha-contrato-e-documentos` (também na funcionalidade #60) e usam o gateway já integrado na assinatura.
16. **`relogio-e-sono`** — o resumo diário de sono e atividade via Open Wearables entra na linha do tempo junto com o diário; depende de registros, consentimento e do gate do Plano de topo de `assinatura-da-plataforma`.
17. **`assistente-do-paciente`** — a conexão restrita do paciente com Claude ou ChatGPT expõe agenda, tarefas, orientações e plano de segurança; depende de agenda, tarefas e crise, não de prontuário nem de registros.
18. **`briefing-e-historico`** — o briefing, a linha do tempo, as perguntas com citação e a pauta do paciente consolidam registros, tarefas, escalas, agenda, prontuário, relógio, IA e o quadro de avisos de risco de `crise-e-seguranca`; por isso vem depois de todos eles.
19. **`relatorio-para-psiquiatra`** — o relatório somente leitura com senha e prazo consolida ciclagem, sono, medicação e escalas; depende de registros, tarefas e relógio, e pode ser feito em paralelo com briefing e clínica.
20. **`clinica`** — equipe, recepção sem dado clínico, agenda multi-profissional, salas, financeiro consolidado e repasses dependem de agenda, do financeiro do consultório e do plano da clínica em `assinatura-da-plataforma` (tela Dados da clínica).
21. **`administracao-interna`** — contas, CRP, planos, créditos, cobranças, falhas e pedidos de dados só fazem sentido quando todos os módulos anteriores existem; fecha a ordem por ser a operação da plataforma inteira.

### 2.3 Demonstração de aciclicidade

A tabela de resumo e a tabela de ondas demonstram a aciclicidade de duas formas:

- Na tabela de resumo, para cada linha de número n, todo slug em "Depende de" tem número de ordem menor que n. Nenhuma linha cita a si mesma e nenhuma cita módulo de número igual ou maior.
- Na tabela de ondas, todo slug em "Depende de" pertence a uma onda estritamente anterior à onda do módulo dependente. Não existe dependência dentro da mesma onda, e a Onda 10 é a única que aponta para a Onda 9.

Consequência: qualquer caminho de dependências é estritamente decrescente em número de onda e em número de ordem. Não há ciclo direto nem transitivo, e nenhum módulo depende de algo construído depois dele. As extensões descritas em 2.4 não são dependências entre módulos: são slots, ganchos ou eventos registrados no contrato central de `fundacao` e plugados nas cascas, que podem estar em onda anterior ou na mesma onda, portanto não alteram a direção das setas.

### 2.4 Contrato de extensão incremental e telas compostas

Regra arquitetural para evitar ciclos ocultos entre ondas:

- O registro central e tipado de slots de telas compostas e ganchos de eventos entre módulos nasce em `fundacao` (Onda 1), como contrato neutro sem lógica de domínio. Ele é a única dependência compartilhada entre cascas e plugues.
- Uma casca pode estar em onda anterior ou na mesma onda do plugue. Em extensão entre ondas, o módulo posterior registra sua seção, aba, cartão ou ação no slot e pode depender do dono da casca, nunca o contrário; na mesma onda, cada módulo depende apenas do contrato de registro em `fundacao`, sem depender do outro worktree da mesma onda.
- Recursos, quadros ou fluxos que dependem de módulos de ondas posteriores são acoplados (plugados) quando o módulo posterior entra, sem criar dependência reversa nem bloquear a meta de saída da onda anterior.
- Quando um slot não tem plugue registrado, a casca renderiza o estado padrão daquele ponto; quando um plugue se registra antes da casca montar, fica inerte até a casca carregar o slot.

Aplicação nos casos apontados pela revisão:

- **`pacientes-e-vinculo` (Onda 4):** depende também de `assinatura-da-plataforma` (Onda 3) para aplicar o limite de 3 pacientes do plano grátis. Nasce na Onda 4: cadastro completo, convite sem senha, importação, fila de espera base, `Em atendimento` como casca com dados cadastrais, status e filtros de vínculo, e status/encerramento base. Recebe por slots de `fundacao` os indicadores de humor e registros plugados por `registros-do-paciente` (Onda 7), próxima sessão e faltas plugados por `agenda-e-sessao` (Onda 7), e pagamento e valor em aberto plugados por `financeiro-do-consultorio` (Onda 8) em `Em atendimento`. Ficam também por extensão: `agenda-e-sessao` (Onda 7) para "Sem sessão marcada"/"Quem parou de vir" (#61) e oferta de horário livre em `Oferecer horário` (#9); `registros-do-paciente`, `ia-e-creditos` e `prontuario` (entre as Ondas 6 e 7) para configuração de protocolos, parada de lembretes e guarda do prontuário; `financeiro-do-consultorio` (Onda 8) para aviso de pagamento em aberto em `Encerrar atendimento`/`Encerrados` (#38); `assistente-do-paciente` (Onda 8) para ativação do assistente.
- **`assinatura-da-plataforma` (Onda 3):** o fluxo base de planos, gateway Asaas e cancelamento nasce na Onda 3. O gancho "sair quando quiser levando tudo" aciona a exportação completa quando `consentimento-e-lgpd` (Onda 5) registra o destino do gancho na casca `Exportar e cancelar`; a seção de saldo e pacotes da tela "Assinatura e créditos" é plugada quando `ia-e-creditos` (Onda 6) entra. Isso elimina qualquer dependência de `assinatura-da-plataforma` para as Ondas 5 e 6; `consentimento-e-lgpd` depende da assinatura para registrar esse destino.
- **Telas compostas:** `Configurações` é casca de `mensagens` (Onda 3), com ganchos para o horário de alertas de `crise-e-seguranca` (Onda 6) e para Google Meet e Google Agenda de `agenda-e-sessao` (Onda 7); `Convite` é casca de `contas-e-acesso` (Onda 2), estendida por `pacientes-e-vinculo` (Onda 4), que registra os dados do convite; `Histórico de acessos` é casca de `contas-e-acesso` (Onda 2), estendida por `consentimento-e-lgpd` (Onda 5), que registra o plugue de consentimento e auditoria nas seções de compartilhamento e de quem viu o quê. O dono da casca é o módulo citado primeiro; os posteriores registram suas seções ou abas no registro central, sem serem dependência dele.
- **Telas compartilhadas da Onda 7:** `Sessão` tem casca em `agenda-e-sessao` + slot de evolução e rascunho registrado por `prontuario`; `Hoje (âncora)` do paciente tem casca em `registros-do-paciente` + slots de próxima sessão e de tarefas registrados por `agenda-e-sessao` e `tarefas-e-escalas`. Cada módulo da Onda 7 depende apenas do contrato de registro em `fundacao`, sem depender do outro worktree da mesma onda: quando um slot não tem plugue registrado, a casca renderiza o estado padrão; quando um plugue se registra antes da casca montar, fica inerte até a casca carregar o slot.
- **Status de pagamento na agenda:** `agenda-e-sessao` (Onda 7) entrega a confirmação de sessão e o ponto de extensão de status de pagamento; `financeiro-do-consultorio` (Onda 8) acopla o pagamento por Pix, o recibo e o indicador de quem pagou na agenda quando entra.

## 3. Módulos, escopo e fronteiras

### 3.1 `fundacao` — Fundação

**Onda 1, ordem 1.** Depende de: nenhuma.

**Escopo:** estrutura do repositório (painel Next.js, app Expo gerando PWA e nativo, Supabase em São Paulo com RLS e pgvector), ambientes local e de produção, isolamento por linha do banco, storage criptografado em São Paulo, backup com recuperação, trilha de auditoria e registros imutáveis na base, observabilidade, CI, captura de tela, design system verde/azul em código (tokens, componentes, tipografia Literata para as palavras do paciente, sublinhado pontilhado para rascunho de IA), padrões de estado vazio, carregando e erro, o registro central e tipado de slots de telas compostas e ganchos de eventos entre módulos (contrato neutro, sem lógica de domínio), e o desenho de isolamento por cofre já extensível a três cofres (dois ativos, o do psiquiatra reservado).

**Política de E2E (decisão aprovada pelo Lucas):** a suíte E2E será implementada para execução local liberada e fora do CI automático. No CI, a suíte E2E roda apenas quando o Lucas autorizar, por exemplo com a label e2e em um pull request ou por execução manual. Os demais testes (unitários e de integração) rodam no CI normal. Nesta onda não se executa E2E.

**Fronteiras:** autenticação, segundo fator, sessão curta, papéis e histórico de acessos ficam em `contas-e-acesso`. A camada consentida, o registro de consentimento e a exportação LGPD ficam em `consentimento-e-lgpd`. As telas de cada área ficam no módulo dono. O site público fica em `site-publico`. A fundação não guarda conteúdo clínico específico de nenhum módulo.

**Por que nesta posição:** é a única onda sem pré-requisito e libera todas as outras; tem meta de saída testável (RLS, design system, CI, captura de tela) sem depender de decisão de negócio pendente.

### 3.2 `contas-e-acesso` — Contas e acesso

**Onda 2, ordem 2.** Depende de: `fundacao`.

**Escopo:** criação de conta do psicólogo com nome, CRP e abordagem; entrada do paciente por link mágico e biometria, sem senha; segunda etapa (código de acesso) ativada na primeira entrada; sessão que expira após 15 minutos sem uso; papéis (psicólogo, profissional da clínica, recepção da clínica, administração interna); convite de equipe e vínculo de acesso; casca das telas `Convite` do paciente e `Histórico de acessos` do psicólogo, com pontos de extensão registrados depois por `pacientes-e-vinculo` (Onda 4, dados do convite) e `consentimento-e-lgpd` (Onda 5, seções de compartilhamento e de quem viu o quê); trilha de autenticação e sessão; controles NGS2 de login, sessão, registros imutáveis e trilha de auditoria no que toca a identidade e acesso.

**Fronteiras:** o cadastro clínico do paciente, o convite terapêutico e a fila de espera ficam em `pacientes-e-vinculo`; o histórico de "quem viu meus dados" e o consentimento granular ficam em `consentimento-e-lgpd`; a cobrança de plano e o bloqueio por inadimplência ficam em `assinatura-da-plataforma`. `contas-e-acesso` é dono da casca de `Convite` e de `Histórico de acessos`; os módulos posteriores apenas registram suas seções nesses pontos de extensão, sem dependência reversa.

**Por que nesta posição:** todo módulo logado depende de identidade, sessão curta e papéis; e os controles de acesso precisam existir antes de qualquer dado sensível.

**Artefatos do inventário que lidera ou compartilha:** Entrar, Código de acesso, Ativar código de acesso, Criar conta, Histórico de acessos; Convite (paciente) em parceria com `pacientes-e-vinculo`.

### 3.3 `mensagens` — Mensagens

**Onda 3, ordem 3.** Depende de: `fundacao`, `contas-e-acesso`.

**Escopo:** canais de saída (API oficial do WhatsApp só com mensagens de utilidade e link, notificação do app e do PWA publicada nas lojas, e-mail), caixa de saída, status de entrega, reenvio, fallback entre canais, cadastro de opt-in e preferências de contato, regra de que nenhuma mensagem carrega conteúdo clínico, casca da tela `Configurações` com configuração de WhatsApp e preferências de canal, pontos de extensão para a seção de horário dos alertas de `crise-e-seguranca` (Onda 6) e para a seção de Google Meet e Google Agenda de `agenda-e-sessao` (Onda 7), e reprocessamento de mensagens que não saíram (exposto em `administracao-interna`).

**Fronteiras:** o texto dos modelos editáveis de mensagem fica em `ficha-contrato-e-documentos`; a decisão do momento e do destinatário fica no módulo dono do fato: convite e oferta de fila em `pacientes-e-vinculo`, lembrete de registro em `registros-do-paciente`, confirmação e remarcação em `agenda-e-sessao`, envio de link de tarefa e escala em `tarefas-e-escalas`, aviso de risco em `crise-e-seguranca`, cobrança em `financeiro-do-consultorio`. `mensagens` é dono da casca de `Configurações`; `crise-e-seguranca` e `agenda-e-sessao` registram suas seções nesse ponto de extensão quando entram. `mensagens` não guarda dado clínico nem prontuário.

**Por que nesta posição:** é infraestrutura de canal usada por quase todos os módulos seguintes; pode ser feita em paralelo com `assinatura-da-plataforma`.

**Artefatos do inventário que lidera ou compartilha:** Configurações (horário dos avisos, WhatsApp); estados de erro de envio.

### 3.4 `assinatura-da-plataforma` — Assinatura da plataforma

**Onda 3, ordem 4.** Depende de: `fundacao`, `contas-e-acesso`.

**Escopo (base da Onda 3):** catálogo de planos e limites (plano grátis com até 3 pacientes, sem IA e com 5 créditos de teste; plano base do psicólogo; plano de topo com os recursos em escopo, como wearables e suporte prioritário; plano Clínica com preço a definir), assinatura recorrente via Asaas com Pix Automático e cartão, integração Asaas e webhooks como porta de pagamento reutilizável por `ia-e-creditos` e `financeiro-do-consultorio`, cobrança e estorno, cancelamento em um clique, bloqueio e suspensão de conta por plano e a casca da tela "Assinatura e créditos".

**Extensões plugadas nas ondas seguintes:** o gancho "sair quando quiser levando tudo" aciona a exportação completa e mantém os dados disponíveis para download por um prazo quando `consentimento-e-lgpd` (Onda 5) entra; a seção de saldo e pacotes da tela "Assinatura e créditos" é plugada quando `ia-e-creditos` (Onda 6) entra. Nenhuma das duas cria dependência de `assinatura-da-plataforma` para as Ondas 5 e 6.

**Fronteiras:** saldo, pacotes, compra, recarga automática e consumo de créditos de IA ficam em `ia-e-creditos`, que registra a seção de créditos na casca de `assinatura-da-plataforma`; a cobrança dos pacientes do psicólogo fica em `financeiro-do-consultorio`; a exportação efetiva dos dados é executada por `consentimento-e-lgpd`, que registra o destino do gancho de saída; o cancelamento e o disparo do gancho ficam aqui; a página pública de preços fica em `site-publico`; os planos e a assinatura do psiquiatra ficam fora de escopo (seção 7).

**Por que nesta posição:** fornece o plano grátis, os limites de recursos e a porta de pagamento que o livro de créditos e o financeiro vão reaproveitar; a base não depende de nenhum módulo clínico e as extensões de exportação e créditos são registradas depois sem dependência reversa.

**Artefatos do inventário que lidera ou compartilha:** Assinatura e créditos (dono da casca; saldo e pacotes plugados por `ia-e-creditos`), Exportar e cancelar (dono da casca e do cancelamento; exportação completa plugada por `consentimento-e-lgpd`); Preços no site e Cobranças/Conta na administração interna em parceria.

### 3.5 `pacientes-e-vinculo` — Pacientes e vínculo

**Onda 4, ordem 5.** Depende de: `fundacao`, `contas-e-acesso`, `mensagens`, `assinatura-da-plataforma`.

**Escopo (base da Onda 4):** cadastro completo do paciente (individual, casal, família e grupo; CPF de quem é atendido e de quem paga; responsável legal; contato de emergência; etiquetas; formato; dia fixo; valor combinado), convite sem senha na casca `Convite` de `contas-e-acesso`, telas de novo paciente (cadastro e acompanhamento base, com envio do convite), importação de pacientes por planilha ou CSV com conferência de colunas, correção de CPF e junção de repetidos, fila de espera base (preferência de horário, motivo e fila), `Em atendimento` como casca com dados cadastrais, status e filtros de vínculo, status e encerramento base (tela de encerrados com motivo e reabrir, encerramento do atendimento com registro obrigatório), e aplicação do limite de 3 pacientes do plano grátis via `assinatura-da-plataforma`.

**Extensões plugadas nas ondas seguintes (pelo registro central de slots de `fundacao`, sem depender de outro worktree da mesma onda):** `agenda-e-sessao` (Onda 7) acopla "Sem sessão marcada"/"Quem parou de vir" (#61, 30, 60 ou 90 dias sem sessão marcada, mensagem em grupo, marcar volta ou encerrar), a oferta de horário livre em `Oferecer horário` (#9) e os indicadores de próxima sessão e faltas em `Em atendimento`; `registros-do-paciente` (Onda 7) acopla os indicadores de humor e registros em `Em atendimento`; `financeiro-do-consultorio` (Onda 8) acopla os indicadores de pagamento e valor em aberto em `Em atendimento` e o aviso de pagamento em aberto em `Encerrar atendimento`/`Encerrados` (#38); `registros-do-paciente` (Onda 7), `ia-e-creditos` (Onda 6) e `prontuario` (Onda 7) acoplam a configuração de protocolos, frequência, sinais e abordagem, a parada dos lembretes e a guarda do prontuário; `assistente-do-paciente` (Onda 8) acopla a ativação do assistente. Todas registram suas seções ou ações nos pontos de extensão daqui sem criar dependência reversa.

**Fronteiras:** ficha de anamnese, contrato e termos ficam em `ficha-contrato-e-documentos`; diários, frequência e sinais configurados ficam em `registros-do-paciente`; horários, agenda e sessões ficam em `agenda-e-sessao`; cobrança e pagamento ficam em `financeiro-do-consultorio`; consentimento granular e compartilhamento ficam em `consentimento-e-lgpd`; o limite do plano grátis e o plano da clínica ficam em `assinatura-da-plataforma`; a fila de espera da clínica com vários profissionais fica em `clinica`; a casca de `Convite` é de `contas-e-acesso`.

**Por que nesta posição:** é o cadastro central do cuidado; depende do canal de mensagens para convidar, de contas para o link mágico e de `assinatura-da-plataforma` para o limite de 3 pacientes do plano grátis, e libera consentimento, documentos, registros e agenda. As extensões que dependem de módulos posteriores não bloqueiam a meta de saída da Onda 4.

**Artefatos do inventário que lidera ou compartilha:** Em atendimento (dono da casca com dados cadastrais, status e filtros de vínculo; slots registrados em `fundacao` de humor e registros por `registros-do-paciente`, próxima sessão e faltas por `agenda-e-sessao`, pagamento e valor em aberto por `financeiro-do-consultorio`), Fila de espera, Encerrados (dono da casca; guarda plugada por `prontuario` e aviso de pagamento e valor em aberto plugados por `financeiro-do-consultorio`), Novo paciente (cadastro e acompanhamento base), Importar pacientes, Cadastro, Acompanhamento base, Encerrar atendimento (dono da casca; aviso de pagamento em aberto plugado por `financeiro-do-consultorio`); Sem sessão marcada e Oferecer horário (dono da casca base; detecção e oferta de horário livre plugadas por `agenda-e-sessao`); Ficha (dados cadastrais do paciente); Convite (dados do convite plugados na casca de `contas-e-acesso`).

### 3.6 `consentimento-e-lgpd` — Consentimento e LGPD

**Onda 5, ordem 6.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `assinatura-da-plataforma`.

**Escopo:** consentimento granular por tipo de dado (diário, áudios, escalas, wearables, uso de IA e compartilhamento), com mudança a qualquer momento, registro do que mudou e efeito só para frente; tela "o que é compartilhado"; tela "perfil e meus dados", com mudança de permissões e exportação; tela "quem viu meus dados" e histórico de acessos do lado do paciente; exportação completa em PDF e em arquivo de dados (JSON/CSV); pedidos de exclusão e prazos de guarda (20 anos para o prontuário formal, 5 anos para o registro documental privado e para cópias de documentos); camada consentida entre cofres, com o cofre do psicólogo ativo, a camada compartilhada ativa e o terceiro cofre do psiquiatra apenas reservado no desenho, sem ser criado nesta aplicação; fluxo de pedidos de dados da LGPD, executado em conjunto com `administracao-interna`; registro do destino do gancho de saída levando tudo (#52) na casca `Exportar e cancelar` de `assinatura-da-plataforma` (Onda 3) e registro do plugue de consentimento e auditoria na casca `Histórico de acessos` de `contas-e-acesso` (Onda 2).

**Fronteiras:** autenticação, sessão e trilha técnica de login ficam em `contas-e-acesso`, dono da casca `Histórico de acessos` onde este módulo registra o plugue de consentimento e auditoria; a guarda do prontuário e do registro documental fica em `prontuario`; o link com senha do relatório ao psiquiatra fica em `relatorio-para-psiquiatra`; a pseudonimização antes da IA fica em `ia-e-creditos`; a casca `Exportar e cancelar` e o disparo do gancho ficam em `assinatura-da-plataforma`, onde este módulo registra o destino da exportação completa do #52; os termos e a política de privacidade publicados ficam em `site-publico`.

**Por que nesta posição:** depende de paciente e vínculo já existirem, da casca `Histórico de acessos` de `contas-e-acesso` e da casca `Exportar e cancelar` de `assinatura-da-plataforma`; e nenhum registro clínico, IA ou compartilhamento deve nascer antes do consentimento e da separação de cofres.

**Artefatos do inventário que lidera ou compartilha:** O que compartilhar, Perfil e meus dados, Quem viu meus dados, O que é compartilhado; Histórico de acessos (plugue de consentimento e auditoria na casca de `contas-e-acesso`) e Exportar e cancelar (destino do gancho de saída na casca de `assinatura-da-plataforma`) em parceria.

### 3.7 `ficha-contrato-e-documentos` — Ficha, contrato e documentos

**Onda 6, ordem 7.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`.

**Escopo:** ficha e anamnese pelo link (modelos adulto, criança e casal; respostas por escrito ou por voz; o que ficou sem resposta vira pergunta para a sessão; registro de quem escreveu cada parte); contrato terapêutico e termos assinados pelo celular (valor, faltas, sigilo, recursos de tecnologia, foro, uso de IA; data de assinatura; pendências de assinatura; cópia para os dois); documentos psicológicos na estrutura própria de cada tipo (declaração, atestado, relatório, laudo e parecer), com finalidade, solicitante, destinatário, entrevista devolutiva, assinatura eletrônica simples com trilha de auditoria, PDF e cópia guardada por 5 anos; arquivos e testes (upload do psicólogo e do paciente, pasta exclusiva de testes que só o psicólogo abre, criptografia em São Paulo, entrada na exportação completa); modelos editáveis (evolução livre, SOAP, DAP e BIRP; anamnese; contratos e termos com campos automáticos; textos de mensagem do WhatsApp); telas de documentos, escrever documento e modelos.

**Fronteiras:** as evoluções assinadas, o registro documental privado, o adendo e o carimbo de IA ficam em `prontuario`; as regras financeiras do contrato (faltas, atrasos, cobrança) são aplicadas em `financeiro-do-consultorio` e `agenda-e-sessao`, que apenas leem o contrato guardado aqui; a ficha cadastral do paciente fica em `pacientes-e-vinculo`; a assinatura ICP-Brasil e os documentos médicos ficam fora de escopo (seção 7).

**Por que nesta posição:** a agenda lê as regras de falta do contrato e o prontuário lê os modelos de evolução e o armazenamento de arquivos; por isso precisa vir antes dos dois. Pode andar em paralelo com `crise-e-seguranca`, `ia-e-creditos` e `site-publico`.

**Artefatos do inventário que lidera ou compartilha:** Anamnese, Documentos, Escrever documento, Modelos, Novo documento; Ficha, Ficha (perguntas), Contrato e Documentos do paciente.

### 3.8 `crise-e-seguranca` — Crise e segurança

**Onda 6, ordem 8.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`.

**Escopo:** plano de segurança em 6 passos (sinais de alerta, estratégias próprias, pessoas e lugares que distraem, pessoas a quem pedir ajuda, profissionais e serviços, ambiente seguro), com preenchimento junto do psicólogo; botão fixo em todas as telas do app do paciente, com acesso offline depois de aberto uma vez; ligação direta para CVV 188 e SAMU 192; gatilhos configuráveis (item de autoagressão da escala, depressão no extremo negativo por vários dias seguidos, sinais precoces somados); recepção de sinais de qualquer módulo; aviso ao psicólogo com resumo no horário configurado por ele, sem plantão 24 horas; painel de resposta de risco; registro de quem abriu e quando; texto dos termos deixando claro que o app não é serviço de emergência.

**Fronteiras:** a coleta do diário e o cálculo dos sinais ficam em `registros-do-paciente`; a coleta da escala fica em `tarefas-e-escalas`; os dois módulos apenas enviam sinais para cá e exibem o plano quando o paciente pede; a entrega do aviso pelo canal fica em `mensagens`; a seção de horário dos avisos é registrada na casca `Configurações` de `mensagens` (Onda 3), sem dependência reversa; o assistente do paciente apenas lê o plano e os números de crise em `assistente-do-paciente`; a IA nunca responde crise nem é acionada por este módulo.

**Por que nesta posição:** diários, escalas e assistente do paciente precisam do plano de segurança e dos gatilhos já existentes; por isso `crise-e-seguranca` vem antes deles na Onda 6.

**Artefatos do inventário que lidera ou compartilha:** Plano de segurança (psicólogo e paciente), Resposta de risco, Plano de segurança a um toque; seção de horário dos avisos na casca `Configurações` de `mensagens`.

### 3.9 `ia-e-creditos` — IA e créditos

**Onda 6, ordem 9.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `assinatura-da-plataforma`.

**Escopo:** transcrição opcional de sessão com consentimento, pelo Groq, com áudio apagado depois de transcrever; pseudonimização antes de qualquer chamada de IA (nome, CPF e contatos removidos); LLM na AWS Bedrock em São Paulo, só com inferência na região, e embeddings em modelo aberto no servidor próprio em São Paulo com vetores no pgvector; rascunhos com citação da fonte para evolução, briefing e resumo do período; estruturação do registro de pensamentos falado; conferência automática de campos obrigatórios, medicação e dose e risco; registro de que houve apoio de IA; ledger de créditos (1 crédito por sessão transcrita de até 60 minutos; pacotes de 20, 50 ou 100; 5 créditos de teste no plano grátis; saldo sempre visível, custo mostrado antes de gravar, recarga automática opcional com limite, validade definida na compra); compra e recarga de créditos pelo Asaas; tela de compra de créditos; tela de saldo de créditos; falha de transcrição e sessão sem créditos como estados tratados.

**Fronteiras:** o diário, o áudio original e o registro estruturado do paciente ficam em `registros-do-paciente`; a revisão, edição e assinatura da evolução ficam em `prontuario`; a tela de briefing, linha do tempo, perguntas ao histórico e pauta ficam em `briefing-e-historico`; a contratação do plano e a porta de pagamento ficam em `assinatura-da-plataforma`; o reprocessamento administrativo de falhas fica em `administracao-interna`. A IA nunca conversa com o paciente como terapeuta, nunca dá diagnóstico ou conduta, nunca escreve no prontuário sem assinatura humana, nunca responde crise e nunca treina modelo com os dados.

**Por que nesta posição:** registros, prontuário e briefing dependem de transcrição, pseudonimização, rascunho e créditos; por isso vem antes deles. Não depende de nenhum módulo clínico específico, apenas de paciente, consentimento e assinatura.

**Artefatos do inventário que lidera ou compartilha:** Comprar créditos, estados "falha na transcrição", "sessão sem créditos" e "Preparando o rascunho"; Assinatura e créditos, Revisar evolução, Gravar pensamento, Revisar pensamento e Briefing em parceria.

### 3.10 `site-publico` — Site público

**Onda 6, ordem 10.** Depende de: `fundacao`, `contas-e-acesso`, `consentimento-e-lgpd`, `assinatura-da-plataforma`.

**Escopo:** páginas públicas Início (entender o produto e criar conta), Preços (comparar planos e créditos), Segurança e privacidade (onde ficam os dados, o que a IA recebe e o que ela não faz, sem prometer processamento 100% no Brasil), Termos de uso e Política de privacidade (rascunhos que dependem de revisão jurídica, com o que é guardado, por quê e por quanto tempo), chamada para criação de conta e navegação pública sem login.

**Fronteiras:** o cadastro de conta é de `contas-e-acesso`; o catálogo de planos e preços é de `assinatura-da-plataforma`; os textos legais e os prazos de guarda são de `consentimento-e-lgpd`; o visual segue o design system verde/azul definido em `fundacao`, sem redesenho.

**Por que nesta posição:** só depende de base, contas, consentimento e catálogo de planos; pode ser feito em paralelo com os módulos clínicos da Onda 6 e não bloqueia nenhum deles.

**Artefatos do inventário que lidera:** Início, Preços, Segurança e privacidade, Termos de uso e Política de privacidade.

### 3.11 `registros-do-paciente` — Registros do paciente

**Onda 7, ordem 11.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `crise-e-seguranca`, `ia-e-creditos`.

**Escopo:** configuração por paciente (quais diários e ferramentas ligados, frequência de check-in, 3 sinais precoces combinados em sessão, abordagem dos rascunhos de IA: TCC, psicanálise, DBT, Gestalt ou sistêmica); diário de ciclagem bipolar multi-eixo com elevação e depressão separadas, horas de sono, energia, irritabilidade, ansiedade, medicação, sinais precoces e nota ou áudio opcionais, em menos de 60 segundos; trilho de TDAH e medicação com dose, início e fim do efeito, janela de foco, rebote, apetite, sono, microtarefas e gráfico por horário; registro de pensamentos falado com áudio curto, transcrição e estrutura da TCC pela IA, revisão do paciente e original ao lado; cartão diário DBT com impulsos e emoções de 0 a 5, itens configurados e checklist das habilidades, em grade, com dias em branco sem cobrança automática; lembretes no ritmo combinado (notificação do app primeiro, WhatsApp só como utilidade com link e sem conteúdo clínico, horário escolhido pelo paciente, pausa em férias); tela "Hoje (âncora)" do paciente como casca de `registros-do-paciente` com o registro do dia e pontos de extensão para os cartões de próxima sessão e de tarefa pendente, plugados por `agenda-e-sessao` e `tarefas-e-escalas`; histórico do paciente no app; uso sem internet com sincronização posterior; painel "Registro do paciente" do lado do psicólogo; registro do plugue de indicadores de humor e registros na casca "Em atendimento" de `pacientes-e-vinculo` via registro central de slots de `fundacao`.

**Fronteiras:** o plano de segurança, os números de emergência e os gatilhos ficam em `crise-e-seguranca`, que aqui é apenas acionado e exibido; tarefas e escalas ficam em `tarefas-e-escalas`; a transcrição e estruturação por IA e o débito de créditos ficam em `ia-e-creditos`; a linha do tempo, o briefing e as perguntas ficam em `briefing-e-historico`; o sono de wearables fica em `relogio-e-sono`; a evolução assinada fica em `prontuario`; o envio pelo canal fica em `mensagens`; a configuração de protocolos e a parada de lembretes aparecem como extensão nas telas de paciente de `pacientes-e-vinculo`, e `registros-do-paciente` pluga os indicadores de humor e registros na casca `Em atendimento` de `pacientes-e-vinculo` via registro central de slots de `fundacao`, sem dependência reversa; `registros-do-paciente` é dono da casca de `Hoje (âncora)` do paciente.

**Por que nesta posição:** depende de crise e IA já existirem para que o plano de segurança e o registro de pensamentos funcionem sem gambiarra; é a fonte primária de briefing, relatório, prontuário e relógio.

**Artefatos do inventário que lidera ou compartilha:** Diário do dia, Medicação e foco, Gravar pensamento, Revisar pensamento, Cartão DBT, Hoje (âncora) do paciente (dono da casca; cartões de próxima sessão e de tarefa pendente plugados por `agenda-e-sessao` e `tarefas-e-escalas`), Lembretes, Registro do paciente; plugue de indicadores de humor e registros em `Em atendimento` (casca em `pacientes-e-vinculo`); estados vazios de Hoje do paciente e "sem internet".

### 3.12 `tarefas-e-escalas` — Tarefas e escalas

**Onda 7, ordem 12.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `crise-e-seguranca`.

**Escopo:** biblioteca de tarefas e leituras guiadas; criação de tarefa ou leitura pelo psicólogo com prazo e expectativa de resposta; paciente marca como feita e responde em texto ou áudio; pendências e respostas aparecem no briefing; escalas abertas por link (PHQ-9, GAD-7, ASRS, MDQ, HCL-32 e outras), com envio por link ou repetição em intervalo configurável, uma pergunta por vez, gráfico de evolução com faixas de gravidade e aviso de que não substitui avaliação; resposta positiva no item de autoagressão do PHQ-9 mostra o plano de segurança na hora e envia sinal para `crise-e-seguranca`; telas de tarefas e escalas dos dois lados e painel de envio.

**Fronteiras:** o plano de segurança exibido e o processamento do gatilho ficam em `crise-e-seguranca`; o envio de link e lembrete fica em `mensagens`; o briefing e a linha do tempo que consomem as respostas ficam em `briefing-e-historico`; os diários ficam em `registros-do-paciente`; a evolução assinada fica em `prontuario`; este módulo pluga o cartão de tarefa pendente na casca `Hoje (âncora)` do paciente de `registros-do-paciente`, sem dependência reversa. Escalas restritas do SATEPSI não entram: só escalas de domínio aberto.

**Por que nesta posição:** depende de crise (para o plano imediato e o sinal de autoagressão) e de mensagens (para o link); pode andar em paralelo com `registros-do-paciente`, `agenda-e-sessao` e `prontuario`.

**Artefatos do inventário que lidera ou compartilha:** Tarefas e escalas (psicólogo), Tarefas, Abrir tarefa, Responder escala, Enviar tarefa ou escala; estados vazios e de limite.

### 3.13 `agenda-e-sessao` — Agenda e sessão

**Onda 7, ordem 13.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `ficha-contrato-e-documentos`, `crise-e-seguranca`, `ia-e-creditos`.

**Escopo:** agenda por dia, período e visão ampliada, com horários recorrentes, bloqueios de almoço, curso e férias com aviso de conflito, sessões individuais, de casal e de grupo com registro separado por pessoa, sincronização com Google Agenda e seção de Google Meet e Google Agenda registrada na casca `Configurações` de `mensagens` (Onda 3); link de Google Meet gerado em sessão online e enviado no lembrete; página pública de agendamento (mostra só horários abertos, aceita pedido confirmado pelo psicólogo ou automático, manda para a fila se nenhum horário serve, mostra CVV 188 para quem está em crise, usando `crise-e-seguranca`); pedidos de agendamento na agenda; confirmação de sessão e remarcação pelo paciente, com a confirmação e o ponto de extensão de status de pagamento aqui e o pagamento por Pix, o recibo e o indicador de quem pagou na agenda plugados por `financeiro-do-consultorio` (Onda 8); registro de falta e cancelamento (faltou, cancelou em cima da hora, avisou antes) com sugestão de cobrança conforme o contrato e envio da falta para o histórico e os relatórios; tela de sessão como casca de `agenda-e-sessao` com anotação base, abertura do Meet, gravação opcional e saldo de créditos via `ia-e-creditos` (Onda 6), com slot de evolução e rascunho plugado por `prontuario` (Onda 7); tela "minha sessão" com confirmar e entrar na chamada; tela de remarcar; telas de agenda do psicólogo e agendamento online. Acopla pelo registro central de slots de `fundacao` os plugues de `Sem sessão marcada`/`Quem parou de vir` (#61), da oferta de horário livre em `Oferecer horário` (#9) e dos indicadores de próxima sessão e faltas em `Em atendimento`.

**Fronteiras:** o processamento de pagamento, Pix, pacotes e recibos fica em `financeiro-do-consultorio`, que lê as sessões e faltas daqui e acopla o pagamento por Pix, o recibo e o status de quem pagou no ponto de extensão da agenda; a evolução, o rascunho e a assinatura ficam em `prontuario`, que pluga o slot de evolução e rascunho na casca `Sessão`; transcrição e créditos ficam em `ia-e-creditos`; o plano de segurança, o CVV 188 e os números de emergência ficam em `crise-e-seguranca`; o envio de lembrete e confirmação fica em `mensagens`, dono da casca `Configurações` onde este módulo registra Google Meet e Google Agenda; a lista de quem espera vaga fica em `pacientes-e-vinculo`; a agenda multi-profissional, as salas e os repasses ficam em `clinica`.

**Por que nesta posição:** usa o contrato (regras de falta) de `ficha-contrato-e-documentos`, o canal de `mensagens`, o CVV 188 e os números de crise de `crise-e-seguranca` e a gravação e o saldo de `ia-e-creditos`; não depende de `prontuario` nem de `financeiro-do-consultorio`, porque os dois entram por extensão nas cascas de `Sessão` e da agenda. É pré-requisito do financeiro e da clínica e pode ser construído em paralelo com registros, tarefas e prontuário.

**Artefatos do inventário que lidera ou compartilha:** Agenda (dono da casca; indicador de quem pagou plugado por `financeiro-do-consultorio`), Agendamento online, Sessão (dono da casca; slot de evolução e rascunho plugado por `prontuario`; gravação e saldo em `ia-e-creditos`), Minha sessão, Remarcar, Página de agendamento, Marcar sessão, Bloquear horário, Registrar falta; plugues em `Sem sessão marcada`, `Oferecer horário` e `Em atendimento` (cascas de `pacientes-e-vinculo`); estados "pedido de sessão enviado" e "sessão na hora da chamada".

### 3.14 `prontuario` — Prontuário

**Onda 7, ordem 14.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `ficha-contrato-e-documentos`, `ia-e-creditos`.

**Escopo:** prontuário em duas camadas separadas (prontuário formal com evoluções assinadas, guarda de 20 anos e acesso do paciente; registro documental privado com anotações de trabalho do psicólogo, guarda de 5 anos, permissões próprias), cada camada com regras próprias de acesso e exportação; evolução escrita à mão, por modelo SOAP, DAP ou BIRP, por rascunho de IA revisável ao lado das fontes ou por ditado pelo navegador sem IA externa; conferência automática de medicação, dose e risco antes de assinar; carimbo de que houve apoio de IA; correção só por adendo, sem apagar o original, com registro imutável; assinatura humana obrigatória, com o rascunho sem valor legal até a assinatura; tela de prontuário, tela de anotações privadas, tela de revisar evolução e painel de adicionar adendo; base do terceiro cofre apenas como reserva de desenho, sem criá-lo.

**Fronteiras:** declaração, atestado, relatório, laudo, parecer, contrato e arquivos ficam em `ficha-contrato-e-documentos`; o resumo, o briefing, a linha do tempo e as perguntas com citação ficam em `briefing-e-historico`; transcrição, rascunho e créditos ficam em `ia-e-creditos`; a guarda do registro documental é desta camada, não de `consentimento-e-lgpd`, que só define consentimento, prazos e exportação; assinatura ICP-Brasil, prontuário médico e carimbo médico de IA ficam fora de escopo (seção 7). Este módulo pluga o slot de evolução e rascunho na casca `Sessão` de `agenda-e-sessao` e registra a guarda e a consulta na extensão de `pacientes-e-vinculo`, sem dependência reversa.

**Por que nesta posição:** depende dos modelos e arquivos de `ficha-contrato-e-documentos` e do rascunho de `ia-e-creditos`, mas pode ser construído em paralelo com registros, tarefas e agenda na Onda 7; a casca `Sessão` é de `agenda-e-sessao` e recebe o slot deste módulo sem bloquear nenhum dos dois.

**Artefatos do inventário que lidera ou compartilha:** Prontuário, Anotações privadas, Revisar evolução, Adicionar adendo; slot de evolução e rascunho na casca `Sessão` de `agenda-e-sessao`; estados "Preparando o rascunho" e "falha na transcrição" em parceria.

### 3.15 `financeiro-do-consultorio` — Financeiro do consultório

**Onda 8, ordem 15.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `ficha-contrato-e-documentos`, `agenda-e-sessao`.

**Escopo:** visão financeira do período com recebido, a receber, em atraso, despesas, quanto deve sobrar, gráfico, previsão do período corrente, lista do que resolver agora (atraso, conta a vencer, recibo sem CPF) e filtro por período, trimestre ou ano; cobranças com filtro de atraso, a receber e recebidas, dias de atraso, marcação de várias pessoas e cobrança em grupo, Pix, cartão ou boleto, baixa manual, cobrança antecipada, pacotes de sessões com saldo visível, controle de inadimplência por paciente e link de pagamento; despesas e livro-caixa com categoria, repetição recorrente, aviso antes de vencer, comprovante e marcação do que entra no livro-caixa; extrato em PDF ou planilha com filtros; relatórios de faltas, sessões, horários ocupados, valor médio, recebido por paciente e resumo anual para imposto de renda; recibos e Receita Saúde em lote (CPF do pagador e do beneficiário, um recibo por pagamento, lote de até 1.000 linhas, pendências antes de emitir, prazo de 10 dias para cancelar, arquivo do Carnê-Leão); nota fiscal para quem atende com CNPJ (emissão automática ou em grupo, motivo de recusa da prefeitura, envio ao paciente, alternância com Receita Saúde conforme o cadastro); pagamentos e documentos no app do paciente (Pix em aberto, recibos, arquivo para imposto de renda e reembolso, documentos recebidos e enviados); tela de configuração de cobrança (conta, formas aceitas, faltas, atrasos, impostos); telas de sessões e pagamentos, pagar com Pix e pagamentos do paciente; acoplamento na casca da agenda de `agenda-e-sessao` (Onda 7) do pagamento por Pix da sessão, do recibo e do indicador de quem pagou; a confirmação de sessão e o ponto de extensão de status de pagamento são de `agenda-e-sessao`. Os documentos recebidos e enviados da funcionalidade #60 vêm de `ficha-contrato-e-documentos`. Acopla pelo registro central de slots de `fundacao` os plugues de aviso de pagamento em aberto em `Encerrar atendimento`/`Encerrados` (#38) e os indicadores de pagamento e valor em aberto em `Em atendimento`.

**Fronteiras:** a assinatura da plataforma e os créditos de IA ficam em `assinatura-da-plataforma` e `ia-e-creditos`; este módulo cuida só do dinheiro entre psicólogo e paciente; o contrato e os termos assinados ficam em `ficha-contrato-e-documentos`, de onde este módulo lê as regras de falta e os documentos recebidos e enviados da funcionalidade #60; a sessão, a falta e o ponto de extensão de status de pagamento ficam em `agenda-e-sessao`, onde este módulo acopla o pagamento por Pix, o recibo e o indicador de quem pagou; o financeiro consolidado da clínica, as salas e os repasses ficam em `clinica`; a porta Asaas e os webhooks vêm de `assinatura-da-plataforma`; o recibo de reembolso médico com CRM, RQE e TUSS fica fora de escopo (seção 7); a integração TISS com convênios fica fora por decisão registrada.

**Por que nesta posição:** depende de sessões e faltas da agenda, das regras de falta do contrato de `ficha-contrato-e-documentos` e da porta Asaas da assinatura; pode ser construído em paralelo com `relogio-e-sono` e `assistente-do-paciente` na Onda 8.

**Artefatos do inventário que lidera ou compartilha:** Visão geral, Cobranças, Despesas, Extrato, Recibos e notas, Notas fiscais, Relatórios, Cobrança, Sessões e pagamentos, Pagar com Pix, Pagamentos, Nova cobrança, Cobrar várias pessoas, Registrar pagamento, Nova despesa; pagamento por Pix, recibo e indicador de quem pagou plugados na casca da agenda de `agenda-e-sessao`; indicadores de pagamento e valor em aberto em `Em atendimento` e aviso de pagamento em aberto em `Encerrar atendimento`/`Encerrados`, plugados nas cascas de `pacientes-e-vinculo`; estados "Pix vencido" e "Pix pago".

### 3.16 `relogio-e-sono` — Relógio e sono

**Onda 8, ordem 16.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `assinatura-da-plataforma`, `registros-do-paciente`.

**Escopo:** integração via Open Wearables hospedado em São Paulo; app leve lendo Apple Health e Health Connect com consentimento; guarda apenas o resumo diário (horas de sono, variabilidade cardíaca e passos); tela "conectar relógio" para autorizar sono e atividade; sincronização, revogação e estado de erro; os dados entram na linha do tempo junto com o diário e alimentam o relatório ao psiquiatra; descrições de sono sem "previsão de surto". A leitura e a exibição de wearables são liberadas pelo gate do Plano de topo de `assinatura-da-plataforma` (Onda 3).

**Fronteiras:** o diário, os lembretes e o histórico do paciente ficam em `registros-do-paciente`; a linha do tempo, o briefing e os padrões descritivos ficam em `briefing-e-historico`; o relatório somente leitura fica em `relatorio-para-psiquiatra`; o consentimento para wearables fica em `consentimento-e-lgpd`; o gate do Plano de topo fica em `assinatura-da-plataforma`; não há IA generativa neste módulo.

**Por que nesta posição:** depende dos registros diários para cruzar sono e humor, do consentimento para autorizar a fonte e do gate do Plano de topo de `assinatura-da-plataforma`; pode ser construído em paralelo com financeiro e assistente na Onda 8.

**Artefatos do inventário que lidera ou compartilha:** Conectar relógio (gate do Plano de topo em `assinatura-da-plataforma`); Linha do tempo e estados de gráfico em parceria.

### 3.17 `assistente-do-paciente` — Assistente do paciente

**Onda 8, ordem 17.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `crise-e-seguranca`, `tarefas-e-escalas`, `agenda-e-sessao`.

**Escopo:** conexão do paciente com Claude ou ChatGPT, só do lado do paciente, ativada pelo psicólogo por paciente, com o paciente conectando o próprio assistente, vendo o que ele acessa e podendo desligar; escopo restrito a próxima sessão (agenda), tarefas e orientações recebidas e plano de segurança com os números de crise; primeira fatia é o botão "conectar ao meu assistente" no PWA para medir interesse, seguida do conector restrito quando houver demanda medida e aprovação; tela "conectar assistente"; autorização e revogação registradas; nada de prontuário, escalas, interpretação de diário ou conversa terapêutica.

**Fronteiras:** a agenda e a próxima sessão ficam em `agenda-e-sessao`; as tarefas e orientações ficam em `tarefas-e-escalas`; o plano de segurança e os números ficam em `crise-e-seguranca`; o consentimento e a revogação ficam em `consentimento-e-lgpd`; a ativação por paciente é registrada como extensão nas telas de `pacientes-e-vinculo` (Onda 4), sem dependência reversa; o conector de casos do psicólogo com Claude ou ChatGPT é fora de escopo (seção 7); diário, escalas e prontuário nunca são expostos aqui.

**Por que nesta posição:** depende de agenda, tarefas e crise já funcionarem, porque só expõe dados desses três; pode ser construído em paralelo com financeiro e relógio na Onda 8.

**Artefatos do inventário que lidera:** Conectar assistente; botão de interesse no PWA.

### 3.18 `briefing-e-historico` — Briefing e histórico

**Onda 9, ordem 18.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario`, `relogio-e-sono`, `ia-e-creditos`, `crise-e-seguranca`.

**Escopo:** briefing curto antes da sessão, aberto a partir da agenda, mostrando onde a última sessão parou, o resumo do diário do período entre sessões, as tarefas pendentes, os alertas e mudanças fortes (como sono caindo por três noites seguidas) e dois ou três trechos literais do paciente com origem e link para o registro original, descartável pelo psicólogo; tela "Hoje" do psicólogo com a versão curta do próximo paciente, as sessões do dia, o quadro de avisos de risco vindo de `crise-e-seguranca` e o link para o resumo completo; linha do tempo do paciente com sessões, diário, escalas e wearables na mesma linha, zoom de 30, 90 ou 365 dias, padrões descritivos calculados sem IA generativa (por exemplo, sono abaixo de 5 horas antes de irritabilidade alta, contado em 60 dias) e exportação de imagem para anexar a relatório; "pergunte ao histórico" com perguntas em português respondidas com trechos e links das fontes (evoluções assinadas, diário, tarefas e escalas; registro privado só se o psicólogo permitir), respondendo "não encontrei" quando não há trecho, sem gravar nada no prontuário; pauta do paciente a partir dos próprios registros, com sugestão de tópicos pela IA, edição e decisão de compartilhar, aparecendo no briefing separada do resumo automático; tela "meu histórico" do paciente.

**Fronteiras:** os dados-fonte ficam em `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao`, `prontuario` e `relogio-e-sono`; a IA, os rascunhos e as citações ficam em `ia-e-creditos`; o quadro de avisos de risco em `Hoje` vem de `crise-e-seguranca` (Onda 6); a pergunta e a resposta não alteram o prontuário; o relatório somente leitura com senha para o psiquiatra fica em `relatorio-para-psiquiatra`.

**Por que nesta posição:** consolida quase todos os módulos clínicos e de IA, incluindo o quadro de avisos de risco de `crise-e-seguranca` e o relógio da Onda 8; por isso precisa vir depois deles.

**Artefatos do inventário que lidera ou compartilha:** Hoje (psicólogo) (quadro de avisos de risco de `crise-e-seguranca`), Resumo, Linha do tempo, Perguntar ao histórico, Pauta, Meu histórico; estados vazios de Hoje do psicólogo e da Linha do tempo.

### 3.19 `relatorio-para-psiquiatra` — Relatório para o psiquiatra

**Onda 9, ordem 19.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono`.

**Escopo:** o paciente escolhe o período e gera um link com senha e prazo de 24 horas, 72 horas ou 7 dias; o relatório mostra ciclagem, sono, medicação e escalas do período, somente leitura, sem ação de edição; o psiquiatra abre sem criar conta; a tela de abertura avisa quando o link venceu ou a senha está errada; fica registrado quem abriu e quando; o acesso respeita o consentimento do paciente; o relatório apenas consome dados, não cria dados novos.

**Fronteiras:** a coleta fica em `registros-do-paciente`, `tarefas-e-escalas` e `relogio-e-sono`; o consentimento e o registro de quem abriu ficam em `consentimento-e-lgpd`; a área própria do psiquiatra, o prontuário médico e a nota de passagem ficam fora de escopo (seção 7); este módulo não escreve no prontuário do psicólogo.

**Por que nesta posição:** depende de registros, escalas e relógio já existirem; pode ser construído em paralelo com `briefing-e-historico` e `clinica` na Onda 9.

**Artefatos do inventário que lidera:** Abrir relatório, Relatório (leitura); estado "link do relatório vencido".

### 3.20 `clinica` — Clínica

**Onda 9, ordem 20.** Depende de: `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `agenda-e-sessao`, `financeiro-do-consultorio`.

**Escopo:** equipe (ver profissionais e recepção, mudar papéis, remover acesso, convidar para a equipe); agenda da clínica (marcar e remarcar por profissional; tela principal da recepção sem dado clínico); pacientes da clínica (buscar por profissional e por pendência de cadastro, sem dado clínico); fila de espera da clínica (oferecer horário livre a quem espera, com qualquer profissional, usando o canal de mensagens); salas (ocupação por hora e profissional, reserva avulsa ou recorrente, aviso de conflito, horários que sobram, ligação da hora de sala ao repasse); financeiro da clínica (recebido, despesas e valores por profissional); repasses (regra por porcentagem ou por hora de sala, cálculo só sobre o que foi recebido, sessões que entraram na conta, registro do pagamento); relatórios por profissional (sessões, faltas e valores); dados da clínica (nome, endereço, CNPJ e plano lido do gate de `assinatura-da-plataforma`); plano Clínica com preço a definir em `assinatura-da-plataforma`; clínica híbrida com psicólogos agora e psiquiatras apenas no futuro, cada profissional com o próprio cofre e a recepção sem acesso clínico.

**Fronteiras:** os dados clínicos de cada profissional continuam nos cofres de `prontuario`, `registros-do-paciente` e `ficha-contrato-e-documentos`, isolados por RLS; a agenda individual e a sessão ficam em `agenda-e-sessao`; o financeiro individual do profissional fica em `financeiro-do-consultorio`; papéis e permissões de acesso ficam em `contas-e-acesso`; o plano e a cobrança da clínica ficam em `assinatura-da-plataforma`; o cadastro de pacientes e a fila de espera individual ficam em `pacientes-e-vinculo`; a área própria do psiquiatra fica fora de escopo, mas `clinica` já aceita o papel de profissional psiquiatra no futuro sem misturar cofres.

**Por que nesta posição:** depende de agenda e financeiro já existirem para compor a agenda multi-profissional, os repasses e o financeiro consolidado, e do plano da clínica em `assinatura-da-plataforma` para a tela Dados da clínica; pode ser construído em paralelo com briefing e relatório na Onda 9.

**Artefatos do inventário que lidera:** Equipe, Agenda da clínica, Pacientes (clínica), Fila de espera (clínica), Salas, Financeiro da clínica, Repasses, Relatórios (clínica), Dados da clínica (plano lido de `assinatura-da-plataforma`), Convidar para a equipe, Reservar sala.

### 3.21 `administracao-interna` — Administração interna

**Onda 10, ordem 21.** Depende de: `fundacao`, `contas-e-acesso`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `ia-e-creditos`, `clinica`.

**Escopo:** painel interno sem nenhum conteúdo clínico; busca de psicólogos e clínicas; conferência de CRP; mudança de plano, ajuste de créditos e suspensão de conta; cobranças com pagamento falho e estornos; falhas de transcrição e de mensagens que não saíram, com reprocessamento; pedidos de dados da LGPD (exportação e exclusão) acompanhados e executados junto de `consentimento-e-lgpd`; trilha das ações administrativas.

**Fronteiras:** nunca exibe conteúdo clínico, nem para suporte; dados de conta e papéis ficam em `contas-e-acesso`; planos, cobranças e estornos ficam em `assinatura-da-plataforma`; créditos e transcrições ficam em `ia-e-creditos`; falhas de envio ficam em `mensagens`; pedidos LGPD são executados em `consentimento-e-lgpd`; o cadastro de clínicas vem de `clinica`.

**Por que nesta posição:** audita e opera contas, planos, créditos, canais, dados LGPD e clínicas de todos os módulos anteriores; é a última onda e não é dependência de nenhum outro módulo.

**Artefatos do inventário que lidera:** Contas, Conta, Cobranças, Falhas, Pedidos de dados.

## 4. Rastreabilidade das 67 funcionalidades do painel

Legenda: "responsável" é o módulo dono do dado e da tela principal; "parceiros" são módulos que participam do fluxo sem serem donos. As 10 funcionalidades da área própria do psiquiatra ficam fora do escopo com o motivo indicado na seção 7. Total: 57 cobertas por módulos + 10 fora = 67.

| # | Funcionalidade no painel | Módulo responsável | Parceiros / observação |
| :--- | :--- | :--- | :--- |
| 1 | Acesso em um toque | `contas-e-acesso` | `pacientes-e-vinculo` no convite; entrada por link mágico e biometria, PWA e depois lojas |
| 2 | Consentimento granular e meus dados | `consentimento-e-lgpd` | `contas-e-acesso` na trilha de acesso |
| 3 | Módulos por paciente e abordagem | `registros-do-paciente` | `pacientes-e-vinculo` no onboarding; `ia-e-creditos` na abordagem dos rascunhos |
| 4 | Cadastro completo | `pacientes-e-vinculo` | `financeiro-do-consultorio` nos CPFs de pagador e atendido |
| 5 | Ficha e anamnese pelo link | `ficha-contrato-e-documentos` | `mensagens` no envio do link |
| 6 | Contrato e termos assinados pelo celular | `ficha-contrato-e-documentos` | `mensagens` no lembrete de assinatura |
| 7 | Importar pacientes | `pacientes-e-vinculo` | conferência de colunas, CPF e repetidos antes de importar |
| 8 | Página de agendamento | `agenda-e-sessao` | `pacientes-e-vinculo` na fila de espera; `crise-e-seguranca` no CVV 188 |
| 9 | Fila de espera | `pacientes-e-vinculo` | `agenda-e-sessao` nos horários; `mensagens` na oferta com prazo |
| 10 | Diário de ciclagem bipolar multi-eixo | `registros-do-paciente` | `crise-e-seguranca` nos sinais precoces |
| 11 | Trilho de TDAH e medicação | `registros-do-paciente` | `relatorio-para-psiquiatra` no gráfico de efeito por horário |
| 12 | Registro de pensamentos falado | `registros-do-paciente` | `ia-e-creditos` na transcrição e estruturação; paciente revisa antes de enviar |
| 13 | Cartão diário DBT | `registros-do-paciente` | grade de habilidades e dias em branco |
| 14 | Tarefas e leituras guiadas | `tarefas-e-escalas` | `briefing-e-historico` nas pendências e respostas |
| 15 | Escalas abertas por link | `tarefas-e-escalas` | `crise-e-seguranca` no item de autoagressão; `relatorio-para-psiquiatra` no gráfico |
| 16 | Lembretes no ritmo combinado | `registros-do-paciente` | `mensagens` no canal; `crise-e-seguranca` herda o horário configurado |
| 17 | Sono e atividade de wearables | `relogio-e-sono` | `registros-do-paciente` na linha do tempo; `consentimento-e-lgpd` na autorização |
| 18 | Agenda e orientações no próprio assistente | `assistente-do-paciente` | `agenda-e-sessao`, `tarefas-e-escalas`, `crise-e-seguranca`; escopo restrito, sem prontuário nem diário |
| 19 | Plano de segurança a um toque | `crise-e-seguranca` | botão fixo, offline após aberto, CVV 188 e SAMU 192 |
| 20 | Alertas de crise sem plantão | `crise-e-seguranca` | `mensagens` na entrega; aviso no horário configurado pelo psicólogo |
| 21 | Briefing de 60 segundos | `briefing-e-historico` | `ia-e-creditos` no resumo com citações; `registros-do-paciente`, `tarefas-e-escalas`, `prontuario` como fontes |
| 22 | Linha do tempo do paciente | `briefing-e-historico` | `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono`; padrões descritivos sem IA generativa |
| 23 | Pergunte ao histórico | `briefing-e-historico` | `ia-e-creditos` na busca com citações; resposta sem fonte diz que não encontrou |
| 24 | Pauta antes da consulta | `briefing-e-historico` | `ia-e-creditos` sugere tópicos; paciente edita e decide compartilhar |
| 25 | Confirmar sessão e pagar por Pix | `agenda-e-sessao` | `agenda-e-sessao` entrega a confirmação e o ponto de extensão do status de pagamento; `financeiro-do-consultorio` (Onda 8) acopla o pagamento por Pix, o recibo e o status de quem pagou; `mensagens` no lembrete |
| 26 | Agenda com confirmação no WhatsApp | `agenda-e-sessao` | `mensagens` no lembrete de utilidade sem conteúdo clínico |
| 27 | Google Meet integrado | `agenda-e-sessao` | link gerado na agenda e enviado no lembrete |
| 28 | Transcrição opcional por créditos | `ia-e-creditos` | `agenda-e-sessao` na gravação da sessão; áudio apagado após transcrever |
| 29 | Saldo de créditos à vista | `ia-e-creditos` | saldo e custo antes de gravar; recarga automática opcional |
| 30 | Agenda completa | `agenda-e-sessao` | bloqueios, grupos, Google Agenda, pedidos da página pública |
| 31 | Falta e cancelamento | `agenda-e-sessao` | `ficha-contrato-e-documentos` no combinado; `financeiro-do-consultorio` na cobrança |
| 32 | Rascunho de evolução revisável | `prontuario` | `ia-e-creditos` no rascunho; só vale depois da assinatura humana |
| 33 | Ditado pelo navegador | `prontuario` | reconhecimento de voz local, sem IA externa e sem créditos |
| 34 | Prontuário em duas camadas | `prontuario` | camada formal e registro documental privado, com permissões e guardas próprias |
| 35 | Documentos psicológicos | `ficha-contrato-e-documentos` | estrutura de cada tipo, finalidade, entrega e devolução, cópia guardada |
| 36 | Arquivos e testes | `ficha-contrato-e-documentos` | pasta exclusiva de testes; entrada na exportação completa |
| 37 | Modelos do seu jeito | `ficha-contrato-e-documentos` | modelos de evolução, anamnese, contrato e mensagem usados por `prontuario` e `mensagens` |
| 38 | Encerrar o atendimento | `pacientes-e-vinculo` | aviso de pagamento em `financeiro-do-consultorio`; guarda em `prontuario`; reabrir |
| 39 | Relatório para o psiquiatra | `relatorio-para-psiquiatra` | `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono`, `consentimento-e-lgpd` |
| 40 | Área própria do psiquiatra | fora do escopo | seção 7, área do psiquiatra com terceiro cofre reservado |
| 41 | Exame do Estado Mental estruturado | fora do escopo | seção 7, área do psiquiatra |
| 42 | Prescrição com SNCR | fora do escopo | seção 7, área do psiquiatra; fornecedor Memed já decidido para o futuro |
| 43 | Alertas de exames por medicação | fora do escopo | seção 7, área do psiquiatra |
| 44 | Linha do tempo com diário e wearables | fora do escopo | versão do psiquiatra na seção 7; os dados já são expostos em `relatorio-para-psiquiatra` |
| 45 | Nota de passagem consentida | fora do escopo | seção 7, área do psiquiatra; camada consentida já reservada em `consentimento-e-lgpd` |
| 46 | Teleconsulta conforme o CFM | fora do escopo | seção 7, área do psiquiatra |
| 47 | Assinatura ICP-Brasil em nuvem | fora do escopo | seção 7, área do psiquiatra; documentos do psicólogo usam assinatura eletrônica simples com trilha |
| 48 | Registro de uso de IA | fora do escopo | registro médico na seção 7; no psicólogo, `prontuario` carimba o apoio de IA |
| 49 | Recibo para reembolso | fora do escopo | seção 7, recibo médico com CRM, RQE e TUSS; recibos e notas do psicólogo ficam em `financeiro-do-consultorio` |
| 50 | Cobrança antecipada e pacotes | `financeiro-do-consultorio` | link Pix, Pix Automático, pacotes com saldo, inadimplência e recibo automático |
| 51 | Receita Saúde em lote | `financeiro-do-consultorio` | um recibo por pagamento, CPF dos dois lados, lote de até 1.000 linhas, cancelamento em 10 dias |
| 52 | Sair quando quiser, levando tudo | `assinatura-da-plataforma` | `consentimento-e-lgpd` na exportação completa; cancelamento sem falar com ninguém |
| 53 | Clínica híbrida | `clinica` | recepção sem dado clínico; cada profissional com o próprio cofre; psiquiatra no futuro |
| 54 | Plano de topo | `assinatura-da-plataforma` | recursos em escopo como wearables e suporte prioritário; prescrição sem anúncios fica fora com a área do psiquiatra |
| 55 | Visão do mês | `financeiro-do-consultorio` | recebido, a receber, em atraso, despesas, resultado e projeção do período corrente |
| 56 | Quem deve e cobrança em grupo | `financeiro-do-consultorio` | filtro por atraso, cobrança em grupo, Pix, cartão ou boleto, baixa manual |
| 57 | Despesas e livro-caixa | `financeiro-do-consultorio` | repetição recorrente, aviso antes de vencer, comprovante, marcação do livro-caixa |
| 58 | Extrato e relatórios | `financeiro-do-consultorio` | extrato para o contador; faltas, sessões, horários, valor médio e resumo anual |
| 59 | Nota fiscal para quem tem CNPJ | `financeiro-do-consultorio` | emissão automática ou em grupo, motivo de recusa, alternância com Receita Saúde |
| 60 | Pagamentos e documentos no app | `financeiro-do-consultorio` | Pix em aberto, recibos, arquivo de imposto e reembolso; documentos recebidos e enviados vêm de `ficha-contrato-e-documentos` (dependência explícita) |
| 61 | Quem parou de vir | `pacientes-e-vinculo` | 30, 60 ou 90 dias sem sessão marcada, mensagem em grupo, volta ou encerramento |
| 62 | Repasses | `clinica` | regra por porcentagem ou hora de sala, cálculo sobre o recebido, registro do pagamento |
| 63 | Salas | `clinica` | ocupação por hora e profissional, reserva avulsa ou recorrente, conflito, hora de sala no repasse |
| 64 | Dados no Brasil e criptografados | `fundacao` | Supabase em São Paulo, RLS, criptografia em trânsito e em repouso, backup e recuperação |
| 65 | IA com pseudonimização e citações | `ia-e-creditos` | nome, CPF e contatos removidos; LLM na AWS em São Paulo; embeddings no servidor próprio |
| 66 | Três cofres de sigilo | `consentimento-e-lgpd` | dois cofres ativos e camada consentida; terceiro cofre do psiquiatra reservado no desenho |
| 67 | Controles NGS2 | `contas-e-acesso` | segundo fator e sessão de 15 minutos aqui; registros imutáveis e adendos em `prontuario`; trilha em `fundacao` |

## 5. Cobertura de alto nível dos 125 artefatos do inventário

São 125 arquivos: 91 telas, 19 painéis laterais e 15 estados. Todos apontam para um módulo ou para fora de escopo; nenhum fica órfão.

### 5.1 Psicólogo (web): 41 telas

| Tela | Módulo |
| :--- | :--- |
| Entrar | `contas-e-acesso` |
| Código de acesso | `contas-e-acesso` |
| Ativar código de acesso | `contas-e-acesso` |
| Criar conta | `contas-e-acesso` |
| Hoje (âncora) | `briefing-e-historico` (quadro de avisos de risco de `crise-e-seguranca`; sessões em `agenda-e-sessao`) |
| Agenda | `agenda-e-sessao` (dono da casca; indicador de quem pagou plugado por `financeiro-do-consultorio`) |
| Agendamento online | `agenda-e-sessao` (CVV 188 de `crise-e-seguranca`) |
| Em atendimento | `pacientes-e-vinculo` (dono da casca com dados cadastrais, status e filtros de vínculo; slots registrados em `fundacao` de humor e registros por `registros-do-paciente`, próxima sessão e faltas por `agenda-e-sessao`, pagamento e valor em aberto por `financeiro-do-consultorio`) |
| Fila de espera | `pacientes-e-vinculo` |
| Sem sessão marcada | `pacientes-e-vinculo` (dono da casca base; detecção e oferta de horário livre plugadas por `agenda-e-sessao`) |
| Encerrados | `pacientes-e-vinculo` (dono da casca de status e encerramento base; guarda plugada por `prontuario` e aviso de pagamento e valor em aberto plugados por `financeiro-do-consultorio`) |
| Novo paciente, cadastro | `pacientes-e-vinculo` |
| Novo paciente, acompanhamento | `pacientes-e-vinculo` (escolhas de registro em `registros-do-paciente`) |
| Importar pacientes | `pacientes-e-vinculo` |
| Resumo | `briefing-e-historico` |
| Linha do tempo | `briefing-e-historico` |
| Prontuário | `prontuario` |
| Anamnese | `ficha-contrato-e-documentos` |
| Anotações privadas | `prontuario` |
| Tarefas e escalas | `tarefas-e-escalas` |
| Plano de segurança | `crise-e-seguranca` |
| Sessões e pagamentos | `financeiro-do-consultorio` (sessão em `agenda-e-sessao`) |
| Documentos | `ficha-contrato-e-documentos` |
| Escrever documento | `ficha-contrato-e-documentos` |
| Cadastro | `pacientes-e-vinculo` |
| Acompanhamento | `pacientes-e-vinculo` (com `registros-do-paciente`, `ia-e-creditos` e `assistente-do-paciente`) |
| Sessão | `agenda-e-sessao` (dono da casca; slot de evolução e rascunho plugado por `prontuario`; gravação e saldo em `ia-e-creditos`) |
| Revisar evolução | `prontuario` (com `ia-e-creditos`) |
| Visão geral | `financeiro-do-consultorio` |
| Cobranças | `financeiro-do-consultorio` |
| Despesas | `financeiro-do-consultorio` |
| Extrato | `financeiro-do-consultorio` |
| Recibos e notas | `financeiro-do-consultorio` |
| Notas fiscais | `financeiro-do-consultorio` |
| Relatórios | `financeiro-do-consultorio` |
| Assinatura e créditos | `assinatura-da-plataforma` (dono da casca de planos; saldo e pacotes plugados por `ia-e-creditos`) |
| Configurações | `mensagens` (dono da casca; seção de horário dos avisos plugada por `crise-e-seguranca`; seção de Google Meet e Google Agenda plugada por `agenda-e-sessao`) |
| Cobrança | `financeiro-do-consultorio` |
| Modelos | `ficha-contrato-e-documentos` |
| Histórico de acessos | `contas-e-acesso` (dono da casca; seções de compartilhamento e de quem viu o quê plugadas por `consentimento-e-lgpd`) |
| Exportar e cancelar | `assinatura-da-plataforma` (dono da casca e do cancelamento; exportação completa plugada por `consentimento-e-lgpd`) |

### 5.2 Painéis laterais: 19

| Painel | Módulo |
| :--- | :--- |
| Resposta de risco | `crise-e-seguranca` |
| Marcar sessão | `agenda-e-sessao` |
| Bloquear horário | `agenda-e-sessao` |
| Registrar falta | `agenda-e-sessao` |
| Oferecer horário | `pacientes-e-vinculo` (dono da casca base; oferta com horário livre da agenda plugada por `agenda-e-sessao` e envio por `mensagens`) |
| Perguntar ao histórico | `briefing-e-historico` |
| Registro do paciente | `registros-do-paciente` |
| Enviar tarefa ou escala | `tarefas-e-escalas` |
| Adicionar adendo | `prontuario` |
| Novo documento | `ficha-contrato-e-documentos` |
| Encerrar atendimento | `pacientes-e-vinculo` (dono da casca; aviso de pagamento em aberto plugado por `financeiro-do-consultorio`) |
| O que é compartilhado | `consentimento-e-lgpd` |
| Nova cobrança | `financeiro-do-consultorio` |
| Cobrar várias pessoas | `financeiro-do-consultorio` |
| Registrar pagamento | `financeiro-do-consultorio` |
| Nova despesa | `financeiro-do-consultorio` |
| Comprar créditos | `ia-e-creditos` |
| Convidar para a equipe | `clinica` (com `contas-e-acesso`) |
| Reservar sala | `clinica` |

### 5.3 Clínica (web): 9 telas e 2 painéis

| Tela | Módulo |
| :--- | :--- |
| Equipe | `clinica` |
| Agenda da clínica | `clinica` |
| Pacientes | `clinica` |
| Fila de espera | `clinica` |
| Salas | `clinica` |
| Financeiro da clínica | `clinica` |
| Repasses | `clinica` |
| Relatórios | `clinica` |
| Dados da clínica | `clinica` (plano lido do gate de `assinatura-da-plataforma`) |

Os painéis Convidar para a equipe e Reservar sala estão na tabela 5.2 e apontam para `clinica`.

### 5.4 Paciente (celular): 29 telas

| Tela | Módulo |
| :--- | :--- |
| Página de agendamento | `agenda-e-sessao` |
| Convite | `contas-e-acesso` (dono da casca; dados do convite plugados por `pacientes-e-vinculo`) |
| O que compartilhar | `consentimento-e-lgpd` |
| Lembretes | `registros-do-paciente` (com `mensagens`) |
| Ficha | `pacientes-e-vinculo` |
| Ficha, perguntas | `ficha-contrato-e-documentos` |
| Contrato | `ficha-contrato-e-documentos` |
| Hoje (âncora) | `registros-do-paciente` (dono da casca; cartões de próxima sessão e de tarefa pendente plugados por `agenda-e-sessao` e `tarefas-e-escalas`) |
| Diário do dia | `registros-do-paciente` |
| Medicação e foco | `registros-do-paciente` |
| Gravar pensamento | `registros-do-paciente` (com `ia-e-creditos`) |
| Revisar pensamento | `registros-do-paciente` (com `ia-e-creditos`) |
| Cartão DBT | `registros-do-paciente` |
| Responder escala | `tarefas-e-escalas` |
| Tarefas | `tarefas-e-escalas` |
| Abrir tarefa | `tarefas-e-escalas` |
| Plano de segurança | `crise-e-seguranca` |
| Minha sessão | `agenda-e-sessao` |
| Remarcar | `agenda-e-sessao` |
| Pagar com Pix | `financeiro-do-consultorio` |
| Pagamentos | `financeiro-do-consultorio` |
| Pauta | `briefing-e-historico` |
| Meu histórico | `briefing-e-historico` |
| Enviar ao psiquiatra | `relatorio-para-psiquiatra` |
| Conectar relógio | `relogio-e-sono` (gate do Plano de topo em `assinatura-da-plataforma`) |
| Conectar assistente | `assistente-do-paciente` |
| Perfil e meus dados | `consentimento-e-lgpd` |
| Documentos | `ficha-contrato-e-documentos` |
| Quem viu meus dados | `consentimento-e-lgpd` |

### 5.5 Relatório para o psiquiatra (web): 2 telas

| Tela | Módulo |
| :--- | :--- |
| Abrir relatório | `relatorio-para-psiquiatra` |
| Relatório | `relatorio-para-psiquiatra` |

### 5.6 Site (web): 5 telas

| Tela | Módulo |
| :--- | :--- |
| Início | `site-publico` |
| Preços | `site-publico` |
| Segurança e privacidade | `site-publico` |
| Termos de uso | `site-publico` |
| Política de privacidade | `site-publico` |

### 5.7 Administração interna (web): 5 telas

| Tela | Módulo |
| :--- | :--- |
| Contas | `administracao-interna` |
| Conta | `administracao-interna` |
| Cobranças | `administracao-interna` |
| Falhas | `administracao-interna` |
| Pedidos de dados | `administracao-interna` (execução com `consentimento-e-lgpd`) |

### 5.8 Estados (15)

| Estado | Módulo dono |
| :--- | :--- |
| Vazio: Hoje do psicólogo | `briefing-e-historico` |
| Vazio: Pacientes | `pacientes-e-vinculo` |
| Vazio: Linha do tempo | `briefing-e-historico` |
| Vazio: Hoje do paciente | `registros-do-paciente` |
| Carregando: lista | `fundacao` (padrão visual); lista concreta no módulo dono |
| Carregando: gráfico | `fundacao` (padrão visual); gráfico concreto em `briefing-e-historico`, `relogio-e-sono` ou `financeiro-do-consultorio` |
| Carregando: Preparando o rascunho | `ia-e-creditos` (com `prontuario`) |
| Erro ou limite: falha na transcrição | `ia-e-creditos` |
| Erro ou limite: sessão sem créditos | `ia-e-creditos` |
| Erro ou limite: sem internet | `registros-do-paciente` |
| Erro ou limite: Pix vencido | `financeiro-do-consultorio` |
| Erro ou limite: link do relatório vencido | `relatorio-para-psiquiatra` |
| Depois da ação: Pix pago | `financeiro-do-consultorio` |
| Depois da ação: pedido de sessão enviado | `agenda-e-sessao` |
| Depois da ação: sessão na hora da chamada | `agenda-e-sessao` |

## 6. Divergências com docs/ROADMAP.md e como o mapa as resolve

Comparação feita entre `docs/ROADMAP.md` e `docs/DECISOES.md` mais `docs/prototipo/INVENTARIO.md`, que prevalecem. Todas as divergências encontradas estão abaixo, com a resolução no mapa.

| # | Ponto no ROADMAP | O que dizem DECISOES e INVENTARIO (prevalecem) | Como o mapa resolve |
| :--- | :--- | :--- | :--- |
| 1 | "Protocolos extras e wearables" coloca registro de pensamentos falado e cartão DBT fora do núcleo, como extras posteriores. | DECISOES, "Protocolos clínicos no MVP", escolhe bipolar, TDAH, RPD por voz, DBT e tarefas, tudo no MVP. O inventário tem Gravar pensamento, Revisar pensamento e Cartão DBT nas telas do paciente. | `registros-do-paciente` cobre bipolar, TDAH, RPD falado, cartão DBT, lembretes e uso sem internet no mesmo módulo, sem cortar por MVP. O RPD depende de `ia-e-creditos`, já previsto na Onda 6. |
| 2 | "Retenção e receita" lista a exportação do Receita Saúde em lote fora do núcleo, como entrega de retenção. | DECISOES, "Receita Saúde", escolhe "No MVP". O inventário tem Recibos e notas, com correção de pendências do Receita Saúde e download do Carnê-Leão. | `financeiro-do-consultorio` inclui Receita Saúde em lote como escopo pleno; a posição na Onda 8 é dependência de agenda e sessões, não corte de escopo. |
| 3 | "Base médica" concentra MFA, sessão de 15 minutos, registros imutáveis, adendos, assinatura ICP-Brasil e termo de teleconsulta com alerta de 180 dias, depois do núcleo. | O inventário já tem segundo fator e sessão de 15 minutos no login do psicólogo (Entrar, Código de acesso, Ativar código de acesso) e adendo no prontuário. ICP-Brasil e teleconsulta aparecem em "Fora do protótipo", na área do psiquiatra. | Os controles de acesso e sessão vão para `contas-e-acesso` na Onda 2; registros imutáveis e adendo vão para `prontuario` na Onda 7; ICP-Brasil e teleconsulta ficam fora de escopo com a área do psiquiatra (seção 7). |
| 4 | "Base médica" pede três cofres separados já como entrega, enquanto o pedido e o inventário deixam a área do psiquiatra fora. | DECISOES e o pedido mantêm a área do psiquiatra fora, mas o desenho não pode impedir o cofre separado depois. O inventário lista "Três cofres de sigilo" como funcionalidade de base. | `consentimento-e-lgpd` e `fundacao` entregam dois cofres ativos (psicólogo e camada consentida) e deixam o terceiro cofre reservado no modelo de dados e nas regras de RLS, sem criá-lo. |
| 5 | "Módulo psiquiatra" é uma etapa de construção com exame do estado mental, prescrição Memed com SNCR, alertas de exames, nota de passagem, recibo de reembolso e planos Pro e Elite. | O pedido e o inventário colocam a área própria do psiquiatra fora do protótipo e fora deste pedido; só o relatório para o psiquiatra fica dentro. | A área do psiquiatra fica fora de escopo (seção 7). `relatorio-para-psiquiatra` é o único módulo da ponte com o psiquiatra. O terceiro cofre e a camada consentida ficam reservados para quando essa área entrar. |
| 6 | "Clínica híbrida" aparece como plano dentro do módulo psiquiatra; o ROADMAP não tem etapa própria de clínica. | O inventário tem uma área de Clínica com 9 telas e 2 painéis (equipe, agenda, pacientes, fila, salas, financeiro, repasses, relatórios, dados), incluindo recepção sem dado clínico. O painel lista clínica híbrida, repasses e salas. | `clinica` é módulo próprio, independente da área do psiquiatra, com recepção sem dado clínico, agenda multi-profissional, salas, financeiro e repasses. O psiquiatra como membro de clínica fica para o futuro. |
| 7 | O ROADMAP coloca "botão conectar ao meu assistente" no núcleo só para medir interesse e o MCP do paciente na Expansão, condicionado ao interesse. | O inventário tem a tela "Conectar assistente" completa, com ligar, ver o que acessa e desligar. DECISOES mantém o escopo restrito e a decisão de medir interesse antes. | `assistente-do-paciente` permanece no mapa como módulo de aplicação completa, na Onda 8, com escopo restrito: agenda, tarefas, orientações e plano de segurança. A primeira fatia é o botão de interesse; a tela completa integra o mesmo módulo, sem cortá-lo. |
| 8 | O ROADMAP não menciona a pauta do paciente; o painel marca a pauta na etapa de protocolos extras. | O inventário tem a tela "Pauta" no fluxo do paciente, ao lado de sessão e histórico. DECISOES decide briefing e busca com citações no MVP. | `briefing-e-historico` é dono da pauta do paciente, junto do briefing, da linha do tempo e das perguntas. A pauta não é tratada como extra. |
| 9 | O ROADMAP não lista Google Agenda, Google Meet nem pagamento do paciente por Pix como entregas explícitas; "Retenção e receita" cita WhatsApp, créditos e Receita Saúde. | DECISOES decide Google Meet como sala de vídeo e Asaas com Pix Automático, incluindo depois a cobrança dos pacientes. O inventário tem Configurações com Google Meet e Google Agenda, Sessão com abrir o Meet, Minha sessão, Pagar com Pix e Pagamentos. | Google Agenda e Google Meet entram em `agenda-e-sessao`; o pagamento do paciente por Pix e os recibos entram em `financeiro-do-consultorio`, com a confirmação em `agenda-e-sessao`. |
| 10 | O ROADMAP não tem site público nem administração interna. | O inventário tem 5 telas de Site e 5 de Administração interna, incluídas por decisão do Lucas, com a regra de que a equipe interna nunca vê conteúdo clínico. | `site-publico` e `administracao-interna` são módulos próprios no mapa. `administracao-interna` depende de contas, consentimento, mensagens, assinatura, IA e clínica, e não acessa conteúdo clínico. |
| 11 | O ROADMAP coloca "plano de topo com prescrição sem anúncios" na Expansão; DECISOES tem planos de psiquiatra Pro e Elite com prescrição. O inventário mostra "Assinatura e créditos" com mudança para o plano de topo no painel do psicólogo. | O inventário tem a tela de plano de topo no painel do psicólogo; o painel lista plano de topo com prescrição sem anúncios, wearables e suporte prioritário. | `assinatura-da-plataforma` cobre o catálogo de planos em escopo, incluindo o plano de topo para wearables e suporte prioritário; a prescrição sem anúncios e os planos do psiquiatra ficam fora de escopo com a área do psiquiatra. |
| 12 | O ROADMAP não lista notas fiscais para CNPJ, despesas, livro-caixa, repasses e salas como entregas. | O painel lista nota fiscal para CNPJ, despesas e livro-caixa, extrato e relatórios, repasses e salas; o inventário tem as telas correspondentes. | Despesas, livro-caixa, extrato, relatórios, nota fiscal e recibos ficam em `financeiro-do-consultorio`; repasses, salas e financeiro consolidado ficam em `clinica`. |
| 13 | O ROADMAP coloca "logs imutáveis" na etapa Base médica, depois do núcleo. | O inventário tem "Histórico de acessos" no painel do psicólogo e "Quem viu meus dados" no app do paciente, já no fluxo do produto. | A trilha de auditoria nasce em `fundacao`; a visão de acesso da conta fica em `contas-e-acesso`; a visão do paciente e o mapa de compartilhamento ficam em `consentimento-e-lgpd`, na Onda 5. |
| 14 | DECISOES diz "resumo ao psicólogo só em horário comercial — psicólogo configura o horário"; o pedido e o inventário falam em avisos no horário do psicólogo e em configurar o horário dos avisos. | O inventário tem Configurações com horário dos avisos e o painel lista "Alertas de crise sem plantão" com o psicólogo recebendo no horário que escolher. | `crise-e-seguranca` usa janela configurável pelo psicólogo, com padrão em horário comercial, sem plantão 24 horas. A divergência de redação fica resolvida pela regra do inventário. |
| 15 | "Expansão" lista "mídia paga nacional" como entrega. | DECISOES define praça inicial presencial em Nova Iguaçu e Baixada, com intenção nacional; mídia paga é operação de aquisição, não funcionalidade do produto. | Mídia paga não vira módulo de software; registra-se aqui como operação fora do mapa, sem cortar nenhum módulo do produto. |
| 16 | O ROADMAP organiza a construção em etapas de negócio (Núcleo, Retenção, Base médica, Protocolos extras, Módulo psiquiatra, Expansão) e não tem uma etapa de fundação nem de contas separadas. | O inventário e o painel assumem login, segundo fator, sessão de 15 minutos, PWA e painel web como base de tudo. | O mapa separa `fundacao` e `contas-e-acesso` nas Ondas 1 e 2 para tornar as dependências explícitas; as etapas do ROADMAP viram metas de saída das ondas, não cortes de escopo. |
| 17 | O ROADMAP usa a palavra MVP em várias metas e decisões ("Protocolos clínicos no MVP", "Receita Saúde no MVP"), enquanto o pedido determina aplicação completa, sem corte por MVP. | As decisões e o inventário descrevem o produto completo; o pedido manda não cortar módulo por MVP. | Nenhum módulo é cortado por MVP. As ondas são ordem de dependência e metas de saída; todos os 21 módulos e todas as 57 funcionalidades em escopo entram. |
| 18 | O ROADMAP não fecha o preço do plano Clínica nem o tamanho do plano grátis; o pedido lista "tamanho do plano grátis" como pendência, mas DECISOES já escolheu grátis até 3 pacientes, sem IA e com 5 créditos de teste. | DECISOES prevalece: plano grátis até 3 pacientes, sem IA, com 5 créditos de teste. O preço do plano Clínica não está decidido em nenhum dos dois. | `assinatura-da-plataforma` implementa o limite de 3 pacientes e 5 créditos de teste como regra padrão; o preço do plano Clínica fica como ponto de aprovação no portão e o valor é configurável, sem bloquear o módulo. |
| 19 | O ROADMAP coloca "assinatura ICP-Brasil em nuvem" na Base médica; o pedido não inclui ICP-Brasil para o psicólogo e o inventário só a lista na área fora do protótipo do psiquiatra. | O inventário lista assinar documento psicológico e emitir PDF no fluxo do psicólogo, sem citar ICP-Brasil; a área do psiquiatra fica fora. | Documentos e contratos do psicólogo usam assinatura eletrônica simples com trilha de auditoria em `ficha-contrato-e-documentos`; ICP-Brasil fica fora de escopo com a área do psiquiatra. Este ponto vai ao portão para confirmação. |

## 7. Fora de escopo explícito

| Item fora de escopo | Decisão e motivo | O que o mapa preserva para o futuro |
| :--- | :--- | :--- |
| Área própria do psiquiatra: exame do estado mental em 7 domínios, prescrição com SNCR, alertas de exames por medicação, linha do tempo do psiquiatra, nota de passagem consentida, teleconsulta médica com termo e alerta de 180 dias, assinatura ICP-Brasil em nuvem, registro médico de uso de IA, recibo de reembolso com CRM, RQE e TUSS, planos Psiquiatra Pro e Elite. | Fora deste pedido e fora do protótipo, por decisão registrada no pedido, no inventário e em DECISOES. A psiquiatria entra por gatilho, quando houver base médica pronta e parceiro para testar. | `fundacao`, `contas-e-acesso` e `consentimento-e-lgpd` nascem com isolamento extensível a **três cofres separados**: cofre do psicólogo, cofre do psiquiatra (reservado) e camada consentida. Nenhum dado do psiquiatra é misturado ao cofre do psicólogo. O terceiro cofre não é criado nesta aplicação; o desenho só garante que ele entra depois sem migração destrutiva. `relatorio-para-psiquiatra` cobre a ponte somente leitura. A camada consentida já existe para notas e compartilhamentos futuros. |
| Opção "100% processado no Brasil". | Decidido não oferecer em DECISOES: a transcrição fica no Groq com consentimento e cláusulas-padrão; Google em lote ou Whisper próprio foram descartados. | O site público e o material de segurança deixam explícito onde ficam banco, arquivos, LLM e embeddings (São Paulo) e que a transcrição é externa com consentimento, sem prometer processamento 100% no Brasil. |
| Conector de casos do psicólogo com Claude ou ChatGPT (MCP clínico). | Decidido não fazer em DECISOES: conexão só do lado do paciente, por limitação técnica dos dados do psicólogo. | `assistente-do-paciente` cobre só o lado do paciente, com escopo restrito e sem prontuário, escalas ou interpretação de diário. |
| Redesenho visual fora do design system verde/azul. | Decisão de produto: direção B, fundo neutro, verde como ação, azul para o que o paciente registrou, Literata para as palavras do paciente, rascunho de IA com sublinhado pontilhado. O símbolo é provisório até o produto ter nome. | `fundacao` entrega o design system em código e todos os módulos seguem esse visual; nenhum módulo propõe redesenho de telas. |
| Troca de stack ou de fornecedores já decididos em README.md e docs/DECISOES.md (Expo, Next.js, Supabase em São Paulo, AWS Bedrock em São Paulo, embeddings em servidor próprio, Groq, API oficial do WhatsApp, Asaas, Open Wearables em São Paulo, Memed apenas para a área futura do psiquiatra). | O pedido manda não trocar; qualquer problema encontrado deve virar decisão para o Lucas, não mudança silenciosa. | Cada integração externa fica isolada no seu módulo (`ia-e-creditos` para Groq, Bedrock e embeddings; `mensagens` para WhatsApp; `assinatura-da-plataforma` para Asaas; `agenda-e-sessao` para Google; `relogio-e-sono` para Open Wearables), para permitir troca futura por configuração, sem alterar o mapa. |
| Convênios e faturamento TISS com operadoras. | Fora do roadmap por decisão em DECISOES; o recibo e a nota fiscal prontos para reembolso resolvem o caso particular do psicólogo. | `financeiro-do-consultorio` emite recibo e nota fiscal com CPF e dados do profissional, sem integração com operadoras. |
| Mídia paga nacional e operação de aquisição. | É operação comercial, não funcionalidade do produto; entra como meta de negócio, não como módulo. | Nenhum módulo de produto é criado para mídia paga; os módulos de site, cadastro e assinatura dão suporte à conversão. |
| Execução de E2E nesta onda e no CI automático. | O pedido não autoriza E2E e a decisão do Lucas é que a suíte rode localmente de forma liberada e fora do CI automático, só indo ao CI quando ele autorizar (por exemplo, label e2e ou execução manual). | A política está registrada no escopo de `fundacao` (seção 3.1); os testes unitários e de integração rodam no CI normal. |
| Detalhamento dos módulos, arquitetura, cobertura e decisões pendentes nesta onda. | Onda 1 entrega só este mapa; os arquivos `docs/plano/modulos/`, `docs/plano/ARQUITETURA.md`, `docs/plano/COBERTURA.md` e `docs/plano/DECISOES-PENDENTES.md` são de ondas seguintes, depois do portão. | Este mapa já contém a cobertura de alto nível das 67 funcionalidades e dos 125 artefatos para que a Onda 2 seja só detalhamento por módulo, sem reabrir fronteiras. |

## 8. Pontos para aprovação no portão

Antes de iniciar a Onda 2, o Lucas precisa validar:

1. **Manter os 21 módulos**, sem juntar nem dividir, com os slugs canônicos deste mapa e as três fronteiras explicitadas (`mensagens` só canal; `ia-e-creditos` capacidade mais livro de créditos; `consentimento-e-lgpd` dona da camada consentida e do consentimento).
2. **Aplicação completa, sem corte por MVP**: clínica, site público, administração interna, assistente do paciente, relógio e sono, protocolos falados e DBT, Receita Saúde em lote e nota fiscal entram todos no escopo, mesmo que em ondas posteriores.
3. **Ordem e ondas**: aceitar a reordenação proposta (em especial `mensagens` e `assinatura-da-plataforma` na Onda 3, `site-publico` na Onda 6, `financeiro-do-consultorio` na Onda 8, `clinica` na Onda 9 e `administracao-interna` na Onda 10) e as metas de saída sem marcos de calendário.
4. **Resolução das divergências com o ROADMAP**, em especial: controles de acesso, sessão curta, trilha imutável e adendo antecipados para `contas-e-acesso` e `prontuario`; ICP-Brasil e teleconsulta fora com a área do psiquiatra; os dois cofres ativos e o terceiro cofre apenas reservado; `clinica` independente do módulo psiquiatra; pauta do paciente em `briefing-e-historico`; plano de topo separado dos planos do psiquiatra; assistente do paciente mantido como módulo completo de escopo restrito.
5. **Fora de escopo**: confirmar a lista da seção 7, incluindo a área própria do psiquiatra com o terceiro cofre reservado no desenho, a ausência da opção "100% processado no Brasil", a ausência do conector de casos do psicólogo com Claude ou ChatGPT, a manutenção do design system verde/azul sem redesenho, a stack e os fornecedores fixos de README.md e DECISOES e a ausência de TISS e de mídia paga como módulo.
6. **Política de E2E**: confirmar que a suíte E2E fica local, liberada, fora do CI automático, rodando no CI somente quando o Lucas autorizar (por exemplo, label e2e ou execução manual).
7. **Pendências de negócio que tocam o escopo**: nome do produto e símbolo provisório (afetam `site-publico` e o design system), preço do plano Clínica (configurável em `assinatura-da-plataforma`), preço e regras comerciais do plano de topo do psicólogo (DECISOES define preço apenas para o plano base do psicólogo e para os planos fora de escopo do psiquiatra), tamanho do plano grátis (o mapa segue DECISOES: até 3 pacientes, sem IA, 5 créditos de teste; o pedido lista o tema como pendente, então confirmar se o limite de 3 pacientes vale como decisão fechada), revisão de advogado para termos e política de privacidade, modelo de assinatura dos documentos do psicólogo (assinatura eletrônica simples com trilha, em vez de ICP-Brasil) e validade dos créditos na compra.
8. **Autorização para abrir a Onda 2** e detalhar uma página por módulo em `docs/plano/modulos/` usando exatamente estes slugs, dependências e fronteiras, sem reabrir o mapa salvo decisão expressa do Lucas.
