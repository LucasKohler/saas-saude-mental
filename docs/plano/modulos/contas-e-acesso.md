# Contas e acesso

Slug: `contas-e-acesso` · Onda 2 · Ordem 2 · Depende de: `fundacao`.

## 1. Problema e quem usa

Sem identidade, segundo fator, sessão curta e papéis, não há como abrir o painel do psicólogo, o app do paciente, a operação da clínica ou a administração interna com segurança. Dados de saúde mental são sensíveis: uma sessão longa esquecida aberta em um aparelho compartilhado, um convite de paciente vazado ou um papel de recepção com acesso clínico exporiam o sigilo e violariam os controles técnicos NGS2 e a LGPD.

Quem usa:

- **Psicólogo** — cria conta com nome, CRP e abordagem, entra com senha e código de acesso, ativa o segundo fator na primeira entrada, vê seu histórico de acessos e convida a equipe quando tem clínica.
- **Paciente** — entra pelo convite sem senha, por link mágico ou biometria do celular, na casca `Convite` que este módulo mantém.
- **Profissional da clínica e recepção da clínica** — recebem papel e vínculo de acesso para operar a clínica sem herdar o cofre clínico do psicólogo.
- **Administração interna** — tem papel próprio para operar a plataforma sem conteúdo clínico, e pode conferir CRP de contas criadas.
- **Todos os módulos logados** — usam a sessão, os papéis e a guarda de rota daqui; [consentimento-e-lgpd](./consentimento-e-lgpd.md) registra seções na casca `Histórico de acessos` e [pacientes-e-vinculo](./pacientes-e-vinculo.md) registra os dados do convite na casca `Convite`.

Fronteiras: cadastro clínico do paciente, convite terapêutico e fila de espera ficam em [pacientes-e-vinculo](./pacientes-e-vinculo.md); consentimento granular e histórico de "quem viu meus dados" ficam em [consentimento-e-lgpd](./consentimento-e-lgpd.md); cobrança de plano e bloqueio por inadimplência ficam em [assinatura-da-plataforma](./assinatura-da-plataforma.md); a trilha de auditoria, os registros imutáveis e o isolamento por linha nascem em [fundacao](./fundacao.md).

## 2. Funcionalidades cobertas

Os nomes abaixo são os do painel de funcionalidades e seguem a rastreabilidade de `docs/plano/MODULOS.md`:

| # | Funcionalidade | Papel de `contas-e-acesso` | O que entrega |
| :--- | :--- | :--- | :--- |
| 1 | **Acesso em um toque** | responsável | Entrada do paciente pelo link do convite, sem senha, por link mágico e biometria do celular; PWA instalável na tela inicial e, depois, o mesmo código Expo nas lojas. O envio do convite é operado por [pacientes-e-vinculo](./pacientes-e-vinculo.md). |
| 67 | **Controles NGS2** | responsável | Login do psicólogo com dois fatores; ativação do código de acesso na primeira entrada; sessão que expira após 15 minutos sem uso; papéis; trilha de autenticação e sessão. Os registros imutáveis e os adendos ficam com [fundacao](./fundacao.md) e [prontuario](./prontuario.md), e a trilha de auditoria nasce na fundação. |
| 2 | **Consentimento granular e meus dados** | parceria com [consentimento-e-lgpd](./consentimento-e-lgpd.md) | Não é o responsável do painel: entrega a trilha de acesso que alimenta o histórico do psicólogo e a visão "quem viu meus dados" do paciente; o consentimento e a exportação ficam em `consentimento-e-lgpd`. |

## 3. Telas do protótipo cobertas

