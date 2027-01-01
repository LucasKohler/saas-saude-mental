# `consentimento-e-lgpd` — Consentimento e LGPD

**Onda 5, ordem 6.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), [`assinatura-da-plataforma`](./assinatura-da-plataforma.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

Dado de saúde mental é dado sensível na LGPD. O paciente precisa decidir, tipo por tipo, o que o psicólogo vê e o que sai do cofre do psicólogo, mudar de ideia a qualquer momento, entender exatamente o que é compartilhado e levar os próprios dados quando quiser. O psicólogo precisa de regras no banco, não só na tela, que separem o próprio cofre da camada consentida. A plataforma precisa atender pedidos de exportação e exclusão com prazo e trilha, sem que a equipe interna veja conteúdo clínico.

Quem usa:

- **Paciente**: aceita ou recusa cada tipo de dado, muda permissões, exporta tudo em PDF e arquivo de dados, pede exclusão e vê quem acessou o quê e quando.
- **Psicólogo**: vê apenas o que o paciente autorizou, consulta o mapa do que é compartilhado e o próprio histórico de acessos.
- **Administração interna**: acompanha e executa pedidos LGPD junto com este módulo, sem nunca exibir conteúdo clínico.
- **Contas e acesso**: entrega identidade, papéis, sessão e a casca `Histórico de acessos`, onde este módulo registra o plugue de consentimento e auditoria.
- **Assinatura da plataforma**: entrega a casca `Exportar e cancelar` e o disparo do gancho de saída; este módulo registra ali o destino da exportação completa.

Fronteira: autenticação, sessão e trilha técnica de login ficam em [`contas-e-acesso`](./contas-e-acesso.md); a guarda do prontuário e do registro documental fica em [`prontuario`](./prontuario.md); o link com senha do relatório ao psiquiatra fica em [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md); a pseudonimização antes da IA fica em [`ia-e-creditos`](./ia-e-creditos.md); a casca `Exportar e cancelar` e o cancelamento ficam em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); os termos e a política de privacidade publicados ficam em [`site-publico`](./site-publico.md).

## 2. Funcionalidades cobertas

Nomes exatos de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 2 | Consentimento granular e meus dados | Dono |
| 66 | Três cofres de sigilo | Dono da camada consentida e do desenho dos cofres ativos; [`fundacao`](./fundacao.md) entrega RLS e trilha de auditoria; o terceiro cofre do psiquiatra fica apenas reservado no desenho, sem ser criado |
| 52 | Sair quando quiser, levando tudo | Parceiro: a casca `Exportar e cancelar` e o cancelamento são de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); este módulo registra o destino do gancho da exportação completa e a executa |

A trilha técnica de login e de sessão, com seus controles NGS2 de identidade, pertence a [`contas-e-acesso`](./contas-e-acesso.md); a guarda do prontuário e do registro documental pertence a [`prontuario`](./prontuario.md); aqui ficam o consentimento, a camada compartilhada, a exportação LGPD e as visões de compartilhamento e de acesso do lado do paciente.

## 3. Telas do protótipo cobertas

Nomes conforme `docs/prototipo/INVENTARIO.md`. Todos os caminhos abaixo existem em `docs/prototipo/telas/`:

| Tela do inventário | Arquivo real | Observação |
| :--- | :--- | :--- |
| O que compartilhar | `docs/prototipo/telas/paciente-compartilhar.html` | Escolha granular no primeiro acesso: humor e sono, remédio, áudios, dados do relógio e transcrição das sessões, com a frase "Você pode mudar isso quando quiser" |
| Perfil e meus dados | `docs/prototipo/telas/paciente-perfil.html` | Entrada para pagamentos, documentos, o que o psicólogo pode ver, lembretes, relógio, assistente, animações, `Quem viu meus dados` e `Baixar meus dados`; as ações de outros módulos seguem os donos |
| Quem viu meus dados | `docs/prototipo/telas/paciente-quem-viu.html` | Lista do lado do paciente com nome de quem acessou, quando e o que abriu, incluindo psicólogo, psiquiatra leitor e assistente conectado |
| O que é compartilhado (painel lateral) | `docs/prototipo/telas/painel-o-que-e-compartilhado.html` | Arquivo real do painel lateral, aberto sobre `Acompanhamento`; mostra o mapa do que o paciente compartilha e a nota "Só ela pode mudar isso, no aplicativo" |
| Histórico de acessos | `docs/prototipo/telas/psicologo-acessos.html` | Casca de [`contas-e-acesso`](./contas-e-acesso.md) com filtro por paciente e período; este módulo pluga as seções de compartilhamento e de quem viu o quê |
| Exportar e cancelar | `docs/prototipo/telas/psicologo-exportar.html` | Casca de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) com `Preparar arquivo` e cancelamento; este módulo registra o destino do gancho de exportação completa |
| Pedidos de dados | `docs/prototipo/telas/admin-pedidos-de-dados.html` | Tela de [`administracao-interna`](./administracao-interna.md) para acompanhar pedidos de exportação e exclusão; a execução é feita com este módulo, sem conteúdo clínico na tela interna |

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo, relógio ou falha difícil de provocar.

