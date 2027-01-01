# `site-publico` — Site público

**Onda 6, ordem 10.** Depende de: [`fundacao`](./fundacao.md), [`contas-e-acesso`](./contas-e-acesso.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`assinatura-da-plataforma`](./assinatura-da-plataforma.md). Base técnica comum em [ARQUITETURA.md](../ARQUITETURA.md). Mapa e fronteiras em [MODULOS.md](../MODULOS.md). Pode andar em paralelo com [`ficha-contrato-e-documentos`](./ficha-contrato-e-documentos.md), [`crise-e-seguranca`](./crise-e-seguranca.md) e [`ia-e-creditos`](./ia-e-creditos.md) na Onda 6.

## 1. Problema e quem usa

Quem chega de fora precisa entender o produto, comparar planos e créditos, saber onde ficam os dados e o que a IA recebe e não faz, ler os termos e a política de privacidade e criar a conta, tudo sem login. Na prática, isso está espalhado em páginas de vendas e textos genéricos, que prometem "100% no Brasil" e escondem o que a IA faz. O site público é a vitrine e o contrato de transparência do produto: explica onde ficam banco, arquivos, LLM e embeddings em São Paulo e que a transcrição é externa com consentimento, sem prometer processamento 100% no Brasil.

O site segue o design system verde e azul definido em [`fundacao`](./fundacao.md), sem redesenho de telas. O símbolo de duas folhas é provisório e o nome do produto ainda está em aberto; nenhum nome inventado entra em título, texto, metadado ou documento legal. Termos de uso e Política de privacidade são **rascunhos que dependem de revisão de um advogado**, e esse estado aparece registrado na seção 9.

Quem usa:

- **Visitante** (psicólogo ou clínica, sem login): lê `Início`, `Preços`, `Segurança e privacidade`, `Termos de uso` e `Política de privacidade`, entende o produto e vai para `Criar conta` ou `Entrar`.
- **Consumidores internos**: [`contas-e-acesso`](./contas-e-acesso.md) recebe os CTAs de criar conta e entrar; [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) fornece o catálogo de planos, limites e preços; [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) fornece os textos legais, os prazos de guarda e a versão aceita; [`crise-e-seguranca`](./crise-e-seguranca.md) fornece o texto de emergências dos termos; [`ia-e-creditos`](./ia-e-creditos.md) fornece a descrição da IA, a pseudonimização e os pacotes de créditos; [`fundacao`](./fundacao.md) fornece o design system, a RLS, a trilha de auditoria e a observabilidade.

Fronteira: o cadastro de conta é de [`contas-e-acesso`](./contas-e-acesso.md); o catálogo de planos, preços e limites é de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); os textos legais, os prazos de guarda e a versão aceita são de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o texto de emergência e o aviso de que o app não é serviço de emergência são de [`crise-e-seguranca`](./crise-e-seguranca.md); a descrição da IA e dos créditos é de [`ia-e-creditos`](./ia-e-creditos.md); o visual é o de [`fundacao`](./fundacao.md), sem redesenho. A página pública de agendamento do paciente é de [`agenda-e-sessao`](./agenda-e-sessao.md), não deste módulo. O site não guarda dado clínico, não cria conta e não faz validação jurídica final nem escolhe o nome do produto.

## 2. Funcionalidades cobertas

As 5 páginas públicas são artefatos de inventário liderados por este módulo (seção 3); **nenhuma funcionalidade numerada do painel tem `site-publico` como responsável**. Este módulo participa como parceiro de publicação e de exibição das funcionalidades abaixo, com os nomes exatos de `docs/funcionalidades/painel.html` e a rastreabilidade de [MODULOS.md](../MODULOS.md):

