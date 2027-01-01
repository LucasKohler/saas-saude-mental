# Pedido: planejamento de todos os módulos

Pedido do Lucas, com as palavras dele: "Mande para a fábrica e peça o planejamento de todos os módulos do nosso app e adicione como um projeto no orca seguindo nossas regras".

Só planejamento. Nenhum código de produto, nenhuma conta em serviço externo e nenhum gasto.

Change: `plano-modulos`.

## O que entregar

1. **Mapa dos módulos**, em `docs/plano/MODULOS.md`: o que cada módulo cobre, de quais depende, quais podem andar em paralelo e a ordem recomendada, com o motivo.
2. **Uma página por módulo**, em `docs/plano/modulos/<modulo>.md`:
   - problema e quem usa;
   - funcionalidades cobertas, com o nome que têm no painel;
   - telas do protótipo cobertas, com o caminho do arquivo;
   - cenários de aceite (WHEN / THEN), inclusive erro, limite e permissão negada;
   - dados que guarda, quem lê e quem escreve, e por quanto tempo ficam;
   - integrações externas e o que acontece quando elas caem;
   - riscos (sigilo, dinheiro, crise, norma) e como desfazer;
   - fatias de implementação, com dependências e trilha prevista;
   - o que ficou sem decisão.
3. **Base técnica comum**, em `docs/plano/ARQUITETURA.md`: estrutura do repositório, modelo de dados, permissões por papel, ambientes, testes e captura de tela.
4. **Cobertura**, em `docs/plano/COBERTURA.md`: cada funcionalidade do painel e cada tela do inventário aponta para um módulo, ou para "fora", com o motivo.
5. **Decisões para o Lucas**, numa lista só, cada uma com recomendação e consequência.

Entregue o mapa primeiro e espere a aprovação do Lucas antes de detalhar os módulos. Depois do plano aprovado, cada módulo vira um change próprio.

## Módulos de partida

É uma proposta para revisar: junte, divida ou reordene, explicando o motivo.

| Módulo | Cobre |
| :--- | :--- |
| Fundação | Repositório, Next.js, Expo, Supabase em São Paulo, RLS, CI, captura de tela e design system em código |
| Contas e acesso | Cadastro com CRP, segunda etapa, sessão de 15 minutos, papéis e histórico de acessos |
| Pacientes e vínculo | Cadastro, responsável, convite sem senha, importação, fila de espera, quem parou de vir e encerramento |
| Consentimento e LGPD | O que é compartilhado, quem viu, exportação, exclusão e prazos de guarda |
| Ficha, contrato e documentos | Anamnese pelo link, contrato e termos, documentos psicológicos, arquivos, testes e modelos |
| Registros do paciente | Ciclagem bipolar, TDAH e medicação, pensamento falado, cartão DBT, lembretes, histórico e uso sem internet |
| Tarefas e escalas | Biblioteca, envio, respostas, escalas abertas e evolução |
| Crise e segurança | Plano de segurança, CVV 188, SAMU 192, gatilhos e avisos no horário do psicólogo |
| Agenda e sessão | Agenda, página de agendamento, confirmação, remarcação, faltas, Google Agenda e Google Meet |
| Mensagens | WhatsApp oficial, notificação do app e e-mail, sem conteúdo clínico |
| Prontuário | Duas camadas separadas, evolução, ditado, adendo e assinatura |
| Briefing e histórico | Resumo antes da sessão, linha do tempo, pauta do paciente e perguntas com citação |
| IA e créditos | Transcrição opcional, rascunho revisável, pseudonimização, saldo, compra e recarga |
| Financeiro do consultório | Cobranças, Pix, pacotes, despesas, extrato, relatórios, recibos, Receita Saúde e nota fiscal |
| Assinatura da plataforma | Planos, plano grátis, Pix Automático, cartão, cancelamento e saída com os dados |
| Clínica | Equipe, recepção sem dado clínico, agenda, salas, fila, financeiro e repasses |
| Relatório para o psiquiatra | Link com senha e prazo, só leitura |
| Relógio e sono | Apple Health, Health Connect e Open Wearables em São Paulo |
| Assistente do paciente | Conexão com Claude ou ChatGPT, só do lado do paciente e com acesso restrito |
| Site público | Início, preços, segurança, termos e privacidade |
| Administração interna | Contas, conferência de CRP, cobranças, falhas e pedidos de dados, sem conteúdo clínico |

## Limites já decididos

- É a aplicação completa, não um MVP. Não corte módulo por esse motivo.
- Sem meses nem datas. A ordem se prende a dependências e metas.
- A área própria do psiquiatra fica fora deste pedido. O desenho dos dados não pode impedir que ela entre depois, com cofre separado.
- A IA é opcional e cobrada por uso. Nada gerado por ela vale antes da revisão do psicólogo.
- "100% no Brasil" não será oferecido. O psicólogo não terá conexão com Claude ou ChatGPT.
- Stack e fornecedores: os do `README.md` e de `docs/DECISOES.md`. Não troque; se achar um problema, registre como decisão para o Lucas.
- Visual: o design system verde e azul. Não redesenhe as telas.
- E2E não está autorizado.

## Onde ler

| Assunto | Arquivo |
| :--- | :--- |
| Decisões e motivos | `docs/DECISOES.md` |
| Ordem por etapas | `docs/ROADMAP.md` |
| Funcionalidades | `docs/funcionalidades/painel.html` |
| Telas | `docs/prototipo/INVENTARIO.md` e `docs/prototipo/telas/` |
| Jornada e revisão de uso | `docs/prototipo/telas/jornada.html` e `docs/prototipo/REVISAO.md` |
| Visual e movimento | `docs/design-system/README.md` e `docs/design-system/movimento.md` |
| Normas, preços e concorrentes | `docs/pesquisas/` |

O `ROADMAP.md` é anterior ao protótipo completo e tem ajustes pendentes no fim. Quando ele divergir, valem o `DECISOES.md` e o inventário; aponte a divergência.

## Já se sabe que falta decidir

- Nome do produto.
- Preço do plano Clínica e tamanho do plano grátis.
- Advogado para os termos e a política de privacidade.

## Pronto quando

- Toda funcionalidade do painel e toda tela do inventário têm módulo ou motivo para ficar fora.
- Nenhum módulo depende de outro que venha depois dele.
- Todo módulo tem cenários verificáveis, riscos e fatias.
- As decisões em aberto estão numa lista só.
