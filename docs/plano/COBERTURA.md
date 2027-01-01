# Cobertura das funcionalidades e do inventário

Este arquivo é a matriz completa de cobertura do plano: cruza as 67 funcionalidades de `docs/funcionalidades/painel.html` e os 125 artefatos de `docs/prototipo/INVENTARIO.md` (91 telas, 19 painéis laterais e 15 estados) com os 21 módulos detalhados em `docs/plano/modulos/<slug>.md`, ou com o fora de escopo explícito.

Fontes conferidas: [MODULOS.md](./MODULOS.md), os 21 arquivos de [modulos/](./modulos/), `docs/funcionalidades/painel.html`, `docs/prototipo/INVENTARIO.md`, os arquivos reais de `docs/prototipo/telas/`, `docs/DECISOES.md` e [ARQUITETURA.md](./ARQUITETURA.md). Não há datas nem prazos de calendário neste documento.

## 1. Resumo executivo e contadores verificados

| Contador | Valor verificado |
| :--- | :--- |
| Funcionalidades em `docs/funcionalidades/painel.html` | 67 |
| Funcionalidades cobertas por módulo (módulo responsável) | 57 |
| Funcionalidades fora do escopo, com motivo explícito | 10 (números 40 a 49) |
| Funcionalidades órfãs | 0 |
| Artefatos em `docs/prototipo/INVENTARIO.md` | 125 |
| Artefatos cobertos por módulo | 125 |
| Artefatos fora de escopo | 0 |
| Artefatos órfãos | 0 |
| Telas | 91 (41 psicólogo, 9 clínica, 29 paciente, 2 relatório ao psiquiatra, 5 site, 5 administração interna) |
| Painéis laterais | 19 (17 do psicólogo no inventário, 2 da clínica) |
| Estados | 15 (4 vazio, 3 carregando, 5 erro ou limite, 3 depois da ação) |
| Arquivos de suporte em `docs/prototipo/telas/` fora dos 125 | 4 (`index.html`, `jornada.html`, `movimento.html`, `ui-kit.html`) — total de 129 arquivos HTML no disco |
| Módulos com pelo menos 1 artefato do inventário | 21 de 21 (`mensagens`, `relogio-e-sono` e `assistente-do-paciente` têm 1 cada) |
| Links relativos `./modulos/<slug>.md` quebrados | 0 |
| Caminhos `docs/prototipo/telas/<arquivo>.html` inexistentes | 0 |
| Slugs citados fora dos 21 canônicos de `docs/plano/modulos/` | 0 |

Leitura dos totais: **57 funcionalidades em módulos + 10 fora = 67**; **125 artefatos em módulos + 0 fora = 125**; nenhum item fica sem destino.

Nota sobre nomes repetidos no inventário: `Hoje (âncora)`, `Fila de espera`, `Documentos`, `Relatórios`, `Cobranças` e `Plano de segurança` aparecem em mais de uma área do `INVENTARIO.md`. Cada ocorrência tem linha própria na matriz da seção 3, identificada pela seção do inventário e pelo arquivo real; nenhum arquivo aparece duas vezes.

## 2. Matriz de Funcionalidades (67/67)

Nomes exatos de `docs/funcionalidades/painel.html`, na numeração da tabela 4 de [MODULOS.md](./MODULOS.md). "Módulo responsável" é o dono do dado e da tela principal; parceiros e plugues ficam em observação.

