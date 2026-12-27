# Ponto de parada, 27/12/2026

Trabalho pausado a pedido do Lucas. Este arquivo guarda o que a pesquisa apurou e ainda não estava em outro documento, e onde o protótipo parou. A comparação com os concorrentes está em [03-comparacao-concorrentes.md](03-comparacao-concorrentes.md).

Pedido em andamento: deixar Financeiro e Pacientes mais completos, cobrir o que o mercado obriga e corrigir as pendências do protótipo. O produto é uma aplicação completa, não um MVP.

## Pesquisa

### Preços vistos nas páginas dos concorrentes

| Produto | Preços por mês |
| :--- | :--- |
| PsicoManager | Pró R$ 89, Plus R$ 119. Não ficou claro se é valor mensal ou anual. Plano Clínica não lido no site; a pesquisa 01 cita a partir de R$ 159,90 |
| OiClinic | Grátis até 5 pacientes, R$ 39,90, Clínica a partir de R$ 49,90. A pesquisa 01 cita R$ 99,90 para Clínica |
| Ordexa | Grátis até 50 pacientes, R$ 49 (até 3 usuários), Clínica R$ 69,90 (até 8 usuários) |
| Allminds | Ecossistema R$ 179,90 |
| Psicodoc | R$ 116,58 a R$ 139,90 |
| Outros planos de clínica (pesquisa 01) | Sinthoma R$ 199 a R$ 499, PsicoPlanner R$ 395, PsiLuz R$ 249,90 para 5 profissionais |

Os R$ 349,90 do nosso plano Clínica, no protótipo, vieram da pesquisa e não de uma decisão do Lucas. Estão no topo da faixa. O grátis da Ordexa (50 pacientes) é bem maior que o nosso (3).

### Receita Saúde, manual 2.1 de outubro de 2025

- Campos do recibo: CPF de quem pagou, CPF de quem foi atendido (se for outra pessoa), valor e data do pagamento. Descrição e data do atendimento são opcionais.
- Emissão retroativa até o último dia de fevereiro do ano seguinte. Cancelamento em até 10 dias da emissão. Multa de R$ 100 por mês ou fração.
- Em lote: Carnê-Leão Web, Escrituração, Importar Escrituração, Analisar Arquivo, Importar. "Desfazer escrituração" cancela o lote.
- Arquivo CSV com `;`, até 1.000 linhas, todas do mesmo ano, 16 campos nesta ordem: data do pagamento; `R01.001.001`; ocupação `255`; valor; dedução (vazio); descrição (até 255 caracteres); `PF`; CPF de quem pagou; CPF de quem foi atendido; vazio; CNPJ (vazio); IRRF (vazio); valor do IRRF (vazio); `S`; CPF do profissional; registro profissional.
- Quem atende como pessoa jurídica usa nota fiscal e DMED, não o Receita Saúde.

### Resoluções do CFP

- **01/2009:** identificação; avaliação da demanda e objetivos; evolução; encaminhamento ou encerramento; testes em pasta só do psicólogo; cópia dos documentos emitidos com data, finalidade e destinatário; guarda mínima de 5 anos; acesso integral do usuário ao prontuário; registro individual em grupo não eventual.
- **06/2019:** declaração, atestado, relatório (psicológico e multiprofissional), laudo e parecer. Relatório tem identificação, descrição da demanda, procedimento, análise e conclusão; laudo tem esses cinco mais referências. Declaração não pode trazer sintomas. Relatório e laudo exigem entrevista devolutiva.
- **9/2024:** contrato com características do trabalho, direitos e deveres, recursos tecnológicos, foro e dados da pessoa jurídica. Risco e urgência podem exigir atendimento presencial ou encaminhamento, com registro no prontuário. Testes online só com parecer favorável do SATEPSI. Não há regra específica para menores nem para IA.

### Escalas

