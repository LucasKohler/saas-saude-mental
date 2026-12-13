# Decisões do produto

Exportado do painel interativo em 2026-12-13. Fonte viva: https://claude.ai/artifact/6xLpfrLpNGcojmDMFLsrAa. O painel continua sendo onde as decisões são tomadas; este arquivo é o registro versionado.

Legenda: **escolha** é o que foi decidido; *(recomendação do Claude)* marca quando a escolha seguiu a recomendação.

## Estratégia e entrada

### Quando a psiquiatria entra

Sem datas: a psiquiatria abre por gatilho, não por calendário.

- **Status:** decidido
- **Escolha:** Assim que a base médica estiver pronta e houver pelo menos 1 psiquiatra parceiro para testar — O relatório grátis para o psiquiatra, desde o núcleo, é o que traz esse parceiro. *(recomendação do Claude)*
- **Por quê (recomendação):** A psiquiatria depende da base médica, não da tração da psicologia; se você andar rápido, ela chega cedo sem queimar caixa antes de ter um médico testando. Na simulação da pesquisa, entrar em sequência pedia cerca de 4 vezes menos caixa que lançar tudo junto.
- **Outras opções:**
  - Em paralelo com o núcleo, desde o início — Pacote completo cedo; mais engenharia e caixa antes de vender.
  - Só depois de tração na psicologia (assinantes pagantes e relatórios abertos por psiquiatras) — Mais seguro para o caixa; pode segurar a psiquiatria mesmo com a base pronta.

### Praça inicial

Onde buscar os primeiros 50 a 100 clientes.

- **Status:** decidido
- **Escolha:** Nova Iguaçu e Baixada, presencial — Coworkings clínicos do Centro, UNIG, Unigranrio, Estácio, subsede do CRP-05. *(recomendação do Claude)*
- **Por quê (recomendação):** Venda presencial em salas de sublocação e faculdades tem custo de aquisição perto de zero.
- **Observação:** A prioridade seria Nova Iguaçu e Baixada, mas quero também a nacional
- **Outras opções:**
  - Capital do RJ desde o início — Mais psiquiatras e ticket maior; concorrência e deslocamento maiores.
  - Nacional, só digital — Escala rápida, mas depende de mídia paga cedo.

### Preço da assinatura base do psicólogo

Plano sem IA de transcrição; a IA é cobrada por créditos.

- **Status:** decidido
- **Escolha:** R$ 69,90 por mês, com preço de fundador de R$ 59,90 para os primeiros — Margem bruta de cerca de 65% no Anexo III. *(recomendação do Claude)*
- **Por quê (recomendação):** R$ 69,90 dá cerca de 65% de margem; um preço de fundador menor ajuda a fechar os primeiros 30.
- **Outras opções:**
  - R$ 49,90 por mês — Mais competitivo contra OiClinic (R$ 39,90); margem fica perto de 55%.
  - R$ 89,90 por mês — Mais folga de margem; mais difícil contra planos grátis.

### Plano gratuito

Como o psicólogo experimenta o produto.

- **Status:** decidido
- **Escolha:** Grátis para sempre até 3 pacientes, sem IA, com 5 créditos de teste — Modelo parecido com o do Sinthoma. *(recomendação do Claude)*
- **Por quê (recomendação):** Grátis limitado e sem IA não vira custo e ainda gera relatórios que chegam aos psiquiatras.
- **Outras opções:**
  - Sem plano grátis, só teste de 14 dias — Menos usuários parados; menos alcance boca a boca.
  - Grátis até 10 pacientes — Atrai mais gente, mas parte dos pagantes nunca sobe de plano.

## Espaço do paciente

### Canal do paciente

Por onde o paciente preenche diário e tarefas.

- **Status:** decidido
- **Escolha:** App do paciente em Expo: começa como PWA e vai para as lojas sem reescrever — Link mágico, sem senha; notificação nativa quando publicar nas lojas. *(recomendação do Claude)*
- **Por quê (recomendação):** PWA com notificação grátis não tem custo por mensagem nem passa por loja de apps.
- **Outras opções:**
  - App nativo iOS e Android desde o início — Melhor experiência; meses a mais de desenvolvimento.
  - Diário pelo WhatsApp com bot — Atrito baixo, mas custo por mensagem destrói a margem (R$ 115/mês por psicólogo).