| # | Funcionalidade no painel | Módulo responsável | Papel/observação ou motivo se fora |
| :--- | :--- | :--- | :--- |
| 1 | Acesso em um toque | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Link mágico e biometria, PWA e depois lojas; `pacientes-e-vinculo` no convite, `mensagens` no envio |
| 2 | Consentimento granular e meus dados | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Consentimento por tipo, exportação e visões do paciente; `contas-e-acesso` na trilha de acesso |
| 3 | Módulos por paciente e abordagem | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Quais diários e ferramentas, frequência e sinais precoces; `pacientes-e-vinculo` no onboarding e `ia-e-creditos` na abordagem |
| 4 | Cadastro completo | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Individual, casal, família e grupo, CPFs, responsável e valor; `financeiro-do-consultorio` nos CPFs de pagador e atendido |
| 5 | Ficha e anamnese pelo link | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Modelos adulto, criança e casal, resposta escrita ou por voz; `mensagens` no envio do link |
| 6 | Contrato e termos assinados pelo celular | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Contrato, termos, data e cópia para os dois; `mensagens` no lembrete de assinatura |
| 7 | Importar pacientes | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Planilha ou CSV com conferência de colunas, correção de CPF e junção de repetidos |
| 8 | Página de agendamento | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Horários abertos, confirmação ou pedido automático e CVV 188; `pacientes-e-vinculo` na fila e `crise-e-seguranca` no CVV 188 |
| 9 | Fila de espera | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Preferência, motivo, oferta com prazo; `agenda-e-sessao` nos horários e `mensagens` na oferta |
| 10 | Diário de ciclagem bipolar multi-eixo | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Elevação e depressão independentes, sono, energia, medicação e sinais; `crise-e-seguranca` nos sinais precoces |
| 11 | Trilho de TDAH e medicação | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Dose, início e fim do efeito, foco, rebote, microtarefas; `relatorio-para-psiquiatra` no gráfico por horário |
| 12 | Registro de pensamentos falado | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Áudio curto, estrutura TCC e revisão do paciente; `ia-e-creditos` na transcrição e estruturação |
| 13 | Cartão diário DBT | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Impulsos e emoções de 0 a 5, habilidades e dias em branco sem cobrança automática |
| 14 | Tarefas e leituras guiadas | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Biblioteca, prazo, resposta em texto ou áudio; `briefing-e-historico` nas pendências e respostas |
| 15 | Escalas abertas por link | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | PHQ-9, GAD-7, ASRS, MDQ, HCL-32 e outras de domínio aberto; `crise-e-seguranca` no item de autoagressão e `relatorio-para-psiquiatra` no gráfico |
| 16 | Lembretes no ritmo combinado | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Notificação do app primeiro, WhatsApp só de utilidade com link, pausa em férias; `mensagens` no canal e `crise-e-seguranca` herda o horário |
| 17 | Sono e atividade de wearables | [`relogio-e-sono`](./modulos/relogio-e-sono.md) | Open Wearables em São Paulo, resumo diário e revogação; `registros-do-paciente` na linha do tempo e `consentimento-e-lgpd` na autorização |
| 18 | Agenda e orientações no próprio assistente | [`assistente-do-paciente`](./modulos/assistente-do-paciente.md) | Claude ou ChatGPT só do lado do paciente, escopo restrito; `agenda-e-sessao`, `tarefas-e-escalas` e `crise-e-seguranca` como fontes; sem prontuário nem diário |
| 19 | Plano de segurança a um toque | [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | 6 passos, botão fixo, offline após aberto, CVV 188 e SAMU 192 |
| 20 | Alertas de crise sem plantão | [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | Gatilhos, resumo no horário configurado e painel de resposta; `mensagens` na entrega |
| 21 | Briefing de 60 segundos | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Resumo curto com trechos literais e citações; `ia-e-creditos` no resumo e `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao` e `prontuario` como fontes |
| 22 | Linha do tempo do paciente | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Sessões, diário, escalas e wearables em 30, 90 ou 365 dias e padrões descritivos sem IA generativa; `registros-do-paciente`, `tarefas-e-escalas`, `agenda-e-sessao` e `relogio-e-sono` como fontes |
| 23 | Pergunte ao histórico | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Perguntas em português com trechos e links; sem fonte responde que não encontrou; `ia-e-creditos` na busca com citações |
| 24 | Pauta antes da consulta | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Tópicos do paciente, sugestão por `ia-e-creditos`, edição e decisão de compartilhar, separada do resumo automático |
| 25 | Confirmar sessão e pagar por Pix | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Confirmação e ponto de extensão de status de pagamento aqui; `financeiro-do-consultorio` acopla Pix, recibo e indicador de quem pagou; `mensagens` no lembrete |
| 26 | Agenda com confirmação no WhatsApp | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Agenda, recorrentes, bloqueios e confirmação por botão; `mensagens` no lembrete de utilidade sem conteúdo clínico |
| 27 | Google Meet integrado | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Link gerado na agenda e enviado no lembrete (página da sessão, não a URL direta do Meet) |
| 28 | Transcrição opcional por créditos | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Groq com consentimento, áudio apagado depois de transcrever, 1 crédito por sessão de até 60 minutos; `agenda-e-sessao` na gravação e `consentimento-e-lgpd` no consentimento |
| 29 | Saldo de créditos à vista | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Saldo visível, custo antes de gravar, recarga automática opcional e validade definida na compra |
| 30 | Agenda completa | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Dia, semana e mês, bloqueios com conflito, grupos com registro por pessoa, Google Agenda e pedidos da página pública |
| 31 | Falta e cancelamento | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Faltou, cancelou em cima da hora ou avisou antes; `ficha-contrato-e-documentos` no combinado e `financeiro-do-consultorio` na cobrança |
| 32 | Rascunho de evolução revisável | [`prontuario`](./modulos/prontuario.md) | Revisão, edição e assinatura humanas; `ia-e-creditos` gera o rascunho e `agenda-e-sessao` entrega a casca `Sessão` |
| 33 | Ditado pelo navegador | [`prontuario`](./modulos/prontuario.md) | Reconhecimento de voz local, sem IA externa e sem créditos |
| 34 | Prontuário em duas camadas | [`prontuario`](./modulos/prontuario.md) | Prontuário formal (20 anos) e registro documental privado (5 anos), cada um com permissões e prazos próprios |
| 35 | Documentos psicológicos | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Declaração, atestado, relatório, laudo e parecer na estrutura do CFP, assinatura eletrônica simples com trilha e PDF |
| 36 | Arquivos e testes | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Upload dos dois lados, pasta exclusiva de testes, criptografia em São Paulo e entrada na exportação completa |
| 37 | Modelos do seu jeito | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Evolução livre, SOAP, DAP e BIRP, anamnese, contratos e mensagens; lidos por `prontuario` e `mensagens` via gancho neutro |
| 38 | Encerrar o atendimento | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Registro obrigatório, reabrir e encerrados; aviso de pagamento em `financeiro-do-consultorio` e guarda em `prontuario` |
| 39 | Relatório para o psiquiatra | [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Link com senha e prazo, somente leitura, sem conta para o psiquiatra, com registro de quem abriu; fontes em `registros-do-paciente`, `tarefas-e-escalas`, `relogio-e-sono` e `consentimento-e-lgpd` |
| 40 | Área própria do psiquiatra | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md) e `docs/DECISOES.md`: área médica fora do pedido e do protótipo; terceiro cofre apenas reservado no desenho |
| 41 | Exame do Estado Mental estruturado | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; fora do pedido e do protótipo |
| 42 | Prescrição com SNCR | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; Memed fica decidida apenas para a área futura |
| 43 | Alertas de exames por medicação | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; fora do pedido e do protótipo |
| 44 | Linha do tempo com diário e wearables | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): é a versão do psiquiatra; os dados do paciente já são expostos em `relatorio-para-psiquiatra` |
| 45 | Nota de passagem consentida | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; a camada consentida já fica reservada em `consentimento-e-lgpd` |
| 46 | Teleconsulta conforme o CFM | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; a sessão online do psicólogo está em `agenda-e-sessao` |
| 47 | Assinatura ICP-Brasil em nuvem | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): área própria do psiquiatra; documentos e contratos do psicólogo usam assinatura eletrônica simples com trilha em `ficha-contrato-e-documentos` |
| 48 | Registro de uso de IA | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): registro médico da área do psiquiatra; no psicólogo, `prontuario` carimba o apoio de IA antes da assinatura |
| 49 | Recibo para reembolso | fora do escopo | Seção 7 de [MODULOS.md](./MODULOS.md): recibo médico com CRM, RQE e TUSS; recibos e notas do psicólogo ficam em `financeiro-do-consultorio` |
| 50 | Cobrança antecipada e pacotes | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Link Pix ou Pix Automático pelo Asaas, pacotes com saldo, inadimplência e recibo automático |
| 51 | Receita Saúde em lote | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Um recibo por pagamento, CPF dos dois lados, lote de até 1.000 linhas, pendências antes de emitir e cancelamento em 10 dias |
| 52 | Sair quando quiser, levando tudo | [`assinatura-da-plataforma`](./modulos/assinatura-da-plataforma.md) | Cancelamento em um clique e casca `Exportar e cancelar`; `consentimento-e-lgpd` executa a exportação completa pelo gancho de saída |
| 53 | Clínica híbrida | [`clinica`](./modulos/clinica.md) | Equipe, recepção sem dado clínico, agenda multi-profissional, salas, financeiro e repasses; `assinatura-da-plataforma` no plano Clínica; psiquiatra apenas reservado para o futuro |
| 54 | Plano de topo | [`assinatura-da-plataforma`](./modulos/assinatura-da-plataforma.md) | Catálogo e gate do plano de topo com wearables e suporte prioritário em escopo; prescrição sem anúncios fica fora com a área do psiquiatra |
| 55 | Visão do mês | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Recebido, a receber, em atraso, despesas, resultado e previsão do período corrente, com o que resolver agora |
| 56 | Quem deve e cobrança em grupo | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Filtros de atraso, a receber e recebidas, cobrança em grupo, Pix, cartão ou boleto e baixa manual |
| 57 | Despesas e livro-caixa | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Categoria, repetição recorrente, aviso antes de vencer, comprovante e marcação do livro-caixa |
| 58 | Extrato e relatórios | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Extrato em PDF ou planilha e relatórios de faltas, sessões, horários, valor médio, recebido por paciente e resumo anual |
| 59 | Nota fiscal para quem tem CNPJ | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Emissão automática ou em grupo, motivo de recusa da prefeitura, envio ao paciente e alternância com o Receita Saúde |
| 60 | Pagamentos e documentos no app | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Pix em aberto, recibos, arquivo para imposto e reembolso; documentos recebidos e enviados vêm de `ficha-contrato-e-documentos` |
| 61 | Quem parou de vir | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | 30, 60 ou 90 dias sem sessão marcada, mensagem em grupo, marcar volta ou encerrar; `agenda-e-sessao` pluga a detecção e a oferta |
| 62 | Repasses | [`clinica`](./modulos/clinica.md) | Regra por porcentagem ou hora de sala, cálculo só sobre o recebido, sessões que entraram na conta e registro do pagamento |
| 63 | Salas | [`clinica`](./modulos/clinica.md) | Ocupação por hora e profissional, reserva avulsa ou semanal, aviso de conflito, horários que sobram e hora de sala no repasse |
| 64 | Dados no Brasil e criptografados | [`fundacao`](./modulos/fundacao.md) | Supabase em São Paulo, RLS por profissional e cofre, criptografia em trânsito e repouso, trilha de auditoria e backup com recuperação de até 1 hora |
| 65 | IA com pseudonimização e citações | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Nome, CPF e contatos removidos antes da IA; LLM na AWS em São Paulo, embeddings no servidor próprio em São Paulo e citação da fonte em toda resposta |
| 66 | Três cofres de sigilo | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Dois cofres ativos (psicólogo e camada consentida) e o terceiro cofre do psiquiatra apenas reservado no desenho; regras no banco via RLS de `fundacao` |
| 67 | Controles NGS2 | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Segundo fator, sessão de 15 minutos e papéis aqui; registros imutáveis e adendos em `prontuario`; RLS e trilha completa em `fundacao` |

Conferência desta matriz: 67 linhas, 57 com link de módulo e 10 marcadas fora do escopo; os 57 links de módulo correspondem um a um à coluna "Módulo responsável" da tabela 4 de [MODULOS.md](./MODULOS.md).