| Nome no INVENTARIO.md | Caminho real | Anotação |
| :--- | :--- | :--- |
| Entrar | `docs/prototipo/telas/psicologo-entrar.html` | Login do psicólogo. O estado de sessão expirada aparece embutido no próprio arquivo: o parágrafo `.session-notice` diz "Sua sessão terminou depois de 15 minutos sem uso." acima do título "Entrar". Não há arquivo separado para esse estado. |
| Código de acesso | `docs/prototipo/telas/psicologo-codigo.html` | Segunda etapa do login: seis dígitos do aplicativo autenticador, com o link "Usar um código de reserva". |
| Ativar código de acesso | `docs/prototipo/telas/psicologo-ativar-codigo.html` | Ativação do segundo fator na primeira entrada, com o QR para o aplicativo autenticador. |
| Criar conta | `docs/prototipo/telas/psicologo-criar-conta.html` | Cadastro do psicólogo com nome, CRP e abordagem. |
| Histórico de acessos | `docs/prototipo/telas/psicologo-acessos.html` | Casca de `contas-e-acesso`. No arquivo, a tela aparece como a aba "Histórico de acessos" dentro de "Conta" (título da página "Conta"), com filtro de paciente e período e a tabela de quem abriu, paciente, o que abriu e quando. As seções de compartilhamento e de quem viu o quê são plugues posteriores de [consentimento-e-lgpd](./consentimento-e-lgpd.md) e não existem no protótipo. |
| Convite | `docs/prototipo/telas/paciente-convite.html` | Casca de `contas-e-acesso` no app do paciente: o título traz o nome do psicólogo que convidou, com o botão "Entrar" e o link "Não conheço essa pessoa". Os dados do convite são plugados por [pacientes-e-vinculo](./pacientes-e-vinculo.md); o protótipo mostra só o estado inicial. |

Não há outro painel lateral ou arquivo de estado separado para este módulo no inventário. O painel lateral de convite de equipe pertence a [clinica](./clinica.md) (Onda 9); aqui fica apenas o contrato/API de convite de equipe e papéis, sem UI do painel de clínica na Onda 2. O estado de sessão expirada está em `docs/prototipo/telas/psicologo-entrar.html`; os avisos de ações pequenas do protótipo ficam em `docs/prototipo/telas/nav.js` e `docs/prototipo/telas/estado.js`, sem criar tela nova.

## 4. Cenários de aceite

Cada cenário vira teste automatizado de unidade, integração ou componente; o teste de integração usa banco e HTTP reais. A suíte E2E roda localmente de forma liberada e, no CI, só quando o Lucas autorizar aquele PR; não é executada nesta onda.

**Cenário 1 — Criação de conta do psicólogo**
- **WHEN** uma pessoa informa nome, CRP e abordagem válidos na tela "Criar conta".
- **THEN** a conta é criada com esses dados e o CRP fica registrado para conferência pela [administracao-interna](./administracao-interna.md), sem conceder papel de outro profissional nem acesso a cofre de terceiro.

**Cenário 2 — Ativação do segundo fator na primeira entrada**
- **WHEN** o psicólogo entra pela primeira vez com a senha correta e ainda não ativou o código de acesso.
- **THEN** a sessão não é liberada para as telas internas antes de ele ler o QR e confirmar um código válido do autenticador; ao confirmar, o segundo fator fica ativo e a sessão é emitida. Um código inválido ou expirado mantém a tela de ativação com mensagem de erro e não emite sessão.

**Cenário 3 — Código de reserva e limite de tentativas (limite/validação)**
- **WHEN** o psicólogo erra o código de seis dígitos além do limite de tentativas configurado para a sessão de login.
- **THEN** novas tentativas são bloqueadas temporariamente com mensagem clara e a tentativa negada é registrada na trilha de autenticação, sem revelar se a senha estava correta. **WHEN** ele usa um código de reserva válido, **THEN** o código de reserva é consumido uma única vez, o segundo fator é aceito e o uso fica registrado para emissão de novo código de reserva.

**Cenário 4 — Sessão expira após 15 minutos sem uso (limite/validação)**
- **WHEN** o psicólogo fica 15 minutos sem atividade na sessão e tenta abrir uma rota interna ou enviar um formulário.
- **THEN** a sessão é encerrada, a rota redireciona para "Entrar" com o aviso de expiração e a ação pendente não é executada. Ao entrar de novo, o conteúdo da tela anterior não reaparece sem nova requisição autorizada.

**Cenário 5 — Entrada do paciente por link mágico**
- **WHEN** o paciente abre um link de convite válido no celular.
- **THEN** ele entra sem senha, o link é consumido e não pode ser reutilizado para abrir uma segunda sessão; a sessão emitida é limitada ao papel de paciente e ao próprio vínculo. **WHEN** o link está expirado, já foi usado ou foi revogado, **THEN** o acesso é negado com mensagem sem dado clínico e nenhuma sessão é criada.

**Cenário 6 — Biometria indisponível ou cancelada (erro operacional/integração)**
- **WHEN** o paciente tenta entrar por biometria e o sensor falha, é cancelado ou não está disponível no aparelho.
- **THEN** o app não bloqueia a conta nem exibe erro técnico: oferece nova tentativa ou o link mágico como alternativa, e a credencial biométrica continua restrita ao aparelho, sem biometria bruta enviada ao servidor.