| # | Funcionalidade no painel | Papel deste módulo |
| :--- | :--- | :--- |
| 64 | Dados no Brasil e criptografados | Parceiro de publicação: o dono é [`fundacao`](./fundacao.md); a página `Segurança e privacidade` descreve onde ficam banco, arquivos, LLM e embeddings em São Paulo e que a transcrição é externa com consentimento, sem prometer processamento 100% no Brasil |
| 65 | IA com pseudonimização e citações | Parceiro de publicação: o dono é [`ia-e-creditos`](./ia-e-creditos.md); a página `Segurança e privacidade` explica o que a IA recebe e o que ela não faz, e os termos detalham o uso da IA com revisão e assinatura do profissional |
| 54 | Plano de topo | Parceiro de exibição: o dono do catálogo é [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); `Preços` compara planos e créditos lidos do catálogo, sem fixar preço nem esconder o que cada plano inclui |
| 52 | Sair quando quiser, levando tudo | Parceiro de publicação: o dono é [`assinatura-da-plataforma`](./assinatura-da-plataforma.md); `Segurança e privacidade` e `Termos de uso` explicam exportar tudo, cancelar sem falar com ninguém e manter acesso para leitura pelo prazo legal |
| 20 | Alertas de crise sem plantão | Parceiro de publicação: o dono é [`crise-e-seguranca`](./crise-e-seguranca.md); `Termos de uso` deixa claro que o sistema não é serviço de emergência, que o aviso chega ao profissional no horário que ele escolheu e que, em risco, liga-se para o CVV 188 ou o SAMU 192 |

**Fronteiras (não é deste módulo):**

- Cadastro, login, segundo fator e sessão ficam em [`contas-e-acesso`](./contas-e-acesso.md).
- Catálogo de planos, limites, preços e créditos ficam em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md); o site só exibe o que o catálogo fornece.
- O texto legal final, os prazos de guarda e o encarregado de dados (DPO) ficam em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); o site publica a versão vigente e o aviso de rascunho.
- O agendamento público do paciente fica em [`agenda-e-sessao`](./agenda-e-sessao.md).
- O símbolo provisório, o nome do produto, a tipografia e os componentes visuais vêm de [`fundacao`](./fundacao.md); não há redesenho nem cor fora do design system.
- Não há validação jurídica final, escolha unilateral do nome do produto, formulário de dado clínico, área logada nem rota para prontuário, diário, escalas, relatório ou administração interna.

## 3. Telas do protótipo cobertas

Os nomes seguem `docs/prototipo/INVENTARIO.md`; todos os caminhos abaixo existem em `docs/prototipo/telas/`.

| Tela do inventário | Arquivo real | O que cobre neste módulo |
| :--- | :--- | :--- |
| Início | `docs/prototipo/telas/site-inicio.html` | Página inicial pública: cabeçalho com `Início`, `Preços`, `Segurança`, `Entrar` e `Criar conta`, texto principal com a promessa de saber o que aconteceu entre uma sessão e outra, os três pilares (o paciente registra, você lê antes da sessão, você assina a evolução) e a chamada `Criar conta grátis` / `Criar conta`; rodapé com `Termos`, `Privacidade` e `Contato`, este último ainda sem destino no protótipo |
| Preços | `docs/prototipo/telas/site-precos.html` | Tabela comparativa de planos com os nomes do protótipo (`Grátis`, `Completo` e `Clínica`), linhas de pacientes, diário/tarefas/escalas, agenda/Pix/Receita Saúde, recepção/equipe e créditos de transcrição; bloco `Créditos para transcrever sessões` com pacotes de 20, 50 e 100 créditos. Os valores, limites e nomes são lidos do catálogo de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md), não fixados no texto do site; o preço do plano Clínica e a validade dos créditos estão em aberto |
| Segurança e privacidade | `docs/prototipo/telas/site-seguranca.html` | Seções `Onde ficam os dados`, `O que a IA recebe`, `O que a IA não faz`, `Quem vê o quê`, `O que o paciente controla` e `Se você sair`: banco e registros em São Paulo; transcrição nos Estados Unidos com consentimento; IA que não dá diagnóstico, não conversa com o paciente e não assina nada; recepção sem prontuário; equipe interna sem conteúdo clínico; paciente controla o compartilhamento, vê quem acessou e baixa dados; exportação e leitura pelo prazo legal. O texto do protótipo diz que o áudio é apagado quando a evolução é assinada, diferente do "apagado depois de transcrever" de [`ia-e-creditos`](./ia-e-creditos.md); ver seção 9 |
| Termos de uso | `docs/prototipo/telas/site-termos.html` | Página com o aviso `Rascunho, falta a revisão de um advogado.` e as seções `Quem pode usar`, `Sua conta`, `Pagamento e créditos`, `Dados dos pacientes`, `Uso da IA`, `Emergências` (o sistema não é serviço de emergência; CVV 188 e SAMU 192) e `Cancelamento`. O texto é rascunho dependente de advogado e da decisão do nome do produto |
| Política de privacidade | `docs/prototipo/telas/site-privacidade.html` | Página com o aviso `Rascunho, falta a revisão de um advogado.` e as seções `O que guardamos`, `Para que usamos`, `Quem recebe`, `Por quanto tempo` (prontuário por 20 anos; anotações privadas e documentos emitidos por 5 anos; áudio apagado), `Seus direitos`, `Segurança` e `Fale com a gente` (com o endereço de exemplo `privacidade@exemplo.com`, pendente do encarregado de dados definido em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md)) |
| Criar conta | `docs/prototipo/telas/psicologo-criar-conta.html` | Destino do CTA `Criar conta` / `Criar conta grátis`; tela de [`contas-e-acesso`](./contas-e-acesso.md), não deste módulo |
| Entrar | `docs/prototipo/telas/psicologo-entrar.html` | Destino do link `Entrar` no cabeçalho; tela de [`contas-e-acesso`](./contas-e-acesso.md), não deste módulo |

