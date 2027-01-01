# Administração interna

Slug: `administracao-interna` · Onda 10 · Ordem 21 · Depende de: `fundacao`, `contas-e-acesso`, `consentimento-e-lgpd`, `mensagens`, `assinatura-da-plataforma`, `ia-e-creditos`, `clinica`.

## 1. Problema e quem usa

A operação da plataforma precisa conferir CRP, mudar plano, ajustar créditos, suspender conta, resolver cobranças com falha e estornos, reprocessar transcrições e mensagens que não saíram e acompanhar pedidos de dados da LGPD. Sem um painel interno próprio, essas ações viram acesso direto ao banco ou troca informal de mensagens, sem trilha, sem padronização e com risco de a equipe de suporte enxergar conteúdo clínico.

Quem usa:

- **Equipe interna com papel `administracao-interna`** — busca psicólogos e clínicas, abre a conta, confere CRP, muda plano, ajusta créditos, suspende conta, resolve cobranças e estornos, reprocessa falhas e acompanha pedidos de dados.
- **Lucas e responsável por operação** — acompanham as ações administrativas pela trilha e decidem exceções de dinheiro, suspensão e LGPD.
- **Módulos donos dos dados** — [contas-e-acesso](./contas-e-acesso.md), [consentimento-e-lgpd](./consentimento-e-lgpd.md), [mensagens](./mensagens.md), [assinatura-da-plataforma](./assinatura-da-plataforma.md), [ia-e-creditos](./ia-e-creditos.md) e [clinica](./clinica.md) executam as operações e são a fonte de verdade; a administração interna opera por porta e evento, sem sobrescrever a regra do dono.
- **Psicólogo, paciente e clínica** — são atendidos indiretamente: a conferência de CRP, a cobrança, o reprocessamento e o pedido de dados saem do limbo, sempre sem expor conteúdo clínico.

Regra central: **a equipe interna nunca vê conteúdo clínico nem o financeiro do consultório**, nem para suporte. Fronteiras: conta e papéis são de `contas-e-acesso`; planos, cobranças e estornos da plataforma (assinaturas e pacotes de créditos de IA) são de `assinatura-da-plataforma`; créditos e transcrições de `ia-e-creditos`; falhas de envio de `mensagens`; pedidos LGPD são executados por `consentimento-e-lgpd`; o cadastro de clínicas vem de `clinica`; o financeiro do consultório (cobranças entre psicólogo e paciente, pacotes de sessão, recibos com CPF de pacientes, livro-caixa e Receita Saúde) fica em [financeiro-do-consultorio](./financeiro-do-consultorio.md) e é negado à administração interna, mesmo quando ambos os módulos usam o Asaas. A tela Cobranças (`docs/prototipo/telas/admin-cobrancas.html`) e a RLS de A1/A6 acessam exclusivamente cobranças da plataforma (assinaturas e pacotes de créditos de IA).

## 2. Funcionalidades cobertas

Nenhuma linha da tabela 4 de `docs/plano/MODULOS.md` tem `administracao-interna` como módulo responsável: ele é a operação interna dos módulos anteriores. Para manter os nomes exatos do painel sem contradizer o mapa, as funcionalidades abaixo são as que este módulo opera em parceria, sempre com o responsável indicado:

| # | Funcionalidade no painel | Papel de `administracao-interna` | O que faz na operação |
| :--- | :--- | :--- | :--- |
| 2 | **Consentimento granular e meus dados** | parceria com [consentimento-e-lgpd](./consentimento-e-lgpd.md) | Acompanha os pedidos de exportação, exclusão e correção na tela `Pedidos de dados` e cobra a execução; a execução, os prazos e o bloqueio legal são de `consentimento-e-lgpd`. Nunca lê o conteúdo exportado nem o prontuário. |
| 28 | **Transcrição opcional por créditos** | parceria com [ia-e-creditos](./ia-e-creditos.md) | Lista falhas de transcrição na tela `Falhas` com motivo operacional (tempo esgotado, áudio vazio) e dispara reprocessamento pela porta de `ia-e-creditos`; não vê áudio, transcrição nem rascunho. |
| 29 | **Saldo de créditos à vista** | parceria com [ia-e-creditos](./ia-e-creditos.md) | Ajusta créditos na tela `Conta` com motivo e registro no livro de créditos do módulo dono; o saldo oficial e o consumo continuam em `ia-e-creditos`. |
| 53 | **Clínica híbrida** | parceria com [clinica](./clinica.md) | Busca clínicas na tela `Contas` e mostra os dados cadastrais da clínica; equipe, agenda, salas, financeiro e repasses continuam em `clinica`. |
| 54 | **Plano de topo** | parceria com [assinatura-da-plataforma](./assinatura-da-plataforma.md) | Opera a mudança de plano na tela `Conta` pela porta de `assinatura-da-plataforma`, sem editar catálogo nem preço diretamente; a cobrança e o limite de cada plano seguem no módulo dono. |
| 67 | **Controles NGS2** | parceria com [contas-e-acesso](./contas-e-acesso.md) e [fundacao](./fundacao.md) | Registra cada ação administrativa na trilha imutável e respeita o segundo fator, a sessão de 15 minutos e os papéis de `contas-e-acesso`; não tem permissão de leitura clínica. |