### Consentimento e cofres

- **WHEN** o paciente entra pela primeira vez, **THEN** vê um interruptor por tipo de dado (diário, áudios, escalas, wearables, uso de IA e compartilhamento), decide cada um e a escolha fica registrada com autor, momento e o que mudou.
- **WHEN** o paciente desliga o compartilhamento de dados do relógio, **THEN** a mudança vale dali em frente, os dados novos deixam de chegar ao psicólogo, os já registrados seguem a regra de retenção e a mudança fica no histórico.
- **WHEN** o paciente revoga o consentimento de transcrição de sessão, **THEN** as próximas sessões não podem gravar nem transcrever e o histórico já transcrito permanece conforme a retenção, sem apagamento retroativo indevido.
- **WHEN** o paciente autoriza humor e sono e recusa áudios e wearables, **THEN** a camada consentida expõe somente o que foi autorizado e o restante continua restrito ao cofre do psicólogo.
- **WHEN** um tipo de dado é negado ou revogado, **THEN** o psicólogo deixa de ver novos dados daquele tipo, mas mantém o que já era permitido antes da mudança.
- **WHEN** o médico ou a equipe tenta ativar o cofre do psiquiatra, **THEN** o sistema não tem cofre de psiquiatra ativo; só existe a reserva no desenho, sem dados gravados.

### Erro operacional e de integração

- **WHEN** o serviço de arquivos de [`fundacao`](./fundacao.md) falha ao gerar a exportação em PDF ou JSON/CSV, **THEN** o pedido fica marcado como falhou, pode ser reprocessado, não é marcado como entregue e nenhum dado do paciente é apagado.
- **WHEN** o gancho de saída de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) dispara a exportação completa e a execução falha, **THEN** o cancelamento segue o fluxo da assinatura, o pedido de exportação fica registrado para nova tentativa e os dados continuam disponíveis para download pelo prazo de guarda definido em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md).
- **WHEN** a leitura do registro de consentimento falha por indisponibilidade do banco em São Paulo, **THEN** o acesso a dado dependente de consentimento é negado (falha fechada) com erro transitório, em vez de liberar por padrão.
- **WHEN** um pedido de dados da LGPD chega à [`administracao-interna`](./administracao-interna.md) e a execução falha no meio, **THEN** o pedido permanece aberto com o passo que falhou registrado e pode ser retomado sem duplicar exportação nem antecipar exclusão.

### Limite e validação

- **WHEN** o paciente pede uma exportação completa e já existe outra em processamento, **THEN** o sistema não gera dois arquivos ao mesmo tempo: reaproveita o pedido em andamento ou avisa que já existe um, sem duplicar o arquivo.
- **WHEN** o paciente pede exclusão de dados que incluem prontuário formal sob guarda legal de 20 anos, **THEN** a exclusão é negada apenas na parte protegida e o paciente é informado do motivo e do prazo, enquanto os dados sem obrigação legal são eliminados ou anonimizados.
- **WHEN** uma requisição de mudança de consentimento traz um tipo de dado desconhecido ou estado inválido, **THEN** a mudança é recusada com erro de validação e nenhum registro é alterado.
- **WHEN** o paciente não tem nenhum dado em um tipo revogado, **THEN** a exportação ainda é gerada com os demais tipos e indica que aquele tipo está vazio por escolha do paciente, sem falhar.