O inventário não atribui painel lateral nem estado próprio ao site público; os estados de carregando e de erro das páginas públicas reutilizam o padrão visual de [`fundacao`](./fundacao.md).

## 4. Cenários de aceite

Cada cenário vira um teste automatizado de unidade, integração ou componente, com banco e HTTP reais; mock só para serviço externo, relógio ou falha difícil de provocar, sempre com o motivo em uma linha no próprio teste.

### Conteúdo público e navegação sem login

- **WHEN** o visitante abre `Início` sem login, **THEN** vê a explicação do produto, os pilares e o CTA `Criar conta`, navega para `Preços`, `Segurança` e privacidade, `Termos de uso` e `Política de privacidade` sem autenticação e nenhum dado de paciente é exibido.
- **WHEN** o visitante abre `Preços`, **THEN** vê os planos, limites e pacotes de créditos lidos do catálogo vigente de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md), sem valor fixo no texto do site.
- **WHEN** o visitante abre `Segurança e privacidade`, **THEN** vê onde ficam banco, arquivos, LLM e embeddings (São Paulo), que a transcrição é externa com consentimento, o que a IA recebe e o que ela não faz, quem vê o quê e o que o paciente controla; a página nunca afirma "100% processado no Brasil".
- **WHEN** o visitante clica em `Criar conta` ou `Entrar`, **THEN** é levado ao fluxo de [`contas-e-acesso`](./contas-e-acesso.md); o site não cria conta nem guarda dado de cadastro.
- **WHEN** o visitante abre `Termos de uso` ou `Política de privacidade` antes da revisão de advogado, **THEN** vê o aviso de rascunho pendente de advogado e a versão em rascunho fica registrada como tal.

### Rascunhos jurídicos, nome do produto e textos proibidos

- **WHEN** o nome do produto ainda não foi decidido pelo Lucas, **THEN** nenhuma página, título, metadado ou texto legal exibe nome inventado; aparece só o símbolo provisório de duas folhas e os textos usam "o produto" ou "o sistema", prontos para receber o nome por configuração.
- **WHEN** alguém tenta publicar `Termos de uso` ou `Política de privacidade` como versão final sem o registro de revisão de advogado, **THEN** a publicação é bloqueada e o aviso de rascunho pendente de advogado permanece; só a versão aprovada pelo advogado, com registro de quem aprovou e do momento, pode remover o aviso.
- **WHEN** um texto legal ou de segurança muda, **THEN** uma nova versão é registrada com autor, momento e estado (rascunho ou aprovada), a versão anterior continua consultável e o vínculo da versão aceita pelo paciente segue [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- **WHEN** o endereço de contato do encarregado de dados ainda é o exemplo `privacidade@exemplo.com`, **THEN** a página não é publicada como versão final e permanece marcada como pendente, até [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) definir o canal oficial do titular.
- **WHEN** uma página tenta publicar afirmação de "100% no Brasil", diagnóstico, terapia feita por IA ou promessa de resultado clínico, **THEN** a verificação de conteúdo bloqueia a publicação e o texto é recusado; a redação segue as decisões do produto e [ARQUITETURA.md](../ARQUITETURA.md).

### Erro de integração e de sincronização

- **WHEN** o catálogo de planos de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) ou o catálogo de créditos de [`ia-e-creditos`](./ia-e-creditos.md) está indisponível, **THEN** `Preços` mostra um estado tratado de indisponibilidade e não inventa preço, limite ou pacote; as demais páginas continuam acessíveis e a próxima requisição tenta de novo.
- **WHEN** [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) (textos legais, prazos e versão aprovada) ou [`crise-e-seguranca`](./crise-e-seguranca.md) (texto de emergências) está indisponível no momento da publicação, **THEN** a publicação das páginas legais é bloqueada, a versão anterior aprovada continua no ar e nunca sai uma versão sem aviso de emergência, sem prazos de guarda ou sem o aviso de rascunho.
- **WHEN** o serviço de [`contas-e-acesso`](./contas-e-acesso.md) está indisponível, **THEN** o CTA de criar conta ou entrar mostra o estado tratado daquele fluxo e as páginas públicas continuam legíveis.
- **WHEN** uma fonte externa de tipografia ou um recurso de observabilidade falha, **THEN** a página continua legível com a fonte e o estilo de reserva do design system, sem tela em branco, sem bloquear a leitura e sem registrar dado clínico em log.
- **WHEN** uma rota interna ou api de dado clínico falha a partir do domínio público, **THEN** a resposta é um erro genérico sem detalhe interno e nenhum dado de paciente ou de conta é exibido.

