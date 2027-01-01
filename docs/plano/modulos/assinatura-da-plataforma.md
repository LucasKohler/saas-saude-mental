# Assinatura da plataforma

Slug: `assinatura-da-plataforma` · Onda 3 · Ordem 4 · Depende de: `fundacao`, `contas-e-acesso`.

Base técnica comum, matriz de permissões, cofres, RLS e política de E2E em [ARQUITETURA.md](../ARQUITETURA.md). Mapa, fronteiras e ordem em [MODULOS.md](../MODULOS.md).

## 1. Problema e quem usa

Sem catálogo de planos, limites claros, assinatura recorrente e uma porta de pagamento confiável, o psicólogo não tem como experimentar o produto sem custo, contratar o plano base, subir para o plano de topo ou fechar uma clínica, e a plataforma não tem como cobrar sem lançar mão de controle manual. O gateway precisa ser único e reutilizável: a mesma porta Asaas com Pix Automático e cartão atende a assinatura da plataforma, a compra de créditos de IA e, depois, a cobrança dos pacientes do psicólogo, sem misturar o dinheiro de cada fluxo nem duplicar integração. O cancelamento também precisa ser tão simples quanto a contratação: sair quando quiser, levando tudo, sem falar com ninguém e sem perder o direito de baixar os dados.

Quem usa:

- **Psicólogo** — escolhe e muda de plano, ativa Pix Automático ou cartão, acompanha a próxima cobrança, cancela a assinatura e vê o plano grátis como ponto de partida.
- **Responsável da clínica** — contrata e acompanha o plano Clínica pela mesma porta, sem acesso aos créditos individuais dos profissionais.
- **Administração interna** — opera mudança de plano, cobrança falha, nova tentativa e estorno pela porta deste módulo, sem editar o catálogo por fora e sem ver conteúdo clínico; a operação fica em [administracao-interna](./administracao-interna.md).
- **Módulos que reutilizam a porta de pagamento** — [ia-e-creditos](./ia-e-creditos.md) compra pacotes e recarga de créditos pelo Asaas; [financeiro-do-consultorio](./financeiro-do-consultorio.md) cobra sessões, pacotes e mensalidades dos pacientes pela mesma porta, sempre no próprio fluxo de dinheiro.
- **Módulos que se plugam nas cascas** — [consentimento-e-lgpd](./consentimento-e-lgpd.md) registra o destino do gancho de saída na casca `Exportar e cancelar` e executa a exportação completa; [ia-e-creditos](./ia-e-creditos.md) registra saldo, pacotes e compra na casca `Assinatura e créditos`; [site-publico](./site-publico.md) lê o catálogo de planos para a página pública de preços; [clinica](./clinica.md) lê o plano Clínica na tela Dados da clínica.

Fronteiras: saldo, pacotes, compra, recarga automática e consumo de créditos de IA ficam em [ia-e-creditos](./ia-e-creditos.md); a cobrança dos pacientes do psicólogo, pacotes de sessões, recibos, Receita Saúde e nota fiscal ficam em [financeiro-do-consultorio](./financeiro-do-consultorio.md); o cancelamento e o disparo do gancho de saída ficam aqui, mas a exportação efetiva é executada por [consentimento-e-lgpd](./consentimento-e-lgpd.md); a página pública de preços fica em [site-publico](./site-publico.md); autenticação, sessão e o estado de conta suspensa ficam em [contas-e-acesso](./contas-e-acesso.md); os planos e a assinatura do psiquiatra ficam fora de escopo (área futura do psiquiatra, com terceiro cofre apenas reservado no desenho de [fundacao](./fundacao.md) e [consentimento-e-lgpd](./consentimento-e-lgpd.md)).

## 2. Funcionalidades cobertas

Os nomes abaixo são exatamente os de `docs/funcionalidades/painel.html`, com a numeração da rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade | Papel de `assinatura-da-plataforma` | O que entrega |
| :--- | :--- | :--- | :--- |
| 52 | **Sair quando quiser, levando tudo** | responsável | Cancelamento em um clique, sem falar com ninguém; casca `Exportar e cancelar`; gancho de saída que aciona a exportação completa executada por [consentimento-e-lgpd](./consentimento-e-lgpd.md) e mantém os dados disponíveis para download por um prazo; plano grátis como porta de entrada com até 3 pacientes, sem IA e com 5 créditos de teste. |
| 54 | **Plano de topo** | responsável | Catálogo com o plano de topo que reúne os diferenciais avançados em escopo, como wearables e suporte prioritário, e o gate que libera esses recursos a quem está no plano. A prescrição sem anúncios fica fora de escopo com a área futura do psiquiatra. |
| 53 | **Clínica híbrida** | parceria com [clinica](./clinica.md) | Não é o responsável do painel: entrega o plano Clínica no catálogo, a cobrança da clínica pela porta Asaas e o gate lido pela tela Dados da clínica. Equipe, agenda, salas, financeiro consolidado e repasses ficam em `clinica`. |