### Tecnologia do app do paciente

O paciente vai precisar de app nativo para ler Apple Health e para notificação confiável no iPhone.

- **Status:** decidido
- **Escolha:** Expo (React Native), gerando web e nativo desde o início — Bibliotecas maduras de Apple Health e Health Connect. *(recomendação do Claude)*
- **Por quê (recomendação):** Um código só gera o PWA e os apps; React e TypeScript iguais aos do painel em Next.js; correções sem passar pela loja.
- **Outras opções:**
  - PWA em React + Capacitor depois — Mesmo código embrulhado; plugins de saúde menos maduros e risco de recusa da Apple.
  - PWA agora e app em Flutter ou nativo depois — Reescreve a interface na migração.

### Protocolos clínicos no MVP

Quais diários e registros entram primeiro.

- **Status:** decidido
- **Escolha:** Bipolar, TDAH, RPD por voz, DBT e tarefas, tudo no MVP — Pacote completo; MVP mais longo.
- **Recomendação era:** Bipolar (multi-eixo), TDAH e tarefas/leituras; RPD por voz e DBT na sequência
- **Por quê (recomendação):** O diferencial está no diário bipolar e TDAH, que nenhum concorrente brasileiro liga ao prontuário.
- **Outras opções:**
  - Bipolar (multi-eixo), TDAH e tarefas/leituras; RPD por voz e DBT na sequência — Foco no nicho que puxa o psiquiatra.
  - Diário de humor genérico — Rápido de fazer; igual aos concorrentes.

### Manejo de crise

O que acontece quando o diário mostra um sinal grave.

- **Status:** decidido
- **Escolha:** Mostra o plano de segurança combinado em sessão + CVV 188 e SAMU 192; resumo ao psicólogo só em horário comercial — Psicólogo configura o horário. *(recomendação do Claude)*
- **Por quê (recomendação):** Protege o paciente sem criar plantão 24 h para o psicólogo, como pedem CFP e fóruns.
- **Outras opções:**
  - Alerta imediato ao psicólogo a qualquer hora — Mais reativo; cria expectativa de plantão.
  - Sem tratamento especial — Risco clínico e jurídico.

## Núcleo de dados e IA no Brasil

### Hospedagem dos dados

Onde ficam banco, arquivos e busca vetorial.

- **Status:** decidido
- **Escolha:** Postgres (Supabase) em São Paulo, com RLS e pgvector — Stack enxuta citada na pesquisa. *(recomendação do Claude)*
- **Por quê (recomendação):** Dados de saúde sensíveis no Brasil evitam transferência internacional e viram argumento de venda.
- **Outras opções:**
  - Google Cloud em São Paulo — Junta banco e IA com residência no Brasil; mais operação.
  - Nuvem nos EUA — Mais barato e simples; exige cláusulas-padrão da ANPD e perde o argumento.

### Motor padrão de transcrição

Quem transcreve a sessão quando o psicólogo usa a IA.

- **Status:** decidido
- **Escolha:** Groq Whisper v3 turbo (EUA), com consentimento e cláusulas-padrão — R$ 0,19 por sessão; sem separação de falantes. *(recomendação do Claude)*
- **Por quê (recomendação):** Cerca de R$ 0,19 por sessão; a diferença de custo para o Google é de 4 a 5 vezes.
- **Outras opções:**
  - Google STT em lote (Brasil) — R$ 0,86 por sessão; dados ficam mais próximos do argumento "Brasil".
  - Deepgram com separação de falantes — R$ 2,07 por sessão; inviável em preço baixo.

### Como cobrar a IA de transcrição

A IA é opcional: quem não usa não paga.

- **Status:** decidido
- **Escolha:** Créditos pré-pagos por sessão, cobrados junto com a mensalidade — Validade de 6 a 12 meses, recarga automática opcional. *(recomendação do Claude)*
- **Por quê (recomendação):** Créditos pré-pagos evitam conta surpresa, calote e taxa de gateway em cobranças pequenas.
- **Outras opções:**
  - Plano com IA e cota fixa de horas (ex.: R$ 129,90 com 40 h) — Receita previsível; quem não usa paga junto.
  - Pós-pago pelo uso no fim do mês — Justo, mas fatura imprevisível e risco de calote.

