# Relatório para o psiquiatra (`relatorio-para-psiquiatra`)

Onda 9, ordem 19 no mapa de [../MODULOS.md](../MODULOS.md). Depende de [./fundacao.md](./fundacao.md), [./contas-e-acesso.md](./contas-e-acesso.md), [./pacientes-e-vinculo.md](./pacientes-e-vinculo.md), [./consentimento-e-lgpd.md](./consentimento-e-lgpd.md), [./registros-do-paciente.md](./registros-do-paciente.md), [./tarefas-e-escalas.md](./tarefas-e-escalas.md) e [./relogio-e-sono.md](./relogio-e-sono.md). Pode andar em paralelo com [./briefing-e-historico.md](./briefing-e-historico.md) e [./clinica.md](./clinica.md) na mesma onda. Base técnica comum em [../ARQUITETURA.md](../ARQUITETURA.md).

## 1. Problema e quem usa

Na consulta com o psiquiatra, o paciente chega com a memória do pior dia e esquece a semana inteira: sono, medicação, oscilação de humor e respostas de escala viram um relato vago, muitas vezes desencontrado do que ele registrou entre as sessões. O psicólogo não tem tempo de montar um relatório à mão para cada consulta, e o psiquiatra não quer criar conta em mais uma plataforma nem receber um arquivo solto por aplicativo de mensagem. O viés de memória prejudica a decisão sobre dose e acompanhamento.

Quem usa:

- **Paciente** (celular, PWA do app Expo): escolhe o período, o prazo do link, a senha, o rótulo de quem vai receber o link (campo em decisão na seção 9) e quais blocos do próprio registro vão no relatório, cria o link e pode revogá-lo quando quiser.
- **Psiquiatra** (navegador, sem conta e sem login): abre o link, digita a senha e lê o relatório somente leitura; não cria conta, não ganha área própria, não escreve nem altera nada, e a tela de abertura, o erro de senha ou o link vencido não mostram o nome do paciente antes de autenticação válida.
- **Psicólogo autor dos registros de origem** (painel web): aparece como profissional responsável nos dados de origem e no rodapé do relatório quando cabível, mas não usa este módulo para escrever no prontuário nem para abrir a área do psiquiatra.
- **Consumidores e controles internos**: `consentimento-e-lgpd` guarda o consentimento granular, o registro do rótulo do destinatário com data, hora e metadados de quem abriu e o efeito só para frente da revogação; `fundacao` fornece a trilha de auditoria, a RLS e o cofre; `registros-do-paciente`, `tarefas-e-escalas` e `relogio-e-sono` são as fontes lidas pelo relatório, sem criar dados novos.

Ninguém da recepção da clínica, da administração interna ou de outro profissional lê o relatório. O psiquiatra não tem área própria, prescrição, exame do estado mental, teleconsulta médica ou ICP-Brasil: tudo isso está fora de escopo em [../MODULOS.md](../MODULOS.md), seção 7.

## 2. Funcionalidades cobertas

Os nomes abaixo são os de `docs/funcionalidades/painel.html` e batem com a rastreabilidade do mapa em [../MODULOS.md](../MODULOS.md).

- **#39 Relatório para o psiquiatra** — o paciente escolhe o período, o prazo de 24 horas, 72 horas ou 7 dias, a senha, os blocos consentidos e o rótulo do destinatário (campo em decisão na seção 9) e gera um link; o relatório mostra ciclagem, sono, medicação e escalas do período, somente leitura e sem ação de edição; o psiquiatra abre sem criar conta; a tela de abertura avisa quando o link venceu ou a senha está errada sem exibir nome do paciente antes de autenticação válida; fica registrado o rótulo do destinatário com data, hora e metadados de cada abertura, pois o psiquiatra não tem conta nem login; o acesso respeita o consentimento do paciente; o relatório apenas consome dados, não cria dados novos; o paciente pode revogar o link antes do prazo. Parceiros: `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono` nas fontes; `consentimento-e-lgpd` no consentimento e no registro de abertura; `fundacao` na trilha de auditoria e no isolamento por cofre.

**Fontes consumidas (não é dono do dado):**

- **#10 Diário de ciclagem bipolar multi-eixo** — de `registros-do-paciente`: entra o que o paciente consentiu do diário (elevação e depressão, horas de sono, medicação tomada, sinais precoces acompanhados) e a descrição do que mudou no período, sem diagnóstico nem conduta.
- **#11 Trilho de TDAH e medicação** — de `registros-do-paciente`: entram medicação, dose e efeito quando o paciente consentir e quando o bloco de medicação estiver escolhido no relatório.
- **#15 Escalas abertas por link** — de `tarefas-e-escalas`: entram respostas e gráfico de evolução com faixas de gravidade do período, com o aviso de que o instrumento não substitui avaliação.
- **#17 Sono e atividade de wearables** — de `relogio-e-sono`: entra apenas o resumo diário de sono e atividade quando o paciente consentir e o módulo estiver disponível, sem previsão de surto nem interpretação automática.
- **#16 Lembretes no ritmo combinado** — não entra como bloco de conteúdo no relatório; o dado de adesão que aparecer vem do próprio diário, não da caixa de saída de `mensagens`.

