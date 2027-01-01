# Normas e preços

Apurado em 27/12/2026. Guarda os preços dos concorrentes e as regras que o produto precisa seguir. A comparação de recursos está em [03-comparacao-concorrentes.md](03-comparacao-concorrentes.md).

## Preços vistos nas páginas dos concorrentes

| Produto | Preços por mês |
| :--- | :--- |
| PsicoManager | Pró R$ 89, Plus R$ 119. Não ficou claro se é valor mensal ou anual. Plano Clínica não lido no site; a pesquisa 01 cita a partir de R$ 159,90 |
| OiClinic | Grátis até 5 pacientes, R$ 39,90, Clínica a partir de R$ 49,90. A pesquisa 01 cita R$ 99,90 para Clínica |
| Ordexa | Grátis até 50 pacientes, R$ 49 (até 3 usuários), Clínica R$ 69,90 (até 8 usuários) |
| Allminds | Ecossistema R$ 179,90 |
| Psicodoc | R$ 116,58 a R$ 139,90 |
| Outros planos de clínica (pesquisa 01) | Sinthoma R$ 199 a R$ 499, PsicoPlanner R$ 395, PsiLuz R$ 249,90 para 5 profissionais |

Os R$ 349,90 do nosso plano Clínica, no protótipo, vieram da pesquisa e não de uma decisão do Lucas. Estão no topo da faixa. O grátis da Ordexa (50 pacientes) é bem maior que o nosso (3).

## Receita Saúde, manual 2.1 de outubro de 2025

- Campos do recibo: CPF de quem pagou, CPF de quem foi atendido (se for outra pessoa), valor e data do pagamento. Descrição e data do atendimento são opcionais.
- Emissão retroativa até o último dia de fevereiro do ano seguinte. Cancelamento em até 10 dias da emissão. Multa de R$ 100 por mês ou fração.
- Em lote: Carnê-Leão Web, Escrituração, Importar Escrituração, Analisar Arquivo, Importar. "Desfazer escrituração" cancela o lote.
- Arquivo CSV com `;`, até 1.000 linhas, todas do mesmo ano, 16 campos nesta ordem: data do pagamento; `R01.001.001`; ocupação `255`; valor; dedução (vazio); descrição (até 255 caracteres); `PF`; CPF de quem pagou; CPF de quem foi atendido; vazio; CNPJ (vazio); IRRF (vazio); valor do IRRF (vazio); `S`; CPF do profissional; registro profissional.
- Quem atende como pessoa jurídica usa nota fiscal e DMED, não o Receita Saúde.

## Resoluções do CFP

- **01/2009:** identificação; avaliação da demanda e objetivos; evolução; encaminhamento ou encerramento; testes em pasta só do psicólogo; cópia dos documentos emitidos com data, finalidade e destinatário; guarda mínima de 5 anos; acesso integral do usuário ao prontuário; registro individual em grupo não eventual.
- **06/2019:** declaração, atestado, relatório (psicológico e multiprofissional), laudo e parecer. Relatório tem identificação, descrição da demanda, procedimento, análise e conclusão; laudo tem esses cinco mais referências. Declaração não pode trazer sintomas. Relatório e laudo exigem entrevista devolutiva.
- **9/2024:** contrato com características do trabalho, direitos e deveres, recursos tecnológicos, foro e dados da pessoa jurídica. Risco e urgência podem exigir atendimento presencial ou encaminhamento, com registro no prontuário. Testes online só com parecer favorável do SATEPSI. Não há regra específica para menores nem para IA.

## Escalas

- O site phqscreeners.com diz que PHQ e GAD-7 podem ser reproduzidos, traduzidos, exibidos e distribuídos sem permissão.
- PHQ-9 em português lido em [ensaiosclinicos.gov.br](https://ensaiosclinicos.gov.br/rg/RBR-8cj7smm/attachment/29188).
- **GAD-7:** o protótipo usa a versão em português publicada por Gonçalves et al., 2023, na [Revista Psicologia e Saúde, v. 15](https://doi.org/10.20435/pssa.v15i1.1743). Primeiro item: "Sentir-se nervoso, ansioso ou no limite". Opções: "Nem um pouco", "Vários dias", "Mais da metade dos dias" e "Quase todos os dias".

## Decisões que dependem do Lucas

- Nome dos planos e preço do plano Clínica.
- Tamanho do plano grátis, hoje de 3 pacientes.
- Advogado para termos e política.
- Convênio (TISS) está fora do roadmap; PsicoManager e OiClinic têm.