### Tabela de créditos

1 crédito = 1 sessão transcrita de até 60 minutos.

- **Status:** decidido
- **Escolha:** 20 por R$ 34,90 · 50 por R$ 69,90 · 100 por R$ 119,90 — R$ 1,75 a R$ 1,20 por sessão. *(recomendação do Claude)*
- **Por quê (recomendação):** Fica na faixa do mercado (cerca de R$ 1,50 por sessão) com mais de 75% de margem usando o Groq.
- **Outras opções:**
  - Preço único de R$ 1,49 por sessão — Mais simples de explicar; sem incentivo a pacote maior.
  - 20 por R$ 49,90 · 50 por R$ 99,90 — Margem maior; pode afastar quem compara com plano grátis.

### Opção "100% processado no Brasil"

Para quem não aceita áudio saindo do país. O rascunho precisa ficar pronto logo depois da sessão, senão a IA perde o valor.

- **Status:** decidido
- **Escolha:** Começa como "em breve" com botão de interesse; com demanda, Whisper próprio sob demanda em São Paulo, 1,5 crédito por sessão — Entrega em cerca de 5 a 10 minutos; mais engenharia. *(recomendação do Claude)*
- **Por quê (recomendação):** O Google em lote é barato (R$ 0,86/sessão), mas pode levar horas; o Google padrão é rápido, mas custa R$ 4,59/sessão. Whisper próprio numa GPU em São Paulo, ligada só quando há fila, entrega em minutos com custo estimado abaixo de R$ 0,50/sessão (a medir em teste). Lançar como "em breve" mede a demanda antes da engenharia.
- **Outras opções:**
  - Google Speech-to-Text padrão em São Paulo, cerca de 4 créditos por sessão — Pronto em minutos e sem servidor próprio; caro para o psicólogo. Confirmar modelo pt-BR na região.
  - Google Speech-to-Text em lote em São Paulo, 1,5 crédito — Barato, mas o rascunho pode levar horas.
  - Não oferecer — Menos complexidade; perde clientes mais preocupados com sigilo.

### LLM para resumos, briefing e perguntas ao prontuário

Texto custa menos de R$ 0,10 por sessão com qualquer provedor: o que decide é onde o dado é processado, o contrato e a qualidade em português clínico.

- **Status:** decidido
- **Escolha:** AWS Bedrock em São Paulo, só com inferência dentro da região — Mesma nuvem do banco; catálogo de modelos na região é menor. *(recomendação do Claude)*
- **Por quê (recomendação):** Mesma nuvem do Supabase em São Paulo, contrato corporativo sem treino e modelos com boa escrita em português. Usar um SDK que fala com vários provedores, para trocar por configuração se a residência ou o preço mudarem. Antes de fechar, confirmar que o modelo escolhido roda dentro da região.
- **Outras opções:**
  - Gemini via Vertex AI em São Paulo — Junta com o Google STT da opção 100% Brasil; segunda nuvem e residência do processamento a confirmar.
  - APIs diretas nos EUA com retenção zero (OpenAI, Anthropic, Google) — Modelos mais novos primeiro e mais simples; transferência internacional, cláusulas da ANPD e perde o argumento Brasil.
  - Modelo aberto no seu servidor — Controle total; GPU com custo fixo cedo e resumos de qualidade menor.

### Embeddings da busca semântica

É a chamada mais frequente: toca cada entrada do diário, evolução e tarefa.

- **Status:** decidido
- **Escolha:** Modelo aberto de embeddings no seu servidor em São Paulo, vetores no pgvector — Custo fixo baixo; você opera mais uma peça. *(recomendação do Claude)*
- **Por quê (recomendação):** Um modelo pequeno multilíngue roda em CPU barata ao lado do Postgres; o registro bruto do paciente nunca sai da sua infraestrutura e o LLM externo só recebe trechos escolhidos e sem nomes.
- **Outras opções:**
  - Embeddings do mesmo provedor do LLM — Zero operação; todo registro passa pelo provedor.

