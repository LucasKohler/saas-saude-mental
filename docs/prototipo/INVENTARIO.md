# Inventário de telas do protótipo

Versão de 27/12/2026. São 125 arquivos: 91 telas, 19 painéis laterais e 15 estados. O protótipo cobre tudo o que está no mapa do produto, menos a área própria do psiquiatra. Isso não muda a ordem de construção do `docs/ROADMAP.md`.

Para ver tudo, abra `telas/index.html`. A jornada está em `telas/jornada.html`, os movimentos em `telas/movimento.html` e o UI kit em `telas/ui-kit.html`. A revisão de uso está em `REVISAO.md`. As mesmas telas estão no projeto do Stitch: https://stitch.google.com/projects/5568822981587584885. Lá também ficaram 10 arquivos com o prefixo `v2-`, versões intermediárias já incorporadas às telas sem prefixo.

Nas telas, opções, interruptores, filtros, busca e caixas de seleção respondem ao clique. O que a pessoa faz continua feito nas telas seguintes, até tocar em "Recomeçar". Ação que não abre outra tela mostra um aviso curto. As animações existem só aqui e no artifact: o Stitch guarda as telas paradas. Só a ficha de Marina Lopes está montada, e os relatórios mostram os mesmos dados em todos os períodos.

Decisões do Lucas em 27/12/2026:

- Entram também os itens de plataforma, o site e o painel administrativo.
- "100% no Brasil" sai: inviável no momento.
- A conexão com Claude ou ChatGPT existe só para o paciente. O psicólogo não tem conector, por limitação técnica do lado dos dados.
- A tela "Hoje" do psicólogo mostra a versão curta do próximo paciente, com link para o resumo completo.
- Direção visual: B (percurso do dia), com o registro de humor em duas marcas e o gráfico da C. As três opções estão em `direcoes/`.
- Cores: o rosa da identidade Duas vozes foi testado nas telas e rejeitado. Agora o fundo é neutro, verde é ação, azul é o que o paciente registrou e a letra Literata são as palavras dele. O rascunho da IA fica com sublinhado pontilhado até a assinatura. As regras estão em `../design-system/README.md`. O símbolo é provisório até o produto ter nome.

## Psicólogo (web, 41 telas)

| Fluxo | Tela | O que se faz nela |
| :--- | :--- | :--- |
| Entrar | Entrar | Acessar a conta; voltar depois de 15 minutos sem uso |
| | Código de acesso | Digitar o código da segunda etapa |
| | Ativar código de acesso | Ligar a segunda etapa na primeira entrada |
| | Criar conta | Informar nome, CRP e abordagem |
| Dia a dia | **Hoje (âncora)** | Ler o resumo do próximo paciente, ver as sessões do dia e os avisos de risco |
| | Agenda | Ver a semana, quem confirmou e quem pagou; bloquear horário e registrar falta |
| | Agendamento online | Abrir horários numa página pública e aceitar pedidos |
| Pacientes | Em atendimento | Buscar e filtrar por etiqueta, formato e pagamento; ver humor, próxima sessão, faltas e valor em aberto |
| | Fila de espera | Oferecer um horário livre a quem espera |
| | Sem sessão marcada | Achar quem parou de vir e mandar mensagem |
| | Encerrados | Ver o motivo e até quando guardar o prontuário; reabrir |
| | Novo paciente, cadastro | Preencher ou pedir os dados por link, com valor, forma de cobrança e quem paga |
| | Novo paciente, acompanhamento | Escolher o que ele vai registrar, a frequência e os sinais, e enviar o convite |
| | Importar pacientes | Trazer uma planilha, corrigir e juntar repetidos |
| Dentro do paciente | Resumo | Rever a última sessão, a semana, as pendências e a pauta do paciente |
| | Linha do tempo | Ver humor, sono, medicação e escalas em 30, 90 ou 365 dias |
| | Prontuário | Ler evoluções e adicionar adendo |
| | Anamnese | Completar a avaliação inicial a partir da ficha do paciente |
| | Anotações privadas | Escrever o que só o psicólogo vê |
| | Tarefas e escalas | Enviar e ler respostas |
| | Plano de segurança | Preencher os 6 passos junto com o paciente |
| | Sessões e pagamentos | Ver sessões, faltas, evoluções e pagamentos; mudar o combinado |
| | Documentos | Ver o que falta assinar, o que foi emitido, arquivos e testes |
| | Escrever documento | Preencher as partes que a norma pede e assinar |
| | Cadastro | Ver dados, responsável, contatos e autorizações; encerrar o atendimento |
| | Acompanhamento | Mudar registros, frequência, abordagem, uso de IA e conexão do paciente com assistentes |
| Sessão | Sessão | Anotar, abrir o Meet e gravar (opcional), vendo o saldo de créditos |
| | Revisar evolução | Conferir o rascunho ao lado das fontes, ditar ou escrever, e assinar |
| Financeiro | Visão geral | Ver recebido, a receber, em atraso, despesas e resultado, com o que resolver |
| | Cobranças | Filtrar, cobrar várias pessoas, registrar pagamento e controlar pacotes |
| | Despesas | Registrar gastos, com comprovante e livro-caixa |
| | Extrato | Ver entradas e saídas e baixar para o contador |
| | Recibos e notas | Corrigir pendências do Receita Saúde e baixar o arquivo do Carnê-Leão |
| | Notas fiscais | Emitir notas, para quem atende com CNPJ |
| | Relatórios | Ver faltas, sessões, valor médio, horários ocupados e imposto de renda |
| Conta | Assinatura e créditos | Mudar de plano, inclusive o de topo, e comprar créditos |
| | Configurações | Definir horário dos avisos, WhatsApp, Google Meet e Google Agenda |
| | Cobrança | Definir conta, formas aceitas, faltas, atrasos e impostos |
| | Modelos | Editar modelos de evolução, documentos e mensagens |
| | Histórico de acessos | Ver quem abriu cada paciente e quando |
| | Exportar e cancelar | Baixar tudo e encerrar a conta |