Telas e ações sem nome próprio no painel, dentro do escopo do módulo: busca de psicólogos e clínicas, conferência de CRP, suspensão de conta, cobranças com pagamento falho e estornos, falhas de mensagens que não saíram e trilha das ações administrativas.

## 3. Telas do protótipo cobertas

| Nome no INVENTARIO.md | Caminho real | Anotação |
| :--- | :--- | :--- |
| Contas | `docs/prototipo/telas/admin-contas.html` | Busca de psicólogos e clínicas por nome, CRP ou e-mail, com plano e situação; as situações "CRP para conferir" e "Pagamento falhou" aparecem em texto de pendência. A linha abre a tela `Conta`. |
| Conta | `docs/prototipo/telas/admin-conta.html` | Detalhe com CRP, e-mail, plano, créditos, criação, ações "Confirmar CRP", "Mudar", "Ajustar" e "Suspender conta". O painel lateral de confirmação de `Suspender conta` (com campo `Motivo` obrigatório e ação de risco) aparece embutido na própria tela por `docs/prototipo/telas/estado.js` (`EXTRA['admin-conta|Suspender conta']`), não em arquivo separado; "Mudar" e "Ajustar" usam o painel genérico de edição do mesmo script. |
| Cobranças | `docs/prototipo/telas/admin-cobrancas.html` | Seções "Falharam" e "Pedidos de estorno" com as ações "Tentar de novo", "Enviar novo Pix" e "Estornar". A tela lista exclusivamente cobranças da plataforma (assinaturas e pacotes de créditos de IA), como o Pix de 50 créditos que falhou e o estorno de 100 créditos (Comprou duas vezes); nunca cobranças, pacotes de sessão, recibos com CPF de pacientes, livro-caixa ou Receita Saúde entre psicólogo e paciente. O retorno de cada ação aparece como aviso curto na própria tela por `docs/prototipo/telas/nav.js`; não há painel lateral nem estado separado. |
| Falhas | `docs/prototipo/telas/admin-falhas.html` | Tabela de falhas de transcrição e de WhatsApp com conta, motivo e ações "Refazer" ou "Avisar a conta"; mostra motivo operacional, sem áudio, texto de transcrição ou conteúdo clínico. Retorno por aviso curto em `docs/prototipo/telas/nav.js`. |
| Pedidos de dados | `docs/prototipo/telas/admin-pedidos-de-dados.html` | Lista de pedidos de baixar dados, apagar conta e corrigir dados, com quem pediu (paciente ou profissional identificado por pedido), recebimento e prazo. O atendimento é executado com `consentimento-e-lgpd`; não há painel lateral nem estado separado. |

Não há estado próprio da administração interna no INVENTARIO.md. Carregamento e lista vazia seguem os padrões da [fundacao](./fundacao.md) (`docs/prototipo/telas/estado-carregando-lista.html` e `docs/prototipo/telas/estado-carregando-grafico.html`, quando houver gráfico); os avisos de ação ficam inline em `docs/prototipo/telas/nav.js` e `docs/prototipo/telas/estado.js`.

## 4. Cenários de aceite

Cada cenário vira teste automatizado de unidade, integração ou componente; o teste de integração usa banco e HTTP reais. E2E fica local e só roda com autorização do Lucas, não nesta onda.