Também fazem parte do escopo-base, sem nome próprio no painel: assinatura recorrente, histórico de cobranças da plataforma, estornos, suspensão por inadimplência pedida a [contas-e-acesso](./contas-e-acesso.md), cobrança e conciliação de webhooks do Asaas e a porta de pagamento reutilizável por [ia-e-creditos](./ia-e-creditos.md) e [financeiro-do-consultorio](./financeiro-do-consultorio.md).

Fora do escopo: `Recibo para reembolso` (recibo médico com CRM, RQE e TUSS) e os planos Psiquiatra Pro e Elite, ambos da área futura do psiquiatra; o crédito de IA e o financeiro do consultório não são vendidos como plano aqui.

## 3. Telas do protótipo cobertas

| Nome no INVENTARIO.md | Caminho real | Anotação |
| :--- | :--- | :--- |
| Assinatura e créditos | `docs/prototipo/telas/psicologo-assinatura.html` | Casca de `assinatura-da-plataforma`, na aba "Assinatura e créditos" de "Conta". Mostra a lista de planos, a linha de pagamento com Pix automático e o bloco de créditos. O bloco de créditos (saldo, "Comprar créditos" e "Recarregar quando chegar a 5") é plugue de [ia-e-creditos](./ia-e-creditos.md); o painel `docs/prototipo/telas/painel-comprar-creditos.html` pertence a `ia-e-creditos`. A lista do protótipo traz os nomes Grátis, Completo e Clínica; o plano de topo é recurso em escopo sem linha própria no arquivo. |
| Exportar e cancelar | `docs/prototipo/telas/psicologo-exportar.html` | Casca de `assinatura-da-plataforma` e dona do cancelamento. Traz "Exportar tudo" com "Preparar arquivo" e o texto de que prontuários vão em PDF e dados em planilha, além de "Cancelar a conta" com "Cancelar assinatura" e os avisos de que o acesso para leitura e exportação continua e de que o prontuário precisa ser guardado pelo prazo legal. O destino do gancho de saída e a execução da exportação completa são plugue de [consentimento-e-lgpd](./consentimento-e-lgpd.md); sem o plugue, a casca mostra o estado padrão. |
| Preços | `docs/prototipo/telas/site-precos.html` | Tela pública compartilhada com [site-publico](./site-publico.md): o site é dono da página e da navegação pública; o catálogo de planos e limites exibido nela vem deste módulo. |
| Cobranças | `docs/prototipo/telas/admin-cobrancas.html` | Tela compartilhada com [administracao-interna](./administracao-interna.md). No arquivo aparecem falhas como "Cartão recusado" e "Pix expirou" e ações "Tentar de novo", "Enviar novo Pix" e "Estornar". Aqui entram exclusivamente cobranças da plataforma (assinaturas e pacotes de créditos de IA); o financeiro do consultório é negado à administração interna. |
| Conta | `docs/prototipo/telas/admin-conta.html` | Tela compartilhada com [administracao-interna](./administracao-interna.md): a operação lê o plano exibido e executa "Mudar" pela porta de `assinatura-da-plataforma`, sem editar o catálogo nem o preço diretamente. |
| Dados da clínica | `docs/prototipo/telas/clinica-dados.html` | Tela de [clinica](./clinica.md) que lê deste módulo o plano Clínica no gate; o valor exibido no protótipo veio da pesquisa de preços e não é decisão fechada. |

Não há painel lateral próprio nem arquivo `estado-*.html` de `assinatura-da-plataforma` no inventário. Os estados de carregamento, vazio e erro das telas de conta e de administração seguem os padrões de [fundacao](./fundacao.md); a falha de cobrança aparece na própria tela Cobranças da administração interna e o estado de Pix vencido pertence a [financeiro-do-consultorio](./financeiro-do-consultorio.md).

## 4. Cenários de aceite

Cada cenário vira teste automatizado de unidade, integração ou componente; o teste de integração usa banco e HTTP reais. Mock fica restrito a serviço externo, relógio ou falha difícil de provocar, com o motivo registrado no teste. A suíte E2E roda localmente de forma liberada e, no CI, só quando o Lucas autorizar aquele PR; não é executada nesta onda.