Painéis laterais: Resposta de risco, Marcar sessão, Bloquear horário, Registrar falta, Oferecer horário, Perguntar ao histórico, Registro do paciente, Enviar tarefa ou escala, Adicionar adendo, Novo documento, Encerrar atendimento, O que é compartilhado, Nova cobrança, Cobrar várias pessoas, Registrar pagamento, Nova despesa, Comprar créditos.

## Clínica (web, 9 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Equipe | Ver profissionais e recepção, mudar papéis e remover acesso |
| Agenda da clínica | Marcar e remarcar por profissional; é a tela principal da recepção, sem dado clínico |
| Pacientes | Buscar por profissional e por pendência de cadastro, sem dado clínico |
| Fila de espera | Oferecer um horário livre a quem espera, com qualquer profissional |
| Salas | Ver a ocupação e reservar |
| Financeiro da clínica | Ver recebido, despesas e valores por profissional |
| Repasses | Conferir e pagar o que cabe a cada profissional |
| Relatórios | Ver sessões, faltas e valores por profissional |
| Dados da clínica | Mudar nome, endereço, CNPJ e plano |

Painéis laterais: Convidar para a equipe, Reservar sala.

## Paciente (celular, 29 telas)

| Fluxo | Tela | O que se faz nela |
| :--- | :--- | :--- |
| Antes de começar | Página de agendamento | Escolher um horário e pedir a primeira sessão |
| Entrada | Convite | Entrar pelo link, sem senha |
| | O que compartilhar | Aceitar ou recusar cada tipo de dado |
| | Lembretes | Escolher o horário |
| | Ficha | Informar os dados do cadastro |
| | Ficha, perguntas | Contar o que trouxe até aqui |
| | Contrato | Ler e assinar o contrato terapêutico |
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
| | Pagamentos | Ver o que pagou e baixar recibos para imposto e reembolso |
| | Pauta | Montar o que quer conversar |
| Histórico | Meu histórico | Ver a própria evolução |
| | Enviar ao psiquiatra | Escolher período, prazo e senha, e gerar o link |
| Perfil | Conectar relógio | Autorizar sono e atividade |
| | Conectar assistente | Ligar o Claude ou o ChatGPT, ver o que ele acessa e desligar |
| | Perfil e meus dados | Mudar permissões e exportar |
| | Documentos | Abrir o que recebeu, assinar e enviar arquivos |
| | Quem viu meus dados | Ver quem acessou, o quê e quando |

O acesso ao plano de segurança fica fixo em todas as telas.

## Relatório para o psiquiatra (web, 2 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Abrir relatório | Digitar a senha; avisa se o link venceu ou a senha está errada |
| Relatório | Ler ciclagem, sono, medicação e escalas do período, sem ação de edição |

## Site (web, 5 telas)

| Tela | O que se faz nela |
| :--- | :--- |
| Início | Entender o produto e criar conta |
| Preços | Comparar planos e créditos |
| Segurança e privacidade | Ver onde ficam os dados, o que a IA recebe e o que ela não faz |
| Termos de uso | Ler as regras de uso; rascunho, falta a revisão de um advogado |
| Política de privacidade | Saber o que é guardado, por quê e por quanto tempo; rascunho, falta a revisão de um advogado |

## Administração interna (web, 5 telas)

A equipe interna nunca vê conteúdo clínico.

| Tela | O que se faz nela |
| :--- | :--- |
| Contas | Buscar psicólogos e clínicas |
| Conta | Conferir o CRP, mudar o plano, ajustar créditos e suspender |
| Cobranças | Resolver pagamentos com falha e estornos |
| Falhas | Reprocessar transcrições e mensagens que não saíram |
| Pedidos de dados | Atender pedidos de exportação e exclusão da LGPD |

## Estados (15)

- Vazio: Hoje do psicólogo, Pacientes, Linha do tempo e Hoje do paciente.
- Carregando: um padrão para lista, um para gráfico e "Preparando o rascunho".
- Erro ou limite: falha na transcrição, sessão sem créditos, sem internet, Pix vencido e link do relatório vencido.
- Depois da ação: Pix pago, pedido de sessão enviado e sessão na hora da chamada.

## Fora do protótipo

Área própria do psiquiatra: exame do estado mental, prescrição, alertas de exames, nota de passagem, teleconsulta médica, assinatura ICP-Brasil, registro médico de uso de IA e recibo para reembolso. Também ficam fora o "100% no Brasil" e o conector de casos do psicólogo.