**Fronteiras (não é deste módulo):**

- A coleta fica em [./registros-do-paciente.md](./registros-do-paciente.md), [./tarefas-e-escalas.md](./tarefas-e-escalas.md) e [./relogio-e-sono.md](./relogio-e-sono.md); este módulo só lê e monta a página, sem gravar registro clínico novo nem copiar dado clínico para fora do cofre.
- O consentimento granular, a revogação de efeito só para frente e o registro de quem abriu e quando ficam em [./consentimento-e-lgpd.md](./consentimento-e-lgpd.md).
- A trilha de auditoria, a RLS e o cofre ficam em [./fundacao.md](./fundacao.md); o terceiro cofre do psiquiatra continua apenas reservado no desenho, sem linha criada e sem política de acesso nesta aplicação.
- A área própria do psiquiatra, o prontuário médico, a prescrição com SNCR, o exame do estado mental, a nota de passagem, a teleconsulta médica, a assinatura ICP-Brasil, o registro médico de uso de IA e o recibo de reembolso ficam fora de escopo (seção 7 de [../MODULOS.md](../MODULOS.md)); aqui não existe conta, agenda, financeiro nem tela própria do psiquiatra.
- Este módulo não escreve no prontuário do psicólogo nem em registro documental privado de [./prontuario.md](./prontuario.md); o relatório é somente leitura e não tem botão de salvar, editar, assinar, prescrever ou adicionar adendo.
- O relatório não tem integração com `mensagens`: o paciente gera o link e o entrega ao psiquiatra pelo caminho que preferir; o link não carrega conteúdo clínico em texto claro e expira ou é revogado.
- O cálculo descritivo do que mudou não usa IA generativa; se uma descrição por IA for cogitada no futuro, entra por decisão própria e por `ia-e-creditos`, o que hoje não é dependência deste módulo.

## 3. Telas do protótipo cobertas

Os nomes são os do `docs/prototipo/INVENTARIO.md`; o caminho é o arquivo real em `docs/prototipo/telas/`.

### 3.1 Telas do relatório para o psiquiatra (web)

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Abrir relatório | `docs/prototipo/telas/relatorio-abrir.html` | Página pública de abertura com campo `Senha`, botão `Abrir relatório` e a linha `O link vale até ...` com o prazo de validade. O protótipo mostra o nome do paciente no título (`Relatório de Marina Lopes`) e no erro (`Senha incorreta. Peça a senha para Marina.`), mas a implementação nunca exibe nome do paciente, período, profissional ou conteúdo clínico antes de autenticação válida: usa título, erro de senha e aviso de prazo genéricos, sem login nem criação de conta para o psiquiatra. A divergência está registrada na seção 9. |
| Relatório | `docs/prototipo/telas/relatorio.html` | Página somente leitura do relatório: cabeçalho com paciente, idade, prazo `Disponível até ...` e intervalo do período com `Registros feitos pela paciente`; seção `O que mudou` com descrições do período; gráfico com as bandas de humor (elevação e depressão), sono e remédio; seção `Remédio` com `Tomou em 84 de 90 dias`; seção `Escalas` com as respostas do período; seção `Sinais que ela acompanha`; rodapé com psicóloga responsável e CRP. Não há ação de edição, salvar, prescrever, assinar ou apagar. |

### 3.2 Tela do paciente

| Nome no INVENTARIO.md | Arquivo | O que cobre |
| :--- | :--- | :--- |
| Enviar ao psiquiatra | `docs/prototipo/telas/paciente-enviar-psiquiatra.html` | Tela do paciente para montar o link: `Período` (`30 dias`, `90 dias` ou `1 ano`), `O link vale por` com opções no protótipo, campo `Senha para abrir`, seção `Vai no relatório` com as chaves `Humor e sono`, `Remédio`, `Escalas` e `Frases dos áudios`, e o botão `Criar link`. Não há campo de nome/rótulo do destinatário no protótipo; a decisão sobre incluí-lo está na seção 9, e as divergências entre as opções do protótipo e o painel também estão na seção 9. |

### 3.3 Estados, painéis laterais e telas compartilhadas

| Nome no INVENTARIO.md | Arquivo real | Onde aparece |
| :--- | :--- | :--- |
| Erro ou limite: link do relatório vencido | `docs/prototipo/telas/relatorio-vencido.html` | Estado de link vencido: título `Este link venceu`, aviso genérico `Peça um novo link` e nenhum dado do relatório; o protótipo escreve `Peça um novo link para Marina.`, mas a implementação não exibe nome do paciente antes de autenticação válida, e a divergência está registrada na seção 9. É a mesma família de estado para link expirado ou revogado, sem expor nome, período ou conteúdo clínico. |
| Carregando: gráfico | `docs/prototipo/telas/estado-carregando-grafico.html` | Padrão visual de `fundacao` adotado enquanto o gráfico de humor, sono e remédio do relatório é carregado. |
| Carregando: lista | `docs/prototipo/telas/estado-carregando-lista.html` | Padrão visual de `fundacao` adotado no carregamento da lista de respostas de escala e das linhas do relatório. |