### Limite, validação e acessibilidade

- **WHEN** o visitante pede um plano ou pacote que não existe no catálogo vigente, **THEN** `Preços` mostra apenas as opções válidas do catálogo, sem inventar nome, preço ou limite, e registra o estado de ausência.
- **WHEN** as páginas são renderizadas nas larguras de referência (360px e 390px no celular e 1280px na web), **THEN** a ação principal fica visível na abertura, o contraste de texto é de pelo menos 4,5:1, o contorno de controle é de pelo menos 3:1, o foco é visível e o layout segue o design system de [`fundacao`](./fundacao.md), sem redesenho.
- **WHEN** o site é aberto em busca ou leitura assistida, **THEN** títulos, descrições e idioma estão corretos, as imagens têm texto alternativo e nenhum dado de paciente aparece em metadado, captura ou página pública.
- **WHEN** uma requisição pública traz parâmetro de plano, crédito ou página inválido, **THEN** a resposta é de validação ou de página não encontrada, sem executar consulta ampla nem expor catálogo interno além do publicado.
- **WHEN** um formulário ou campo de contato for adicionado ao site no futuro, **THEN** ele não coleta dado clínico e segue o canal oficial definido em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md); atualmente o site não tem formulário de dado clínico.

### Permissão negada

- **WHEN** um visitante anônimo tenta abrir por URL direta uma área logada (painel do psicólogo, clínica, administração interna, aplicativo do paciente, prontuário, relatório ao psiquiatra), **THEN** o acesso é negado ou redirecionado para a entrada, sem revelar dado nem a existência do paciente, e só as rotas públicas respondem.
- **WHEN** uma chamada anônima tenta ler ou alterar dado de conta, paciente, prontuário, diário, escala ou relatório pelas rotas do site, **THEN** a RLS e a autenticação negam, sem serviço com papel de administrador no cliente e sem conteúdo clínico na resposta.
- **WHEN** um usuário logado tenta editar preço, texto legal ou conteúdo público sem permissão de publicação, **THEN** a escrita é negada e a tentativa fica na trilha de auditoria de [`fundacao`](./fundacao.md); o público só lê o conteúdo publicado.
- **WHEN** um usuário tenta publicar `Termos de uso` ou `Política de privacidade` sem o registro de aprovação de advogado ou com contato de exemplo, **THEN** a publicação é negada pelo portão de publicação, mesmo com sessão válida.
- **WHEN** um rastreador de busca tenta indexar rota interna, área logada ou link de relatório, **THEN** a rota não é indexável e exige autenticação ou link com senha e prazo; o site público só expõe as 5 páginas públicas.

## 5. Dados, acessos e retenção

### Dados guardados

- **Conteúdo público**: as 5 páginas públicas (`Início`, `Preços`, `Segurança e privacidade`, `Termos de uso` e `Política de privacidade`) e seus textos.
- **Versões dos textos legais**: Termos de uso e Política de privacidade com número de versão, estado (rascunho ou aprovada), autor, momento, registro de revisão de advogado e versão anterior consultável; o vínculo com a versão aceita pelo paciente fica em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- **Metadados de publicação**: data e hora no sentido de momento de publicação e retirada, idioma, título, descrição e texto alternativo; **sem dado clínico e sem nome inventado de produto**.
- **Configuração de marca**: símbolo provisório de duas folhas e campo de nome do produto vazio ou "o produto" até a decisão do Lucas; a troca é de configuração e asset, sem redesenho.
- **Nenhum dado de paciente**: o site não guarda cadastro, prontuário, diário, escalas, sono, pagamento nem dado de saúde; o cadastro é de [`contas-e-acesso`](./contas-e-acesso.md) e o catálogo é lido de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md).
- **Observabilidade sem conteúdo clínico**: logs e métricas com identificadores pseudonimizados, sem dado de paciente, seguindo [`fundacao`](./fundacao.md).

### Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Visitante sem login | Nada; só navega e segue para criar conta ou entrar | As 5 páginas públicas |
| Paciente | Nada neste módulo | As 5 páginas públicas; o próprio dado fica no aplicativo e nos módulos donos |
| Psicólogo e profissional da clínica | Nada neste módulo | As 5 páginas públicas; o cadastro e o painel ficam em [`contas-e-acesso`](./contas-e-acesso.md) e nos módulos donos |
| Responsável da clínica, recepção, administração interna e psiquiatra (futuro) | Nada neste módulo | As 5 páginas públicas; nenhuma rota pública dá acesso a dado clínico, de conta ou de clínica |
| Quem publica conteúdo, com permissão registrada | Publica versão de página ou texto legal dentro do portão de revisão de advogado e do catálogo dos módulos donos | Conteúdo e versões publicadas |
| [`contas-e-acesso`](./contas-e-acesso.md) | Não escreve aqui; recebe os CTAs | Fornece o destino de `Criar conta` e `Entrar` |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md) | Fornecem catálogo, preços, limites, pacotes e texto da IA | Não leem conteúdo do site; são lidos por `Preços` e `Segurança e privacidade` |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Fornece textos legais, prazos, retenção, versão aprovada e contato do encarregado | Recebe o vínculo da versão aceita pelo paciente |
| [`crise-e-seguranca`](./crise-e-seguranca.md) | Fornece o texto de emergências e o aviso de que o app não é serviço de emergência | Não lê conteúdo do site |
| [`fundacao`](./fundacao.md) | Fornece design system, RLS, trilha de auditoria, SEO e observabilidade | Garante que nenhuma rota pública use papel de serviço no cliente |

Regra de permissão: **negado por padrão** para qualquer dado de paciente, conta ou clínica a partir do domínio público; só as 5 páginas públicas e seus assets são acessíveis sem login. A trilha de auditoria de [`fundacao`](./fundacao.md) registra publicação, retirada e tentativa de escrita negada.

### LGPD, CFP e retenção