## Painel do psicólogo

### Estrutura do prontuário

Exigência do CFP: prontuário e registro documental são coisas diferentes.

- **Status:** decidido
- **Escolha:** Duas camadas separadas desde o MVP: prontuário (20 anos) e registro documental privado (5 anos) — Regras próprias de acesso e exportação. *(recomendação do Claude)*
- **Por quê (recomendação):** É obrigação, não escolha; a decisão é só confirmar que entra desde o MVP.
- **Outras opções:**
  - Um só prontuário no MVP, separar depois — Mais rápido; retrabalho e risco ético.

### Briefing antes da sessão e busca com citações

Resumo da semana do paciente com trechos literais e datas.

- **Status:** decidido
- **Escolha:** No MVP — Diferencial visível desde o início. *(recomendação do Claude)*
- **Por quê (recomendação):** É o que o psicólogo sente no primeiro mês e o custo de LLM é residual.
- **Outras opções:**
  - Depois do núcleo — MVP mais curto; produto menos marcante no começo.

### Sala de vídeo

Atendimento online.

- **Status:** decidido
- **Escolha:** Integrar com Google Meet — Custo zero. *(recomendação do Claude)*
- **Por quê (recomendação):** Sala própria é cara de manter e não diferencia.
- **Outras opções:**
  - Sala de vídeo própria — Concorre com quem já tem; custo de infraestrutura.

## Módulo psiquiatra

### Prescrição controlada e SNCR

Numeração SNCR obrigatória em 04/03/2027.

- **Status:** decidido
- **Escolha:** Memed no plano Pro; Prescri sem anúncios no plano de topo — Homologação em cerca de 48 h úteis. *(recomendação do Claude)*
- **Por quê (recomendação):** Memed custa zero para você e ~150 mil médicos já usam; white-label sem anúncios fica para o plano de topo.
- **Outras opções:**
  - Prescri para todos — Sem anúncios de farmácia; custo por médico se você pagar.
  - Integração direta com a API do SNCR — Controle total; alto risco de erro de layout e manutenção.

### Certificação SBIS

O selo não é obrigatório; os requisitos técnicos NGS2 são.

- **Status:** decidido
- **Escolha:** Seguir os requisitos NGS2 sem comprar o selo agora — Selo só quando um cliente grande exigir. *(recomendação do Claude)*
- **Por quê (recomendação):** Cumprir o NGS2 já permite eliminar o papel; o selo pago só importa para licitação e grandes redes.
- **Outras opções:**
  - Buscar o selo SBIS desde a entrada médica — Credibilidade; custo e auditoria antes de faturar.

### Planos do psiquiatra

Na pesquisa, o Elite (R$ 249,90) dava menos lucro que o Pro (R$ 199,90).

- **Status:** decidido
- **Escolha:** Pro R$ 199,90 e Elite R$ 249,90, ambos com IA por créditos — Elite vende prescrição sem anúncios, wearables e MCP. *(recomendação do Claude)*
- **Por quê (recomendação):** Com a IA saindo do plano e indo para créditos, o Elite deixa de pagar o Google em lote e volta a ter margem.
- **Outras opções:**
  - Elite a R$ 299 com transcrição no Brasil incluída — Margem volta a cerca de 60%; preço mais alto.
  - Só um plano Pro — Mais simples; perde quem pagaria mais.

## Operação e receita

### WhatsApp

Confirmação e lembrete de consulta.

- **Status:** decidido
- **Escolha:** API oficial, só mensagens de utilidade com link — R$ 0,035 por mensagem. *(recomendação do Claude)*
- **Por quê (recomendação):** Só a API oficial evita banimento; só mensagens de utilidade mantêm o custo em cerca de R$ 10 por psicólogo por mês.
- **Outras opções:**
  - API oficial com assistente conversacional — Custo explode e conflita com o CFP.
  - API não oficial por QR Code — Grátis, mas banimentos em até 48 h.

### Gateway de pagamento

Assinatura, créditos e, depois, cobrança dos pacientes do psicólogo.