**Cenário 1 — Busca de psicólogos e clínicas sem conteúdo clínico**
- **WHEN** a equipe interna busca por nome, CRP ou e-mail na tela `Contas`.
- **THEN** a busca devolve as contas e clínicas correspondentes com nome, CRP, plano e situação, e o payload de resposta não contém diário, prontuário, escala, transcrição, áudio, evolução nem nome de paciente.

**Cenário 2 — Conferência de CRP**
- **WHEN** a equipe interna abre `Conta` de um psicólogo com CRP pendente e confirma o CRP.
- **THEN** a situação do CRP passa a conferida na conta, a ação é gravada na trilha de ações administrativas com ator, conta e resultado, e o psicólogo deixa de aparecer com "CRP para conferir" na lista. Uma conta já conferida não é alterada por novo clique duplicado.

**Cenário 3 — Suspender conta exige motivo (limite/validação)**
- **WHEN** a equipe interna abre o painel de `Suspender conta` e confirma com o campo `Motivo` vazio ou só com espaços.
- **THEN** a suspensão é recusada com erro de validação, a conta continua ativa, nenhuma sessão é revogada e nada é gravado na trilha como suspensão concluída.

**Cenário 4 — Suspender conta com motivo**
- **WHEN** a equipe interna confirma `Suspender conta` com motivo preenchido.
- **THEN** a conta é marcada como suspensa, [contas-e-acesso](./contas-e-acesso.md) revoga as sessões ativas e passa a negar nova entrada, os dados clínicos continuam guardados no módulo dono e a trilha registra ator, motivo, estado anterior e estado novo.

**Cenário 5 — Mudança de plano e ajuste de créditos (limite/validação)**
- **WHEN** a equipe interna muda o plano de uma conta ou ajusta créditos com um valor inválido (não inteiro, zero, negativo fora da regra ou acima do limite administrativo configurado) ou sem motivo.
- **THEN** a operação é recusada com erro de validação, o plano e o saldo oficial em [assinatura-da-plataforma](./assinatura-da-plataforma.md) e [ia-e-creditos](./ia-e-creditos.md) permanecem inalterados e nenhum lançamento é criado. **WHEN** o ajuste é válido, **THEN** o livro de créditos recebe um lançamento de ajuste com autor, motivo e saldo resultante, e a trilha administrativa registra a ação.

**Cenário 6 — Estorno e cobrança falha com o gateway indisponível ou com pacote de créditos (erro operacional/integração)**
- **WHEN** a equipe interna pede `Tentar de novo` ou `Estornar` e a porta de pagamento de [assinatura-da-plataforma](./assinatura-da-plataforma.md) responde com erro ou tempo esgotado do Asaas.
- **THEN** a tela mostra que a operação não foi concluída, a cobrança ou o estorno permanece no estado anterior, nenhuma confirmação falsa é exibida e a tentativa fica registrada; uma nova tentativa usa chave de idempotência para não duplicar cobrança ou estorno.
- **WHEN** o estorno de um pacote de créditos de IA é concluído no Asaas via [assinatura-da-plataforma](./assinatura-da-plataforma.md), como o estorno de 100 créditos de "Comprou duas vezes".
- **THEN** o fluxo também aciona [ia-e-creditos](./ia-e-creditos.md) para revogar ou estornar os créditos correspondentes no saldo da conta, registra os dois lados na trilha administrativa e não confirma o estorno como concluído enquanto o saldo não for compensado; uma nova tentativa não estorna duas vezes nem no Asaas nem no saldo.

**Cenário 7 — Reprocessar transcrição ou avisar falha de mensagem (erro operacional/integração)**
- **WHEN** a equipe interna clica `Refazer` em uma falha de transcrição e o serviço de [ia-e-creditos](./ia-e-creditos.md) está indisponível, ou clica `Avisar a conta` em falha de WhatsApp e o canal de [mensagens](./mensagens.md) está indisponível.
- **THEN** a tela mostra o erro operacional, o item continua na lista de falhas com o motivo, nenhum conteúdo clínico é exibido e a ação pode ser repetida sem criar job duplicado. **WHEN** o serviço está disponível, **THEN** o reprocessamento ou aviso é enfileirado pelo módulo dono e o resultado aparece na trilha, sem a administração interna ler áudio, transcrição ou mensagem clínica.