**Cenário 7 — Entrega do link mágico falha (erro operacional/integração)**
- **WHEN** o provedor de autenticação/e-mail nativo do Supabase Auth, ou o evento desacoplado via [fundacao](./fundacao.md) que solicita a entrega, está indisponível, ou o endereço de contato/e-mail do paciente é inválido ao gerar o convite.
- **THEN** a tela informa que o link não foi entregue, o token não é marcado como usado, não há confirmação falsa de envio e o psicólogo pode tentar de novo; o token gerado para a tentativa falha é revogado, nenhuma mensagem carrega conteúdo clínico e o fluxo não depende de módulo de Onda posterior.

**Cenário 8 — Papel sem permissão tenta rota ou mudança de papel (permissão negada)**
- **WHEN** um usuário com papel de recepção da clínica tenta abrir uma rota de conteúdo clínico, ou um usuário sem papel de administração interna tenta atribuir papel de administração interna a uma conta.
- **THEN** a API responde 403, nenhum dado clínico ou de outra conta é devolvido, o papel atual permanece inalterado e a tentativa negada é registrada na trilha de autenticação e na trilha de auditoria.

**Cenário 9 — Papel fora da lista canônica ou convite duplicado (limite/validação)**
- **WHEN** uma requisição de convite de equipe de clínica ou de alteração de vínculo envia um papel fora da lista canônica de convite de clínica (psicólogo, profissional da clínica, recepção da clínica, Responsável da clínica) ou tenta convidar alguém para o papel `administracao-interna`, que é exclusivo da equipe da plataforma e não é convidável por uma clínica.
- **THEN** a operação é recusada com erro de validação, nenhum vínculo é criado ou alterado e o usuário alvo continua sem acesso.
- **WHEN** uma requisição de convite de equipe de clínica envia um vínculo já revogado ou um convite duplicado para o mesmo papel e endereço.
- **THEN** a operação é recusada sem criar vínculo ativo duplicado e o acesso anterior permanece revogado.

**Cenário 10 — Histórico de acessos respeita o cofre e o slot (permissão negada)**
- **WHEN** o psicólogo abre `Histórico de acessos` e filtra por paciente ou período.
- **THEN** ele vê somente acessos do próprio cofre; nenhum acesso de paciente de outro psicólogo aparece. Enquanto [consentimento-e-lgpd](./consentimento-e-lgpd.md) não registrar suas seções no slot, a casca renderiza o estado padrão sem erro; quando registrar, as seções aparecem sem dependência reversa.

**Cenário 11 — Trilha de autenticação sem segredo e imutável (limite/validação)**
- **WHEN** ocorrem login, falha de segundo fator, expiração de sessão, entrada por link mágico, aceite de convite ou mudança de papel.
- **THEN** um evento de auditoria é gravado com ator, momento, ação, resultado e vínculo, sem senha, sem token, sem segredo TOTP e sem código de reserva; tentativa de alterar ou apagar esse evento é rejeitada pelo registro imutável.

**Cenário 12 — Conta suspensa não inicia sessão nova (permissão negada)**
- **WHEN** uma conta marcada como suspensa pela operação ou bloqueada por filtro de outro módulo tenta entrar ou renovar a sessão.
- **THEN** a entrada é negada com a mensagem de conta suspensa, sessões ativas são revogadas e nenhum cookie ou token novo é emitido; os dados clínicos permanecem guardados no módulo dono, sem exclusão.

## 5. Dados, acessos e retenção

**Dados que guarda:** identidade do psicólogo (nome, CRP, abordagem, e-mail), hash de senha e códigos de reserva, segredo do segundo fator, sessões e tokens de renovação, vínculos de papel por clínica, convites de equipe, tokens de link mágico do paciente (em hash), credencial de biometria vinculada ao aparelho, eventos de autenticação e sessão. Não guarda conteúdo clínico, prontuário, diário, transcrição ou dado de pagamento.

**Quem lê e quem escreve:**

- O próprio usuário lê e altera seus dados de conta e vê seu histórico de acessos; o paciente só vê o próprio vínculo e não tem senha.
- O psicólogo titular do cofre lê o histórico de acessos do seu cofre; a seção de compartilhamento e a visão "quem viu meus dados" são lidas pelas telas de [consentimento-e-lgpd](./consentimento-e-lgpd.md).
- A administração interna lê dados cadastrais, CRP, plano e situação da conta sem acesso ao conteúdo clínico, conforme [administracao-interna](./administracao-interna.md).
- A recepção e o profissional da clínica têm seus papéis definidos pelo vínculo; a recepção nunca recebe permissão de leitura clínica. O convite de equipe é registrado por [clinica](./clinica.md) com este módulo.
- Segredos de segundo fator, hash de senha, códigos de reserva e tokens nunca aparecem em tela, log, resposta de API ou trilha de auditoria; a verificação acontece no servidor.