**Cenário 1 — Contratação do plano base com Pix Automático no Asaas**
- **WHEN** um psicólogo no plano grátis escolhe o plano base e confirma a contratação com Pix Automático no Asaas.
- **THEN** a assinatura fica ativa com o plano e os limites corretos, a forma de pagamento passa a ser exibida como Pix Automático, o próximo ciclo é registrado e um evento de auditoria guarda a mudança; nenhum outro usuário ou clínica passa a ver os dados de pagamento daquela conta.

**Cenário 2 — Pagamento recusado no cartão ou no Pix (erro de pagamento)**
- **WHEN** a primeira cobrança de uma assinatura ou de um pacote é recusada pelo Asaas, seja por cartão recusado, seja por Pix expirado.
- **THEN** a assinatura não é ativada como paga, a tela mostra o erro de pagamento sem confirmação falsa, a cobrança fica com estado de falha para nova tentativa e o psicólogo pode tentar de novo; nenhum limite de plano pago é liberado e nenhum dado clínico é apagado ou bloqueado por causa da tentativa falha.

**Cenário 3 — Webhook inválido, duplicado ou fora do ar (erro de webhook)**
- **WHEN** o Asaas envia um webhook com assinatura inválida, um evento repetido, ou o endpoint de webhook está indisponível no momento da notificação.
- **THEN** o webhook com assinatura inválida é rejeitado e registrado como tentativa negada; o evento repetido é ignorado de forma idempotente e não gera segunda cobrança nem segundo recibo; com o endpoint indisponível, a assinatura permanece no último estado confirmado, o evento entra em rotina de nova tentativa e conciliação e a administração interna pode reexecutar a conciliação pela porta, sem ativar plano pago sem pagamento confirmado.

**Cenário 4 — Erro do Asaas ao criar a cobrança recorrente (erro de pagamento/integração)**
- **WHEN** o psicólogo confirma a assinatura e o Asaas responde com erro ou tempo esgotado ao criar o cliente ou a cobrança.
- **THEN** a tela informa que a contratação não foi concluída, nenhuma assinatura é marcada como ativa, nenhum Pix Automático inválido é exibido e a operação pode ser repetida com segurança pela mesma chave de idempotência.

**Cenário 5 — Limite do plano grátis (limite de plano grátis)**
- **WHEN** o psicólogo está no plano grátis com 3 pacientes ativos e tenta cadastrar o quarto paciente.
- **THEN** o cadastro é recusado com mensagem de limite do plano e caminho para contratar o plano base, sem gravar o quarto vínculo e sem apagar os 3 existentes. **WHEN** o plano grátis tenta usar IA de transcrição além dos 5 créditos de teste ou sem crédito disponível, **THEN** a ação de IA é recusada com o caminho de compra ou mudança de plano, sem debitar crédito inexistente e sem liberar IA ilimitada. **WHEN** a consulta ao limite do plano falha durante um cadastro, **THEN** o cadastro não é gravado (falha fechada), em vez de liberar acima do limite.

**Cenário 6 — Gate do plano de topo e do plano Clínica (permissão negada)**
- **WHEN** uma conta no plano base tenta conectar relógio de wearables ou usar recurso de suporte prioritário do plano de topo, ou uma clínica sem plano Clínica ativo tenta abrir a área multi-profissional.
- **THEN** a ação é recusada com a mensagem do plano exigido e caminho para a assinatura, nenhum recurso do plano superior é liberado e os dados clínicos já existentes permanecem no cofre do profissional. **WHEN** o plano exigido está ativo e confirmado, **THEN** o gate libera o recurso.

**Cenário 7 — Mudança de plano, cobrança e histórico**
- **WHEN** o psicólogo ou o responsável da clínica muda de plano pela casca `Assinatura e créditos` ou pela porta da administração interna.
- **THEN** a mudança respeita a regra de ciclo configurada, não gera duas cobranças para o mesmo período, registra no histórico qual plano estava vigente e qual passou a valer e atualiza os limites na próxima verificação; um plano inválido, inexistente ou fora do catálogo é recusado sem alterar a assinatura atual.

**Cenário 8 — Estorno e cobrança duplicada (limite/validação)**
- **WHEN** a administração interna pede estorno de uma cobrança da plataforma ou um pacote de créditos é comprado duas vezes e uma das cobranças é estornada.
- **THEN** o estorno passa pela porta Asaas com valor e cobrança identificados, o estado da cobrança é atualizado uma única vez e os créditos ou o plano são ajustados pelo módulo dono ([ia-e-creditos](./ia-e-creditos.md) para créditos, este módulo para assinatura), sem estorno em dobro e sem tocar no financeiro do consultório.

