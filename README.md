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
| [docs/funcionalidades/painel.html](docs/funcionalidades/painel.html) | As 67 funcionalidades, com as obrigatórias, os diferenciais e a comparação com o mercado |
| [docs/prototipo/INVENTARIO.md](docs/prototipo/INVENTARIO.md) | As 125 telas do protótipo; para clicar, abra [telas/index.html](docs/prototipo/telas/index.html) |
| [docs/prototipo/REVISAO.md](docs/prototipo/REVISAO.md) | A revisão de uso: o que foi medido, o que mudou e o que falta testar com pessoas |
| [docs/prototipo/telas/jornada.html](docs/prototipo/telas/jornada.html) | A jornada do psicólogo e do paciente, tocando nas telas |
| [docs/prototipo/telas/movimento.html](docs/prototipo/telas/movimento.html) | Os movimentos do produto, com as molas e o equivalente em Expo |
| [docs/prototipo/telas/ui-kit.html](docs/prototipo/telas/ui-kit.html) | O UI kit em uma página, gerado do design system |
| [docs/prototipo/identidade/index.html](docs/prototipo/identidade/index.html) | As três identidades visuais comparadas em 27/12/2026; nenhuma ficou como está |
| [docs/design-system/README.md](docs/design-system/README.md) | O design system: regras de uso, cores, letras, medidas, movimento e 37 componentes e prévias; para ver, abra o [artifact](https://claude.ai/artifact/JnCfvoc24bh6E6UV78zACe) |
| [docs/prototipo/DESIGN.md](docs/prototipo/DESIGN.md) | As mesmas regras no formato que o Stitch lê |
| [docs/pesquisas/](docs/pesquisas/) | As duas pesquisas de mercado do Gemini que embasaram as decisões, a [comparação com os concorrentes](docs/pesquisas/03-comparacao-concorrentes.md) e as [normas e preços](docs/pesquisas/04-normas-e-precos.md) |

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