**Retenção e normas:**

- Os dados de identidade ficam enquanto a conta existir e pelo prazo necessário às obrigações legais. A exclusão de conta solicitada pela LGPD é executada em conjunto com [consentimento-e-lgpd](./consentimento-e-lgpd.md) e [administracao-interna](./administracao-interna.md): a identidade pode ser eliminada ou anonimizada, mas prontuário formal (guarda de 20 anos) e registro documental privado ou cópias de documentos (guarda de 5 anos) permanecem sob bloqueio legal no módulo dono, sem exclusão antecipada.
- Trilha de autenticação e sessão: mantida por, no mínimo, 5 anos, conforme requisitos técnicos NGS2, em registro imutável na [fundacao](./fundacao.md).
- Tokens de link mágico e códigos de reserva são de uso único e curtos; ao expirar, usar, revogar convite ou suspender conta, são invalidados e não podem ser reaproveitados.
- LGPD: dados sensíveis tratados com minimização (a biometria fica no aparelho; o servidor guarda só a credencial pública/vinculada), finalidade, criptografia TLS em trânsito e AES-256 em repouso, armazenamento em São Paulo e trilha de acesso para transparência do titular. Incidentes seguem o plano de resposta com prazo legal de 3 dias úteis para comunicação à ANPD.
- CFP: o CRP compõe a identificação profissional e é conferido pela administração interna; o sigilo é reforçado por papéis e cofres, de modo que nenhum papel operacional ou de suporte acesse conteúdo clínico. Contas de paciente não têm senha e não permitem entrada por credencial de outro paciente.

## 6. Integrações externas e degradação

| Integração | Uso | Quando cai ou falha |
| :--- | :--- | :--- |
| Serviço de identidade do Supabase em São Paulo | Senhas, emissão e validação de sessão, segundo fator e troca de tokens. | Login, criação de conta e renovação falham com erro tratado e nenhuma sessão é emitida; sessão já emitida que não pode ser validada é redirecionada para "Entrar". Não há fallback para região fora de São Paulo. |
| Serviço de e-mail nativo do Supabase Auth (ou evento desacoplado via [fundacao](./fundacao.md)) | Entrega do link mágico do paciente e do convite de equipe. | O token não é marcado como entregue e é revogado; a tela mostra erro e permite nova tentativa. Nenhuma mensagem carrega conteúdo clínico; a falha de entrega não concede acesso. |
| Biometria do aparelho (API local do sistema) | Entrada do paciente no PWA ou app nativo. | Se o sensor falhar, for cancelado ou não existir, o app oferece o link mágico como alternativa; a conta não é bloqueada e nenhum dado biométrico bruto sai do aparelho. |
| Aplicativo autenticador do psicólogo (TOTP) | Código de seis dígitos da segunda etapa. | Se o relógio estiver dessincronizado ou o aparelho for perdido, o psicólogo usa um código de reserva; sem código válido, não há sessão. Cada código de reserva é de uso único. |
| Consulta pública de CRP (link aberto pela administração interna) | Conferência do registro profissional na tela Conta. | A indisponibilidade do site externo não derruba o login nem apaga o CRP cadastrado; a administração registra a pendência de conferência e repete a consulta quando o site voltar. |

## 7. Riscos e como desfazer