- **Status:** decidido
- **Escolha:** Asaas com Pix Automático, cartão como alternativa — Pix R$ 2,15 ou menos; cartão 2,99% + R$ 0,49. *(recomendação do Claude)*
- **Por quê (recomendação):** Pix custa centavos fixos; cartão pela Stripe leva cerca de 4% de cada assinatura.
- **Outras opções:**
  - Gateway focado em Pix (AbacatePay) — R$ 0,80 por Pix; menos recursos.
  - Stripe — Melhor API; mais caro no Brasil.

### Receita Saúde

Recibo digital obrigatório para psicólogo e médico pessoa física desde 2025.

- **Status:** decidido
- **Escolha:** No MVP — Ajuda a vender desde o início; atrasa o núcleo.
- **Recomendação era:** Exportação em lote (CSV) na etapa de retenção e receita
- **Por quê (recomendação):** É dor obrigatória e prende o cliente, mas não é o que valida o produto.
- **Outras opções:**
  - Exportação em lote (CSV) na etapa de retenção e receita — Junto com WhatsApp, Pix e créditos.

### Regime tributário

Simples Nacional: Anexo III (6%) exige Fator R de pelo menos 28%.

- **Status:** decidido
- **Escolha:** Simples Anexo III, com pró-labore em pelo menos 28% da receita — Planejar com contador desde o primeiro faturamento. *(recomendação do Claude)*
- **Por quê (recomendação):** A diferença entre 6% e 15,5% vale cerca de 4 a 6 pontos de margem em todos os planos.
- **Outras opções:**
  - Simples Anexo V (15,5%) — Sem pró-labore alto; margem menor.
  - Lucro presumido — Avaliar só com faturamento maior.

## Integrações externas

### Wearables (sono e frequência cardíaca)

Queda de 2 a 4 h de sono antecede hipomania em cerca de 8 dias.

- **Status:** decidido
- **Escolha:** Open Wearables hospedado em São Paulo, depois do núcleo — App leve lê Apple Health e Health Connect. *(recomendação do Claude)*
- **Por quê (recomendação):** Hospedar o agregador custa cerca de R$ 201 por mês contra R$ 2.864 da Terra API, e os dados ficam no Brasil.
- **Outras opções:**
  - Terra API — Mais rápido de integrar; R$ 2.290 a R$ 2.864 por mês.
  - Não integrar — Menos esforço; perde o sinal mais forte da bipolaridade.

### MCP para clínicos

Psicólogo ou psiquiatra consulta casos no próprio Claude ou ChatGPT.

- **Status:** decidido
- **Escolha:** Na etapa de expansão: só leitura, sem nomes (Caso_#ID), 4 ferramentas, plano de topo — OAuth 2.1, log de cada leitura. *(recomendação do Claude)*
- **Por quê (recomendação):** Diferencial real, mas só para usuários avançados; não deve atrasar o núcleo.
- **Outras opções:**
  - Junto com o módulo psiquiatra — Chega antes; tira foco do lançamento médico.
  - Não fazer — Sem risco; sem diferencial.

### MCP para o paciente

Paciente consulta agenda e orientações no próprio assistente.

- **Status:** decidido
- **Escolha:** Na etapa de expansão, só agenda, tarefas, orientações e plano de segurança; psicólogo ativa por paciente; antes, medir interesse com um botão no PWA — Nada de prontuário, escalas ou interpretação do diário. *(recomendação do Claude)*
- **Por quê (recomendação):** Escopo estreito tem risco baixo; medir o interesse antes evita construir algo que poucos conseguem usar.
- **Outras opções:**
  - Incluir resumo do caso e diário — Mais valor percebido; risco clínico com bipolares.
  - Não fazer — Sem risco; sem diferencial de marketing.

### Convênios (TISS)

Faturamento para planos de saúde.

- **Status:** decidido
- **Escolha:** Fora do roadmap; gerar recibo/NF pronto para reembolso — CRM, RQE, TUSS, CPF. *(recomendação do Claude)*
- **Por quê (recomendação):** Psiquiatras do RJ atendem majoritariamente no particular; recibo para reembolso resolve.
- **Outras opções:**
  - Incluir TISS — Abre clínicas de convênio; muito esforço.