**Cenário 9 — Cancelamento em um clique e gancho de saída (Sair quando quiser, levando tudo)**
- **WHEN** o psicólogo abre `Exportar e cancelar` e confirma "Cancelar assinatura".
- **THEN** o cancelamento é concluído sem exigir contato com suporte, não há nova cobrança da assinatura, o acesso para leitura e exportação permanece conforme o aviso da tela, o gancho de saída é disparado e o destino registrado por [consentimento-e-lgpd](./consentimento-e-lgpd.md) recebe o pedido de exportação completa; quando o plugue ainda não está registrado, a casca mostra o estado padrão sem erro. A guarda legal do prontuário formal e do registro documental permanece no módulo dono, sem exclusão antecipada.

**Cenário 10 — Falha da exportação após o cancelamento (erro operacional)**
- **WHEN** o gancho de saída é disparado pelo cancelamento e a execução da exportação completa em [consentimento-e-lgpd](./consentimento-e-lgpd.md) falha.
- **THEN** o cancelamento continua válido, o pedido de exportação fica registrado para nova tentativa e o arquivo não é mostrado como pronto; a tela informa a pendência e os dados continuam disponíveis para download pela janela definida, persistida e executada por [consentimento-e-lgpd](./consentimento-e-lgpd.md), exibida ao psicólogo por este módulo.

**Cenário 11 — Permissão negada entre contas, papéis e catálogo (permissão negada)**
- **WHEN** um paciente, a recepção da clínica, um profissional de outra conta ou uma conta de clínica tenta ler ou alterar a assinatura, a forma de pagamento ou o histórico de cobrança de outro titular; ou um usuário sem papel de administração interna tenta alterar o catálogo de planos e preços.
- **THEN** a API responde 403 ou devolve zero linhas, nenhum dado de pagamento, valor ou plano de outra conta é exibido, a alteração não é aplicada e a tentativa negada fica registrada na trilha de auditoria; o catálogo e os limites só mudam por configuração versionada e autorizada.

**Cenário 12 — Suspensão por inadimplência com acesso restrito e sem perda de dados clínicos (limite/validação)**
- **WHEN** uma assinatura entra em inadimplência além da regra configurada e o fluxo pede suspensão da conta a [contas-e-acesso](./contas-e-acesso.md).
- **THEN** o pedido de suspensão é registrado com o motivo e a cobrança de referência e, conforme o contrato restrito de `contas-e-acesso`, a conta em suspensão mantém acesso restrito apenas à tela de regularização de pagamento e à exportação de dados, ou a link autenticado dedicado para esses dois fins; o uso operacional e novos registros ficam bloqueados, a exportação e a autorregularização continuam permitidas e os dados clínicos permanecem intactos nos módulos donos; regularizado o pagamento, a suspensão é revertida pela mesma porta e a conta volta ao uso operacional normal.

**Cenário 13 — Catálogo com preço configurável e limite do plano grátis (limite/validação)**
- **WHEN** o catálogo é carregado antes de o preço do plano Clínica estar decidido ou quando o limite do plano grátis precisa ser ajustado.
- **THEN** o plano Clínica existe com preço configurável, sem valor fixo no código, e a mudança de preço ou de limite vale para novas contratações ou para a configuração vigente sem reescrever dados já contratados; um catálogo sem preço obrigatório definido não libera cobrança com valor inventado.

**Cenário 14 — Porta de pagamento reutilizada sem misturar donos (limite/validação)**
- **WHEN** [ia-e-creditos](./ia-e-creditos.md) compra um pacote de créditos ou [financeiro-do-consultorio](./financeiro-do-consultorio.md) gera uma cobrança de paciente usando a porta de pagamento deste módulo.
- **THEN** a porta cria a cobrança no Asaas e devolve o identificador e o estado ao módulo chamador, que continua dono do valor, do saldo e do recibo; `assinatura-da-plataforma` não grava crédito nem cobrança de paciente no próprio livro e não aparece como dona desses lançamentos na visão do psicólogo.

## 5. Dados, acessos e retenção

**Dados que guarda:** catálogo versionado de planos e limites (plano grátis, plano base, plano de topo e plano Clínica com preço configurável), assinaturas por conta e por clínica, ciclos e histórico de cobranças da plataforma, forma de pagamento e identificador do cliente no Asaas, eventos de webhook e conciliação, estornos, pedidos de suspensão e regularização, e o estado do gancho de saída. Não guarda conteúdo clínico, prontuário, diário, escalas, documentos, dados de paciente do consultório, livro de créditos nem o financeiro entre psicólogo e paciente.

**Quem lê e quem escreve:**