| Risco | Como previne | Como desfazer ou conter |
| :--- | :--- | :--- |
| Sequestro de conta ou burla do segundo fator | Verificação no servidor em toda rota, segundo fator obrigatório, sessão de 15 minutos, limite de tentativas e códigos de reserva de uso único. | Revogar todas as sessões e códigos de reserva da conta, rotacionar segredo do segundo fator, revisar a trilha de autenticação e reemitir acesso ao titular legítimo; registrar o incidente para a ANPD se houver dado pessoal exposto. |
| Link mágico encaminhado ou vazado | Token em hash, de uso único, vinculado ao convite e ao paciente, com expiração curta e invalidação ao usar ou revogar. | Revogar o token e as sessões criadas por ele, reemitir convite pelo psicólogo e verificar o histórico de acessos; o uso indevido fica na trilha. |
| Sessão esquecida aberta em aparelho compartilhado | Expiração após 15 minutos sem uso, opção de sair, revogação em troca de papel ou suspensão e aviso claro na tela de entrada. | Encerrar a sessão remotamente pela conta, revogar tokens e pedir nova autenticação; nenhuma ação pendente é repetida. |
| Escalada de papel ou recepção com acesso clínico | Lista canônica de papéis, RLS negada por padrão, guarda de rota e teste de permissão negada; mudança de papel exige papel autorizado e gera auditoria. | Remover o papel imediatamente, revogar sessões do usuário afetado e revisar a trilha de auditoria; a política anterior volta por migração. |
| Convite de equipe endereçado à pessoa errada ou vínculo residual | Convite expira, é de uso único e exige aceite; remoção de vínculo revoga o acesso na hora. | Revogar o convite ou remover o vínculo, invalidar sessões e registrar a ação; o histórico de acessos mostra o que foi aberto. |
| CRP incorreto ou não conferido | CRP obrigatório no cadastro, situação de conferência visível na administração interna e consulta pública como apoio. | Suspender a conta ou reabrir a conferência, corrigir o cadastro e registrar a decisão; a suspensão revoga sessões sem apagar dados clínicos. |
| Bloqueio indevido do paciente por perda do aparelho ou biometria | Alternativa de link mágico sempre disponível e reemissão pelo psicólogo; biometria nunca é o único fator. | Reemitir o link pelo fluxo de [pacientes-e-vinculo](./pacientes-e-vinculo.md), revogar o vínculo antigo do aparelho e registrar a ação. |
| Dados de autenticação em log ou resposta | Testes de resposta e de log recusam senha, token, segredo TOTP e código de reserva; somente hashes ficam no banco. | Rotacionar os segredos afetados, expurgar o log incorreto e revogar sessões; a trilha imutável registra o incidente. |
| Perda de acesso do psicólogo ao próprio autenticador | Códigos de reserva de uso único e fluxo de recuperação de conta; suporte interno não vê segredo. | Usar código de reserva ou redefinir segundo fator após confirmação de identidade, revogando sessões antigas; a recuperação fica auditada. |

## 8. Fatias de implementação

Legenda de trilha: **Mínima** é ajuste pequeno e reversível sem contrato novo; **Direta** é implementação linear de fluxo reversível; **Curta** é spec curta para fluxo com contrato novo moderado; **Completa** é proposta OpenSpec com cenários e revisão, usada em identidade, permissão, dinheiro e integridade de dados. Todas as fatias dependem das fatias F1 a F5 de [fundacao](./fundacao.md) já disponíveis; nenhuma depende de outro módulo da mesma onda. O desenho de rotas, o modelo de dados e a matriz de permissões por papel estão em [ARQUITETURA.md](../ARQUITETURA.md).