Não há painel lateral próprio deste módulo no `docs/prototipo/INVENTARIO.md`: o relatório é uma página web de abertura e leitura, e a escolha do link fica na tela `Enviar ao psiquiatra` do paciente. Não há tela de erro própria além de `relatorio-vencido.html`; senha errada aparece na própria `Abrir relatório`, e falha de origem segue o padrão de erro de `fundacao`.

## 4. Cenários de aceite

Cada cenário abaixo vira teste de aceite de unidade, integração ou componente; testes de integração usam banco e HTTP reais e RLS ligada. Mock fica restrito a serviço externo, relógio ou falha difícil de provocar, com o motivo em uma linha no próprio teste. Esta onda não executa E2E: a suíte E2E é local liberada e, no CI, só roda com autorização do Lucas por label `e2e` ou execução manual, fora do CI automático.

### 4.1 Caminho feliz

- **WHEN** o paciente escolhe o período, o prazo de validade, a senha, o rótulo do destinatário (campo em decisão na seção 9) e os blocos consentidos e toca em `Criar link` **THEN** o sistema gera um link com senha e prazo, mostra o link ao paciente e registra a criação na trilha, com o rótulo do destinatário quando informado, sem criar registro clínico novo.
- **WHEN** o psiquiatra abre o link válido, digita a senha correta e toca em `Abrir relatório` **THEN** ele vê o relatório somente leitura com ciclagem, sono, medicação, escalas e sinais acompanhados do período, sem precisar criar conta e sem nenhuma ação de edição.
- **WHEN** o relatório é montado a partir do diário, do trilho de TDAH e medicação, das escalas e do resumo de sono **THEN** cada bloco mostra os dados do período escolhido e o aviso de que a escala não substitui avaliação; `O que mudou` descreve o que os dados mostram sem diagnosticar nem prescrever.
- **WHEN** o psiquiatra abre o relatório mais de uma vez dentro do prazo **THEN** cada abertura é permitida e registrada com o rótulo do destinatário informado pelo paciente ao gerar o link — ou, na alternativa em decisão na seção 9, com o nome/rótulo informado por quem abre —, data, hora e metadados do acesso, já que o psiquiatra não tem conta; o relatório continua somente leitura.
- **WHEN** o paciente escolhe um bloco que ainda não tem dado no período (por exemplo, nenhuma escala respondida) **THEN** o relatório mostra o estado vazio daquele bloco sem inventar ponto, faixa ou conclusão.
- **WHEN** o paciente revoga o link antes do prazo **THEN** o link deixa de abrir o relatório na hora, a tela mostra o estado de link vencido ou revogado e a revogação fica registrada em `consentimento-e-lgpd`.
- **WHEN** o paciente revoga o consentimento de um tipo de dado que alimentava o relatório **THEN** as aberturas futuras deixam de mostrar aquele bloco, o histórico do que já foi compartilhado permanece registrado e a mudança vale dali em diante, conforme a regra de `consentimento-e-lgpd`.

### 4.2 Erro operacional e integração

- **WHEN** uma fonte de dados (`registros-do-paciente`, `tarefas-e-escalas` ou `relogio-e-sono`) está indisponível ou estoura o tempo de resposta ao montar o relatório **THEN** o relatório não mostra bloco vazio como se não houvesse dado nem inventa valor: a tela mostra erro tratado com opção de tentar de novo, o link continua existindo e a abertura só é registrada quando o relatório é efetivamente exibido.
- **WHEN** o registro de quem abriu e quando falha ao gravar **THEN** o relatório não é exibido (falha fechada), a tela mostra erro tratado sem dado clínico e a operação pode ser repetida; nenhuma abertura fica sem registro na trilha.
- **WHEN** a gravação do link ou da senha falha no banco ao criar o link **THEN** o paciente vê erro que não some sozinho, não recebe link quebrado e pode tentar de novo sem criar dois links válidos para o mesmo pedido.
- **WHEN** o relógio do sistema está indisponível ou a verificação de prazo falha **THEN** o sistema nega a abertura por segurança, mostra o estado de link inválido/vencido e não exibe o relatório até a verificação funcionar.
- **WHEN** a página de abertura recebe um link com identificador desconhecido ou adulterado **THEN** a tela responde com o estado de link inválido ou vencido sem revelar nome do paciente, período, senha ou conteúdo clínico.

### 4.3 Limite e validação