- O psicólogo lê a própria assinatura, o plano vigente, a forma de pagamento e o histórico da própria conta, e escreve mudança de plano, forma de pagamento e cancelamento. O responsável da clínica faz o mesmo para o plano e a cobrança da clínica, sem ler créditos ou dados dos profissionais.
- A administração interna opera plano, cobrança falha e estorno pela porta deste módulo, com motivo e trilha, e nunca recebe conteúdo clínico; o financeiro do consultório e os créditos de IA são negados a ela.
- [ia-e-creditos](./ia-e-creditos.md) e [financeiro-do-consultorio](./financeiro-do-consultorio.md) usam a porta de pagamento por contrato de servidor, sem acesso direto às tabelas de assinatura.
- [consentimento-e-lgpd](./consentimento-e-lgpd.md) registra o destino do gancho de saída na casca `Exportar e cancelar`, define, persiste e executa a janela de exportação pós-cancelamento; este módulo apenas dispara o evento de cancelamento ou expiração e exibe o prazo ao psicólogo; [clinica](./clinica.md) e [site-publico](./site-publico.md) leem o catálogo ou o gate do plano por contrato público.
- A RLS é negada por padrão e separa conta, clínica e papel; nenhuma credencial de serviço fica no cliente. Dados de cartão não são guardados neste módulo: a captura e a tokenização ficam no Asaas.

**Retenção e normas:**

- O histórico financeiro da plataforma e os comprovantes de cobrança e estorno ficam guardados enquanto a relação contratual existir e pelos prazos legais, fiscais e de defesa aplicáveis; a trilha de auditoria e os registros imutáveis seguem o mínimo de 5 anos dos requisitos NGS2 em [fundacao](./fundacao.md).
- Após o cancelamento, os dados do psicólogo continuam disponíveis para leitura e exportação pela janela definida, persistida e executada por [consentimento-e-lgpd](./consentimento-e-lgpd.md), distinta da guarda legal do prontuário formal (20 anos) e do registro documental e cópias (5 anos), que permanecem sob responsabilidade dos módulos donos; cabe a este módulo apenas disparar o evento de cancelamento ou expiração e exibir o prazo ao psicólogo, e o expurgo só ocorre depois de esgotados os prazos e o bloqueio legal.
- LGPD: o titular pode pedir acesso, correção e portabilidade dos dados de conta e assinatura; a base legal é a execução do contrato e o cumprimento de obrigação legal. Dados de pagamento são tratados com minimização, tráfego TLS e repouso criptografado em São Paulo; incidentes seguem o plano de resposta com comunicação à ANPD no prazo legal.
- CFP e dinheiro: este módulo não guarda dado clínico e não interfere no sigilo; a suspensão por inadimplência nunca autoriza apagar, mover ou expor dados clínicos dos cofres.

## 6. Integrações externas e degradação

| Integração | Uso | Quando cai ou falha |
| :--- | :--- | :--- |
| Asaas (Pix Automático, cartão, boleto, cobrança e estorno) | Contratação e renovação da assinatura, cobrança da plataforma, cobrança de pacotes de créditos e, por porta, cobrança de pacientes do consultório com Pix Automático, cartão e boleto de forma compatível com FC2. | A criação ou renovação falha com erro tratado e a assinatura não é marcada como paga; o estado anterior é preservado, a operação pode ser repetida com a mesma chave de idempotência e a conciliação posterior corrige divergência. Não há troca automática de fornecedor: a porta permite troca futura por configuração, com decisão do Lucas. |
| Webhooks do Asaas | Confirmação de pagamento, falha, expiração de Pix, estorno e alteração de cobrança. | Assinatura inválida é rejeitada; evento duplicado é ignorado por idempotência; endpoint indisponível faz o evento entrar em nova tentativa e conciliação. Nenhuma confirmação falsa é exibida e o status oficial é reconciliado antes de liberar plano ou recurso. |
| Porta de pagamento interna para [ia-e-creditos](./ia-e-creditos.md) e [financeiro-do-consultorio](./financeiro-do-consultorio.md) | Criar cobrança, consultar estado e estornar sem duplicar integração. | O módulo chamador recebe erro operacional e não grava saldo, recibo ou cobrança como concluídos; a chamada é idempotente e pode ser repetida. Este módulo não assume o livro de créditos nem o financeiro do consultório quando a porta falha. |
| Gancho de saída e slot de exportação de [consentimento-e-lgpd](./consentimento-e-lgpd.md) | Acionar a exportação completa ao cancelar, exibir o destino na casca `Exportar e cancelar` e mostrar o prazo da janela controlada por `consentimento-e-lgpd`. | Sem o plugue registrado, a casca mostra o estado padrão; com o plugue e falha na exportação, o cancelamento segue válido e o pedido fica para nova tentativa, com o arquivo indisponível até concluir. |
| Catálogo lido por [site-publico](./site-publico.md) e gate lido por [clinica](./clinica.md) | Mostrar planos e preços na página pública e o plano Clínica na tela Dados da clínica. | A leitura falha com erro tratado ou mostra indisponibilidade sem inventar preço; a clínica não libera recurso do plano se o gate não confirmar (falha fechada), e nenhum dado clínico é afetado. |
| Porta administrativa de [administracao-interna](./administracao-interna.md) | Nova tentativa de cobrança, envio de novo Pix, estorno e mudança de plano. | A ação mostra erro operacional, o estado da cobrança não muda e não há confirmação falsa; a nova tentativa é idempotente e a trilha registra o resultado. |

