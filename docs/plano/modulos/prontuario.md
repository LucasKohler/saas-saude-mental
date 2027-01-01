# `prontuario` — Prontuário

**Onda 7, ordem 14.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md), [`ia-e-creditos`](./ia-e-creditos.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

A Resolução CFP 01/2009 exige separar o prontuário do registro documental, garantir acesso integral do paciente ao prontuário e guardar o registro por prazo mínimo. Na prática, o psicólogo escreve a evolução depois da sessão, com pressa, e o rascunho de uma ferramenta de IA não pode virar registro legal: transcrição literal não é evolução, a norma pede correção por adendo sem apagar o original e a assinatura humana é o que dá valor ao registro. Uma anotação de trabalho, hipótese ou rascunho interno do psicólogo também precisa existir, mas em outra camada, que o paciente nunca vê. E o psicólogo precisa de registros imutáveis, com trilha de auditoria, para os controles NGS2, sem transformar a tela de atendimento em burocracia.

Quem usa:

- **Psicólogo** (painel web): escreve a evolução à mão, por modelo SOAP, DAP ou BIRP, por rascunho de IA revisável ao lado das fontes ou por ditado no navegador; confere medicação, dose, risco e campos obrigatórios; assina; adiciona adendo; mantém as anotações privadas; lê o prontuário formal do paciente vinculado.
- **Paciente**: lê o próprio prontuário formal com acesso integral, pelas vias de leitura própria e por `Baixar meus dados` (funcionalidade 2 de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md)); nunca lê nem altera o registro documental privado, e não escreve nem assina evolução.
- **Consumidores internos**: [`briefing-e-historico`](./briefing-e-historico.md) lê as evoluções assinadas e adendos para resumo, linha do tempo e perguntas com citação; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) usa a guarda das duas camadas na exportação do paciente e na exportação completa do psicólogo e nos pedidos de exclusão; [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) recebe o plugue de guarda nas telas `Encerrados` e `Acompanhamento`; [`agenda-e-sessao`](./agenda-e-sessao.md) recebe o slot de evolução e rascunho na casca `Sessão`; [`ia-e-creditos`](./ia-e-creditos.md) recebe do psicólogo o pedido de rascunho e devolve o texto com citações.

Fronteira: declaração, atestado, relatório, laudo, parecer, contrato e arquivos ficam em [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md); o resumo, o briefing, a linha do tempo, a pauta e as perguntas com citação ficam em [`briefing-e-historico`](./briefing-e-historico.md); transcrição, rascunho de IA, pseudonimização e créditos ficam em [`ia-e-creditos`](./ia-e-creditos.md), e este módulo só recebe o rascunho, mostra as fontes ao lado e cuida da revisão e da assinatura; a guarda do registro documental privado é desta camada, e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) só define consentimento, prazos e exportação; assinatura ICP-Brasil, prontuário médico e carimbo médico de IA ficam fora de escopo, na área reservada do psiquiatra. O terceiro cofre existe apenas como reserva no desenho, sem ser criado.

## 2. Funcionalidades cobertas

Nomes exatos de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 34 | Prontuário em duas camadas | Dono: camada formal com evoluções assinadas, adendos, guarda de 20 anos e acesso do paciente; registro documental privado com anotações de trabalho, guarda de 5 anos e permissões próprias; cada camada com tabela, permissão, exportação e RLS separadas |
| 32 | Rascunho de evolução revisável | Dono da revisão, da edição e da assinatura; [`ia-e-creditos`](./ia-e-creditos.md) gera o rascunho na abordagem escolhida e [`agenda-e-sessao`](./agenda-e-sessao.md) entrega a casca `Sessão` onde o slot de evolução e rascunho é plugado; só depois da assinatura humana vira registro no prontuário |
| 33 | Ditado pelo navegador | Dono: reconhecimento de voz do próprio navegador, texto entra direto no campo de evolução, sem IA externa, sem créditos e sem enviar áudio aos servidores do produto |
| 67 | Controles NGS2 | Parceiro: segundo fator, sessão de 15 minutos e papéis são de [`contas-e-acesso`](./contas-e-acesso.md); a trilha completa é de [`fundacao`](./fundacao.md); este módulo entrega os registros imutáveis e a correção só por adendo |
| 38 | Encerrar o atendimento | Parceiro: a casca e o registro de encerramento são de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md); este módulo pluga a guarda do prontuário formal e do registro documental privado nas telas `Encerrados` e `Acompanhamento` |
| 37 | Modelos do seu jeito | Parceiro: os modelos editáveis (evolução livre, SOAP, DAP e BIRP) pertencem a [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md); este módulo os consome ao escrever a evolução |
| 48 | Registro de uso de IA | Fora de escopo na área própria do psiquiatra; no psicólogo, este módulo carimba em cada registro que houve apoio de IA, com o psicólogo confirmando o carimbo antes de assinar |