- **WHEN** o paciente tenta criar link com período fora das opções permitidas ou com prazo diferente de 24 horas, 72 horas ou 7 dias **THEN** o sistema recusa, explica o campo e não cria link.
- **WHEN** o paciente tenta criar link sem preencher a senha ou com senha que não atende à regra mínima configurada **THEN** o sistema recusa a criação do link e mostra a frase de correção junto ao campo, sem gerar link parcial.
- **WHEN** o paciente tenta incluir um bloco sem consentimento ativo para aquele tipo de dado **THEN** o bloco não entra no relatório e a tela explica que falta o consentimento em `consentimento-e-lgpd`, sem mostrar nem compartilhar o dado.
- **WHEN** o paciente tenta incluir frases de áudios do diário **THEN** o sistema recusa a inclusão como conteúdo do relatório ao psiquiatra, porque a matriz de permissões de [../ARQUITETURA.md](../ARQUITETURA.md) só autoriza ciclagem, sono, medicação, escalas e sinais precoces do diário; a divergência do protótipo está na seção 9.
- **WHEN** o período escolhido não tem nenhum registro **THEN** o relatório informa que não há dados no período e não cria linhas, médias ou conclusões automáticas.
- **WHEN** o psiquiatra erra a senha repetidamente até o limite de tentativas configurado **THEN** o sistema bloqueia temporariamente novas tentativas daquele link, mostra aviso tratado, não revela se a senha chegou perto e não libera dado clínico.
- **WHEN** o paciente tenta criar mais de um link válido simultâneo além do limite configurado por paciente **THEN** o sistema recusa o novo link ou exige revogar o anterior, mantendo claro qual link está ativo.

### 4.4 Link, senha e credencial expirados ou revogados

- **WHEN** o psiquiatra abre o link antes de digitar a senha (tela de abertura) **THEN** a página não mostra nome do paciente, profissional, período nem conteúdo clínico: exibe título genérico, campo `Senha`, botão `Abrir relatório` e prazo genérico, sem login nem conta.
- **WHEN** o psiquiatra abre um link depois do prazo escolhido de 24 horas, 72 horas ou 7 dias **THEN** o sistema mostra o estado `Este link venceu` com o aviso genérico `Peça um novo link`, sem nome do paciente, período, profissional ou conteúdo clínico, e registra a tentativa.
- **WHEN** o psiquiatra digita a senha errada em um link ainda válido **THEN** a tela mantém o campo em erro com mensagem genérica `Senha incorreta.` — sem o nome do paciente, diferente do texto do protótipo registrado na seção 9 —, não abre o relatório e não revela o conteúdo nem o nome do bloco.
- **WHEN** o paciente revoga o link antes do prazo **THEN** o link passa a responder como vencido ou revogado na hora, sem exibir dado, e a revogação fica registrada com data e hora em `consentimento-e-lgpd`.
- **WHEN** o paciente cria um link novo depois de revogar ou vencer o anterior **THEN** o link antigo continua inválido e só o link novo abre o relatório, com nova senha e novo prazo.
- **WHEN** o consentimento de um tipo de dado é revogado depois da criação do link **THEN** a próxima abertura respeita a revogação e não mostra aquele bloco; o que já foi aberto antes permanece no histórico de acesso, sem apagar a trilha.
- **WHEN** a senha ou o link é usado em outra sessão de navegador **THEN** a senha continua necessária, o prazo não é renovado por novo acesso e a abertura é registrada como nova tentativa com resultado.

### 4.5 Permissão negada

- **WHEN** um psiquiatra tenta criar conta, editar o relatório, salvar alteração, adicionar anotação, prescrever ou apagar qualquer bloco **THEN** não existe rota nem ação para isso no módulo; a chamada é recusada com 403 ou 405, o relatório continua somente leitura e nenhum registro é criado ou alterado.
- **WHEN** um psiquiatra tenta abrir relatório de outro paciente sem o link e a senha corretos, ou com o link de outro paciente **THEN** o acesso é negado sem revelar nome, período ou conteúdo clínico, e a tentativa é registrada.
- **WHEN** um psicólogo tenta abrir o relatório de um paciente sem o link e a senha, ou tenta usar o relatório para escrever no prontuário ou alterar registro clínico **THEN** o acesso ou a escrita é negado; o relatório não é caminho de escrita no prontuário nem de edição de registro de origem.
- **WHEN** um usuário com papel de recepção da clínica ou da administração interna tenta abrir qualquer relatório ou rota de dados clínicos do módulo **THEN** o acesso é negado sem mostrar ciclagem, sono, medicação, escala ou sinal.
- **WHEN** um paciente tenta criar link com dados de outro paciente ou abrir o relatório de outro paciente **THEN** o pedido é negado sem revelar se o registro existe e nenhum link é criado.
- **WHEN** algum processo tenta gravar linha no cofre do psiquiatra ou ativar o terceiro cofre **THEN** a operação é rejeitada porque o cofre do psiquiatra está apenas reservado no desenho e não existe cofre ativo, sem migração destrutiva nos cofres ativos.
- **WHEN** alguém tenta acessar as fontes de dados diretamente por rota do módulo **THEN** a RLS por cofre e vínculo e o contrato neutro de leitura negam qualquer dado fora do recorte consentido do relatório.

### 4.6 Somente leitura, sem área própria do psiquiatra e sem IA