### Permissão negada

- **WHEN** o psicólogo tenta mudar o consentimento do paciente, **THEN** a mudança é negada, nada é alterado e a tentativa fica registrada; só o paciente muda as próprias permissões.
- **WHEN** um psicólogo ou outro profissional tenta ler dado da camada consentida de paciente que não é seu, **THEN** o acesso é negado pela RLS e nenhum dado é exibido.
- **WHEN** a equipe de [`administracao-interna`](./administracao-interna.md) abre um pedido LGPD, **THEN** ela vê apenas metadados do pedido (titular, tipo, status e prazos) e nunca conteúdo clínico, nem no painel interno nem na exportação do pedido.
- **WHEN** o paciente tenta ver o histórico de acessos de outro paciente ou a tela `Histórico de acessos` do psicólogo, **THEN** o acesso é negado.
- **WHEN** um usuário anônimo tenta chamar a API de exportação ou de consentimento, **THEN** a resposta é de acesso negado, sem revelar dados nem existência do paciente.

## 5. Dados, acessos e retenção

### Dados guardados

- **Registro de consentimento granular**: tipo de dado (diário, áudios, escalas, wearables, uso de IA e compartilhamento), estado (aceito ou recusado), autor da mudança, momento, versão do texto aceito e histórico somente de acréscimo; mudanças valem só para frente.
- **Camada consentida**: apenas os dados e tipos que o paciente autorizou compartilhar, separada do cofre do psicólogo, com as regras no banco.
- **Trilha de acesso e compartilhamento**: quem acessou, o quê, de qual paciente e quando, para as visões `Quem viu meus dados` e `Histórico de acessos`.
- **Exportações**: tipo de arquivo (PDF e JSON/CSV), escopo, status, tentativa e disponibilidade para download. O prazo de disponibilidade após o cancelamento é definido em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md).
- **Pedidos LGPD**: tipo (exportação ou exclusão), titular, status, motivo de negativa parcial, histórico de execução e resultado, compartilhados com [`administracao-interna`](./administracao-interna.md) sem conteúdo clínico.
- **Mapa de cofres**: cofre do psicólogo ativo, camada consentida ativa e terceiro cofre do psiquiatra apenas reservado no desenho; nenhum dado é gravado em cofre inexistente.

### Quem lê e quem escreve

- **Paciente**: é o único que muda o próprio consentimento; lê as próprias permissões, exporta os próprios dados e vê quem acessou o quê e quando.
- **Psicólogo**: lê o que o paciente autorizou e o próprio mapa de compartilhamento e histórico de acessos; não muda consentimento e não acessa o que o paciente recusou.
- **Recepção da clínica**: sem dado clínico e sem acesso a consentimento clínico.
- **Administração interna**: vê só metadados de pedidos LGPD, nunca conteúdo clínico.
- **Módulos donos dos dados**: leem o consentimento do seu tipo de dado e respeitam o estado no banco; gravam mudanças somente por evento deste módulo.
- **LGPD e normas**: dado de saúde sensível tratado com finalidade específica, consentimento livre, informado e granular, revogável e com efeito para frente; transparência sobre compartilhamento e acesso; portabilidade em PDF e formato de dados; criptografia em trânsito e em repouso em São Paulo; isolamento por linha (RLS) e trilha de auditoria de [`fundacao`](./fundacao.md). Normas do CFP observadas: Resolução CFP 01/2009 (acesso integral do usuário ao prontuário, registro documental privado e guarda mínima de 5 anos), Resolução CFP 06/2019 (documentos emitidos e entrevista devolutiva), Resolução CFP 9/2024 (contrato com recursos de tecnologia e foro) e a decisão de prontuário formal de 20 anos em [`prontuario`](./prontuario.md).

### Retenção