- O site **não guarda dado pessoal sensível de saúde**; a Política de privacidade descreve o que os outros módulos guardam, por quê, quem recebe e por quanto tempo, com os prazos de guarda sob responsabilidade de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) e [`prontuario`](./prontuario.md): prontuário formal por 20 anos; registro documental privado e cópias de documentos por 5 anos.
- A página `Segurança e privacidade` e a Política de privacidade dizem onde ficam banco, arquivos, LLM e embeddings (São Paulo) e que a transcrição é externa com consentimento, **sem prometer processamento 100% no Brasil** e sem afirmar que a IA diagnostica, conversa com o paciente ou assina.
- Os textos de Termos de uso e Política de privacidade são **rascunhos pendentes de revisão de advogado**; o aviso de rascunho fica visível até a versão aprovada ser registrada, e a versão aceita pelo paciente é vinculada em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- O nome do produto e o símbolo definitivo estão pendentes de decisão do Lucas; o site usa o símbolo provisório de duas folhas e não fixa nome em texto, metadado ou documento legal.
- O endereço de contato do titular ainda é exemplo do protótipo; o canal oficial e o encarregado de dados (DPO) dependem de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- O site não usa página pública para prometer resultado clínico, diagnóstico ou terapia por IA; o texto de emergências de [`crise-e-seguranca`](./crise-e-seguranca.md) deixa claro que o app não é serviço de emergência.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando falha ou cai |
| :--- | :--- | :--- |
| [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) | Catálogo de planos, limites e preços exibido em `Preços` | `Preços` mostra estado tratado de indisponibilidade, não inventa preço nem limite e as outras páginas continuam no ar; a próxima requisição tenta de novo |
| [`ia-e-creditos`](./ia-e-creditos.md) | Pacotes, validade e descrição da IA com pseudonimização e citações em `Preços` e `Segurança e privacidade` | O bloco de créditos mostra estado tratado e não inventa pacote; a página de segurança usa o texto aprovado e não publica promessa fora do contrato |
| [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Textos legais, prazos de guarda, retenção, versão aprovada e contato do encarregado | Publicação bloqueada e versão anterior aprovada mantida no ar; o aviso de rascunho nunca é removido sem versão aprovada, e prazos não são escritos por conta do site |
| [`crise-e-seguranca`](./crise-e-seguranca.md) | Texto de emergências dos termos, com CVV 188 e SAMU 192 e o aviso de que o app não é serviço de emergência | Publicação dos termos bloqueada se o texto de emergências faltar; o aplicativo continua com o botão fixo e o plano offline, e o site não publica termos sem essa seção |
| [`contas-e-acesso`](./contas-e-acesso.md) | Destino dos CTAs `Criar conta` e `Entrar` | O CTA leva ao estado tratado de indisponibilidade do fluxo; as páginas públicas continuam legíveis |
| [`fundacao`](./fundacao.md) (design system, RLS, trilha de auditoria, observabilidade e metadados) | Layout, tokens, tipografia, acessibilidade, isolamento, logs e SEO | Falha de observabilidade não bloqueia a leitura e não registra dado clínico; falha de renderização mostra erro público genérico, sem detalhe interno e sem dado de paciente |
| Fontes externas de tipografia, como no protótipo | Renderizar Schibsted Grotesk e Literata | Cai para a fonte de reserva do sistema e a página continua legível, sem bloquear a ação principal |
| Nenhuma integração direta com IA, pagamento, WhatsApp ou serviço de saúde | O site só exibe conteúdo e lê catálogos e textos aprovados | Não há chamada direta a LLM, Asaas, WhatsApp ou Open Wearables neste módulo; qualquer falha desses serviços chega pelos módulos donos e vira estado tratado |

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Publicar Termos de uso ou Política de privacidade sem revisão de advogado | Norma e jurídico | Aviso de rascunho visível, estado da versão como rascunho, portão de publicação que exige registro de aprovação do advogado, testes de publicação negada | Reverter a versão publicada para a anterior, restaurar o aviso de rascunho e registrar a retirada na trilha |
| Prometer "100% no Brasil", diagnóstico ou terapia por IA | Norma e produto | Verificação de conteúdo na publicação, texto alinhado às decisões do produto e a [ARQUITETURA.md](../ARQUITETURA.md), teste que recusa a afirmação proibida | Reverter a página para a versão anterior aprovada e corrigir a redação; registrar a nova versão |
| Inventar nome do produto ou fixar o símbolo provisório como definitivo | Produto e marca | Nome do produto em aberto na seção 9, símbolo provisório em configuração e asset, nenhum nome em título, texto ou metadado; teste de ausência de nome inventado | Trocar nome e símbolo por configuração e asset quando o Lucas decidir, sem redesenhar tela e sem alterar a lógica de domínio |
| Preço, limite ou pacote desatualizado em `Preços` | Dinheiro e contrato | `Preços` lê o catálogo de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md), sem valor fixo no site; estado tratado quando o catálogo cai | Republicar a página com o catálogo vigente ou reverter para a versão anterior aprovada; corrigir a origem em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) |
| Dado clínico ou de conta exposto em rota pública | Sigilo e LGPD | Só 5 rotas públicas; RLS negando por padrão; sem papel de serviço no cliente; teste de acesso anônimo a área logada, prontuário, diário, escala, relatório e administração interna | Revogar a rota, auditar a trilha e corrigir a política por migração aditiva; nenhum dado é apagado por rollback |
| Visual fora do design system verde/azul ou redesenho de tela | Produto e visual | Tokens e componentes de [`fundacao`](./fundacao.md), gate visual de [ARQUITETURA.md](../ARQUITETURA.md), captura nas larguras de referência sem redesenhar | Reverter a página por `git revert` e corrigir o token ou o componente em [`fundacao`](./fundacao.md) |
| Texto de retenção ou de áudio divergente do módulo dono | Norma e confiança | Prazos e retenção vêm de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), o áudio segue [`ia-e-creditos`](./ia-e-creditos.md), a emergência segue [`crise-e-seguranca`](./crise-e-seguranca.md); o texto do protótipo sobre áudio apagado só na assinatura fica pendente na seção 9 | Corrigir a página publicando nova versão aprovada e alinhando o texto ao módulo dono; reverter o texto divergente |
| Publicação travada por dependência fora do ar | Operação | Versão anterior aprovada continua no ar; a publicação fica pendente com o motivo registrado e tenta de novo | Republicar quando a dependência voltar; nenhuma versão incompleta vai ao ar |
| Contato do encarregado de dados errado ou de exemplo | LGPD e confiança | Endereço de exemplo no protótipo bloqueia a versão final; canal oficial depende de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | Publicar a versão corrigida com o canal oficial e registrar a substituição |
| Acessibilidade insuficiente (contraste, foco, alvo de toque) | Produto e norma | Gate visual e de acessibilidade de [ARQUITETURA.md](../ARQUITETURA.md): contraste 4,5:1 no texto, 3:1 no contorno, foco visível, alvo de 48px no app e ação principal visível | Corrigir tokens e componentes em [`fundacao`](./fundacao.md) e republicar a página; reverter se piorar |