**Cenário 8 — Pedido de dados bloqueado por guarda legal (limite/validação)**
- **WHEN** a equipe interna tenta marcar como concluído um pedido de exclusão que ainda tem prontuário formal dentro da guarda de 20 anos ou registro documental dentro da guarda de 5 anos.
- **THEN** [consentimento-e-lgpd](./consentimento-e-lgpd.md) recusa a exclusão definitiva e devolve o bloqueio com o motivo; a administração interna mostra o pedido como bloqueado, não o marca como concluído e registra a tentativa na trilha, sem apagar nem anonimizar o prontuário.

**Cenário 9 — Pedido de dados sem execução do módulo dono (erro operacional/integração)**
- **WHEN** a equipe interna tenta concluir um pedido de exportação ou correção e a porta de [consentimento-e-lgpd](./consentimento-e-lgpd.md) está indisponível ou devolve erro.
- **THEN** o pedido permanece aberto com o prazo visível, a administração interna mostra o erro operacional e não grava conclusão falsa; a nova tentativa é possível sem duplicar a execução.

**Cenário 10 — Acesso sem papel de administração interna (permissão negada)**
- **WHEN** um usuário sem o papel `administracao-interna` chama qualquer rota ou API do painel interno, ou um usuário com esse papel tenta abrir rota de conteúdo clínico de qualquer módulo ou rota do financeiro do consultório (cobranças entre psicólogo e paciente, pacotes de sessão, recibos com CPF de pacientes, livro-caixa e Receita Saúde), mesmo que o módulo use o Asaas.
- **THEN** a API responde 403, nenhum dado de conta, cobrança da plataforma, falha, pedido, conteúdo clínico ou dado do financeiro do consultório é devolvido, e a tentativa negada é registrada na trilha de auditoria. A sessão do usuário sem acesso não é alterada.

**Cenário 11 — Ação administrativa na trilha imutável (limite/validação)**
- **WHEN** qualquer ação administrativa é concluída (conferir CRP, mudar plano, ajustar créditos, suspender conta, tentar cobrança, estornar, reprocessar, avisar conta ou tratar pedido de dados).
- **THEN** um evento imutável é gravado com ator, conta ou clínica alvo, ação, estado anterior, estado novo, motivo e resultado; tentativa de editar ou apagar esse evento é rejeitada e a leitura da trilha é restrita ao papel autorizado.

**Cenário 12 — Painel interno não expõe rota de conteúdo clínico nem financeiro do consultório (permissão negada)**
- **WHEN** a equipe interna pesquisa um paciente ou tenta abrir a tela de prontuário, diário ou transcrição de uma conta, ou tenta abrir cobrança entre psicólogo e paciente, pacote de sessão, recibo com CPF de paciente, livro-caixa ou Receita Saúde.
- **THEN** não existe rota nem resposta de API do painel interno que devolva esse conteúdo clínico ou financeiro do consultório; a tentativa é recusada com 403 e registrada, mesmo que a conta consultada seja de um psicólogo com plano ativo; a tela `Cobranças` só devolve cobranças da plataforma (assinaturas e pacotes de créditos de IA).

## 5. Dados, acessos e retenção

**Dados que guarda e lê:** metadados de conta (nome, CRP, e-mail, plano, situação, situação do CRP, vínculo de clínica), metadados de cobrança e estorno da plataforma (assinaturas e pacotes de créditos de IA: valor, tipo, motivo, estado, identificador do gateway), lançamentos de ajuste de créditos, metadados de falhas (tipo transcrição ou mensagem, conta, motivo operacional, estado, tentativas), metadados de pedidos de dados (tipo exportação, exclusão ou correção, quem pediu, recebimento, prazo, estado, referência do pedido) e trilha das ações administrativas (ator, ação, motivo, estado anterior e novo, resultado). Nunca cobranças, pacotes de sessão, recibos com CPF de pacientes, livro-caixa ou Receita Saúde do consultório.

**Nunca guarda nem exibe:** diário, prontuário, evolução, adendo, transcrição, áudio, escala, resposta de tarefa, rascunho de IA, conteúdo de mensagem clínica, laudo, anexo clínico, nome ou CPF de paciente em contexto clínico, nem o financeiro do consultório (cobranças entre psicólogo e paciente, pacotes de sessão, recibos com CPF de pacientes, livro-caixa e Receita Saúde). A tela `Falhas` mostra o motivo operacional (por exemplo, tempo esgotado ou áudio vazio), não o áudio nem o texto.