## 3. Matriz do Inventário do Protótipo (125/125)

Nomes exatos de `docs/prototipo/INVENTARIO.md`, caminho exato do arquivo real em `docs/prototipo/telas/` conferido no disco e um único módulo responsável (link relativo `./modulos/<slug>.md`). Telas de outros módulos que aparecem como consumidoras ou plugues ficam na coluna de observação, sem duplicar o dono.

### 3.1 Telas (91)

| # | Nome no INVENTARIO.md | Seção do inventário | Caminho real | Módulo responsável | Motivo/observação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Entrar | Psicólogo (web) | `docs/prototipo/telas/psicologo-entrar.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Login do psicólogo; o estado de sessão expirada (15 minutos) vem embutido neste arquivo, sem tela separada |
| 2 | Código de acesso | Psicólogo (web) | `docs/prototipo/telas/psicologo-codigo.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Segunda etapa do login com código do autenticador e código de reserva |
| 3 | Ativar código de acesso | Psicólogo (web) | `docs/prototipo/telas/psicologo-ativar-codigo.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Ativação do segundo fator na primeira entrada |
| 4 | Criar conta | Psicólogo (web) | `docs/prototipo/telas/psicologo-criar-conta.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Nome, CRP e abordagem; também é destino do CTA do site |
| 5 | Hoje (âncora) | Psicólogo (web) | `docs/prototipo/telas/psicologo-hoje.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Casca dona; quadro de avisos de risco plugado por `crise-e-seguranca` e ações de sessão por `agenda-e-sessao` |
| 6 | Agenda | Psicólogo (web) | `docs/prototipo/telas/psicologo-agenda.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Casca dona; pagamento por Pix, recibo e indicador de quem pagou plugados por `financeiro-do-consultorio` |
| 7 | Agendamento online | Psicólogo (web) | `docs/prototipo/telas/psicologo-agenda-online.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Configuração da página pública, horários abertos e pedidos; CVV 188 de `crise-e-seguranca` |
| 8 | Em atendimento | Psicólogo (web) | `docs/prototipo/telas/psicologo-pacientes.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca dona com dados cadastrais, status e filtros; slots de humor e registros (`registros-do-paciente`), próxima sessão e faltas (`agenda-e-sessao`) e pagamento e valor em aberto (`financeiro-do-consultorio`) |
| 9 | Fila de espera | Psicólogo (web) | `docs/prototipo/telas/psicologo-pacientes-espera.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Fila base; oferta com horário livre plugada por `agenda-e-sessao` e envio por `mensagens` |
| 10 | Sem sessão marcada | Psicólogo (web) | `docs/prototipo/telas/psicologo-pacientes-sem-sessao.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca base de 30, 60 ou 90 dias; detecção e oferta de horário livre plugadas por `agenda-e-sessao` e mensagem por `mensagens` |
| 11 | Encerrados | Psicólogo (web) | `docs/prototipo/telas/psicologo-pacientes-encerrados.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca de status e encerramento base; guarda plugada por `prontuario` e valor em aberto e aviso de pagamento por `financeiro-do-consultorio` |
| 12 | Novo paciente, cadastro | Psicólogo (web) | `docs/prototipo/telas/psicologo-novo-paciente.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Cadastro completo em duas colunas, com preencher agora ou pedir por link |
| 13 | Novo paciente, acompanhamento | Psicólogo (web) | `docs/prototipo/telas/psicologo-novo-paciente-registro.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Segunda etapa base e envio do convite; escolhas de registro e sinais plugadas por `registros-do-paciente` |
| 14 | Importar pacientes | Psicólogo (web) | `docs/prototipo/telas/psicologo-importar.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Mapeamento de colunas, ajuste de CPF e junção de repetidos antes de importar |
| 15 | Resumo | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-resumo.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Visão consolidada do paciente, com pauta compartilhada, pendências e escalas; blocos de sessão e pagamento entram por slot de `agenda-e-sessao` e `financeiro-do-consultorio`; abre o painel `Registro do paciente` de `registros-do-paciente` |
| 16 | Linha do tempo | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-linha-do-tempo.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Humor, sono, medicação e escalas em 30, 90 ou 365 dias, padrões descritivos sem IA generativa e exportação de imagem; consome `relogio-e-sono` e `tarefas-e-escalas` |
| 17 | Prontuário | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-prontuario.html` | [`prontuario`](./modulos/prontuario.md) | Evoluções assinadas, link `Adicionar adendo` e interruptor para as anotações privadas |
| 18 | Anamnese | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-anamnese.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Avaliação inicial a partir da ficha do paciente |
| 19 | Anotações privadas | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-anotacoes.html` | [`prontuario`](./modulos/prontuario.md) | Registro documental privado, guarda de 5 anos e permissões próprias |
| 20 | Tarefas e escalas | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-tarefas.html` | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Seções `Aguardando` e `Respondidas` e abertura do painel `Enviar tarefa ou escala` |
| 21 | Plano de segurança | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-plano-seguranca.html` | [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | Plano do paciente em 6 passos, com CVV 188 e SAMU 192 |
| 22 | Sessões e pagamentos | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-sessoes.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Sessões e faltas vêm de `agenda-e-sessao`; pagamentos, combinado e valores são deste módulo |
| 23 | Documentos | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-documentos.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Para assinar, emitidos, arquivos e testes aplicados com pasta exclusiva |
| 24 | Escrever documento | Psicólogo (web) | `docs/prototipo/telas/psicologo-documento.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Estrutura do CFP por tipo, finalidade, entrega e devolução, e assinatura |
| 25 | Cadastro | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-cadastro.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Dados pessoais, contato de emergência, responsável legal e quem paga |
| 26 | Acompanhamento | Psicólogo (web) | `docs/prototipo/telas/psicologo-paciente-acompanhamento.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca; recebe plugues de protocolos e sinais (`registros-do-paciente`), transcrição e abordagem (`ia-e-creditos`), assistente (`assistente-do-paciente`) e guarda (`prontuario`) |
| 27 | Sessão | Psicólogo (web) | `docs/prototipo/telas/psicologo-sessao.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Casca dona; slot de evolução e rascunho plugado por `prontuario`; gravação e saldo em `ia-e-creditos` |
| 28 | Revisar evolução | Psicólogo (web) | `docs/prototipo/telas/psicologo-revisar-evolucao.html` | [`prontuario`](./modulos/prontuario.md) | Rascunho com sublinhado pontilhado, fontes e assinatura; rascunho gerado por `ia-e-creditos` |
| 29 | Visão geral | Psicólogo (web) | `docs/prototipo/telas/psicologo-financeiro.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Primeira aba de Financeiro, com recebido, a receber, atraso, despesas, sobra e o que resolver agora |
| 30 | Cobranças | Psicólogo (web) | `docs/prototipo/telas/psicologo-recebimentos.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Aba Cobranças de Financeiro; filtros, atraso, pacotes, registrar pagamento e cobrar pelo WhatsApp (envio por `mensagens`) |
| 31 | Despesas | Psicólogo (web) | `docs/prototipo/telas/psicologo-despesas.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Gastos por categoria, vencimento, repetição e livro-caixa |
| 32 | Extrato | Psicólogo (web) | `docs/prototipo/telas/psicologo-extrato.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Entradas e saídas com filtros e download para o contador |
| 33 | Recibos e notas | Psicólogo (web) | `docs/prototipo/telas/psicologo-receita-saude.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Receita Saúde em lote, pendências, cancelamento em 10 dias e arquivo do Carnê-Leão |
| 34 | Notas fiscais | Psicólogo (web) | `docs/prototipo/telas/psicologo-notas-fiscais.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Recusa da prefeitura, emissão em grupo, emitidas e envio ao paciente |
| 35 | Relatórios | Psicólogo (web) | `docs/prototipo/telas/psicologo-relatorios.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Faltas, sessões, horários ocupados, valor médio, recebido por paciente e resumo anual |
| 36 | Assinatura e créditos | Psicólogo (web) | `docs/prototipo/telas/psicologo-assinatura.html` | [`assinatura-da-plataforma`](./modulos/assinatura-da-plataforma.md) | Casca de planos e pagamento; bloco de saldo e pacotes plugado por `ia-e-creditos` |
| 37 | Configurações | Psicólogo (web) | `docs/prototipo/telas/psicologo-configuracoes.html` | [`mensagens`](./modulos/mensagens.md) | Casca de WhatsApp e preferências; seções de horário dos avisos (`crise-e-seguranca`) e de Google Meet e Google Agenda (`agenda-e-sessao`) plugadas por slot |
| 38 | Cobrança | Psicólogo (web) | `docs/prototipo/telas/psicologo-cobranca.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Configuração de cobrança: conta, formas aceitas, faltas, atrasos e impostos |
| 39 | Modelos | Psicólogo (web) | `docs/prototipo/telas/psicologo-modelos.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Modelos de evolução, anamnese, contratos e mensagens; lidos por `prontuario` e pelo gancho neutro de `mensagens` |
| 40 | Histórico de acessos | Psicólogo (web) | `docs/prototipo/telas/psicologo-acessos.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Casca; seções de compartilhamento e de quem viu o quê plugadas por `consentimento-e-lgpd` |
| 41 | Exportar e cancelar | Psicólogo (web) | `docs/prototipo/telas/psicologo-exportar.html` | [`assinatura-da-plataforma`](./modulos/assinatura-da-plataforma.md) | Casca e cancelamento; destino do gancho de exportação completa plugado por `consentimento-e-lgpd` |
| 42 | Equipe | Clínica (web) | `docs/prototipo/telas/clinica-equipe.html` | [`clinica`](./modulos/clinica.md) | Profissionais e recepção, papéis e convite; identidade e sessão operadas com `contas-e-acesso` |
| 43 | Agenda da clínica | Clínica (web) | `docs/prototipo/telas/clinica-agenda.html` | [`clinica`](./modulos/clinica.md) | Grade do dia por profissional, tela principal da recepção sem dado clínico |
| 44 | Pacientes | Clínica (web) | `docs/prototipo/telas/clinica-pacientes.html` | [`clinica`](./modulos/clinica.md) | Busca por profissional e pendência de cadastro, sem conteúdo clínico |
| 45 | Fila de espera | Clínica (web) | `docs/prototipo/telas/clinica-pacientes-espera.html` | [`clinica`](./modulos/clinica.md) | Fila multi-profissional; oferta de horário usa `pacientes-e-vinculo`, `agenda-e-sessao` e `mensagens` |
| 46 | Salas | Clínica (web) | `docs/prototipo/telas/clinica-salas.html` | [`clinica`](./modulos/clinica.md) | Ocupação por hora e profissional, conflito e horas que sobram |
| 47 | Financeiro da clínica | Clínica (web) | `docs/prototipo/telas/clinica-financeiro.html` | [`clinica`](./modulos/clinica.md) | Recebido, a receber, em atraso, despesas e repasses previstos, sem detalhe individual de cobrança |
| 48 | Repasses | Clínica (web) | `docs/prototipo/telas/clinica-repasses.html` | [`clinica`](./modulos/clinica.md) | Repasse por profissional, combinado por porcentagem ou hora de sala e registro do pagamento |
| 49 | Relatórios | Clínica (web) | `docs/prototipo/telas/clinica-relatorios.html` | [`clinica`](./modulos/clinica.md) | Salas ocupadas, sessões, faltas e valores por profissional, com filtro de período |
| 50 | Dados da clínica | Clínica (web) | `docs/prototipo/telas/clinica-dados.html` | [`clinica`](./modulos/clinica.md) | Nome, CNPJ, endereço e plano lido do gate de `assinatura-da-plataforma` |
| 51 | Página de agendamento | Paciente (celular) | `docs/prototipo/telas/paciente-agendar.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Horários abertos, pedido e fila; nota do CVV 188 de `crise-e-seguranca` |
| 52 | Convite | Paciente (celular) | `docs/prototipo/telas/paciente-convite.html` | [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Casca de entrada sem senha; dados do convite plugados por `pacientes-e-vinculo` |
| 53 | O que compartilhar | Paciente (celular) | `docs/prototipo/telas/paciente-compartilhar.html` | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Consentimento granular por tipo de dado e autorização de wearables |
| 54 | Lembretes | Paciente (celular) | `docs/prototipo/telas/paciente-lembretes.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Horário, frequência e pausa dos lembretes; entrega por `mensagens` |
| 55 | Ficha | Paciente (celular) | `docs/prototipo/telas/paciente-ficha.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Dados cadastrais preenchidos pelo paciente pelo link |
| 56 | Ficha, perguntas | Paciente (celular) | `docs/prototipo/telas/paciente-ficha-perguntas.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Anamnese pelo link, com resposta escrita ou por voz |
| 57 | Contrato | Paciente (celular) | `docs/prototipo/telas/paciente-contrato.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Contrato terapêutico lido e assinado no celular, com PDF |
| 58 | Hoje (âncora) | Paciente (celular) | `docs/prototipo/telas/paciente-hoje.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Casca dona do registro do dia; cartões de próxima sessão (`agenda-e-sessao`) e de tarefa pendente (`tarefas-e-escalas`) plugados por slot; botão fixo de ajuda de `crise-e-seguranca` |
| 59 | Diário do dia | Paciente (celular) | `docs/prototipo/telas/paciente-diario.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Diário multi-eixo de ciclagem bipolar em menos de 60 segundos |
| 60 | Medicação e foco | Paciente (celular) | `docs/prototipo/telas/paciente-medicacao-foco.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Dose, efeito, janela de foco, rebote, apetite, sono e microtarefas |
| 61 | Gravar pensamento | Paciente (celular) | `docs/prototipo/telas/paciente-gravar.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Gravação do áudio curto; transcrição e estruturação por `ia-e-creditos` |
| 62 | Revisar pensamento | Paciente (celular) | `docs/prototipo/telas/paciente-revisar-pensamento.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Estrutura sugerida pela IA para o paciente conferir e corrigir; apoio de `ia-e-creditos` |
| 63 | Cartão DBT | Paciente (celular) | `docs/prototipo/telas/paciente-cartao-dbt.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Impulsos e emoções de 0 a 5 e checklist de habilidades do dia |
| 64 | Responder escala | Paciente (celular) | `docs/prototipo/telas/paciente-escala.html` | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Uma pergunta por vez; item de autoagressão aciona o plano de `crise-e-seguranca` |
| 65 | Tarefas | Paciente (celular) | `docs/prototipo/telas/paciente-tarefas.html` | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Lista do que está pendente, com botão fixo de ajuda de `crise-e-seguranca` |
| 66 | Abrir tarefa | Paciente (celular) | `docs/prototipo/telas/paciente-tarefa.html` | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Leitura, execução e resposta em texto ou áudio |
| 67 | Plano de segurança | Paciente (celular) | `docs/prototipo/telas/paciente-plano-seguranca.html` | [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | Plano a um toque com CVV 188 e SAMU 192, acessível offline após aberto |
| 68 | Minha sessão | Paciente (celular) | `docs/prototipo/telas/paciente-sessao.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Confirmar presença, remarcar e entrar na chamada; pagamento é de `financeiro-do-consultorio` e pauta de `briefing-e-historico` |
| 69 | Remarcar | Paciente (celular) | `docs/prototipo/telas/paciente-remarcar.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Escolha de outro horário aberto, com confirmação pelo app |
| 70 | Pagar com Pix | Paciente (celular) | `docs/prototipo/telas/paciente-pix.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Valor, QR Pix, copiar código, vencimento e alternativa de cartão |
| 71 | Pagamentos | Paciente (celular) | `docs/prototipo/telas/paciente-pagamentos.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Pix em aberto, pagos, recibos e arquivos de imposto e reembolso |
| 72 | Pauta | Paciente (celular) | `docs/prototipo/telas/paciente-pauta.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Tópicos do paciente, sugestão por `ia-e-creditos` e decisão de mostrar ao psicólogo |
| 73 | Meu histórico | Paciente (celular) | `docs/prototipo/telas/paciente-historico.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Própria evolução em gráfico, a partir das consultas de `registros-do-paciente` |
| 74 | Enviar ao psiquiatra | Paciente (celular) | `docs/prototipo/telas/paciente-enviar-psiquiatra.html` | [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Período, prazo, senha, blocos consentidos e geração do link |
| 75 | Conectar relógio | Paciente (celular) | `docs/prototipo/telas/paciente-relogio.html` | [`relogio-e-sono`](./modulos/relogio-e-sono.md) | Apple Health ou Health Connect, o que será lido e revogação; exibição dependente do gate do Plano de topo de `assinatura-da-plataforma` |
| 76 | Conectar assistente | Paciente (celular) | `docs/prototipo/telas/paciente-assistente.html` | [`assistente-do-paciente`](./modulos/assistente-do-paciente.md) | Ligar Claude ou ChatGPT, ver o que acessa e desligar; escopo restrito e fontes em `agenda-e-sessao`, `tarefas-e-escalas` e `crise-e-seguranca` |
| 77 | Perfil e meus dados | Paciente (celular) | `docs/prototipo/telas/paciente-perfil.html` | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Entrada para permissões, exportação do paciente, lembretes, relógio, assistente, documentos e histórico de acesso |
| 78 | Documentos | Paciente (celular) | `docs/prototipo/telas/paciente-documentos.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Contrato terapêutico, recebidos, enviados pelo paciente e envio de arquivo; integra a área de documentos de #60 |
| 79 | Quem viu meus dados | Paciente (celular) | `docs/prototipo/telas/paciente-quem-viu.html` | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Quem acessou, o quê e quando, incluindo psicólogo, psiquiatra leitor e assistente conectado |
| 80 | Abrir relatório | Relatório para o psiquiatra (web) | `docs/prototipo/telas/relatorio-abrir.html` | [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Abertura por senha, sem conta, com aviso de prazo e de senha errada |
| 81 | Relatório | Relatório para o psiquiatra (web) | `docs/prototipo/telas/relatorio.html` | [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Leitura somente leitura de ciclagem, sono, medicação e escalas do período |
| 82 | Início | Site (web) | `docs/prototipo/telas/site-inicio.html` | [`site-publico`](./modulos/site-publico.md) | Página inicial pública com os pilares e o CTA de criar conta |
| 83 | Preços | Site (web) | `docs/prototipo/telas/site-precos.html` | [`site-publico`](./modulos/site-publico.md) | Comparação de planos lida de `assinatura-da-plataforma` e bloco de créditos de `ia-e-creditos` pelo contrato neutro de `fundacao` |
| 84 | Segurança e privacidade | Site (web) | `docs/prototipo/telas/site-seguranca.html` | [`site-publico`](./modulos/site-publico.md) | Onde ficam os dados, o que a IA recebe e não faz, sem prometer 100% no Brasil |
| 85 | Termos de uso | Site (web) | `docs/prototipo/telas/site-termos.html` | [`site-publico`](./modulos/site-publico.md) | Rascunho dependente de revisão de advogado; seção de emergências com CVV 188 e SAMU 192 de `crise-e-seguranca` pelo contrato neutro |
| 86 | Política de privacidade | Site (web) | `docs/prototipo/telas/site-privacidade.html` | [`site-publico`](./modulos/site-publico.md) | Rascunho dependente de revisão de advogado; prazos de guarda de `consentimento-e-lgpd` |
| 87 | Contas | Administração interna (web) | `docs/prototipo/telas/admin-contas.html` | [`administracao-interna`](./modulos/administracao-interna.md) | Busca de psicólogos e clínicas por nome, CRP ou e-mail, sem conteúdo clínico |
| 88 | Conta | Administração interna (web) | `docs/prototipo/telas/admin-conta.html` | [`administracao-interna`](./modulos/administracao-interna.md) | CRP, plano, créditos, confirmar CRP, mudar plano, ajustar e suspender; mudança de plano pela porta de `assinatura-da-plataforma` |
| 89 | Cobranças | Administração interna (web) | `docs/prototipo/telas/admin-cobrancas.html` | [`administracao-interna`](./modulos/administracao-interna.md) | Cobranças da plataforma (assinaturas e pacotes de créditos) com falha e estorno; nunca financeiro do consultório |
| 90 | Falhas | Administração interna (web) | `docs/prototipo/telas/admin-falhas.html` | [`administracao-interna`](./modulos/administracao-interna.md) | Falhas de transcrição (`ia-e-creditos`) e de WhatsApp (`mensagens`) com reprocessamento e sem conteúdo clínico |
| 91 | Pedidos de dados | Administração interna (web) | `docs/prototipo/telas/admin-pedidos-de-dados.html` | [`administracao-interna`](./modulos/administracao-interna.md) | Acompanhamento de pedidos de exportação e exclusão; execução conjunta com `consentimento-e-lgpd` |

Conferência: 41 + 9 + 29 + 2 + 5 + 5 = 91 telas, 91 caminhos distintos.

### 3.2 Painéis laterais (19)

| # | Nome no INVENTARIO.md | Seção do inventário | Caminho real | Módulo responsável | Motivo/observação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 92 | Resposta de risco | Psicólogo (web) | `docs/prototipo/telas/painel-resposta-de-risco.html` | [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | Aberto por `Hoje (âncora)` do psicólogo; página de fundo e painel no mesmo arquivo |
| 93 | Marcar sessão | Psicólogo (web) | `docs/prototipo/telas/painel-marcar-sessao.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Individual, casal ou grupo, recorrência, valor e aviso pelo WhatsApp (`mensagens`) |
| 94 | Bloquear horário | Psicólogo (web) | `docs/prototipo/telas/painel-bloquear-horario.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Motivo, repetição e aviso de conflito com sessão existente |
| 95 | Registrar falta | Psicólogo (web) | `docs/prototipo/telas/painel-falta.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Faltou, cancelou em cima da hora ou avisou antes, com cobrança conforme o contrato e envio por `mensagens` |
| 96 | Oferecer horário | Psicólogo (web) | `docs/prototipo/telas/painel-oferecer-horario.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca base; horário livre plugado por `agenda-e-sessao` e envio por `mensagens`; reutilizado pela fila da clínica |
| 97 | Perguntar ao histórico | Psicólogo (web) | `docs/prototipo/telas/painel-perguntar-ao-historico.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Pergunta em português, resposta com trechos e `De onde veio`; busca de `ia-e-creditos` |
| 98 | Registro do paciente | Psicólogo (web) | `docs/prototipo/telas/painel-registro-do-paciente.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Um dia do paciente em detalhe; aberto por `Resumo`, `Linha do tempo`, `Revisar evolução` e `Perguntar ao histórico` |
| 99 | Enviar tarefa ou escala | Psicólogo (web) | `docs/prototipo/telas/painel-enviar-tarefa.html` | [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Escolha de escala ou tarefa, prazo e expectativa de resposta; link e lembrete por `mensagens` |
| 100 | Adicionar adendo | Psicólogo (web) | `docs/prototipo/telas/painel-adendo.html` | [`prontuario`](./modulos/prontuario.md) | Adendo assinado sem apagar o original, aberto sobre `Prontuário` |
| 101 | Novo documento | Psicólogo (web) | `docs/prototipo/telas/painel-novo-documento.html` | [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Tipo de documento e o que vai para assinatura do paciente |
| 102 | Encerrar atendimento | Psicólogo (web) | `docs/prototipo/telas/painel-encerrar-atendimento.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Casca dona; guarda plugada por `prontuario` e aviso de pagamento em aberto por `financeiro-do-consultorio` |
| 103 | O que é compartilhado | Psicólogo (web) | `docs/prototipo/telas/painel-o-que-e-compartilhado.html` | [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Mapa do que o paciente compartilha, aberto sobre `Acompanhamento`; inclui a linha do relógio (`relogio-e-sono`) e a do assistente (`assistente-do-paciente`) |
| 104 | Nova cobrança | Psicólogo (web) | `docs/prototipo/telas/painel-nova-cobranca.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Sessão, pacote ou mensalidade, valor, vencimento, Pix, cartão ou boleto e lembrete pelo WhatsApp |
| 105 | Cobrar várias pessoas | Psicólogo (web) | `docs/prototipo/telas/painel-cobrar-varios.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Cobrança em grupo com mensagem e escolha de quando enviar |
| 106 | Registrar pagamento | Psicólogo (web) | `docs/prototipo/telas/painel-registrar-pagamento.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Baixa manual de pagamento recebido por fora, com comprovante e sem duplicar cobrança |
| 107 | Nova despesa | Psicólogo (web) | `docs/prototipo/telas/painel-nova-despesa.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Descrição, valor, vencimento, categoria, repetição, comprovante e livro-caixa |
| 108 | Comprar créditos | Psicólogo (web) | `docs/prototipo/telas/painel-comprar-creditos.html` | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Pacotes de 20, 50 e 100 créditos aberto sobre `Assinatura e créditos` |
| 109 | Convidar para a equipe | Clínica (web) | `docs/prototipo/telas/painel-convidar-equipe.html` | [`clinica`](./modulos/clinica.md) | Nome, e-mail e papel; emissão, aceite e revogação do convite em `contas-e-acesso` |
| 110 | Reservar sala | Clínica (web) | `docs/prototipo/telas/painel-reservar-sala.html` | [`clinica`](./modulos/clinica.md) | Sala, profissional, dia e horário, avulsa ou semanal, ligada ao repasse |

Conferência: 17 painéis do psicólogo + 2 da clínica = 19, 19 caminhos distintos.

### 3.3 Estados (15)

Rótulos canônicos de `docs/plano/MODULOS.md`, seção 5.8, que detalham a lista em prosa de `docs/prototipo/INVENTARIO.md`.

| # | Nome no INVENTARIO.md | Categoria | Caminho real | Módulo responsável | Motivo/observação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 111 | Vazio: Hoje do psicólogo | Vazio | `docs/prototipo/telas/psicologo-hoje-vazio.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Sem sessão hoje, com estado padrão dos slots; sem aviso de risco de `crise-e-seguranca` |
| 112 | Vazio: Pacientes | Vazio | `docs/prototipo/telas/psicologo-pacientes-vazio.html` | [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Convite ao primeiro paciente na casca `Em atendimento` |
| 113 | Vazio: Linha do tempo | Vazio | `docs/prototipo/telas/psicologo-linha-do-tempo-vazio.html` | [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Paciente sem dados no recorte; sem gráfico inventado |
| 114 | Vazio: Hoje do paciente | Vazio | `docs/prototipo/telas/paciente-hoje-vazio.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Convite ao primeiro registro e bloco `Antes da sessão`; slot de próxima sessão de `agenda-e-sessao` |
| 115 | Carregando: lista | Carregando | `docs/prototipo/telas/estado-carregando-lista.html` | [`fundacao`](./modulos/fundacao.md) | Padrão visual de carregamento de lista; a lista concreta fica no módulo dono |
| 116 | Carregando: gráfico | Carregando | `docs/prototipo/telas/estado-carregando-grafico.html` | [`fundacao`](./modulos/fundacao.md) | Padrão visual de carregamento de gráfico; gráfico concreto em `briefing-e-historico`, `relogio-e-sono` ou `financeiro-do-consultorio` |
| 117 | Carregando: Preparando o rascunho | Carregando | `docs/prototipo/telas/estado-preparando-rascunho.html` | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Estado em parceria com `prontuario`, que mantém a evolução em rascunho até o texto chegar |
| 118 | Erro ou limite: falha na transcrição | Erro ou limite | `docs/prototipo/telas/estado-erro-transcricao.html` | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Gravação salva e nenhum crédito usado; ações de tentar de novo ou escrever a evolução; parceiros `prontuario` e `agenda-e-sessao` |
| 119 | Erro ou limite: sessão sem créditos | Erro ou limite | `docs/prototipo/telas/psicologo-sem-creditos.html` | [`ia-e-creditos`](./modulos/ia-e-creditos.md) | Aviso na casca `Sessão` com link para `Comprar créditos`, sem bloquear a sessão presencial |
| 120 | Erro ou limite: sem internet | Erro ou limite | `docs/prototipo/telas/paciente-sem-internet.html` | [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Registros salvos localmente e enviados depois; botão fixo de ajuda de `crise-e-seguranca` permanece |
| 121 | Erro ou limite: Pix vencido | Erro ou limite | `docs/prototipo/telas/paciente-pix-vencido.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Código vencido com ação de gerar novo código e pagar com cartão |
| 122 | Erro ou limite: link do relatório vencido | Erro ou limite | `docs/prototipo/telas/relatorio-vencido.html` | [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Link expirado ou revogado sem expor nome, período ou conteúdo clínico |
| 123 | Depois da ação: Pix pago | Depois da ação | `docs/prototipo/telas/paciente-pix-pago.html` | [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Confirmação de pagamento com download do recibo |
| 124 | Depois da ação: pedido de sessão enviado | Depois da ação | `docs/prototipo/telas/paciente-agendar-enviado.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Estado posterior ao pedido da página pública; confirmação chega por `mensagens` |
| 125 | Depois da ação: sessão na hora da chamada | Depois da ação | `docs/prototipo/telas/paciente-sessao-na-hora.html` | [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Estado posterior ao horário da sessão online, com `Entrar na chamada` liberado na janela |

Conferência: 4 vazios + 3 carregando + 5 erros ou limites + 3 depois da ação = 15 estados, 15 caminhos distintos.

### 3.4 Arquivos de suporte fora dos 125

Existem em `docs/prototipo/telas/` e não são contados no inventário: `index.html`, `jornada.html`, `movimento.html` e `ui-kit.html`. O `ui-kit.html` é a referência de design system citada em `fundacao`; os outros três são navegação e jornada do protótipo. Nenhum deles entra nos 125 artefatos.

## 4. Itens fora de escopo

Consolidado do que está marcado como fora, alinhado a `docs/DECISOES.md` e à seção 7 de [MODULOS.md](./MODULOS.md).

### 4.1 Funcionalidades do painel fora do escopo (10 de 67)

| # | Funcionalidade | Motivo |
| :--- | :--- | :--- |
| 40 | Área própria do psiquiatra | Fora deste pedido e do protótipo por decisão registrada; a psiquiatria entra por gatilho quando houver base médica e parceiro para testar |
| 41 | Exame do Estado Mental estruturado | Área própria do psiquiatra |
| 42 | Prescrição com SNCR | Área própria do psiquiatra; a Memed já decidida serve apenas a essa área futura |
| 43 | Alertas de exames por medicação | Área própria do psiquiatra |
| 44 | Linha do tempo com diário e wearables | Versão do psiquiatra; os dados do paciente já são expostos em `relatorio-para-psiquiatra` |
| 45 | Nota de passagem consentida | Área própria do psiquiatra; a camada consentida já fica reservada em `consentimento-e-lgpd` |
| 46 | Teleconsulta conforme o CFM | Área própria do psiquiatra |
| 47 | Assinatura ICP-Brasil em nuvem | Área própria do psiquiatra; documentos e contratos do psicólogo usam assinatura eletrônica simples com trilha em `ficha-contrato-e-documentos` |
| 48 | Registro de uso de IA | Registro médico da área do psiquiatra; no psicólogo, `prontuario` carimba o apoio de IA antes da assinatura |
| 49 | Recibo para reembolso | Recibo médico com CRM, RQE e TUSS; recibos e notas do psicólogo ficam em `financeiro-do-consultorio` |

### 4.2 Artefatos do inventário fora do escopo (0 de 125)

Nenhum dos 125 artefatos do protótipo fica fora: a área própria do psiquiatra está declarada em "Fora do protótipo" no `INVENTARIO.md` e não gerou arquivo em `docs/prototipo/telas/`. Todos os 125 são cobertos por módulo.

### 4.3 Outros itens fora do escopo que tocam o produto

- **Opção "100% processado no Brasil".** Decidida como não oferecida em `docs/DECISOES.md`; o site e a página de segurança deixam explícito onde ficam banco, arquivos, LLM e embeddings (São Paulo) e que a transcrição é externa com consentimento, sem prometer processamento integralmente em território nacional.
- **Conector de casos do psicólogo com Claude ou ChatGPT (MCP clínico).** Decidido como não fazer em `docs/DECISOES.md`; só existe a conexão do lado do paciente em `assistente-do-paciente`, com escopo restrito e sem prontuário, escalas ou interpretação de diário.
- **Convênios e faturamento TISS.** Fora do roadmap por decisão em `docs/DECISOES.md`; `financeiro-do-consultorio` emite recibo e nota fiscal prontos para reembolso, sem integração com operadoras.
- **Planos do psiquiatra (Pro e Elite) e prescrição sem anúncios.** Ficam fora com a área do psiquiatra; `assinatura-da-plataforma` cobre o plano de topo do psicólogo com wearables e suporte prioritário.
- **Redesenho visual fora do design system verde/azul.** Nenhum módulo propõe redesenho; `fundacao` entrega tokens e componentes em código.
- **Troca de stack ou de fornecedores decididos.** Expo, Next.js, Supabase em São Paulo, AWS Bedrock em São Paulo, embeddings em servidor próprio, Groq, API oficial do WhatsApp, Asaas, Open Wearables em São Paulo e Memed apenas para a área futura do psiquiatra ficam fixos; cada integração fica isolada no seu módulo.
- **Mídia paga nacional e operação de aquisição.** É operação comercial, não funcionalidade de produto; nenhum módulo de produto é criado para isso.
- **Execução de E2E neste momento e no CI automático.** A suíte E2E fica local e liberada, fora do CI automático, rodando no CI somente quando o Lucas autorizar; os testes unitários e de integração rodam no CI normal.

## 5. Resumo por módulo

Contagem de funcionalidades em que o módulo é responsável (tabela 4 de [MODULOS.md](./MODULOS.md)) e de artefatos do inventário em que o módulo é dono (seção 3 desta matriz). Os 21 arquivos de [modulos/](./modulos/) foram conferidos: todos existem e todos aparecem aqui.

| Módulo | Nome | Onda | Funcionalidades (#) | Telas | Painéis | Estados | Total de artefatos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [`fundacao`](./modulos/fundacao.md) | Fundação | 1 | 1 (#64) | 0 | 0 | 2 | 2 |
| [`contas-e-acesso`](./modulos/contas-e-acesso.md) | Contas e acesso | 2 | 2 (#1, #67) | 6 | 0 | 0 | 6 |
| [`mensagens`](./modulos/mensagens.md) | Mensagens | 3 | 0 | 1 | 0 | 0 | 1 |
| [`assinatura-da-plataforma`](./modulos/assinatura-da-plataforma.md) | Assinatura da plataforma | 3 | 2 (#52, #54) | 2 | 0 | 0 | 2 |
| [`pacientes-e-vinculo`](./modulos/pacientes-e-vinculo.md) | Pacientes e vínculo | 4 | 5 (#4, #7, #9, #38, #61) | 10 | 2 | 1 | 13 |
| [`consentimento-e-lgpd`](./modulos/consentimento-e-lgpd.md) | Consentimento e LGPD | 5 | 2 (#2, #66) | 3 | 1 | 0 | 4 |
| [`ficha-contrato-e-documentos`](./modulos/ficha-contrato-e-documentos.md) | Ficha, contrato e documentos | 6 | 5 (#5, #6, #35, #36, #37) | 7 | 1 | 0 | 8 |
| [`crise-e-seguranca`](./modulos/crise-e-seguranca.md) | Crise e segurança | 6 | 2 (#19, #20) | 2 | 1 | 0 | 3 |
| [`ia-e-creditos`](./modulos/ia-e-creditos.md) | IA e créditos | 6 | 3 (#28, #29, #65) | 0 | 1 | 3 | 4 |
| [`site-publico`](./modulos/site-publico.md) | Site público | 6 | 0 | 5 | 0 | 0 | 5 |
| [`registros-do-paciente`](./modulos/registros-do-paciente.md) | Registros do paciente | 7 | 6 (#3, #10, #11, #12, #13, #16) | 7 | 1 | 2 | 10 |
| [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md) | Tarefas e escalas | 7 | 2 (#14, #15) | 4 | 1 | 0 | 5 |
| [`agenda-e-sessao`](./modulos/agenda-e-sessao.md) | Agenda e sessão | 7 | 6 (#8, #25, #26, #27, #30, #31) | 6 | 3 | 2 | 11 |
| [`prontuario`](./modulos/prontuario.md) | Prontuário | 7 | 3 (#32, #33, #34) | 3 | 1 | 0 | 4 |
| [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md) | Financeiro do consultório | 8 | 8 (#50, #51, #55, #56, #57, #58, #59, #60) | 11 | 4 | 2 | 17 |
| [`relogio-e-sono`](./modulos/relogio-e-sono.md) | Relógio e sono | 8 | 1 (#17) | 1 | 0 | 0 | 1 |
| [`assistente-do-paciente`](./modulos/assistente-do-paciente.md) | Assistente do paciente | 8 | 1 (#18) | 1 | 0 | 0 | 1 |
| [`briefing-e-historico`](./modulos/briefing-e-historico.md) | Briefing e histórico | 9 | 4 (#21, #22, #23, #24) | 5 | 1 | 2 | 8 |
| [`relatorio-para-psiquiatra`](./modulos/relatorio-para-psiquiatra.md) | Relatório para o psiquiatra | 9 | 1 (#39) | 3 | 0 | 1 | 4 |
| [`clinica`](./modulos/clinica.md) | Clínica | 9 | 3 (#53, #62, #63) | 9 | 2 | 0 | 11 |
| [`administracao-interna`](./modulos/administracao-interna.md) | Administração interna | 10 | 0 | 5 | 0 | 0 | 5 |
| **Total** | **21 módulos** | — | **57** | **91** | **19** | **15** | **125** |

Somas por coluna: funcionalidades 1+2+0+2+5+2+5+2+3+0+6+2+6+3+8+1+1+4+1+3+0 = 57; telas 0+6+1+2+10+3+7+2+0+5+7+4+6+3+11+1+1+5+3+9+5 = 91; painéis 0+0+0+0+2+1+1+1+1+0+1+1+3+1+4+0+0+1+0+2+0 = 19; estados 2+0+0+0+1+0+0+0+3+0+2+0+2+0+2+0+0+2+1+0+0 = 15; total 2+6+1+2+13+4+8+3+4+5+10+5+11+4+17+1+1+8+4+11+5 = 125.

## 6. Verificação de integridade

Verificação determinística feita contra os arquivos do repositório (sem datas e sem alterar nenhum outro arquivo):

1. **Funcionalidades (67/67).** Os 67 nomes da matriz da seção 2 foram extraídos um a um do vetor `F` de `docs/funcionalidades/painel.html` e conferidos na ordem e na grafia exata: 67/67 presentes, 0 ausentes, 0 duplicados, 0 órfãos. Os 57 com link correspondem exatamente à coluna "Módulo responsável" da tabela 4 de [MODULOS.md](./MODULOS.md); os 10 restantes são exatamente os números 40 a 49 marcados "fora do escopo" nessa tabela, com motivo da seção 7.
2. **Artefatos do inventário (125/125).** Os 125 nomes da matriz da seção 3 reproduzem o `docs/prototipo/INVENTARIO.md`: 91 telas (41 psicólogo, 9 clínica, 29 paciente, 2 relatório ao psiquiatra, 5 site, 5 administração interna), 19 painéis laterais (17 do psicólogo no inventário e 2 da clínica) e 15 estados (4 vazio, 3 carregando, 5 erro ou limite, 3 depois da ação). 125/125 com módulo responsável, 0 fora, 0 órfãos.
3. **Caminhos reais.** Todos os 125 caminhos da coluna "Caminho real" existem em `docs/prototipo/telas/` e são distintos; o diretório tem 129 arquivos HTML, sendo os 4 de suporte (`index.html`, `jornada.html`, `movimento.html`, `ui-kit.html`) registrados na seção 3.4 fora dos 125. Nenhum caminho aponta para arquivo inexistente.
4. **Links de módulo.** Todos os links relativos `./modulos/<slug>.md` usados nas matrizes e no resumo apontam para os 21 arquivos existentes em `docs/plano/modulos/`: `administracao-interna`, `agenda-e-sessao`, `assinatura-da-plataforma`, `assistente-do-paciente`, `briefing-e-historico`, `clinica`, `consentimento-e-lgpd`, `contas-e-acesso`, `crise-e-seguranca`, `ficha-contrato-e-documentos`, `financeiro-do-consultorio`, `fundacao`, `ia-e-creditos`, `mensagens`, `pacientes-e-vinculo`, `prontuario`, `registros-do-paciente`, `relatorio-para-psiquiatra`, `relogio-e-sono`, `site-publico`, `tarefas-e-escalas`. Zero links quebrados e zero slugs fora dessa lista.
5. **Consistência com as seções 2 e 3 dos 21 módulos.** Cada funcionalidade da seção 2 desta matriz tem o mesmo dono apontado na seção 2 do módulo correspondente e na tabela 4 de [MODULOS.md](./MODULOS.md). Cada artefato da seção 3 tem o mesmo dono apontado na seção 3 do módulo correspondente e nas tabelas 5.1 a 5.8 de [MODULOS.md](./MODULOS.md), com telas e painéis compartilhados registrados como slot ou plugue na observação, sem segundo dono.
6. **Zero órfãos.** Nenhuma das 67 funcionalidades e nenhum dos 125 artefatos fica sem módulo responsável ou sem motivo de fora; nenhum dos 21 módulos fica sem pelo menos 1 artefato do inventário.

### 6.1 Notas de auditoria (divergências pequenas registradas sem editar outros arquivos)

- **Arquivos de referência ausentes no worktree.** `openspec/changes/plano-modulos/specs/planejamento-modulos/spec.md` e `openspec/changes/plano-modulos/design.md` não existem neste worktree (`openspec/` contém apenas `config.yaml`, `specs/.gitkeep` e `changes/archive/.gitkeep`). A verificação usou `MODULOS.md`, `DECISOES.md`, `ARQUITETURA.md`, `painel.html`, `INVENTARIO.md`, os arquivos reais de `telas/` e as seções 2 e 3 dos 21 módulos.
- **`mensagens` declara parceria em #56.** A seção 2 de `mensagens.md` lista "#56 Quem deve e cobrança em grupo" como parceria, mas a tabela 4 de `MODULOS.md` não cita `mensagens` nos parceiros de #56. O dono permanece [`financeiro-do-consultorio`](./modulos/financeiro-do-consultorio.md); não há mudança de responsabilidade nem órfão.
- **`mensagens` não cita #14 na seção 2.** A seção 2 de `mensagens.md` não lista "#14 Tarefas e leituras guiadas", mas a seção 3.2 do mesmo arquivo mapeia o painel `Enviar tarefa ou escala`. O dono de #14 permanece [`tarefas-e-escalas`](./modulos/tarefas-e-escalas.md).
- **Fora do escopo citado dentro de seções 2 de módulos.** `briefing-e-historico.md` lista #44 e `prontuario.md` lista #48 em suas seções 2, marcando-os como "fora de escopo" da área do psiquiatra. Ambos continuam fora na tabela 4 de `MODULOS.md` (linhas 44 e 48) e não entram na contagem de 57 funcionalidades cobertas; a menção é explicativa, sem duplicar dono.
- **Telas compartilhadas com um único dono.** Ficam como donos únicos: `Assinatura e créditos` e `Exportar e cancelar` (`assinatura-da-plataforma`, com plugues de `ia-e-creditos` e `consentimento-e-lgpd`); `Preços` (`site-publico`, lendo catálogo de `assinatura-da-plataforma` e créditos de `ia-e-creditos`); `Cobranças` e `Conta` da administração interna (`administracao-interna`, operando plano pela porta de `assinatura-da-plataforma`); `Dados da clínica` (`clinica`, lendo plano de `assinatura-da-plataforma`); `Em atendimento`, `Encerrados`, `Acompanhamento`, `Novo paciente, acompanhamento` e `Convite` (`pacientes-e-vinculo`, recebendo slots e o plugue de `contas-e-acesso`); `Sessão` (`agenda-e-sessao`, com slot de `prontuario` e gravação de `ia-e-creditos`); `Configurações` (`mensagens`, com seções de `crise-e-seguranca` e `agenda-e-sessao`); `Histórico de acessos` (`contas-e-acesso`, com plugue de `consentimento-e-lgpd`); `Oferecer horário` (`pacientes-e-vinculo`, reutilizado por `clinica`); `Registro do paciente` (`registros-do-paciente`, aberto por telas de `briefing-e-historico` e `prontuario`); `Relatório` e `Abrir relatório` (`relatorio-para-psiquiatra`). Nenhuma delas recebe segundo dono.
- **Nomes repetidos no inventário.** `Hoje (âncora)` aparece em Psicólogo e Paciente; `Fila de espera` em Psicólogo e Clínica; `Documentos` em Psicólogo e Paciente; `Relatórios` em Psicólogo e Clínica; `Cobranças` em Psicólogo e Administração interna; `Plano de segurança` em Psicólogo e Paciente. Cada linha da seção 3 traz a seção do inventário e o caminho real, então as ocorrências não se misturam.
- **Nome "Relatório (leitura)".** As seções 3.19 e 5.5 de `MODULOS.md` escrevem "Relatório (leitura)", enquanto o `INVENTARIO.md` usa o nome exato "Relatório". Esta matriz usa "Relatório", como o inventário, e mantém o arquivo `docs/prototipo/telas/relatorio.html`.
- **Estados em prosa no inventário.** A seção "Estados (15)" do `INVENTARIO.md` é uma lista em prosa; esta matriz usa os 15 rótulos canônicos da seção 5.8 de `MODULOS.md`, que detalham a mesma lista, e os liga a arquivos reais.
- **Telas de destino de CTA do site.** `site-publico.md` cita `Criar conta` e `Entrar` como destino do CTA; esses arquivos estão mapeados uma única vez em [`contas-e-acesso`](./modulos/contas-e-acesso.md).
- **`ui-kit.html` citado por `fundacao`.** A seção 3 de `fundacao.md` usa `ui-kit.html` como referência de design system; o arquivo existe e não é um dos 125 artefatos do inventário, ficando registrado na seção 3.4 como suporte.
- **Módulos sem funcionalidade responsável.** `mensagens`, `site-publico` e `administracao-interna` têm 0 funcionalidades como responsáveis na tabela 4 de `MODULOS.md`, o que está refletido na seção 5; os três participam como parceiros ou têm telas próprias, sem órfão.
- **Estado de sessão expirada.** O protótipo não tem arquivo separado para sessão expirada de 15 minutos; o aviso está embutido em `docs/prototipo/telas/psicologo-entrar.html`, como registrado em `contas-e-acesso.md`. Não é contado entre os 15 estados do inventário.