- O prontuário formal guarda **20 anos**; o registro documental privado e as cópias de documentos guardam **no mínimo 5 anos** (Resolução CFP 01/2009 e decisões de [`prontuario`](./prontuario.md) e [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md)).
- Consentimentos e sua história são mantidos enquanto durar o vínculo e depois pelo prazo necessário para demonstrar conformidade com a LGPD e com a guarda legal.
- Pedido de exclusão do titular é atendido no que não tem obrigação legal de guarda; a parte protegida pelos prazos de 20 anos e de 5 anos permanece retida com o motivo registrado.
- Terminado o prazo legal, os dados são eliminados ou anonimizados conforme o fluxo de pedidos de dados; a exportação completa do gancho de saída entrega PDF e dados em JSON ou CSV enquanto o acesso estiver disponível.

## 6. Integrações externas e degradação

| Integração | Uso neste módulo | Quando falha ou cai |
| :--- | :--- | :--- |
| [`fundacao`](./fundacao.md) (RLS, storage em São Paulo, trilha de auditoria e registros imutáveis) | Regras de cofre no banco, guarda dos arquivos de exportação e trilha de acesso | Falha de storage deixa o pedido de exportação pendente ou falhou, com reprocessamento; registro de consentimento continua local e a decisão falha fechada |
| [`contas-e-acesso`](./contas-e-acesso.md) (casca `Histórico de acessos`, identidade, papéis e sessão) | Plugue de consentimento e auditoria registrado na casca; identidade de quem acessou | Casca sem plugue mostra o estado padrão; sessão expirada exige novo login e nenhuma ação de consentimento é aplicada sem titular autenticado |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) (casca `Exportar e cancelar`, gancho de saída #52) | Registro do destino do gancho de saída e execução da exportação completa | Falha na exportação mantém o pedido registrado para nova tentativa; os dados permanecem disponíveis para download pelo prazo definido na assinatura |
| [`administracao-interna`](./administracao-interna.md) | Fila e acompanhamento de pedidos LGPD executados em conjunto | Pedido fica aberto com o passo que falhou registrado e pode ser retomado; nada é marcado como concluído sem execução |
| [`mensagens`](./mensagens.md) e canais de aviso | Aviso ao paciente de pedido de dados ou de exportação pronta, sem conteúdo clínico | Aviso fica pendente na caixa de saída sem impedir que o pedido seja consultado no app |
| Groq (transcrição) e AWS Bedrock em São Paulo (IA) com embeddings no servidor próprio em São Paulo | Consentimento específico para uso de IA e para áudio fora do país com cláusulas-padrão; o consentimento é gravado aqui e consultado por [`ia-e-creditos`](./ia-e-creditos.md) | Sem consentimento ou sem serviço disponível, a gravação e a transcrição não acontecem e o psicólogo segue no modo manual, sem debitar crédito |
| [`relatorio-para-psiquiatra`](./relatorio-para-psiquiatra.md) | Consentimento do paciente para gerar o link e registro de quem abriu | Sem consentimento válido, o link não é gerado; o registro de acesso fica na trilha |

## 7. Riscos e como desfazer

| Risco | Mitigação | Como desfazer |
| :--- | :--- | :--- |
| Vazamento entre cofres ou para papel sem permissão (sigilo e LGPD) | Regras de cofre no banco com RLS, testes de permissão negada para psicólogo de outro cofre, recepção, administração interna e anônimo; trilha de auditoria | Reverter a migração de RLS para a política anterior, revogar a rota e auditar acessos; dados não são apagados por rollback |
| Mudança de consentimento apagando história ou valendo para trás | Registro somente de acréscimo, efeito só para frente e bloqueio de edição de evento passado | Corrigir por novo evento com motivo e autor, sem apagar o anterior; restaurar de backup imutável se necessário |
| Exportação incompleta ou com dado de tipo recusado | Montar o arquivo a partir do escopo consentido e validar cobertura por módulo antes de entregar | Marcar o arquivo como substituído, apagar o anterior e reprocessar; manter trilha da troca |
| Exclusão de dado sob guarda legal | Bloqueio da parte protegida com motivo e prazo; execução só do que é eliminável | Restaurar do backup imutável e registrar a revisão; o pedido é corrigido e acompanhado pela administração interna |
| Pedido LGPD parado ou sem dono | Fila com status, passo falho e prazo; administração interna acompanha sem ver conteúdo clínico | Reabrir o pedido na fila, reprocessar o passo e registrar a justificativa de atraso |
| Cascas de módulos anteriores não receberem o plugue | Registro central de slots em [`fundacao`](./fundacao.md); cada seção tem estado padrão | Remover o registro do plugue; a casca volta ao estado padrão sem afetar dados de consentimento |
| Texto de consentimento ou política sem revisão jurídica | Textos versionados e sinalizados como rascunho até a revisão de advogado | Reverter para a versão anterior do texto e registrar a nova versão sem apagar o histórico de aceite |

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (sigilo, consentimento, dados de saúde, exclusão) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Base de consentimento granular, registro somente de acréscimo, camada consentida e RLS dos cofres ativos em São Paulo, com o terceiro cofre apenas reservado no desenho | [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`pacientes-e-vinculo`](./pacientes-e-vinculo.md) | Completa |
| 2 | Funcionalidade 2 — Tela `O que compartilhar` no app do paciente, com mudança a qualquer momento e histórico do que mudou | fatia 1 | Curta |
| 3 | Funcionalidade 2 — `Perfil e meus dados`: exportação completa em PDF e em arquivo de dados (JSON/CSV) e pedido de exclusão, com arquivo gerado em storage de São Paulo | fatia 1 | Completa |
| 4 | Funcionalidade 2 — `Quem viu meus dados` e plugue de consentimento e auditoria na casca `Histórico de acessos` de [`contas-e-acesso`](./contas-e-acesso.md) | fatia 1 | Curta |
| 5 | Painel `O que é compartilhado` registrado no slot do `Acompanhamento` de [`pacientes-e-vinculo`](./pacientes-e-vinculo.md), somente leitura para o psicólogo | fatia 1 | Direta |
| 6 | Funcionalidade 52 — Registro do destino do gancho de saída na casca `Exportar e cancelar` de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), com exportação executada e disponível para download | fatia 3, [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Curta |
| 7 | Funcionalidade 66 — Matriz de cofres e testes de isolamento, incluindo a garantia de que cofre de psiquiatra não é criado | fatia 1 | Direta |
| 8 | Funcionalidade 2 — Fila de pedidos LGPD (exportação e exclusão) com execução e reprocessamento; a tela `Pedidos de dados` é entregue por [`administracao-interna`](./administracao-interna.md) na Onda 10, consumindo este contrato | fatia 3 | Curta |
| 9 | Contrato de consulta de consentimento por tipo de dado para os módulos clínicos, de IA e de compartilhamento, com falha fechada testada | fatia 1 | Mínima |
| 10 | Textos versionados de consentimento, termos e política de privacidade para revisão jurídica e publicação em [`site-publico`](./site-publico.md) | fatia 1 | Direta |

Sequência: 1 é base; 2 a 10 podem andar em paralelo depois das suas dependências. A execução do fluxo de pedidos LGPD nasce aqui; a interface da administração interna entra na Onda 10, sem criar dependência reversa.

## 9. Decisões em aberto

- Definir o encarregado de dados (DPO) e o canal oficial do titular para pedidos LGPD, com prazo de resposta e identidade de contato.
- Definir quem aprova e como o paciente é informado quando o pedido de exclusão colide com a guarda legal de 20 anos ou 5 anos.
- Definir o prazo de disponibilidade do arquivo de exportação após o cancelamento, que depende de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md).
- Confirmar a granularidade final do consentimento: os tipos do protótipo (humor e sono, remédio, áudios, relógio e transcrição) bastam ou precisam ser separados em diário, escalas, wearables, uso de IA e compartilhamento por profissional.
- Definir se o consentimento de paciente menor ou sob responsabilidade legal exige aceite duplo do responsável e como isso aparece na trilha.
- Definir se a trilha de auditoria registra cada leitura sensível ou agrega por sessão, equilibrando transparência com volume de dados.
- Definir como o acesso do assistente conectado pelo paciente (Claude ou ChatGPT) aparece em `Quem viu meus dados` e qual é o escopo mínimo registrado.
- Definir se a política de privacidade e os textos de consentimento serão publicados só depois da revisão de advogado e qual versão fica vinculada a cada aceite.
- Definir a regra de eliminação ou anonimização ao fim da guarda legal, incluindo quem executa e como comprovar o descarte.
