# 📑 Índice de Documentação - Fluxo Inteligente

## 🎯 Começar Aqui

### Para novos contribuidores
1. 📖 [README.md](./README.md) - Visão geral do projeto
2. 🚀 [QUICKSTART.md](./QUICKSTART.md) - Setup em 5 minutos
3. 🎯 [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) - Entender o escopo

### Para decidir o que trabalhar
1. 📅 [ROADMAP.md](./ROADMAP.md) - O que vem a seguir
2. 🤝 [CONTRIBUTING.md](./CONTRIBUTING.md) - Como contribuir
3. 🐛 [GitHub Issues](https://github.com/seu-org/fluxo-inteligente/issues) - Tasks específicas

---

## 📚 Documentação Técnica

### Arquitetura & Design
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** (⭐ LEIA PRIMEIRO)
  - Visão geral da arquitetura
  - Microsserviços e componentes
  - Padrões de comunicação
  - Fluxos principais

- **[docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md)**
  - Schema completo do PostgreSQL
  - Relacionamentos entre tabelas
  - Views úteis
  - Índices de performance

### APIs & Integração
- **[docs/API_SPECIFICATION.md](./docs/API_SPECIFICATION.md)**
  - Documentação de todos os endpoints
  - Autenticação e autorização
  - Exemplos de requisição/resposta
  - Tratamento de erros

### IA & Machine Learning
- **[docs/ML_MODELS.md](./docs/ML_MODELS.md)**
  - Modelo de categorização (99% precisão)
  - Modelo de previsão (forecasting)
  - Detecção de anomalias
  - Detecção de assinaturas

### Segurança
- **[docs/SECURITY.md](./docs/SECURITY.md)**
  - Estratégia de segurança em camadas
  - Criptografia E2E
  - Gerenciamento de credenciais
  - LGPD/GDPR compliance
  - Incident response

### DevOps & Deployment
- **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)**
  - Docker Compose para dev
  - Kubernetes para staging/prod
  - Terraform para infraestrutura
  - CI/CD com GitHub Actions
  - Troubleshooting

---

## 🔧 Configuração & Ambiente

### Arquivos de Configuração
- **[.env.example](./.env.example)**
  - Todas as variáveis de ambiente
  - Valores padrão para desenvolvimento
  - Documentação de cada variável

- **[.config.yml](./.config.yml)**
  - Metadados do projeto
  - Stack tecnológica
  - Ambientes
  - Roadmap
  - KPIs

- **[docker-compose.dev.yml](./docker-compose.dev.yml)**
  - Orquestração completa para desenvolvimento
  - 17 serviços inclusos
  - Health checks e networking
  - Volumes para desenvolvimento

### Código de Conduta
- **[CONTRIBUTING.md](./CONTRIBUTING.md)**
  - Como reportar bugs
  - Como sugerir melhorias
  - Processo de pull request
  - Diretrizes de código
  - Testes obrigatórios
  - Conventional commits

---

## 📁 Estrutura de Diretórios

```
GestaoFinanceira/
├── 📄 README.md                    # Visão geral geral
├── 🚀 QUICKSTART.md                # Setup 5 min
├── 🎯 PROJECT_OVERVIEW.md          # Visão visual
├── 📅 ROADMAP.md                   # Plano 2025-2026
├── 🤝 CONTRIBUTING.md              # Como contribuir
├── 📋 INDEX.md                     # Este arquivo
├── 📜 LICENSE                      # MIT
│
├── docs/
│   ├── ARCHITECTURE.md             # ⭐ Leia primeiro
│   ├── API_SPECIFICATION.md        # Endpoints
│   ├── DATABASE_SCHEMA.md          # BD completo
│   ├── ML_MODELS.md                # IA/ML
│   ├── SECURITY.md                 # Segurança
│   └── DEPLOYMENT.md               # DevOps
│
├── backend/
│   ├── services/
│   │   ├── auth-service/           # OAuth 2.0 + JWT
│   │   ├── banking-service/        # Open Finance
│   │   ├── transaction-service/    # CRUD Transações
│   │   ├── subscription-service/   # Assinaturas
│   │   ├── chat-service/           # LLM Chat
│   │   └── notification-service/   # Alertas
│   ├── shared/                     # Código comum
│   └── scripts/                    # DB migrations
│
├── frontend/
│   ├── app/                        # Páginas
│   ├── components/                 # UI components
│   ├── hooks/                      # React hooks
│   ├── lib/                        # Utilities
│   └── public/                     # Assets
│
├── ml-engine/
│   ├── models/                     # Modelos TF
│   ├── training/                   # Scripts treino
│   ├── inference/                  # APIs
│   └── requirements.txt            # Dependências
│
├── infrastructure/
│   ├── docker/                     # Dockerfiles
│   ├── kubernetes/                 # K8s configs
│   ├── terraform/                  # IaC
│   ├── nginx/                      # Gateway
│   └── monitoring/                 # Prometheus/Grafana
│
├── .github/
│   └── workflows/                  # CI/CD
│
├── .env.example                    # Variáveis env
├── .config.yml                     # Configurações
├── .gitignore                      # Git ignore
└── docker-compose.dev.yml          # Dev stack
```

---

## 🎯 Funcionalidades por Serviço

### Auth Service (Port 3001)
- ✅ OAuth 2.0 + OIDC
- ✅ JWT + Refresh tokens
- ✅ 2FA (TOTP)
- ✅ Open Finance connector