O terceiro cofre do psiquiatra é apenas reservado no desenho de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e [`fundacao`](./fundacao.md); este módulo grava no cofre do psicólogo. Não há conector de casos do psicólogo com assistente de IA de terceiros: a conexão com assistente é restrita ao paciente em [`assistente-do-paciente`](./assistente-do-paciente.md) e não toca neste prontuário.

## 3. Telas do protótipo cobertas

Nomes conforme `docs/prototipo/INVENTARIO.md`. Todos os caminhos abaixo existem em `docs/prototipo/telas/`:

| Tela do inventário | Arquivo real | Observação |
| :--- | :--- | :--- |
| Prontuário | `docs/prototipo/telas/psicologo-paciente-prontuario.html` | Lista das evoluções assinadas do paciente, evolução assinada aberta com o link `Adicionar adendo` e o interruptor `Anotações privadas` para trocar de camada |
| Anotações privadas | `docs/prototipo/telas/psicologo-paciente-anotacoes.html` | Registro documental privado: campo da anotação de trabalho, aviso "Só você vê. Não entra na exportação do prontuário." e botão `Salvar anotação` |
| Revisar evolução | `docs/prototipo/telas/psicologo-revisar-evolucao.html` | Rascunho na abordagem do psicólogo com as seções `Relato`, `Intervenção`, `Observações` e `Combinado`, trechos de rascunho com sublinhado pontilhado, seção `De onde veio`, botão `Assinar evolução` e `Apagar rascunho` |
| Adicionar adendo (painel lateral) | `docs/prototipo/telas/painel-adendo.html` | Arquivo real do painel lateral aberto sobre o `Prontuário`, com o campo `Adendo` e o botão `Assinar adendo`, sem apagar o original |
| Sessão | `docs/prototipo/telas/psicologo-sessao.html` | Casca de [`agenda-e-sessao`](./agenda-e-sessao.md) com anotações base, `Abrir o Meet`, gravação opcional e saldo; este módulo pluga o slot de evolução e rascunho e a ação `Encerrar sessão` que leva a `Revisar evolução` |
| Encerrados | `docs/prototipo/telas/psicologo-pacientes-encerrados.html` | Casca de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) com motivo e até quando guardar; este módulo pluga a guarda do prontuário formal e do registro documental privado |
| Acompanhamento | `docs/prototipo/telas/psicologo-paciente-acompanhamento.html` | Casca de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md); só o plugue de guarda do prontuário é deste módulo, o resto da tela segue o dono |

Estados:

| Estado no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Carregando: Preparando o rascunho (estado) | `docs/prototipo/telas/estado-preparando-rascunho.html` | Estado "Preparando o rascunho. Pode levar alguns minutos." na evolução; o dono do estado é [`ia-e-creditos`](./ia-e-creditos.md), em parceria com este módulo, que mantém a evolução em rascunho até o texto chegar |
| Erro ou limite: falha na transcrição (estado) | `docs/prototipo/telas/estado-erro-transcricao.html` | Estado tratado "Não deu para transcrever a sessão. A gravação está salva e nenhum crédito foi usado.", com `Tentar de novo`, `Escrever a evolução` e as anotações da sessão ao lado; o dono é [`ia-e-creditos`](./ia-e-creditos.md), em parceria com este módulo e [`agenda-e-sessao`](./agenda-e-sessao.md) |
| Carregando: lista (estado) | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de [`fundacao`](./fundacao.md) adotado na lista de evoluções do prontuário e na lista de anotações privadas |

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo, relógio ou falha difícil de provocar.

### Caminho feliz