- **WHEN** o psiquiatra lê o relatório **THEN** a página não tem botão de editar, salvar, assinar, prescrever, excluir, adicionar adendo, enviar mensagem ou criar registro, e o servidor recusa qualquer método de escrita no recurso.
- **WHEN** o psiquiatra tenta acessar agenda, financeiro, prontuário, pacientes ou qualquer tela de conta do psiquiatra **THEN** essas telas não existem nesta aplicação; o único acesso previsto ao psiquiatra é o link com senha e prazo deste relatório, sem cofre ativo e sem conta.
- **WHEN** o relatório é gerado **THEN** nenhum registro novo é criado no prontuário do psicólogo, no diário, nas escalas ou no relógio; o relatório só lê os dados de origem e registra o evento de acesso em `consentimento-e-lgpd` e na trilha de auditoria.
- **WHEN** o paciente ou o psiquiatra procura uma descrição diagnóstica, previsão de surto ou conduta no relatório **THEN** o relatório só mostra descrições dos dados do período e o aviso de que a escala não substitui avaliação; nenhuma IA generativa é chamada por este módulo e nenhum diagnóstico é produzido.
- **WHEN** o relatório é exibido com o bloco de medicação **THEN** ele mostra os dados registrados pelo paciente (por exemplo, tomou ou não tomou e a dose informada), sem sugerir ajuste, prescrição ou conduta médica.

## 5. Dados, acessos e retenção

### 5.1 O que o módulo guarda

- Link gerado: identificador opaco, paciente, profissional de origem, período escolhido, prazo de validade (24 horas, 72 horas ou 7 dias), senha guardada só como hash, blocos escolhidos, rótulo do destinatário informado pelo paciente (campo em decisão na seção 9), estado ativo, revogado ou expirado, data e hora de criação e de revogação.
- Registro de acesso: rótulo do destinatário vindo do link ou nome/rótulo informado por quem abre quando aplicável, identificador de navegador/sessão sem conta, data e hora, resultado (aberto, senha incorreta, link vencido, link revogado, tentativa negada), gravado em `consentimento-e-lgpd` e na trilha de auditoria de `fundacao`; é esse rótulo, com data, hora e metadados, que aparece em `Quem viu meus dados`.
- Referência aos dados de origem para leitura pelo contrato neutro; **não guarda cópia** do diário, das escalas, do sono, da medicação nem de qualquer conteúdo clínico no relatório nem em arquivo exportado.

Não guarda: conta do psiquiatra, agenda, financeiro, prontuário, prescrição, exame do estado mental, nota de passagem, transcrição, áudio, dados de pagamento ou linha no cofre do psiquiatra.

### 5.2 Quem lê e quem escreve

| Papel | Escreve | Lê |
| :--- | :--- | :--- |
| Paciente | Criação, revogação e escolha de período, prazo, senha, rótulo do destinatário e blocos do próprio relatório | O link criado, o estado do link, o que será compartilhado e a visão `Quem viu meus dados` com rótulo, data e hora, sem ver conteúdo de outro paciente |
| Psiquiatra (sem conta) | Não escreve nada | Somente o relatório do link válido e com a senha correta, somente leitura, sem criar registro |
| Psicólogo dono dos dados de origem | Não escreve pelo relatório | Não abre o relatório sem o link e a senha; os dados continuam no próprio cofre |
| Recepção da clínica | Não | Não vê o relatório nem conteúdo clínico |
| Responsável da clínica | Não | Não vê o relatório nem conteúdo clínico |
| Administração interna | Não | Não vê conteúdo clínico; só a trilha de ações administrativas, sem relatório |
| `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono` | Não são escritos pelo relatório | Fornecem leitura pelo contrato neutro, recortada pelo consentimento e pelo período |
| `consentimento-e-lgpd` | Registro de consentimento e de quem abriu e quando | Consentimento ativo por tipo de dado e histórico de abertura |
| `fundacao` | Trilha de auditoria | Eventos de acesso e leitura, sem conteúdo clínico duplicado |

O isolamento é por linha no banco (RLS) e por cofre: o relatório lê a camada consentida do paciente sem copiar o dado clínico para outro cofre; o cofre do psiquiatra não existe ativo nesta aplicação. O acesso do psiquiatra é limitado ao link, à senha e ao prazo, sem conta e sem política de leitura ampla.

### 5.3 LGPD, CFP e retenção

- Ciclagem, sono, medicação, escalas e sinais precoces são **dado pessoal sensível de saúde** (LGPD, art. 11). O paciente é quem decide compartilhar, com consentimento granular em `consentimento-e-lgpd`, e a revogação vale dali em diante, sem apagar o histórico do que já foi compartilhado.
- O relatório é somente leitura e não cria registro clínico novo; não vira prontuário, não substitui avaliação nem produz diagnóstico. O prontuário formal do psicólogo (guarda de 20 anos) e o registro documental privado (guarda de 5 anos) ficam em `prontuario`, fora deste módulo.
- O psiquiatra não tem conta nem cofre ativo; o terceiro cofre do psiquiatra fica reservado no tipo e nas políticas-molde de `fundacao`, sem nenhuma linha criada e sem política que conceda acesso a ele.
- O link usa senha guardada como hash, prazo curto e revogação pelo paciente; o identificador não carrega nome nem dado clínico em texto claro, e a tela de abertura, o erro de senha, o link vencido ou revogado e o link inválido nunca revelam nome do paciente, período, profissional ou conteúdo clínico antes da autenticação válida (LGPD, art. 11).
- O registro de quem abriu e quando é obrigatório, com o rótulo do destinatário, data, hora e metadados, e fica em `consentimento-e-lgpd` e na trilha de auditoria de `fundacao`; falha em gravar esse registro impede a exibição do relatório (falha fechada).
- O prazo de guarda do link, do hash da senha, do registro de abertura e dos metadados de tentativa está na lista de decisões em aberto (seção 9), em conjunto com `consentimento-e-lgpd`; a trilha de auditoria segue o mínimo de 5 anos do NGS2 e os registros de abertura entram na visão `Quem viu meus dados` do paciente com o rótulo do destinatário, data e hora.
- Pedidos de exportação, correção e exclusão de dados do paciente são executados em `consentimento-e-lgpd`, com acompanhamento da `administracao-interna`; os registros de link e de acesso seguem o mesmo pedido, preservada a trilha de auditoria obrigatória.
- Nenhum dado deste módulo treina modelo de IA e nenhuma chamada de IA é feita aqui; não há integração com fornecedor externo de análise clínica.