| Fatia | Escopo | Depende de | Trilha | Sai quando |
| :--- | :--- | :--- | :--- | :--- |
| C1 — Identidade, papéis e RLS | Modelo de conta do psicólogo, vínculos de clínica, papéis canônicos, estado de CRP e de conta suspensa, políticas de RLS e guarda de rota. | F2, F3 de `fundacao` | Completa | Testes de integração provam papel canônico, isolamento por cofre, recusa de recepção em rota clínica e evento de auditoria em cada mudança de papel. |
| C2 — Criar conta do psicólogo | Tela `Criar conta` com nome, CRP e abordagem, validação de campos e entrega do CRP à fila de conferência da administração interna. | C1 | Curta | Conta criada com os dados válidos, CRP pendente visível para a administração; campo inválido é recusado com mensagem e nada é gravado. |
| C3 — Senha, segundo fator e códigos de reserva | Login do psicólogo com senha, tela `Ativar código de acesso` com QR, tela `Código de acesso` com seis dígitos, códigos de reserva de uso único e limite de tentativas. | C1, C2 | Completa | Testes de integração cobrem ativação na primeira entrada, código válido e inválido, consumo de código de reserva e bloqueio temporário após o limite. |
| C4 — Sessão curta e revogação | Sessão que expira após 15 minutos sem uso, renovação quando aplicável, logout, aviso na tela `Entrar` e revogação por suspensão ou mudança de papel. | C3 | Completa | Teste com relógio controlado prova expiração em 15 minutos sem uso, redirecionamento com aviso e revogação imediata de sessões ao suspender a conta. |
| C5 — Entrada do paciente por link mágico e biometria | Geração de token de link mágico de uso único, entrada sem senha, credencial biométrica local com alternativa de link e recusa de link expirado, usado ou revogado. | C1, C3 | Completa | Paciente entra por link válido e não reutiliza o mesmo link; biometria falha sem bloquear; link inválido é negado sem dado clínico. |
| C6 — Casca `Convite` e slot | Tela `Convite` do paciente como casca de `contas-e-acesso`, com o estado inicial e o slot para os dados do convite de `pacientes-e-vinculo`. | C5, F5 de `fundacao` | Direta | Casca renderiza estado padrão sem plugue, aceita o plugue de dados sem dependência reversa e teste de componente cobre "Entrar" e "Não conheço essa pessoa". |
| C7 — Casca `Histórico de acessos` e trilha de autenticação | Tela do psicólogo como casca de `contas-e-acesso`, filtros por paciente e período, leitura da trilha de autenticação e slot para as seções de `consentimento-e-lgpd`. | C1, C3, C4, F5 de `fundacao` | Curta | Psicólogo vê só acessos do próprio cofre, filtros funcionam, seções de consentimento entram por slot e a trilha não expõe segredos. |
| C8 — Contrato e API de convite de equipe e vínculo de acesso | Contrato/API de convite de equipe e papéis (sem UI do painel de clínica, que pertence a `clinica` na Onda 9), com envio de convite, aceite, vínculo por papel, remoção e revogação de acesso. | C1, C3, C7 | Curta | Convite de equipe emitido e aceito cria vínculo com papel canônico; remoção revoga o acesso e sessões na hora; papel inválido é recusado; nenhuma UI de painel de clínica é construída aqui. |
| C9 — Bloqueio por suspensão e contrato com outros módulos | Estado de conta suspensa recebido da operação e do filtro de inadimplência, revogação de sessões e contrato de consulta de sessão/papel para os demais módulos. | C1, C4 | Curta | Conta suspensa não inicia nem renova sessão; contrato de sessão e papel é consumido pelos módulos sem importar tabela interna. |

Os cenários desta página viram testes unitários, de integração ou de componente em cada fatia; a suíte E2E local segue a política de [fundacao](./fundacao.md) e não é executada nesta onda.

## 9. Decisões em aberto

- **Recuperação de senha e de segundo fator:** o protótipo tem "Esqueci a senha" e "Usar um código de reserva", mas não define o fluxo completo de recuperação. Recomendação: código de reserva de uso único mais redefinição por e-mail com confirmação de identidade, sem suporte interno lendo segredo.
- **Validade do link mágico do paciente:** não há prazo definido em `docs/DECISOES.md`. Recomendação: token de uso único com expiração curta e reemissão pelo psicólogo; o valor exato precisa ser decidido antes da fatia C5.
- **Limite de tentativas e bloqueio:** o número de erros de senha e de código de seis dígitos e a duração do bloqueio temporário não estão fechados. Recomendação: limite progressivo com aviso ao titular e bloqueio temporário, sem bloqueio permanente automático.
- **Biometria no PWA e no app nativo:** definir se a entrada biométrica usa WebAuthn no PWA e a API nativa equivalente no app, e como a credencial é revogada na troca de aparelho. Recomendação: credencial vinculada ao aparelho, revogável pelo psicólogo ou pelo paciente, com link mágico sempre como alternativa.
- **Múltiplos papéis na mesma conta:** decidir se uma pessoa pode acumular papéis (por exemplo, profissional da clínica e administração interna) ou se cada vínculo tem um único papel. Recomendação: um papel por vínculo de clínica e nenhum vínculo operacional com acesso clínico.
- **CRP pendente:** decidir se o psicólogo com CRP ainda não conferido pode convidar pacientes e usar o plano grátis, ou se a conta fica limitada até a conferência. Recomendação: permitir configurar a conta, mas manter a pendência visível e bloquear apenas o que a operação decidir, sem exclusão automática.
- **Duração máxima absoluta da sessão:** a regra de 15 minutos sem uso é certa; falta decidir se existe teto absoluto além da inatividade. Recomendação: expiração por inatividade de 15 minutos como regra principal, com teto absoluto definido pela política de segurança.
- **Retenção de dados de conta após exclusão:** falta fechar quanto tempo a identidade fica anonimizada ou guardada para prova de exclusão, mantendo intocado o bloqueio legal do prontuário (20 anos) e do registro documental (5 anos). Recomendação: anonimizar a identidade após o pedido e manter apenas o mínimo legal e a trilha de auditoria por 5 anos.