Desfazer uma fatia deste módulo é sempre `git revert` da fatia ou a retirada da versão publicada no portão de publicação, restaurando a versão anterior aprovada; como o site não guarda dado de paciente, nenhum dado clínico é destruído pelo revert.

## 8. Fatias de implementação

Dependências entre fatias, sem depender de módulo de onda igual ou posterior. **Mínima** para contrato ou ajuste local com teste; **Direta** para mudança pequena e isolada; **Curta** para fatia de um worker com spec curta; **Completa** para área sensível (texto legal, LGPD, norma) com spec completa e revisão.

| # | Fatia | Depende de | Trilha |
| :--- | :--- | :--- | :--- |
| 1 | Estrutura pública sem login: rotas das 5 páginas, cabeçalho e rodapé compartilhados, design system de [`fundacao`](./fundacao.md), metadados, idioma, estados de carregando e erro, sem nome de produto fixo e com símbolo provisório | [`fundacao`](./fundacao.md) | Curta: base visual e rotas públicas |
| 2 | Tela `Início`: explicação do produto, pilares e CTAs `Criar conta` e `Entrar` apontando para [`contas-e-acesso`](./contas-e-acesso.md), com rodapé para Termos, Privacidade e o contato oficial quando definido | fatia 1, [`contas-e-acesso`](./contas-e-acesso.md) | Direta: conteúdo e navegação |
| 3 | Tela `Preços`: tabela comparativa de planos, limites e bloco de créditos lidos de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md), sem preço fixo no site, com estado tratado de catálogo indisponível | fatia 1, [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), [`ia-e-creditos`](./ia-e-creditos.md) | Curta: catálogo e comparação |
| 4 | Tela `Segurança e privacidade`: onde ficam os dados em São Paulo, transcrição externa com consentimento, o que a IA recebe e não faz, quem vê o quê, o que o paciente controla e exportação, sem "100% no Brasil" | fatia 1, [`fundacao`](./fundacao.md), [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`ia-e-creditos`](./ia-e-creditos.md) | Curta: texto de transparência e contrato com os donos |
| 5 | Funcionalidades 52 e 54 nas páginas públicas: seção de saída e cancelamento em `Segurança e privacidade` e comparação de planos em `Preços`, com o aviso de emergência de [`crise-e-seguranca`](./crise-e-seguranca.md) em `Termos de uso` | fatia 4, [`assinatura-da-plataforma`](./assinatura-da-plataforma.md), [`crise-e-seguranca`](./crise-e-seguranca.md) | Curta: texto alinhado aos módulos donos |
| 6 | Telas `Termos de uso` e `Política de privacidade` como rascunho versionado: aviso pendente de advogado, seções de uso, pagamento e créditos, dados, IA, emergências, cancelamento, guarda de 20 anos e de 5 anos, direitos, segurança e contato; portão de publicação que exige registro de revisão de advogado e contato oficial | fatia 1, [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), [`crise-e-seguranca`](./crise-e-seguranca.md), [`ia-e-creditos`](./ia-e-creditos.md) | Completa: texto legal, LGPD e risco normativo |
| 7 | Funcionalidades 64 e 65 na publicação: teste de conteúdo que bloqueia "100% no Brasil", diagnóstico e terapia por IA; confere que `Segurança e privacidade` e `Termos de uso` dizem onde ficam banco, arquivos, LLM e embeddings e o que a IA não faz | fatia 4, fatia 6 | Direta: verificação de conteúdo e publicação |
| 8 | Publicação e versões: registro de versão, estado rascunho ou aprovada, autor e momento, versão anterior no ar quando dependência cai, retirada e republicação, bloqueio de rota pública para dado clínico e tentativa de escrita negada | fatia 6 | Curta: portão de publicação e auditoria |
| 9 | Acessibilidade e gate visual: contraste, foco, alvos de toque, larguras de 360px, 390px e 1280px, ação principal visível e captura das telas alteradas sem dado real | fatias 1 a 6 | Direta: conferência visual e acessibilidade |
| 10 | Marca e contato configuráveis: nome do produto e símbolo definitivo por configuração e asset quando o Lucas decidir, e contato do encarregado de dados vindo de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) | fatia 1 | Mínima: configuração e texto |