## 6. Integrações externas e degradação

| Integração | Para que serve | Quando cai ou falha |
| :--- | :--- | :--- |
| `registros-do-paciente`, `tarefas-e-escalas` e `relogio-e-sono` (contrato neutro de leitura publicado em `fundacao`) | Fornecer diário de ciclagem, trilho de TDAH e medicação, respostas e gráfico de escalas e resumo diário de sono do período consentido | Se uma fonte cair ou estourar o tempo, o relatório não mostra bloco vazio como se não houvesse dado nem inventa valor: mostra erro tratado com opção de tentar de novo e mantém o link válido; a abertura só é registrada quando o relatório é exibido. |
| `consentimento-e-lgpd` | Consentimento granular por tipo de dado, revogação de efeito só para frente e registro de quem abriu e quando, com rótulo do destinatário, data, hora e metadados | Se o registro de abertura ou a checagem de consentimento falhar, o relatório não é exibido (falha fechada) e a tela mostra erro tratado sem dado clínico; a revogação continua valendo na próxima tentativa. |
| `fundacao` (trilha de auditoria, RLS, cofre e relógio injetado nos testes) | Isolar por cofre e vínculo, gravar eventos sem conteúdo clínico e fornecer relógio determinístico para prazo e validade | Falha na trilha bloqueia a exibição; falha na verificação de prazo nega a abertura por segurança; sem alterar a regra de cofres ativos, o terceiro cofre segue reservado. |
| Navegador do psiquiatra (página pública do painel web) | Abrir o link, exibir a tela de senha e o relatório somente leitura | Se o navegador perder a conexão, a página mostra erro tratado e não guarda conteúdo clínico em cache permanente; nova abertura exige link válido e senha. Não há conta nem aplicativo do psiquiatra para instalar. |

Não há integração externa de terceiro neste módulo: não há IA, não há Google, não há `mensagens`, não há gateway de pagamento e não há wearables lidos diretamente (o resumo vem de `relogio-e-sono`). A única fronteira externa é o navegador do psiquiatra acessando a página pública do relatório.

## 7. Riscos e como desfazer

| Risco | Tipo | Mitigação | Como desfazer |
| :--- | :--- | :--- | :--- |
| Link do relatório vazado, encaminhado ou adivinhado | Sigilo e LGPD | Link opaco com prazo curto (24 horas, 72 horas ou 7 dias), senha obrigatória guardada como hash, limite de tentativas, revogação pelo paciente, telas de abertura, erro de senha e link vencido sem nome do paciente antes da autenticação válida e registro do rótulo do destinatário com data, hora e metadados | Revogar o link e todos os links ativos do paciente, exigir novo link com nova senha, auditar as aberturas e conter o incidente |
| Força bruta ou senha fraca | Sigilo | Regra mínima de senha configurável, limite de tentativas com bloqueio temporário, senha só como hash, aviso que não revela se a senha chegou perto | Bloquear o link, revogar, gerar novo link com nova senha e auditar as tentativas |
| Relatório mostrando dado sem consentimento ou depois de revogação | LGPD | Consentimento granular por tipo de dado em `consentimento-e-lgpd`, checagem a cada abertura, revogação de efeito só para frente, bloco sem consentimento omitido | Revogar o link, corrigir o consentimento, corrigir a checagem por migração e comunicar o paciente; o histórico de acesso não é apagado |
| Psiquiatra tentando escrever no prontuário ou no relatório | Norma e sigilo | Página e API somente leitura, nenhuma rota de escrita no recurso, sem conta e sem cofre do psiquiatra, RLS nega escrita fora do cofre do profissional | Reverter a fatia de exibição se houver regressão de rota e manter o relatório somente leitura; auditar a trilha |
| Relatório interpretado como diagnóstico ou conduta | Clínico | Descrições do que mudou sem diagnóstico, aviso de que a escala não substitui avaliação, nenhuma IA generativa, nenhuma sugestão de dose ou prescrição | Corrigir o texto descritivo e o aviso, reverter a fatia de descrição sem apagar dado de origem |
| Terceiro cofre criado por engano ou dado do psicólogo copiado para o cofre do psiquiatra | Sigilo e arquitetura | Terceiro cofre apenas reservado no tipo e nas políticas-molde, relatório sem cópia do dado clínico, leitura pela camada consentida apontando para o registro de origem | Rejeitar a migração que tentar ativar o cofre, restaurar o backup anterior e manter o relatório lendo pela camada consentida |
| Fonte de dados fora do ar ou relatório parcial parecendo completo | Produto e clínico | Erro tratado com nova tentativa, ausência de bloco vazio enganoso, nenhum valor inventado, registro de abertura só quando o relatório é exibido | Reprocessar a abertura com a fonte de volta, corrigir a tela e manter o link válido dentro do prazo |
| Abertura sem registro na trilha ou com dado em cache | LGPD e norma | Falha fechada quando o registro de abertura falha, sem cache permanente de conteúdo clínico, cada abertura registrada em `consentimento-e-lgpd` e `fundacao` | Bloquear novas aberturas até a trilha voltar, revogar links ativos e auditar o período |