- **WHEN** o psicólogo escreve a evolução à mão ou a partir de um modelo SOAP, DAP ou BIRP, **THEN** o texto fica salvo como rascunho, sem valor legal, e não aparece como registro assinado no prontuário formal enquanto não houver assinatura humana.
- **WHEN** o psicólogo abre `Revisar evolução` com um rascunho de IA, **THEN** vê o texto na abordagem escolhida com sublinhado pontilhado, a seção `De onde veio` com os trechos de origem e o link para cada fonte, edita livremente e pode descartar o rascunho sem tocar no prontuário.
- **WHEN** o psicólogo confere o rascunho e assina, **THEN** a evolução entra no prontuário formal com autor, momento, assinatura humana, carimbo de que houve apoio de IA e trilha imutável, e passa a ser legível pelo paciente e por [`briefing-e-historico`](./briefing-e-historico.md).
- **WHEN** o psicólogo dita a evolução pelo navegador, **THEN** o texto entra direto no campo de evolução, o áudio não é enviado aos servidores do produto, nenhum crédito é consumido e a evolução segue o fluxo normal de rascunho e assinatura.
- **WHEN** o psicólogo adiciona um adendo a uma evolução assinada, **THEN** o registro original permanece intacto e o adendo entra como item novo, encadeado, com autor e momento, e os dois aparecem em ordem no prontuário formal.
- **WHEN** o psicólogo escreve nas `Anotações privadas`, **THEN** a anotação fica na camada de registro documental privado, separada do prontuário formal, visível somente ao psicólogo responsável e nunca exibida ao paciente.
- **WHEN** o paciente lê o próprio prontuário formal, **THEN** vê todas as evoluções assinadas e adendos do próprio atendimento, com acesso integral, e não vê nenhuma anotação do registro documental privado.
- **WHEN** o psicólogo confere a evolução antes de assinar e a conferência automática aponta medicação ou dose ausente, risco ou campo obrigatório vazio, **THEN** o aviso aparece antes da assinatura, com o campo indicado, e o psicólogo corrige ou confirma de forma registrada antes de concluir.
- **WHEN** o atendimento é encerrado em [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), **THEN** a casca `Encerrados` mostra a guarda do prontuário formal de 20 anos e a do registro documental privado de 5 anos, sem apagar nada, e a reabertura continua possível.

### Erro operacional e integração

- **WHEN** [`ia-e-creditos`](./ia-e-creditos.md) falha ao preparar o rascunho, **THEN** a tela mostra o estado `Erro ou limite: falha na transcrição` com "Não deu para transcrever a sessão", a gravação permanece salva, nenhum crédito é usado, as anotações da sessão continuam disponíveis e o psicólogo pode tentar de novo ou escrever a evolução manualmente, sem nada pela metade no prontuário.
- **WHEN** o armazenamento em São Paulo de [`fundacao`](./fundacao.md) falha ao gravar a evolução assinada, **THEN** a assinatura não é concluída, a evolução permanece em rascunho, nada é marcado como assinado e a operação pode ser repetida.
- **WHEN** a trilha imutável de [`fundacao`](./fundacao.md) está indisponível no momento da assinatura, **THEN** a assinatura é negada (falha fechada) com erro transitório e o prontuário não recebe registro sem trilha.
- **WHEN** o consentimento de uso de IA está ausente ou foi revogado em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), **THEN** o rascunho de IA não é gerado para aquela evolução e o psicólogo segue com a escrita manual e com o ditado pelo navegador, sem perder anotações.
- **WHEN** o psicólogo está sem créditos em [`ia-e-creditos`](./ia-e-creditos.md) ao pedir o rascunho de evolução, **THEN** nenhum crédito é debitado, nada é reservado pela metade, o rascunho escrito à mão e o ditado pelo navegador continuam disponíveis e o atendimento não é bloqueado; o estado de falta de créditos aparece só para o psicólogo e nunca para o paciente.
- **WHEN** o reconhecimento de voz do navegador não está disponível ou o microfone é negado, **THEN** o campo de evolução continua editável para escrita manual, sem erro de perda de conteúdo e sem consumo de crédito.
- **WHEN** [`agenda-e-sessao`](./agenda-e-sessao.md) ainda não carregou a casca `Sessão`, **THEN** o plugue de evolução e rascunho fica inerte e, ao carregar o slot, a casca mostra o estado padrão do ponto; nada quebra no prontuário.

### Limite e validação