## 7. Riscos e como desfazer

| Risco | Como previne | Como desfazer ou conter |
| :--- | :--- | :--- |
| Cobrança duplicada, webhook repetido ou estorno em dobro (dinheiro) | Chave de idempotência por cobrança, assinatura de webhook validada no servidor, evento único e conciliação antes de liberar plano. | Estornar a cobrança excedente pela porta Asaas, lançar evento corretivo na trilha e reconciliar o estado; nunca apagar o histórico de cobrança. |
| Assinatura ativa sem pagamento ou bloqueio indevido por falha do gateway | Estado confirmado pelo webhook ou pela conciliação, carência configurável e nova tentativa idempotente; suspensão pedida somente após regra de inadimplência. | Reconciliar a assinatura com o estado oficial do Asaas e reverter suspensão pela porta de [contas-e-acesso](./contas-e-acesso.md); os dados clínicos permanecem intactos. |
| Dados de pagamento ou segredo do Asaas expostos | Tokenização no Asaas, segredos só no servidor, logs sem dado de cartão e revisão de resposta de API. | Rotacionar a chave do Asaas, revogar webhooks comprometidos, expurgar o log incorreto e registrar o incidente; se houver dado pessoal exposto, acionar o plano de resposta à ANPD. |
| Limite do plano grátis burlado ou bloqueio acima do permitido | Contagem no servidor por cofre, verificação atômica e falha fechada quando a consulta de limite não responde; na Onda 3, os testes cobrem apenas o contrato neutro de limite com dublês ou entradas de contrato, e a contagem de pacientes e o bloqueio do quarto cadastro ficam no módulo consumidor quando ele for implementado. | Corrigir a configuração do limite, reprocessar apenas os casos afetados com trilha e comunicar o titular; não apagar paciente nem reduzir cofre sem decisão. |
| Cancelamento não aciona a exportação ou apaga dado cedo demais | Gancho de saída com registro do evento, nova tentativa em falha e janela de exportação definida, persistida e executada por `consentimento-e-lgpd`, separada das guardas legais de 20 e 5 anos. | Reexecutar a exportação pelo pedido registrado, manter os dados disponíveis até o prazo e restaurar do backup se houver expurgo indevido; registrar o incidente. |
| Preço do plano Clínica ou do plano de topo fixado por engano no código | Preço e limites em catálogo versionado e configurável, sem valor fixo em código, com aprovação do Lucas antes de cobrar. | Corrigir o catálogo e a configuração, manter o valor contratado no histórico e avisar os titulares afetados; nenhuma cobrança retroativa sem decisão expressa. |
| Dependência circular com créditos, financeiro, clínica ou consentimento | Porta de pagamento, gate e slots no contrato neutro de [fundacao](./fundacao.md); módulos posteriores podem depender deste, nunca o contrário. | Remover o plugue ou voltar o slot ao estado padrão; a casca continua funcionando sem o módulo posterior e a porta permanece estável. |
| Acesso indevido à assinatura de outra conta ou alteração de catálogo sem papel | RLS por conta e clínica, guarda de rota, papéis canônicos e catálogo somente por configuração autorizada. | Revogar sessões afetadas, reverter a política ou a configuração anterior, revisar a trilha de auditoria e registrar o incidente. |

## 8. Fatias de implementação

Legenda de trilha: **Mínima** é ajuste pequeno e reversível sem contrato novo; **Direta** é implementação linear de fluxo reversível; **Curta** é spec curta para fluxo com contrato novo moderado; **Completa** é proposta OpenSpec com cenários e revisão, usada em identidade, permissão, dinheiro e integridade de dados. Todas as fatias dependem das fatias F1 a F5 de [fundacao](./fundacao.md); as que tocam identidade dependem também de [contas-e-acesso](./contas-e-acesso.md). O desenho de permissões, cofres e RLS está em [ARQUITETURA.md](../ARQUITETURA.md).