Desfazer uma fatia deste módulo é `git revert` da fatia mais revogar os links ativos do paciente; como o módulo não cria registro clínico nem copia dado para outro cofre, nenhum dado de origem é perdido pelo revert e o histórico de abertura permanece na trilha de auditoria.

## 8. Fatias de implementação

Dependências por fatia, na ordem em que cada uma libera a próxima. Nenhuma fatia se apoia em módulo de onda posterior; o relatório lê as fontes por contrato neutro publicado em `fundacao`. A coluna de trilha segue a tabela de trilhas do fluxo: Mínima só para mudança sem comportamento; Direta para comportamento claro e reversível; Curta para funcionalidade comum com alguma decisão; Completa para área de risco ou trabalho longo.

| Fatia | Conteúdo | Dependências | Trilha prevista e motivo |
| :--- | :--- | :--- | :--- |
| F1 — Esquema, RLS e link com senha, prazo e revogação | Tabelas de link, hash de senha, período, blocos, estado ativo ou revogado, prazo de 24 horas, 72 horas ou 7 dias, limite de links ativos por paciente, RLS e trilha de auditoria | `fundacao`, `contas-e-acesso`, `pacientes-e-vinculo`, `consentimento-e-lgpd` | Completa: link público com dado de saúde, senha e revogação |
| F2 — Tela do paciente `Enviar ao psiquiatra` | Escolha de período, prazo, senha, rótulo do destinatário (conforme decisão da seção 9) e blocos consentidos, validação de senha e período, criação do link, estado de link criado, lista de links ativos com revogação | F1, `fundacao` no design system, `consentimento-e-lgpd` no consentimento granular | Curta: tela de decisão do paciente com validação de consentimento |
| F3 — Contratos de leitura e montagem do relatório | Consumo pelo contrato neutro de `registros-do-paciente`, `tarefas-e-escalas` e `relogio-e-sono`, recorte por período e consentimento, blocos ciclagem, sono, medicação, escalas e sinais acompanhados, descrição de `O que mudou` sem diagnóstico e estados de bloco vazio | F1, `fundacao` no contrato neutro, `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono`, `consentimento-e-lgpd` | Completa: integra três fontes clínicas e exige recorte correto de consentimento |
| F4 — Páginas web `Abrir relatório` e `Relatório` somente leitura | Abertura sem conta com senha, estado de senha incorreta, estado de link vencido, telas de abertura, erro e vencido sem nome do paciente antes da autenticação válida, exibição somente leitura, ausência de ação de edição, escrita, prescrição ou assinatura, padrão de carregamento e de erro | F1, F3, `fundacao` no design system e no padrão de erro | Completa: página pública, somente leitura e risco de vazamento por link |
| F5 — Registro de quem abriu e quando, consentimento e revogação | Registro de abertura com rótulo do destinatário, data, hora e metadados, senha errada, link vencido e revogado em `consentimento-e-lgpd` e `fundacao`, falha fechada quando o registro falha, consulta do paciente em `Quem viu meus dados`, revogação de efeito só para frente | F1, F4, `consentimento-e-lgpd` | Completa: obrigação de registro e LGPD com efeito de revogação |
| F6 — Limite de tentativas, segurança e testes de vazamento | Limite de tentativas de senha com bloqueio temporário, limite de links ativos, negação sem revelar existência, recusa de qualquer escrita, recusa do cofre do psiquiatra e testes de link inválido, expirado e revogado | F1, F4, F5 | Direta: regra de segurança já modelada, com testes de integração e RLS real |

## 9. Decisões em aberto

