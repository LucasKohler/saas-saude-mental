# Inventário de telas do protótipo

Versão de 27/12/2026. São 85 arquivos: 61 telas, 10 painéis laterais e 14 estados. O protótipo cobre tudo o que está no mapa do produto, menos a área própria do psiquiatra. Isso não muda a ordem de construção do `docs/ROADMAP.md`.

Para ver tudo, abra `telas/index.html`. As telas foram feitas no Stitch Agent, no projeto https://stitch.google.com/projects/5568822981587584885.

Decisões do Lucas em 27/12/2026:

- Entram também os itens de plataforma, o site e o painel administrativo.
- "100% no Brasil" sai: inviável no momento.
- A conexão com Claude ou ChatGPT existe só para o paciente. O psicólogo não tem conector, por limitação técnica do lado dos dados.
- A tela "Hoje" do psicólogo mostra a versão curta do próximo paciente, com link para o resumo completo.
- Direção visual: B (percurso do dia), com o registro de humor em duas marcas e o gráfico da C. As três opções estão em `direcoes/`.

## Psicólogo (web, 23 telas)

| Fluxo | Tela | O que se faz nela |
| :--- | :--- | :--- |
| Entrar | Entrar | Acessar a conta; voltar depois de 15 minutos sem uso |
| | Código de acesso | Digitar o código da segunda etapa |
| | Ativar código de acesso | Ligar a segunda etapa na primeira entrada |
| | Criar conta | Informar nome, CRP e abordagem |
| Dia a dia | **Hoje (âncora)** | Ler o resumo do próximo paciente, ver as sessões do dia e os avisos de risco |
| | Agenda | Ver a semana, quem confirmou e quem pagou |
| Pacientes | Pacientes | Buscar e abrir um paciente |
| | Novo paciente | Escolher o que ele vai registrar, a frequência e os 3 sinais, e enviar o convite |
| Dentro do paciente | Resumo | Rever a última sessão, a semana, as pendências e a pauta do paciente |
| | Linha do tempo | Ver humor, sono, medicação e escalas em 30, 90 ou 365 dias |
| | Prontuário | Ler evoluções e adicionar adendo |
| | Anotações privadas | Escrever o que só o psicólogo vê |
| | Tarefas e escalas | Enviar e ler respostas |
| | Plano de segurança | Preencher os 6 passos junto com o paciente |
| | Acompanhamento | Mudar registros, frequência, abordagem, uso de IA e conexão do paciente com assistentes |
| Sessão | Sessão | Anotar, abrir o Meet e gravar (opcional), vendo o saldo de créditos |
| | Revisar evolução | Conferir o rascunho ao lado das fontes, ditar ou escrever, e assinar |
| Financeiro | Recebimentos | Ver quem deve, cobrar e controlar pacotes |
| | Receita Saúde | Corrigir pendências do mês e exportar |
| Conta | Assinatura e créditos | Mudar de plano, inclusive o de topo, e comprar créditos |
| | Configurações | Definir horário dos avisos, WhatsApp, Meet e recebimento |
| | Histórico de acessos | Ver quem abriu cada paciente e quando |
| | Exportar e cancelar | Baixar tudo e encerrar a conta |

Painéis laterais: Resposta de risco, Marcar sessão, Perguntar ao histórico, Registro do paciente, Enviar tarefa ou escala, Nova cobrança, Comprar créditos, Adicionar adendo, O que é compartilhado.

## Clínica (web, 4 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Equipe | Ver profissionais e recepção, mudar papéis e remover acesso |
| Agenda da clínica | Marcar e remarcar por profissional; é a tela principal da recepção, sem dado clínico |
| Financeiro da clínica | Ver recebimentos por profissional |
| Dados da clínica | Mudar nome, endereço, CNPJ e plano |

Painel lateral: Convidar para a equipe.

## Paciente (celular, 23 telas)

| Fluxo | Tela | O que se faz nela |
| :--- | :--- | :--- |
| Entrada | Convite | Entrar pelo link, sem senha |
| | O que compartilhar | Aceitar ou recusar cada tipo de dado |
| | Lembretes | Escolher o horário |
| Dia a dia | **Hoje (âncora)** | Fazer o registro do dia, ver a próxima sessão e a tarefa pendente |
| Registrar | Diário do dia | Marcar elevação, depressão, sono, energia, medicação e sinais |
| | Medicação e foco | Marcar dose, efeito, rebote e microtarefas |
| | Gravar pensamento | Falar por 30 segundos |
| | Revisar pensamento | Corrigir o texto organizado e enviar |
| | Cartão DBT | Marcar impulsos, emoções e habilidades |
| | Responder escala | Responder uma pergunta por vez |
| Tarefas | Tarefas | Ver o que está pendente |
| | Abrir tarefa | Ler, fazer e contar como foi |
| Crise | Plano de segurança | Seguir os passos e ligar para o CVV 188 ou o SAMU 192 |
| Sessão | Minha sessão | Confirmar ou entrar na chamada |
| | Remarcar | Escolher outro horário |
| | Pagar com Pix | Pagar e receber o recibo |
| | Pauta | Montar o que quer conversar |
| Histórico | Meu histórico | Ver a própria evolução |
| | Enviar ao psiquiatra | Escolher período, prazo e senha, e gerar o link |
| Perfil | Conectar relógio | Autorizar sono e atividade |
| | Conectar assistente | Ligar o Claude ou o ChatGPT, ver o que ele acessa e desligar |
| | Perfil e meus dados | Mudar permissões e exportar |
| | Quem viu meus dados | Ver quem acessou, o quê e quando |

O acesso ao plano de segurança fica fixo em todas as telas.

## Relatório para o psiquiatra (web, 2 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Abrir relatório | Digitar a senha; avisa se o link venceu ou a senha está errada |
| Relatório | Ler ciclagem, sono, medicação e escalas do período, sem ação de edição |

## Site (web, 4 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Início | Entender o produto e criar conta |
| Preços | Comparar planos e créditos |
| Segurança e privacidade | Ver onde ficam os dados, o que a IA recebe e o que ela não faz |
| Termos e política | Ler os documentos legais |

## Administração interna (web, 5 telas)

A equipe interna nunca vê conteúdo clínico.

| Tela | O que se faz nela |
| :--- | :--- |
| Contas | Buscar psicólogos e clínicas |
| Conta | Conferir o CRP, mudar o plano, ajustar créditos e suspender |
| Cobranças | Resolver pagamentos com falha e estornos |
| Falhas | Reprocessar transcrições e mensagens que não saíram |
| Pedidos de dados | Atender pedidos de exportação e exclusão da LGPD |

## Estados (14)

- Vazio: Hoje do psicólogo, Pacientes, Linha do tempo e Hoje do paciente.
- Carregando: um padrão para lista, um para gráfico e "Preparando o rascunho".
- Erro ou limite: falha na transcrição, sessão sem créditos, sem internet, Pix vencido e link do relatório vencido.
- Depois da ação: Pix pago e sessão na hora da chamada.

## Fora do protótipo

Área própria do psiquiatra: exame do estado mental, prescrição, alertas de exames, nota de passagem, teleconsulta médica, assinatura ICP-Brasil, registro médico de uso de IA e recibo para reembolso. Também ficam fora o "100% no Brasil" e o conector de casos do psicólogo.