| Fatia | Escopo | Depende de | Trilha | Sai quando |
| :--- | :--- | :--- | :--- | :--- |
| AS1 — Catálogo de planos e limites | Modelo versionado de planos e limites, incluindo plano grátis com limite padrão de 3 pacientes, sem IA e 5 créditos de teste, plano base, plano de topo e plano Clínica com preço configurável; leitura pública do catálogo e API de configuração autorizada. | F1, F2, F4 de `fundacao` | Completa | Catálogo carrega os planos e limites sem valor fixo no código, mudança de limite ou preço fica versionada e o teste de permissão recusa alteração sem papel autorizado. |
| AS2 — Porta Asaas e webhooks | Cliente Asaas no servidor, cobrança por Pix Automático, cartão e boleto, webhook com validação de assinatura, idempotência, nova tentativa e conciliação; contrato da porta para créditos e financeiro, com boleto de paciente suportado de forma compatível com FC2. | AS1, F2, F3 de `fundacao` | Completa | Teste de integração com HTTP real e Asaas simulado só para o serviço externo prova cobrança criada por Pix Automático, cartão e boleto, pagamento confirmado, webhook inválido rejeitado, duplicado ignorado e falha com nova tentativa idempotente. |
| AS3 — Assinatura recorrente, mudança de plano e cobrança | Assinatura por conta e por clínica, ciclo, próxima cobrança, histórico, mudança de plano e cálculo sem duplicidade. | AS1, AS2, `contas-e-acesso` | Completa | Contratação, mudança de plano e renovação atualizam estado e limites sem cobrança dupla; histórico mostra o plano vigente e a trilha registra a alteração. |
| AS4 — Contratos neutros de limites e gates de plano | Serviços e consultas neutros de verificação de limite do plano grátis, gate de IA e créditos de teste, gate do plano de topo e gate do plano Clínica, com falha fechada quando a consulta não responde; os módulos consumidores usam esses contratos quando forem implementados. | AS1, AS3 | Completa | Testes de integração com dublês ou entradas de contrato provam que o contrato neutro recusa acima do limite, limita créditos de teste, bloqueia recurso de plano superior no plano inferior e libera no plano confirmado, sem depender de telas ou módulos futuros. |
| AS5 — Casca `Assinatura e créditos` e slot de créditos | Tela do psicólogo com lista de planos, pagamento e slot para saldo, pacotes e compra de [ia-e-creditos](./ia-e-creditos.md). | AS1, AS3, F5 de `fundacao` | Direta | Casca renderiza estado padrão sem plugue, aceita o plugue de créditos sem dependência reversa e mostra plano, forma de pagamento e próxima cobrança. |
| AS6 — Casca `Exportar e cancelar`, cancelamento e gancho de saída | Tela de exportação e cancelamento, cancelamento em um clique, disparo do gancho e slot para o destino de [consentimento-e-lgpd](./consentimento-e-lgpd.md); retentativa quando a exportação falha. | AS3, F5 de `fundacao` | Completa | Cancelamento sem contato, acesso de leitura e exportação mantido, gancho disparado, estado padrão sem plugue e falha registrada para nova tentativa sem perder o cancelamento. |
| AS7 — Suspensão por inadimplência e operação administrativa | Pedido de suspensão e regularização pelo contrato de [contas-e-acesso](./contas-e-acesso.md), acesso restrito à regularização e exportação na suspensão, estado de falha, nova tentativa e estorno expostos por contrato de serviço neutro para operação administrativa, com trilha e idempotência. | AS2, AS3, `contas-e-acesso` | Completa | Testes com dublês ou entradas de contrato provam suspensão e reversão, acesso restrito que preserva exportação e autorregularização, estado de falha exposto pelo contrato neutro, nova tentativa e estorno idempotentes, sem depender de tela de módulo futuro e sem tocar nos dados clínicos. |
| AS8 — Plano Clínica e contratos neutros de catálogo e gate | Plano Clínica no catálogo com preço configurável e contratos neutros de leitura de catálogo e gate de plano para os módulos futuros, sem valor fixo de preço em código. | AS1, AS3, AS4 | Curta | Testes com dublês ou entradas de contrato provam que os contratos neutros de catálogo e gate leem o plano Clínica com preço configurável, que preço ausente não vira cobrança inventada e que falha de leitura não libera recurso, sem depender de página pública nem de tela de módulo futuro. |