- **WHEN** o psicólogo tenta assinar uma evolução sem nenhum conteúdo no corpo, **THEN** a assinatura é recusada com a pendência indicada no campo e o rascunho continua aberto.
- **WHEN** o psicólogo tenta assinar um adendo vazio, **THEN** o adendo é recusado e nenhum item é acrescentado à evolução original.
- **WHEN** o psicólogo tenta editar ou apagar uma evolução já assinada, **THEN** a alteração é recusada para todos os papéis e a única correção possível é um adendo novo.
- **WHEN** o psicólogo tenta salvar uma anotação privada vazia ou acima do limite de tamanho definido, **THEN** o salvamento é recusado com a mensagem junto ao campo e a anotação anterior permanece como estava.
- **WHEN** falta a medicação ou a dose combinada no modelo em uso e o psicólogo insiste em assinar depois do aviso, **THEN** a assinatura só é concluída com a confirmação registrada e o carimbo de conferência, sem bloquear o atendimento.
- **WHEN** um pedido de exclusão do paciente alcança o prontuário formal guardado por 20 anos ou o registro documental privado guardado por 5 anos dentro do prazo legal, **THEN** a exclusão é negada apenas na parte protegida, com o motivo e o prazo registrados, e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) executa somente o que não tem obrigação legal de guarda.
- **WHEN** o psicólogo tenta usar um modelo de evolução com uma seção obrigatória vazia do tipo SOAP, DAP ou BIRP, **THEN** a pendência é apontada por seção antes da assinatura e o rascunho não é perdido.

### Permissão negada

- **WHEN** um psicólogo de outro cofre ou outro profissional da clínica tenta abrir o prontuário formal ou as anotações privadas de paciente que não é do seu cofre, **THEN** o acesso é negado pela RLS sem revelar se o registro existe.
- **WHEN** o paciente tenta abrir, alterar ou apagar o registro documental privado, **THEN** o acesso é negado sem revelar o conteúdo das anotações.
- **WHEN** o paciente tenta assinar evolução ou adicionar adendo, **THEN** a escrita é negada; o acesso dele à camada formal é somente de leitura.
- **WHEN** a recepção da clínica tenta abrir o `Prontuário`, as `Anotações privadas` ou o slot de evolução da casca `Sessão`, **THEN** o acesso é negado sem exibir conteúdo clínico.
- **WHEN** o responsável da clínica tenta abrir o prontuário formal ou o registro documental privado de um profissional, **THEN** o acesso é negado sem dado clínico.
- **WHEN** um usuário da administração interna tenta abrir prontuário, anotações privadas ou o slot de evolução, **THEN** o acesso é negado; a área interna não tem leitura sobre nenhum conteúdo clínico.
- **WHEN** o psiquiatra que abriu o relatório somente leitura de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) tenta abrir o prontuário formal do psicólogo, **THEN** o acesso é negado.
- **WHEN** um psicólogo sem vínculo ativo tenta assinar nova evolução de paciente já encerrado, **THEN** a assinatura é negada e a leitura do prontuário guardado permanece dentro da guarda legal.

## 5. Dados, acessos e retenção

### Dados guardados

- **Prontuário formal**: evoluções assinadas com conteúdo, modelo usado (livre, SOAP, DAP ou BIRP), autor, momento, assinatura humana, carimbo de apoio de IA, conferência automática de medicação, dose, risco e campos obrigatórios, além de registro de atendimento, encaminhamento ou encerramento; registros somente de acréscimo, sem edição nem exclusão pela aplicação.
- **Adendos**: itens novos encadeados a uma evolução assinada, com autor, momento e assinatura; o original permanece intacto.
- **Registro documental privado**: anotações de trabalho, hipóteses e rascunhos internos do psicólogo, em tabela, permissão e política de RLS próprias, separadas do prontuário formal inclusive na exportação.
- **Rascunhos**: rascunho de IA ou escrito à mão, versões editadas, origem das citações, status de descarte e marca de que houve apoio de IA; rascunho descartado não vira registro assinado.
- **Ditado pelo navegador**: o reconhecimento de voz acontece no próprio navegador; o áudio não é enviado aos servidores do produto, e o texto entra direto no campo de evolução, sem passar por [`ia-e-creditos`](./ia-e-creditos.md).
- **Terceiro cofre**: existe apenas como reserva no tipo e nas políticas de cofre de [`fundacao`](./fundacao.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); nenhuma linha é gravada no cofre do psiquiatra.

### Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Psicólogo dono do cofre | Rascunho, evolução assinada, adendo e anotação privada do próprio cofre | Prontuário formal e registro documental privado do próprio cofre |
| Paciente | Não escreve e não assina | Prontuário formal próprio, com acesso integral pelas vias de leitura própria e por `Baixar meus dados`; nunca o registro documental privado |
| Outro profissional da clínica | Não | Não; o cofre é do profissional responsável |
| Responsável da clínica, recepção e administração interna | Não | Não; nenhuma leitura clínica |
| Psiquiatra leitor | Não | Não; recebe apenas o relatório somente leitura de [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) |
| [`ia-e-creditos`](./ia-e-creditos.md) | Não escreve no prontuário; devolve rascunho com citações | Somente o trecho pseudonimizado necessário, escolhido pelo psicólogo com consentimento de IA |
| [`briefing-e-historico`](./briefing-e-historico.md) | Não | Evoluções assinadas e adendos para resumo, linha do tempo e perguntas com citação |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Não | Metadados de guarda e trilha para exportação e pedidos de exclusão: prontuário formal próprio no `Baixar meus dados` do paciente e prontuário formal mais registro documental privado na exportação completa do psicólogo (funcionalidade 52) |

Toda leitura do psicólogo sobre prontuário e anotação privada entra na trilha de auditoria de [`fundacao`](./fundacao.md) e aparece nas visões de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) (`Quem viu meus dados` de um lado e `Histórico de acessos` do outro). O isolamento é por linha no banco (RLS) e por cofre. O paciente tem acesso integral ao prontuário formal e nunca ao registro documental privado, nem por pedido, nem por exportação.

### LGPD, CFP e retenção

- LGPD: evolução e anotação de trabalho são dado pessoal sensível de saúde (art. 11), tratados com finalidade específica, minimização, consentimento granular em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), criptografia em trânsito e em repouso em São Paulo e trilha de auditoria imutável de [`fundacao`](./fundacao.md).
- Resolução CFP 01/2009: prontuário e registro documental são coisas diferentes; o paciente tem acesso integral ao prontuário; a correção é por adendo, sem apagar o original; o registro de grupo é individual por pessoa; a guarda é de no mínimo 5 anos para o registro documental privado, e o produto fixa 20 anos para o prontuário formal, em linha com a decisão de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e [`MODULOS.md`](../MODULOS.md).
- Resolução CFP 9/2024: o prontuário registra risco e urgência que possam exigir atendimento presencial ou encaminhamento, e a evolução é escrita na abordagem do psicólogo, sem diagnóstico automático de ferramenta.
- CFP e normas técnicas (NGS2): registros imutáveis, adendos, trilha de auditoria completa, segundo fator e sessão curta; a parte de identidade, sessão de 15 minutos, segundo fator e papéis é de [`contas-e-acesso`](./contas-e-acesso.md), a trilha é de [`fundacao`](./fundacao.md) e este módulo garante a imutabilidade e o adendo dos registros clínicos.
- Retenção: **prontuário formal por 20 anos** e **registro documental privado por 5 anos**, prazos de guarda, não de calendário de projeto. A guarda das duas camadas é deste módulo; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) define os prazos na política, executa exportação e exclusão e atende pedidos LGPD, com a parte sob guarda legal negada e motivada. Terminado o prazo, os dados são eliminados ou anonimizados pelo fluxo de pedidos de dados.
- Exportação: o prontuário formal entra no `Baixar meus dados` do paciente (funcionalidade 2) e na exportação completa do psicólogo (funcionalidade 52); o registro documental privado tem exportação própria, separada do prontuário formal, e entra apenas na exportação completa do psicólogo, nunca na do paciente.
- IA: a IA nunca escreve no prontuário sem revisão e assinatura humana; o rascunho não tem valor legal; o ditado pelo navegador é alternativa sem IA externa e sem créditos; nenhum dado do prontuário treina modelo; o carimbo de apoio de IA fica no registro assinado, e o paciente registra recusa ao uso de IA em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- Menor de idade e responsável legal: a identificação do responsável e o consentimento vêm de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o acesso do responsável ao prontuário formal do menor segue a decisão em aberto da seção 9.