**Quem lê e quem escreve:**

- Somente usuários com papel `administracao-interna` acessam o painel, com o segundo fator e a sessão curta de [contas-e-acesso](./contas-e-acesso.md); o papel não recebe permissão de leitura clínica nem de leitura do financeiro do consultório (cobranças entre psicólogo e paciente, pacotes de sessão, recibos com CPF de pacientes, livro-caixa e Receita Saúde) em nenhuma tabela ou rota.
- Escritas de plano, créditos, cobrança, estorno, reprocessamento e pedido de dados passam pela porta do módulo dono; a administração interna mantém a trilha das próprias ações e não sobrescreve o dado do dono. O estorno de pacote de créditos aciona [ia-e-creditos](./ia-e-creditos.md) para revogar ou estornar os créditos correspondentes no saldo da conta, além da porta de pagamento de [assinatura-da-plataforma](./assinatura-da-plataforma.md).
- A RLS impede que o papel `administracao-interna` leia tabelas clínicas e tabelas do financeiro do consultório, mesmo conhecendo identificadores; os testes de payload verificam que nenhuma resposta do painel traz campo clínico nem financeiro do consultório. A tela `Cobranças` e a RLS de A1/A6 acessam exclusivamente cobranças da plataforma (assinaturas e pacotes de créditos de IA), mesmo quando ambos os módulos usam o Asaas.
- O suporte e a operação não compartilham conta; cada pessoa acessa com identidade própria e a trilha registra quem fez o quê.

**Retenção e normas:**

- A trilha das ações administrativas é imutável e mantida por, no mínimo, 5 anos, conforme requisitos técnicos NGS2.
- Pedidos de dados e a prova de atendimento seguem os prazos da LGPD; o prazo legal de resposta ao titular é de 15 dias. O período de guarda dos metadados de pedidos e de falhas resolvidas está entre as decisões em aberto, sempre com minimização.
- A exclusão de conta solicitada pela LGPD é executada por [consentimento-e-lgpd](./consentimento-e-lgpd.md): a identidade pode ser eliminada ou anonimizada, mas prontuário formal (20 anos) e registro documental ou cópias de documentos (5 anos) ficam sob bloqueio legal e não podem ser apagados por este módulo.
- LGPD: dados tratados com finalidade e minimização; o painel interno só recebe o metadado necessário para a operação, nunca o conteúdo clínico. Incidentes relevantes seguem o plano de resposta e o prazo legal de 3 dias úteis para comunicação à ANPD.
- CFP: sigilo reforçado pela regra de que a equipe interna nunca vê conteúdo clínico, inclusive em suporte; a conferência de CRP é administrativa e não substitui a identidade profissional do psicólogo; a suspensão de conta preserva os dados sob guarda legal.

## 6. Integrações externas e degradação

A administração interna não fala diretamente com Asaas, Groq, Bedrock, WhatsApp ou e-mail: ela usa as portas dos módulos donos. As integrações externas que aparecem por trás delas e o efeito da queda:

| Integração | Uso pelo painel interno | Quando cai ou falha |
| :--- | :--- | :--- |
| Asaas, via [assinatura-da-plataforma](./assinatura-da-plataforma.md) e [ia-e-creditos](./ia-e-creditos.md) | Nova tentativa de cobrança falha, reenvio de Pix e estorno de cobranças da plataforma (assinatura e pacote de créditos de IA); o estorno de pacote de créditos aciona `ia-e-creditos` para revogar os créditos correspondentes no saldo. | A ação mostra erro operacional, o estado da cobrança não muda e não há confirmação falsa; a nova tentativa é idempotente e a conciliação posterior evita cobrança ou estorno duplicado, inclusive no saldo de créditos. |
| Groq, via [ia-e-creditos](./ia-e-creditos.md) | Reprocessamento de transcrição que falhou. | O job fica pendente ou falha com motivo operacional, o item continua na lista de falhas e a nova tentativa é possível; nenhum áudio ou texto é exibido no painel. Se o crédito do psicólogo for necessário, a regra do dono é respeitada antes de enfileirar. |
| API oficial do WhatsApp e e-mail, via [mensagens](./mensagens.md) | Aviso à conta em falha de envio e reenvio de link de cobrança. | O aviso não sai, a falha aparece com o motivo e o item permanece para nova tentativa; a mensagem nunca carrega conteúdo clínico e o canal alternativo fica a critério de `mensagens`. |
| Execução de pedidos de dados, via [consentimento-e-lgpd](./consentimento-e-lgpd.md) | Exportação, correção ou exclusão de dados do titular. | O pedido permanece aberto com o prazo visível e o painel mostra erro operacional; não há marcação falsa de conclusão e a execução pode ser repetida com idempotência. |
| Contas, planos e clínicas, via [contas-e-acesso](./contas-e-acesso.md), [assinatura-da-plataforma](./assinatura-da-plataforma.md) e [clinica](./clinica.md) | Leitura da conta, busca de clínicas, mudança de plano e suspensão. | A consulta ou ação responsável falha com erro tratado, o painel mantém o estado anterior e nenhuma escrita parcial fica; a operação pode ser repetida. |
| Consulta pública de CRP (site externo, link aberto na tela Conta) | Apoio à conferência do registro profissional. | A indisponibilidade do site não derruba o painel nem altera a conta; a conferência fica pendente e pode ser repetida quando o site voltar. |

## 7. Riscos e como desfazer

| Risco | Como previne | Como desfazer ou conter |
| :--- | :--- | :--- |
| Exposição de conteúdo clínico ao suporte (sigilo e LGPD) | Papel sem permissão em tabela ou rota clínica, RLS negada por padrão, teste de payload sem campo clínico e revisão de consulta; painel só recebe metadado operacional. | Revogar o acesso imediatamente, encerrar sessões, conter o incidente, revisar a trilha e acionar o plano de resposta à ANPD e a avaliação jurídica se houver dado pessoal exposto. |
| Estorno ou cobrança duplicada (dinheiro) | Confirmação na ação de risco, chave de idempotência na porta de pagamento, estado do gateway conferido antes de confirmar e trilha com estado anterior e novo. | Estornar ou cancelar apenas pelo gateway com nova ação idempotente, registrar evento compensatório na trilha e conferir o extrato da conta; nenhum evento anterior é apagado. |
| Suspensão indevida de psicólogo (atendimento interrompido) | Campo `Motivo` obrigatório, painel de confirmação com ação de risco, papel e sessão curtos e trilha antes de suspender. | Reativar a conta por nova ação administrativa, revogar tokens antigos, avisar o titular e registrar a correção; os dados clínicos nunca foram apagados. |
| Ajuste de plano ou de créditos errado (dinheiro e continuidade) | Validação do valor, motivo obrigatório, porta do módulo dono e lançamento compensatório em vez de edição do saldo. | Fazer o ajuste inverso no livro de créditos ou trocar o plano de volta pelo módulo dono, com motivo e trilha; o lançamento original permanece para auditoria. |
| Reprocessamento em duplicidade ou consumo indevido de crédito | Job idempotente por falha, regra de crédito do dono, estado do item conferido e motivo de nova tentativa. | Cancelar o job duplicado pendente, estornar o crédito pelo livro do dono se a cobrança foi indevida e registrar a correção; a falha original continua visível. |
| Exclusão de dados antes do fim da guarda legal | Bloqueio legal aplicado por [consentimento-e-lgpd](./consentimento-e-lgpd.md), painel sem permissão de forçar exclusão e dupla confirmação na ação de risco. | Não é possível recuperar dado já expurgado; restaurar do backup anterior ao expurgo se ainda estiver na janela de retenção, registrar o incidente e revisar o bloqueio. |
| Uso indevido de conta interna | Segunda fator, sessão de 15 minutos, identidade individual por pessoa, menor privilégio e trilha imutável. | Revogar sessões e códigos de reserva, suspender a conta interna, revisar a trilha das ações e reemitir acesso; a [administracao-interna](./administracao-interna.md) não vê conteúdo clínico em nenhum momento. |
| Divergência entre painel e módulo dono | A administração interna opera por porta e evento; não escreve direto nas tabelas de contas, planos, créditos, mensagens ou consentimento. | Reconciliar pelo módulo dono, repetir a operação idempotente e registrar o evento compensatório; o estado do dono é a fonte de verdade. |
| Trilha administrativa adulterada | Registro imutável na [fundacao](./fundacao.md), sem UPDATE ou DELETE e leitura restrita. | Restaurar do backup se necessário, registrar o incidente e manter o novo evento corretivo; a trilha não é editada. |