Os cenários desta página viram testes unitários, de integração ou de componente em cada fatia; a suíte E2E local segue a política de [fundacao](./fundacao.md) e não é executada nesta onda.

## 9. Decisões em aberto

- **Preço do plano Clínica:** o valor exibido no protótipo veio da pesquisa de preços e não de uma decisão do Lucas; a decisão continua pendente, como registrado em [MODULOS.md](../MODULOS.md) e em [ARQUITETURA.md](../ARQUITETURA.md). Recomendação: deixar o preço configurável no catálogo, sem valor fixo no código, e só cobrar depois da decisão expressa; o plano Clínica pode existir com gate enquanto o preço não é fechado.
- **Tamanho do plano grátis:** `docs/DECISOES.md` escolheu grátis até 3 pacientes, sem IA e com 5 créditos de teste, mas o pedido lista o tamanho do plano grátis como pendência; o mapa segue a decisão e pede confirmação. Recomendação: confirmar 3 pacientes e 5 créditos de teste como limite fechado, mantendo o valor configurável para não exigir migração se mudar.
- **Preço e regras comerciais do plano de topo:** `docs/DECISOES.md` define o preço do plano base do psicólogo, mas o preço do plano de topo não está fechado, e a prescrição sem anúncios fica fora com a área do psiquiatra. Recomendação: definir preço e o conjunto exato de recursos em escopo (wearables e suporte prioritário) antes de abrir a cobrança.
- **Carência e efeito da inadimplência:** falta definir o prazo de carência, quantas tentativas e o que exatamente é bloqueado sem apagar dado clínico; o desenho já fechado mantém, na suspensão, acesso restrito à tela de regularização de pagamento e à exportação de dados, ou link autenticado dedicado, sem uso operacional nem novos registros. Recomendação: carência configurável, bloqueio de uso operacional e de novos registros, exportação e autorregularização sempre permitidas, e nenhum dado clínico apagado.
- **Janela de exportação após o cancelamento:** o prazo comercial é definido, persistido e executado por [consentimento-e-lgpd](./consentimento-e-lgpd.md), em alinhamento com [ARQUITETURA.md](../ARQUITETURA.md), e é diferente das guardas legais de 20 e 5 anos; `assinatura-da-plataforma` apenas dispara o evento de cancelamento ou expiração e exibe o prazo ao psicólogo. Recomendação: prazo configurável em `consentimento-e-lgpd`, informado em tela por este módulo, com aviso antes de expirar e expurgo só depois do prazo.
- **Nomes exibidos dos planos:** o protótipo mostra Grátis, Completo e Clínica, enquanto o mapa fala em plano base e plano de topo; falta fechar se "Completo" é o plano base e qual o nome comercial do plano de topo. Recomendação: manter os nomes do protótipo para o que já existe e só nomear o plano de topo quando o preço for decidido.
- **Boleto na assinatura da plataforma:** a porta Asaas de AS2/FC2 suporta Pix Automático, cartão e boleto de forma compatível para cobrança de pacientes, mas falta definir se boleto também vale para a assinatura da plataforma; a decisão de gateway cita Pix Automático e cartão para a plataforma. Recomendação: manter Pix Automático e cartão na assinatura e habilitar boleto na porta para cobrança de pacientes conforme configuração, reavaliando boleto na assinatura só se houver demanda medida.
- **Roteamento da "Conta para receber" dos psicólogos no Asaas:** falta definir se a cobrança de pacientes usa subconta Asaas com KYC do psicólogo, split para a conta da plataforma ou credencial própria do psicólogo, com o risco fiscal de misturar receita de terceiros no Simples Anexo III. Recomendação: usar subconta Asaas com KYC ou credencial própria do psicólogo, manter a plataforma apenas como intermediária técnica quando houver split, preservar a titularidade do recebido no cofre do psicólogo e validar o desenho fiscal com o contador antes de habilitar cobrança de pacientes, em conjunto com [financeiro-do-consultorio](./financeiro-do-consultorio.md).
- **Validade dos créditos na compra e estorno de pacote:** a validade e o efeito do estorno sobre créditos já consumidos ficam no limite com [ia-e-creditos](./ia-e-creditos.md). Recomendação: guardar validade e origem da compra desde a primeira migração e estornar ou revogar créditos pelo livro do módulo dono, com trilha.
- **Cobrança do plano Clínica por clínica ou por profissional:** falta definir se o plano Clínica é um valor único por clínica, por número de profissionais ou por assentos. Recomendação: assinatura por clínica com limites de equipe explícitos, para não misturar a cobrança da clínica com créditos e assinaturas individuais dos profissionais.