## 6. Integrações externas e degradação

| Integração | Uso neste módulo | Quando falha ou cai |
| :--- | :--- | :--- |
| [`ia-e-creditos`](./ia-e-creditos.md) (pseudonimização, LLM na AWS Bedrock em São Paulo, rascunho com citações, créditos) | Rascunho de evolução na abordagem do psicólogo e conferência automática de medicação, dose, risco e campos obrigatórios | Estado tratado `Erro ou limite: falha na transcrição` com "Não deu para transcrever a sessão", gravação salva e nenhum crédito usado; escrita manual e ditado pelo navegador continuam; nada pela metade entra no prontuário |
| [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) (modelos de evolução e armazenamento em São Paulo) | Modelos livre, SOAP, DAP e BIRP e guarda de cópias e da trilha | Modelo indisponível deixa a evolução livre disponível para escrita manual; falha de armazenamento mantém a evolução em rascunho, sem assinatura confirmada |
| [`agenda-e-sessao`](./agenda-e-sessao.md) (casca `Sessão`) | Slot de evolução e rascunho plugado na casca `Sessão` e ação de encerrar sessão que leva a `Revisar evolução` | Sem plugue, a casca mostra o estado padrão do ponto; as ações de evolução continuam acessíveis pela tela `Revisar evolução` |
| [`fundacao`](./fundacao.md) (RLS, storage em São Paulo, trilha imutável e registro central de slots) | Imutabilidade, isolamento por cofre, guarda dos arquivos e trilha de auditoria | Falha de trilha ou de RLS bloqueia a assinatura e a leitura (falha fechada); falha de storage mantém o rascunho para nova tentativa |
| [`contas-e-acesso`](./contas-e-acesso.md) | Identidade, segundo fator, sessão curta e papéis do psicólogo | Sessão expirada exige nova autenticação antes de assinar ou ler; sem sessão válida nenhuma ação de prontuário é aplicada |
| [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Vínculo ativo, encerramento, reabertura e telas `Encerrados` e `Acompanhamento` onde a guarda é plugada | Vínculo encerrado mantém leitura do prontuário guardado dentro da guarda legal e nega nova evolução; casca sem plugue de guarda mostra o estado padrão |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Consentimento de uso de IA e de dados, exportação do paciente e do psicólogo e pedidos de exclusão | Sem consentimento de IA o rascunho não é gerado e a escrita manual segue; falha na leitura do consentimento bloqueia a chamada de IA (falha fechada) |
| [`briefing-e-historico`](./briefing-e-historico.md) | Consome evoluções assinadas e adendos por contrato público, sem escrever no prontuário | Consumidor fora do ar não afeta assinatura nem leitura; o que já está assinado fica disponível para consulta posterior |
| [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) | Não consome o prontuário formal nem o registro documental privado: o relatório usa resumo ou síntese próprio redigido e aprovado pelo psicólogo e os dados compartilhados que o paciente autorizou | Fora do ar não afeta assinatura nem leitura; o relatório segue os módulos donos dos dados consentidos, preservando a RLS e o sigilo entre conselhos, e nenhum conteúdo das duas camadas é exposto ao psiquiatra leitor |
| Ditado pelo navegador (reconhecimento de voz local, interno) | Ditado da evolução sem IA externa e sem créditos | Navegador sem suporte ou microfone negado mantém a escrita manual; o áudio não sai do dispositivo e nada é cobrado |

Não há integração com Apple Health, Health Connect ou Open Wearables neste módulo, nem com conector de casos do psicólogo em assistente de IA de terceiros. Nenhuma IA é obrigatória em nenhum fluxo daqui, e o prontuário não promete processamento integralmente em território nacional: banco, arquivos, LLM e embeddings ficam em São Paulo, e a transcrição, quando houver, é externa com consentimento em [`ia-e-creditos`](./ia-e-creditos.md).

## 7. Riscos e como desfazer

| Risco | Mitigação | Como desfazer |
| :--- | :--- | :--- |
| Evolução assinada alterada ou apagada (norma e sigilo) | Registro somente de acréscimo, atualização e exclusão negadas para todos os papéis, correção só por adendo, RLS por cofre e trilha imutável testada | Reverter a migração de RLS para a política anterior, restaurar do backup imutável e registrar o adendo de correção; nunca apagar o original |
| Rascunho de IA tratado como registro assinado | Rascunho sem valor legal, sublinhado pontilhado, conferência e assinatura humana obrigatória; o rascunho não aparece como evolução assinada | Descartar o rascunho e assinar a evolução revisada; desligar o rascunho de IA por paciente em [`ia-e-creditos`](./ia-e-creditos.md) |
| Registro documental privado vazando para o paciente ou para a exportação do paciente | Tabela, permissão, RLS e exportação próprias; o `Baixar meus dados` do paciente monta o prontuário formal próprio e nunca as anotações privadas; teste de permissão negada para paciente | Corrigir o escopo de exportação, gerar novo arquivo e registrar a substituição do anterior; auditar acessos na trilha |
| Guarda de 20 anos do prontuário formal ou de 5 anos do registro documental privado descumprida | Prazos registrados por camada, pedido de exclusão com bloqueio motivado da parte protegida, expiração de download pós-cancelamento que não apaga dado protegido | Reverter a fatia de exclusão que tenha apagado dado protegido, restaurar do backup e revisar o pedido com [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) |
| Transcrição literal confundida com evolução clínica | Transcrição é matéria-prima do rascunho; conferência de medicação, dose, risco e campos obrigatórios; revisão e assinatura humanas com carimbo de IA | Descartar o rascunho e escrever a evolução com base nas anotações e fontes; ajustar o modelo em [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) |
| Recepção, responsável da clínica, administração interna ou outro profissional vendo prontuário | RLS por cofre e vínculo, testes negados por papel, nenhuma tela clínica para esses papéis e trilha de leitura | Revogar o papel em [`contas-e-acesso`](./contas-e-acesso.md), auditar a trilha e corrigir a política de RLS por migração |
| Trabalho clínico bloqueado por falta de IA ou de créditos | IA sempre opcional; escrita manual e ditado pelo navegador funcionam sem [`ia-e-creditos`](./ia-e-creditos.md) e sem créditos; o rascunho falho não perde anotações | Desligar o rascunho de IA por paciente; reprocessar a falha em [`administracao-interna`](./administracao-interna.md) quando houver |
| Terceiro cofre criado por engano ou mistura de cofres | Cofre do psicólogo como origem de toda linha clínica; cofre do psiquiatra apenas como reserva de tipo e política, sem linha e sem política que conceda acesso | Reverter a migração que crie cofre ativo e remover as linhas indevidas pela trilha; o teste de isolamento do terceiro cofre nasce em [`fundacao`](./fundacao.md) |
| Casca `Sessão` de [`agenda-e-sessao`](./agenda-e-sessao.md) sem o plugue de evolução | Registro central de slots em [`fundacao`](./fundacao.md) com estado padrão do ponto; a tela `Revisar evolução` funciona independente da casca | Remover o registro do plugue; a casca volta ao estado padrão sem afetar evoluções já guardadas |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia mais desligar o rascunho de IA por paciente; como o banco só recebe migração aditiva por fatia e o registro assinado é imutável, nenhum prontuário guardado é destruído pelo revert. As duas camadas continuam exportáveis e legíveis dentro da guarda legal.

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, registro assinado, guarda legal) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base das duas camadas separadas (prontuário formal e registro documental privado), com RLS própria, imutabilidade do assinado, adendo, carimbo de IA e trilha, no cofre do psicólogo e com o terceiro cofre apenas reservado | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) | Completa |
| 2 | Funcionalidade 34 — Telas `Prontuário` e `Anotações privadas`, com a guarda de 20 anos e a de 5 anos, permissões separadas e exportação própria de cada camada | fatia 1 | Curta |
| 3 | Funcionalidade 32 — `Revisar evolução` e slot de evolução e rascunho registrado no contrato central de slots de [`fundacao`](./fundacao.md) para a casca `Sessão` de [`agenda-e-sessao`](./agenda-e-sessao.md), que fica inerte até a casca carregar o slot; rascunho da IA lado a lado com as fontes, edição, descarte e estados `Carregando: Preparando o rascunho` e `Erro ou limite: falha na transcrição` | fatia 1, [`ia-e-creditos`](./ia-e-creditos.md), contrato central de slots de [`fundacao`](./fundacao.md) | Completa |
| 4 | Funcionalidade 33 — `Ditado pelo navegador`, com reconhecimento de voz local, sem IA externa e sem créditos, e fallback para escrita manual | fatia 2 | Direta |
| 5 | Painel lateral `Adicionar adendo`, encadeado à evolução assinada, sem apagar o original | fatia 2 | Curta |
| 6 | Conferência automática de medicação, dose, risco e campos obrigatórios antes da assinatura e carimbo de apoio de IA | fatia 3, [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) | Curta |
| 7 | Funcionalidade 67 — Registros imutáveis e adendo do prontuário testados com trilha completa, em conjunto com o segundo fator, a sessão de 15 minutos e os papéis de [`contas-e-acesso`](./contas-e-acesso.md) e a trilha de [`fundacao`](./fundacao.md) | fatia 1 | Curta |
| 8 | Funcionalidade 38 — Guarda do prontuário e do registro documental privado plugada nas cascas `Encerrados` e `Acompanhamento` de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), sem dependência reversa | fatia 2 | Direta |
| 9 | Contratos de leitura do prontuário formal e dos adendos para [`briefing-e-historico`](./briefing-e-historico.md) e para a exportação de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), com testes de permissão negada para paciente no registro privado e para os demais papéis nas duas camadas | fatia 1 | Direta |
| 10 | Acesso do paciente ao próprio prontuário formal (leitura própria e inclusão no `Baixar meus dados`, funcionalidade 2) e inclusão do registro documental privado apenas na exportação completa do psicólogo (funcionalidade 52) | fatia 2, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Curta |