### Banking Service (Port 3002)
- ✅ Integração Open Finance
- ✅ Sincronização de contas
- ✅ Sincronização de transações
- ✅ Multi-institution support

### Transaction Service (Port 3003)
- ✅ CRUD de transações
- ✅ Busca semântica (Milvus)
- ✅ Histórico de alterações
- ✅ Bulk updates

### Categorization Service (Port 3004)
- ✅ IA 99% de precisão
- ✅ Aprendizado contínuo
- ✅ Feedback loop
- ✅ Batch processing

### Prediction Service (Port 3005)
- ✅ Forecasting mensal
- ✅ Detecção de anomalias
- ✅ Tendências
- ✅ Alertas inteligentes

### Subscription Service (Port 3006)
- ✅ Detecção automática
- ✅ Recomendações
- ✅ Rastreamento
- ✅ ROI analysis

### Chat Service (Port 3007)
- ✅ Chat conversacional
- ✅ Contexto financeiro
- ✅ Análises personalizadas
- ✅ Recomendações

### Notification Service (Port 3008)
- ✅ Múltiplos canais
- ✅ Nudges comportamentais
- ✅ Alertas em tempo real
- ✅ Agendamento

---

## 🗄️ Bancos de Dados

### PostgreSQL (Primary)
- 12 tabelas principais
- Views para analytics
- Row-level security (RLS)
- Backups automáticos

### Redis (Cache)
- Sessões
- Rate limiting
- Cache multi-nível
- Pub/Sub messaging

### Milvus (Vector Search)
- Embeddings de transações
- Busca semântica
- Similarity matching

### InfluxDB (Time Series)
- Histórico de saldos
- Métricas de gastos
- Previsões armazenadas

---

## 🔐 Segurança

### Autenticação
- OAuth 2.0 + OIDC
- JWT com RS256
- 2FA (TOTP)
- Session management

### Encriptação
- AES-256-GCM em repouso
- TLS 1.3 em trânsito
- E2E para dados sensíveis

### Conformidade
- LGPD compliance
- GDPR compliance (se EU)
- PCI-DSS (se pagamentos)
- Auditoria completa

---

## 📊 Tecnologias

### Frontend
- Next.js 15 + TypeScript
- TailwindCSS + Shadcn/ui
- TanStack Query
- Zustand

### Backend
- Node.js + Express
- Go (serviços críticos)
- PostgreSQL + Redis
- Event-driven architecture

### ML/IA
- Python 3.11+
- TensorFlow + scikit-learn
- LangChain + LLMs
- FastAPI

### DevOps
- Docker + Docker Compose
- Kubernetes (EKS)
- Terraform
- GitHub Actions

---

## 📈 Performance Targets

| Métrica | Alvo |
|---------|------|
| API Response Time | <200ms (p95) |
| Frontend Load | <2s |
| DB Query | <100ms |
| Uptime | 99.9%+ |
| AI Accuracy | >99% |
| Forecast Accuracy | <5% RMSE |

---

## 🚀 Quick Commands

```bash
# Setup rápido
docker-compose -f docker-compose.dev.yml up -d

# Logs
docker-compose logs -f frontend

# Acessar services
Frontend:    http://localhost:3000
Backend API: http://localhost:3000/api
Adminer:     http://localhost:8080
RabbitMQ:    http://localhost:15672
Grafana:     http://localhost:3009

# Parar
docker-compose down
```

---

## 📞 Contato & Support

- 📧 **Email:** suporte@fluxo-inteligente.com
- 🐛 **Issues:** [GitHub Issues](https://github.com/seu-org/fluxo-inteligente/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/seu-org/fluxo-inteligente/discussions)
- 📱 **Slack:** [Link do workspace]

---

## 📜 Licença

MIT License - veja [LICENSE](./LICENSE)

---

## 🎓 Recursos Externos

### Documentações Oficiais
- [Next.js Docs](https://nextjs.org/docs)
- [Node.js Docs](https://nodejs.org/docs/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [TensorFlow Docs](https://www.tensorflow.org/docs)

### Tutoriais Úteis
- [Open Banking Standards](https://openbanking-brasil.org/)
- [OAuth 2.0 Explainer](https://tools.ietf.org/html/rfc6749)
- [Machine Learning in Finance](https://arxiv.org/list/q-fin/recent)
- [Microservices Best Practices](https://microservices.io/)

---

## 📝 Changelog

### v1.0.0 (15 de janeiro de 2026)
- ✅ Projeto criado
- ✅ Documentação completa
- ✅ Arquitetura definida
- ✅ Stack tecnológica escolhida
- ✅ Roadmap detalhado

---

**Última atualização:** 15 de janeiro de 2026  
**Versão:** 1.0.0  
**Status:** 🟢 Ativo

---

## 🎯 Próximos Passos Recomendados

1. **Leia** → [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
2. **Setup** → [QUICKSTART.md](./QUICKSTART.md)
3. **Contribua** → [CONTRIBUTING.md](./CONTRIBUTING.md)
4. **Escolha uma issue** → [GitHub Issues](https://github.com/seu-org/fluxo-inteligente/issues)
5. **Faça um PR** → Siga o processo em CONTRIBUTING.md

**Bem-vindo ao Fluxo Inteligente! 🚀**
