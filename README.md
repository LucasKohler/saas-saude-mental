# SaaS de saúde mental

Plataforma que liga psicólogo, paciente e, depois, psiquiatra no cuidado entre as sessões: diários clínicos (ciclagem bipolar, TDAH, TCC, DBT), tarefas, plano de segurança e briefing antes da sessão, com IA opcional cobrada por créditos.

Ainda não há código: o repositório guarda as decisões de produto e o roadmap.

## Documentos

| Arquivo | O que é |
| :--- | :--- |
| [docs/DECISOES.md](docs/DECISOES.md) | As 29 decisões de produto, com a escolha, as alternativas e o porquê |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Roadmap por etapas, sem datas: entregas, metas e dependências |
| [docs/decisoes/painel.html](docs/decisoes/painel.html) | Cópia do painel interativo onde as decisões foram tomadas |
| [docs/decisoes/escolhas.json](docs/decisoes/escolhas.json) | As escolhas salvas no painel, no formato que ele usa |
| [docs/pesquisas/](docs/pesquisas/) | As duas pesquisas de mercado do Gemini que embasaram as decisões, a comparação com os concorrentes e o [ponto de parada](docs/pesquisas/04-ponto-de-parada.md) do trabalho |

O painel vivo, onde novas decisões são marcadas, fica em https://claude.ai/artifact/6xLpfrLpNGcojmDMFLsrAa. Quando uma decisão mudar lá, exporte de novo para `docs/`.

## Stack decidida

- App do paciente: Expo (React Native), rodando como PWA e depois nas lojas
- Painel dos profissionais: Next.js
- Banco, login e arquivos: Supabase em São Paulo, com RLS e pgvector
- LLM: AWS Bedrock em São Paulo; embeddings num modelo aberto no próprio servidor
- Transcrição: Groq, com consentimento
- WhatsApp: API oficial, só mensagens de utilidade
- Pagamentos: Asaas com Pix Automático
- Prescrição (módulo psiquiatra): Memed