Sequência: 1 é base; 2 destrava as telas e a guarda; 3 depende de [`ia-e-creditos`](./ia-e-creditos.md) (Onda 6) e apenas do contrato central de slots de [`fundacao`](./fundacao.md) (Onda 1), sem depender de [`agenda-e-sessao`](./agenda-e-sessao.md), e libera 6; 4, 5, 7, 8, 9 e 10 podem andar em paralelo depois das suas dependências. Pode andar em paralelo com [`registros-do-paciente`](./registros-do-paciente.md), [`tarefas-e-escalas`](./tarefas-e-escalas.md) e [`agenda-e-sessao`](./agenda-e-sessao.md) na Onda 7, sem depender deles.

## 9. Decisões em aberto

- Confirmar com orientação jurídica a base do prazo de 20 anos do prontuário formal, adotado por decisão do produto em linha com a Lei 13.787/2018, e a guarda mínima de 5 anos do registro documental privado, já que a Resolução CFP 01/2009 fala em mínimo.
- Definir a evidência mínima da assinatura humana (código de confirmação, biometria do aparelho, reautenticação com segundo fator) e confirmar a assinatura eletrônica simples com trilha, sem ICP-Brasil, para o prontuário do psicólogo.
- Definir se a conferência automática de medicação, dose, risco e campos obrigatórios apenas avisa e registra confirmação ou bloqueia a assinatura até o campo ser preenchido.
- Definir como o registro individual por pessoa em sessão de grupo de [`agenda-e-sessao`](./agenda-e-sessao.md) aparece encadeado no prontuário formal de cada participante.
- Definir a retenção do rascunho descartado e das versões intermediárias editadas antes da assinatura, inclusive do que veio de [`ia-e-creditos`](./ia-e-creditos.md).
- Definir como o paciente lê o próprio prontuário formal no app (tela própria, leitura em `Meu histórico` de [`briefing-e-historico`](./briefing-e-historico.md) ou apenas por `Baixar meus dados`) e se um adendo novo avisa o paciente.
- Definir a forma de exportação separada do registro documental privado de 5 anos, além da exportação completa do psicólogo (funcionalidade 52).
- Definir os campos obrigatórios e o texto-base de cada modelo de evolução (livre, SOAP, DAP e BIRP) em [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md) e como o ditado pelo navegador lida com dispositivo compartilhado e com consentimento do paciente para captura de voz.
- Definir o acesso do responsável legal ao prontuário formal de paciente menor de idade, em conjunto com [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- Definir como o bloqueio do uso de IA por consentimento recusado ou revogado aparece para o psicólogo antes de gerar o rascunho (aviso na revisão com o caminho para a escrita manual e para o ditado pelo navegador), mantendo fechado que a IA não gera rascunho sem consentimento ativo do paciente em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
