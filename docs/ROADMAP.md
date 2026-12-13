# Roadmap por etapas

Sem datas. Cada etapa abre quando as etapas de que ela depende estão concluídas; etapas que dependem só do núcleo podem andar em paralelo. Uma etapa pode começar adiantada.

## Núcleo clínico e ponte com o paciente

Provar que pacientes registram entre as sessões e que o psicólogo usa isso na sessão.

**Depende de:** nada

**Entregas**

- [ ] Prontuário com duas camadas: prontuário e registro documental
- [ ] Hospedagem em São Paulo, pseudonimização e termo de consentimento
- [ ] App do paciente em Expo, rodando como PWA, com diário bipolar multi-eixo e TDAH
- [ ] Tarefas e leituras enviadas pelo psicólogo
- [ ] Plano de segurança com CVV 188 e SAMU 192
- [ ] Briefing antes da sessão com busca e citações
- [ ] Relatório web com senha e prazo para o psiquiatra
- [ ] Botão "conectar ao meu assistente" só para medir interesse

**Metas para considerar a etapa pronta**

- [ ] 5 a 10 psicólogos parceiros usando com pacientes reais
- [ ] Pacientes ainda registrando na semana 4, bem acima dos 6% dos apps sem terapeuta

## Retenção e receita

Transformar uso em assinatura e reduzir faltas e calotes do psicólogo.

**Depende de:** Núcleo clínico e ponte com o paciente

**Entregas**

- [ ] Assinatura com Pix Automático e cartão
- [ ] Créditos de IA e transcrição opcional
- [ ] Confirmação e lembrete pelo WhatsApp oficial
- [ ] Exportação do Receita Saúde em lote
- [ ] Plano grátis até 3 pacientes e cancelamento em 1 clique
- [ ] Opção "100% Brasil" como "em breve", com botão de interesse

**Metas para considerar a etapa pronta**

- [ ] Primeiros psicólogos pagantes
- [ ] Metade dos pacientes registrando toda semana

## Base médica

Deixar a plataforma pronta para receber prontuário médico com segurança.

**Depende de:** Núcleo clínico e ponte com o paciente

**Entregas**

- [ ] Três cofres separados: psicólogo, psiquiatra e camada consentida
- [ ] Requisitos NGS2: MFA, sessão de 15 min, logs imutáveis, adendos
- [ ] Assinatura ICP-Brasil em nuvem
- [ ] Termo de teleconsulta e alerta de 180 dias

**Metas para considerar a etapa pronta**

- [ ] Revisão jurídica da CFM 2.454/2026 e da LGPD feita
- [ ] Pelo menos 1 psiquiatra parceiro disposto a testar

## Protocolos extras e wearables

Aumentar o sinal clínico sem aumentar o esforço do paciente.

**Depende de:** Núcleo clínico e ponte com o paciente

**Entregas**

- [ ] Registro de pensamentos falado (TCC)
- [ ] Cartão diário DBT
- [ ] Publicar o app Expo nas lojas, lendo Apple Health e Health Connect
- [ ] Open Wearables hospedado em São Paulo
- [ ] Alertas descritivos de sono, sem "previsão de surto"

**Metas para considerar a etapa pronta**

- [ ] Pacientes com wearable sincronizando sono toda semana

## Módulo psiquiatra

Psiquiatra trabalha na mesma plataforma, com a própria área e o mesmo paciente.

**Depende de:** Base médica

> Se esta etapa começar depois de 04/03/2027, a numeração SNCR já é obrigatória desde a primeira receita.

**Entregas**

- [ ] Exame do Estado Mental em 7 domínios
- [ ] Prescrição pela Memed com SNCR
- [ ] Alertas de exames: lítio, valproato, clozapina, metabólico
- [ ] Nota de handoff consentida entre psicólogo e psiquiatra
- [ ] Recibo pronto para reembolso do plano de saúde
- [ ] Planos Psiquiatra Pro e Clínica híbrida

**Metas para considerar a etapa pronta**

- [ ] 5 psiquiatras validando EEM e prescrição
- [ ] Primeiros psiquiatras pagantes

## Expansão

Diferenciais avançados e aquisição paga, com o modelo já validado.

**Depende de:** Retenção e receita e Módulo psiquiatra

**Entregas**

- [ ] Plano de topo com prescrição sem anúncios (Prescri)
- [ ] MCP clínico só leitura e sem nomes
- [ ] MCP do paciente com escopo restrito, se o interesse medido justificar
- [ ] "100% Brasil" com Whisper próprio sob demanda em São Paulo, se o interesse justificar
- [ ] Mídia paga nacional

**Metas para considerar a etapa pronta**

- [ ] Custo de aquisição abaixo do teto de cada plano (LTV:CAC 3:1)

## Ajustes pendentes

- As decisões "Protocolos clínicos no MVP" (todos) e "Receita Saúde" (no MVP) puxam para o núcleo itens que o roadmap ainda lista em "Protocolos extras e wearables" (registro de pensamentos falado, cartão DBT) e em "Retenção e receita" (Receita Saúde).
- Confirmar pela Locations API se o Speech-to-Text tem modelo pt-BR em southamerica-east1 antes de usar o Google para o "100% Brasil".