- O site phqscreeners.com diz que PHQ e GAD-7 podem ser reproduzidos, traduzidos, exibidos e distribuídos sem permissão.
- PHQ-9 em português lido em [ensaiosclinicos.gov.br](https://ensaiosclinicos.gov.br/rg/RBR-8cj7smm/attachment/29188).
- **GAD-7 em aberto.** O texto exato não foi confirmado. A tela `paciente-escala` usa "Você se sentiu nervosa, ansiosa ou muito tensa?" com "Nenhuma vez", "Vários dias", "Mais da metade dos dias" e "Quase todos os dias". Outra fonte lida traz "Sentir-se nervoso, ansioso ou no limite" com "nem um pouco", mas não foi confirmado de qual artigo é. A cópia da USP de Ribeirão Preto recusou o acesso (erro 403). Próxima fonte: [validação brasileira de 2016](https://repositorio.usp.br/item/002852644).

## Protótipo

As 85 telas antigas continuam em `docs/prototipo/telas` e no artifact do protótipo, sem mudança. **As telas novas existem só no projeto do Stitch** (id 5568822981587584885): são 48, sendo 38 inéditas e 10 que substituem antigas. As que substituem têm o prefixo `v2-`.

| Área | Telas novas no Stitch |
| :--- | :--- |
| Financeiro | `psicologo-financeiro`, `v2-psicologo-recebimentos`, `psicologo-despesas`, `psicologo-extrato`, `v2-psicologo-receita-saude`, `psicologo-notas-fiscais`, `psicologo-relatorios` |
| Painéis de cobrança | `v2-painel-nova-cobranca`, `painel-cobrar-varios`, `painel-registrar-pagamento`, `painel-nova-despesa`, `painel-falta` |
| Pacientes | `v2-psicologo-pacientes`, `psicologo-pacientes-espera`, `psicologo-pacientes-sem-sessao`, `psicologo-pacientes-encerrados`, `v2-psicologo-novo-paciente`, `psicologo-novo-paciente-registro`, `psicologo-importar`, `painel-oferecer-horario` |
| Dentro do paciente | `v2-psicologo-paciente-resumo`, `psicologo-paciente-sessoes`, `psicologo-paciente-cadastro`, `psicologo-paciente-anamnese`, `psicologo-paciente-documentos`, `psicologo-documento`, `painel-novo-documento`, `painel-encerrar-atendimento` |
| Agenda e conta | `v2-psicologo-agenda`, `psicologo-agenda-online`, `painel-bloquear-horario`, `v2-painel-marcar-sessao`, `psicologo-cobranca`, `psicologo-modelos` |
| App do paciente | `paciente-ficha`, `paciente-ficha-perguntas`, `paciente-contrato`, `paciente-pagamentos`, `paciente-documentos`, `paciente-agendar`, `paciente-agendar-enviado`, `v2-paciente-perfil` |
| Clínica | `v2-clinica-financeiro`, `clinica-repasses`, `clinica-pacientes`, `clinica-salas`, `clinica-relatorios`, `painel-reservar-sala` |

Os cinco painéis de cobrança e o `v2-paciente-perfil` ainda não foram revisados em imagem. Os demais foram.

### Correções já identificadas

- `psicologo-relatorios`: "Não recebido" soma mais que o "Em atraso" do Financeiro. Usar Lívia R$ 180, Davi R$ 160, os outros zero. Os rótulos do gráfico estão em cima da linha.
- `psicologo-notas-fiscais`: a emissão automática aparece ligada com três notas esperando. Desligar.
- `v2-clinica-financeiro`: os pontos de setembro estão fora do mês no gráfico, e sobra uma barra de rolagem.
- `v2-psicologo-pacientes`: Otávio e Tiago aparecem como "Não registra", mas com último registro ontem. Trocar por "Registra foco".
- `psicologo-pacientes-espera`: trocar Sofia Andrade por outro nome (ela já tem pedido na agenda), o horário livre "Quarta, 09:00" por "Quarta, 14:00" e "Página de agendamento" por "Página", que quebra a linha.
- `psicologo-despesas` e `v2-psicologo-recebimentos`: datas quebrando em duas linhas. Tirar as caixas de seleção das cobranças já recebidas.
- `paciente-documentos` e `psicologo-paciente-documentos`: o que falta assinar deve ser o contrato terapêutico, para bater com a tela `paciente-contrato`.
- `painel-bloquear-horario` e `painel-falta` estão sobre a agenda antiga; `painel-reservar-sala` está sobre a agenda da clínica, e não sobre Salas.

### Falta fazer

1. Aplicar as correções acima e revisar os seis itens não vistos.
2. Pôr as abas novas nas telas antigas: oito no paciente, seis na conta, e o menu novo na clínica.
3. Trocar as antigas pelas `v2-`, trazer tudo para `docs/prototipo/telas` e atualizar `fluxos.js`, `nav.js` e `INVENTARIO.md`.
4. Fazer opções, interruptores e ações pequenas responderem ao clique.
5. Escrever a base dos termos e da política, que hoje dizem "Texto jurídico a ser escrito por advogado".
6. Alinhar o texto sobre a recepção: `site-seguranca` diz que ela vê só a agenda, e o painel de funcionalidades diz agenda e financeiro.
7. Atualizar os artifacts do protótipo e de funcionalidades.

O painel de funcionalidades local já tem 67 itens e a comparação, mas o artifact ainda mostra a versão anterior. A coluna "Protótipo agora" conta as telas que estão só no Stitch.

## Decisões que dependem do Lucas

- Nome dos planos e preço do plano Clínica.
- Tamanho do plano grátis, hoje de 3 pacientes.
- Advogado para termos e política.
- Convênio (TISS) está fora do roadmap; PsicoManager e OiClinic têm.