## 8. Fatias de implementação

Legenda de trilha: **Mínima** é ajuste pequeno e reversível sem contrato novo; **Direta** é implementação linear de fluxo reversível; **Curta** é spec curta para fluxo com contrato novo moderado; **Completa** é proposta OpenSpec com cenários e revisão, usada em permissão, dinheiro, identidade, LGPD e integridade de dados. Este módulo é a Onda 10 e depende das fatias já entregues de [fundacao](./fundacao.md), [contas-e-acesso](./contas-e-acesso.md), [consentimento-e-lgpd](./consentimento-e-lgpd.md), [mensagens](./mensagens.md), [assinatura-da-plataforma](./assinatura-da-plataforma.md), [ia-e-creditos](./ia-e-creditos.md) e [clinica](./clinica.md). As rotas, o modelo de dados e a matriz de permissões por papel estão em [ARQUITETURA.md](../ARQUITETURA.md).

| Fatia | Escopo | Depende de | Trilha | Sai quando |
| :--- | :--- | :--- | :--- | :--- |
| A1 — Papel, RLS e casca do painel | Papel `administracao-interna`, RLS que nega leitura clínica e leitura do financeiro do consultório (cobranças entre psicólogo e paciente, pacotes de sessão, recibos com CPF de pacientes, livro-caixa e Receita Saúde), acesso exclusivo a cobranças da plataforma (assinaturas e pacotes de créditos de IA), guarda de rota, sessão curta herdada de contas e navegação do painel. | `contas-e-acesso` C1, C3, C4; `fundacao` F2, F3, F4, F5 | Completa | Teste de integração prova que só o papel interno acessa o painel, que qualquer outro papel recebe 403 e que nenhuma rota do painel devolve campo clínico nem dado do financeiro do consultório. |
| A2 — Busca de contas e detalhe | Tela `Contas` com busca por nome, CRP ou e-mail e tela `Conta` com dados cadastrais, plano, créditos e situação, lendo das portas de contas, clínica, assinatura e créditos. | A1; `clinica`; `assinatura-da-plataforma`; `ia-e-creditos` | Curta | Busca devolve psicólogos e clínicas com metadados corretos, detalhe abre a conta certa e o teste de payload recusa qualquer campo clínico. |
| A3 — Conferência de CRP | Ação `Confirmar CRP` na tela `Conta`, transição de situação, estado pendente na lista e registro na trilha. | A2 | Curta | CRP pendente vira conferido, lista reflete a mudança, clique duplicado não altera nada e a trilha registra ator e resultado. |
| A4 — Plano e créditos | Ações `Mudar` plano e `Ajustar` créditos por porta dos módulos donos, com validação de valor, motivo obrigatório, lançamento compensatório e trilha. | A2; `assinatura-da-plataforma`; `ia-e-creditos` | Completa | Mudança de plano e ajuste válidos chegam ao módulo dono com auditoria; valor inválido ou sem motivo é recusado sem alterar saldo nem plano. |
| A5 — Suspensão e reativação de conta | Painel `Suspender conta` com `Motivo` obrigatório, confirmação, revogação de sessões via `contas-e-acesso`, estado suspenso na lista e reativação auditada. | A2; `contas-e-acesso` C9 | Completa | Suspensão sem motivo é recusada; com motivo, a conta não inicia sessão nova, sessões são revogadas, dados clínicos ficam preservados e a trilha guarda estado anterior e novo. |
| A6 — Cobranças e estornos | Tela `Cobranças` com falhas e pedidos de estorno exclusivamente de cobranças da plataforma (assinaturas e pacotes de créditos de IA), ações `Tentar de novo`, `Enviar novo Pix` e `Estornar` pela porta de `assinatura-da-plataforma`/Asaas, com idempotência e tratamento de erro; o estorno de pacote de créditos também aciona [ia-e-creditos](./ia-e-creditos.md) para revogar ou estornar os créditos correspondentes no saldo da conta. | A1; `assinatura-da-plataforma`; `ia-e-creditos` | Completa | Cobrança falha pode ser tentada de novo e estorno executado sem duplicidade, inclusive revogando os créditos do pacote no saldo de `ia-e-creditos`; indisponibilidade do gateway ou do módulo de créditos mostra erro operacional e não confirma o estorno. |
| A7 — Falhas de transcrição e mensagens | Tela `Falhas` com motivo operacional e ações `Refazer` e `Avisar a conta` pelas portas de `ia-e-creditos` e `mensagens`, sem exibir conteúdo clínico. | A1; `ia-e-creditos`; `mensagens` | Curta | Falha listada com motivo, reprocessamento ou aviso enfileirado pelo dono, erro de integração visível e nova tentativa idempotente; payload sem áudio, transcrição ou texto clínico. |
| A8 — Pedidos de dados | Tela `Pedidos de dados` com tipo, solicitante, recebimento, prazo e estado; acompanhamento e conclusão somente pelo resultado de `consentimento-e-lgpd`, com bloqueio por guarda legal e tratamento de indisponibilidade. | A1; `consentimento-e-lgpd` | Completa | Pedido de exportação ou correção só conclui com retorno do módulo dono; exclusão com guarda legal fica bloqueada com motivo; erro do dono mantém o pedido aberto e visível. |
| A9 — Trilha das ações administrativas | Leitura da trilha imutável de ações administrativas com filtro por conta, ator e tipo, e exportação para conferência. | A1; `fundacao` F3 | Curta | Toda ação das fatias A3 a A8 gera evento imutável com ator, motivo e estados; edição ou exclusão do evento é rejeitada e a leitura é restrita ao papel autorizado. |