Sequência: 1 é base; 2, 3, 4 e 6 podem andar em paralelo depois de 1; 5 depois de 4; 7 depois de 4 e 6; 8 depois de 6; 9 depois das telas; 10 quando houver decisão de nome e contato. Nenhuma fatia depende de módulo de onda posterior.

## 9. Decisões em aberto

- **Nome do produto e símbolo definitivo.** Pendente de decisão do Lucas: **o nome do produto ainda não foi escolhido**. Até lá, o site usa só o símbolo provisório de duas folhas e não escreve nome inventado em título, texto, metadado ou documento legal; quando decidido, a troca é de configuração e asset, sem redesenhar tela.
- **Revisão de advogado para Termos de uso e Política de privacidade.** Os dois textos estão **pendentes de revisão de advogado**: no protótipo aparecem como `Rascunho, falta a revisão de um advogado.`. Definir quem revisa, qual versão é aprovada e como o registro de aprovação libera a remoção do aviso de rascunho e o vínculo da versão aceita pelo paciente em [`consentimento-e-lgpd`](./consentimento-e-lgpd.md).
- **Encarregado de dados (DPO) e canal oficial do titular.** O protótipo traz `privacidade@exemplo.com` como exemplo e o rodapé tem `Contato` sem destino. Definir o encarregado, o canal oficial e o prazo de resposta junto de [`consentimento-e-lgpd`](./consentimento-e-lgpd.md), e só então publicar a versão final.
- **Preço do plano Clínica, regras comerciais do plano de topo e validade dos créditos.** Ficam configuráveis em [`assinatura-da-plataforma`](./assinatura-da-plataforma.md) e [`ia-e-creditos`](./ia-e-creditos.md); `Preços` lê o catálogo, não fixa valor. Definir também se a página pública mostra o Plano de topo, que não aparece no protótipo de `Preços`.
- **Nome público do plano base.** O protótipo chama o plano de `Completo`; é preciso alinhar o nome exibido em `Preços` ao catálogo de [`assinatura-da-plataforma`](./assinatura-da-plataforma.md).
- **Texto do áudio da sessão.** O protótipo de `Segurança e privacidade` e de `Política de privacidade` diz que o áudio é apagado quando a evolução é assinada, enquanto [`ia-e-creditos`](./ia-e-creditos.md) e as decisões do produto definem o áudio apagado depois de transcrever. Alinhar ao módulo dono antes de publicar a versão final.
- **Validade dos créditos, desistência e cancelamento nos termos.** O protótipo cita validade de créditos e prazo de desistência; as decisões do produto deixam a validade configurável em [`ia-e-creditos`](./ia-e-creditos.md). Confirmar os números com os módulos donos e com o advogado antes de publicar.
- **Conteúdo e canais do rodapé.** O link `Contato` está vazio no protótipo; decidir se vira página, formulário ou e-mail oficial, sem coletar dado clínico.
- **Métrica e cookies do site.** Decidir se o site usa alguma métrica ou cookie de audiência, como isso é informado na Política de privacidade e como evitar qualquer dado clínico ou de paciente em log.
- **Texto sobre IA e sobre "100% no Brasil".** Confirmar com [`ia-e-creditos`](./ia-e-creditos.md) e [`consentimento-e-lgpd`](./consentimento-e-lgpd.md) a redação aprovada sobre o que a IA recebe, onde roda e o que ela não faz, mantendo fora do site a promessa de processamento 100% no Brasil.
- **Publicação inicial antes do advogado.** Definir se os rascunhos com o aviso de pendência podem ficar acessíveis ao público antes da revisão de advogado ou se só entram no ar depois da versão aprovada.