1. **Opções do prazo do link.** O painel e `docs/plano/MODULOS.md` dizem 24 horas, 72 horas ou 7 dias; o protótipo em `docs/prototipo/telas/paciente-enviar-psiquiatra.html` mostra `1 dia`, `7 dias` e `30 dias`. Recomendação: seguir o painel e o mapa (24 horas, 72 horas e 7 dias), que são prazos mais curtos para dado de saúde, e alinhar o protótipo quando a tela for implementada.
2. **Frases dos áudios no relatório.** O protótipo oferece a chave `Frases dos áudios`, mas a matriz de permissões de [../ARQUITETURA.md](../ARQUITETURA.md) só autoriza o psiquiatra a ver ciclagem, sono, medicação, escalas e sinais precoces do diário. Recomendação: não incluir frases de áudios no relatório nesta aplicação; se o produto quiser incluir no futuro, tratar como decisão própria com consentimento específico e revisão de privacidade, removendo a chave do protótipo até lá.
3. **Opções de período do relatório.** O protótipo mostra `30 dias`, `90 dias` e `1 ano`; o resumo do painel fala em 30 ou 90 dias. Recomendação: aceitar 30 dias e 90 dias como padrão e tratar 1 ano como opção configurável, fixando o recorte mínimo e máximo por link.
4. **Regra de senha e limite de tentativas.** Definir o tamanho e a composição mínima da senha, se a senha é gerada ou escolhida pelo paciente, o número de tentativas erradas antes do bloqueio e o tempo de bloqueio. Recomendação: senha escolhida pelo paciente com regra mínima simples, hash forte, limite de tentativas configurável e bloqueio temporário com nova tentativa permitida depois.
5. **Revogação e gestão de links ativos.** Definir onde o paciente vê e revoga os links ativos (na própria tela `Enviar ao psiquiatra` ou em `Perfil e meus dados`), se pode haver mais de um link ativo por paciente e se o paciente é avisado quando um link é aberto. Recomendação: um link ativo por paciente, revogação na própria tela de envio e aviso de abertura na visão `Quem viu meus dados` com o rótulo do destinatário, data e hora, sem criar tela concorrente.
6. **Conteúdo exato de `O que mudou` e dos sinais acompanhados.** Definir a regra descritiva de comparação do período (por exemplo, variação de sono, extremos de humor e dias sem medicação) e quais sinais precoces entram, garantindo que nenhuma frase vire diagnóstico, previsão de surto ou conduta. Recomendação: descrições literais com referência ao período e aos dados que as sustentam, sem IA generativa.
7. **Identificação exibida no relatório.** O protótipo mostra nome, idade, profissional responsável e CRP no relatório já autenticado; definir se idade, CRP e nome do psicólogo entram sempre, se o paciente pode ocultar algum campo e se o relatório mostra o contato do psicólogo. Recomendação: manter nome do paciente, período e profissional responsável com CRP somente depois da autenticação válida, e não exibir contato pessoal nem dado além do necessário.
8. **Retenção de links, hash de senha e registro de abertura.** Definir por quanto tempo ficam guardados o link expirado ou revogado, o hash da senha e o registro de abertura e tentativas, em conjunto com `consentimento-e-lgpd`, preservada a trilha de auditoria mínima de 5 anos do NGS2. Recomendação: guardar o registro de abertura pelo prazo de auditoria e expurgar link e hash depois de expirados e do prazo definido.
9. **Uso de IA na descrição do relatório.** Hoje o módulo não depende de `ia-e-creditos` e não chama IA generativa; definir se no futuro uma descrição assistida por IA entra no relatório, com pseudonimização, citação da fonte e revisão humana, sem criar dependência fora do mapa. Recomendação: manter o relatório sem IA generativa nesta aplicação e, se entrar depois, passar por `ia-e-creditos` com rascunho marcado e revisão.
10. **Formato de saída e impressão.** O escopo é leitura na página web; definir se o psiquiatra pode imprimir ou salvar PDF pelo navegador, se isso deve ser bloqueado e como o rodapé de origem e a marca de somente leitura aparecem em qualquer impressão. Recomendação: permitir a leitura na página sem ação própria de download no produto, com marca de somente leitura e registro de abertura, e tratar impressão do navegador como responsabilidade do usuário fora do cofre.
11. **Nome do paciente antes da senha no protótipo.** O protótipo `docs/prototipo/telas/relatorio-abrir.html` mostra `Relatório de Marina Lopes` no título e `Senha incorreta. Peça a senha para Marina.` no erro; `docs/prototipo/telas/relatorio-vencido.html` mostra `Peça um novo link para Marina.`. Isso expõe o nome do paciente antes de autenticação válida e conflita com a LGPD, art. 11, e com os cenários 4.4 e 4.5. Recomendação: a implementação nunca mostra nome do paciente, período, profissional ou conteúdo clínico na abertura, no erro de senha ou no link vencido ou revogado; usa título e mensagens genéricas e alinha os dois arquivos do protótipo quando a tela for implementada.
12. **Nome ou rótulo do destinatário no link.** O protótipo `docs/prototipo/telas/paciente-enviar-psiquiatra.html` não tem campo de nome do destinatário, mas `Quem viu meus dados` precisa mostrar quem acessou. Definir se o paciente informa o nome ou rótulo de quem vai receber o link na criação ou se o leitor informa o nome ao abrir. Recomendação: incluir na tela `Enviar ao psiquiatra` o campo opcional `Para quem é o link` (nome ou rótulo do destinatário), gravar esse rótulo no link e repeti-lo em cada abertura com data, hora e metadados; quando o paciente não preencher, exibir `Destinatário do link` em `Quem viu meus dados`, sem inventar identidade e sem criar conta para o psiquiatra.