Os cenários desta página viram testes unitários, de integração ou de componente em cada fatia; a suíte E2E local segue a política de [fundacao](./fundacao.md) e não é executada nesta onda.

## 9. Decisões em aberto

- **Separação de papéis internos:** não está decidido se existe apenas o papel `administracao-interna` ou se suporte somente leitura e administrador que muda plano e suspende são papéis distintos. Recomendação: separar leitura de suporte das ações que mudam dinheiro, plano ou suspensão, mantendo a regra de nunca ver conteúdo clínico.
- **Reprocessamento de transcrição e crédito:** decidir se a nova tentativa de transcrição que falhou por culpa do provedor é cortesia ou debita crédito do psicólogo. Recomendação: nos casos de falha técnica do provedor, não debitar; nos casos de uso indevido ou áudio inválido, aplicar a regra do módulo dono e mostrar o custo antes de confirmar.
- **Política de estorno:** prazo, necessidade de aprovação de Lucas para valores altos e se existe estorno parcial não estão definidos em `docs/DECISOES.md`. Recomendação: estorno pelo gateway com idempotência, registro de motivo e aprovação explícita para exceções acima de um limite configurável.
- **Efeito da suspensão sobre pacientes:** decidir se suspender uma conta interrompe envios de mensagens e lembretes aos pacientes, mantém exportação e se o psicólogo pode baixar dados durante a suspensão. Recomendação: bloquear nova entrada e novos envios, preservar dados e permitir exportação pelo próprio titular conforme a LGPD.
- **Gatilho de "Avisar a conta" em falhas:** definir se o aviso sai por e-mail, notificação do app ou ambos e se o texto pode citar o tipo de falha sem conteúdo clínico. Recomendação: e-mail ou notificação operacional com o tipo de falha, sem qualquer dado do paciente.
- **Retenção de metadados de falhas e de pedidos de dados:** decidir por quanto tempo um item resolvido fica visível no painel e na trilha. Recomendação: manter a trilha por 5 anos (NGS2) e minimizar os demais metadados ao prazo legal de comprovação, sem conteúdo clínico.
- **Prazo e prorrogação de pedidos LGPD:** o prazo legal de 15 dias é referência; decidir se a administração interna pode registrar prorrogação e como o titular acompanha o estado. Recomendação: mostrar recebimento e prazo na tela, registrar qualquer extensão com motivo e notificar o titular pelo canal de `consentimento-e-lgpd`.
- **Limite de ajuste manual de créditos:** definir o valor máximo e a quantidade de ajustes permitidos sem aprovação superior. Recomendação: limite configurável, motivo obrigatório e trilha imutável para todo ajuste, com segunda aprovação acima do teto.
