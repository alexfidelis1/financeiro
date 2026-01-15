# Arquitetura de Sistema - Fluxo Inteligente

## 📐 Visão Geral da Arquitetura

A arquitetura segue um padrão de **Microsserviços** com separação clara de responsabilidades, permitindo escalabilidade horizontal e independência operacional de cada componente.

```
┌─────────────────────────────────────────────────────────────┐
│                     CAMADA DE APRESENTAÇÃO                  │
│  ┌──────────────────────┐  ┌──────────────────────────────┐ │
│  │   Next.js Web App    │  │   Mobile App (Flutter)       │ │
│  │   (Dashboard UI)     │  │   (iOS/Android)              │ │
│  └──────────┬───────────┘  └──────────┬───────────────────┘ │
└─────────────┼────────────────────────┼──────────────────────┘
              │                        │
              └────────┬───────────────┘
                       │ (HTTPS/REST/GraphQL)
┌──────────────────────┴──────────────────────────────────────┐
│                    CAMADA API GATEWAY                       │
│         (Nginx/Kong - Rate Limiting, Auth, Routing)        │
└──────────┬──────────────────────────────────────────────────┘
           │
┌──────────┴──────────────────────────────────────────────────┐
│              CAMADA DE MICROSSERVIÇOS (Backend)             │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Auth Service│  │ Banking Svc  │  │ Transaction Svc  │  │
│  │  (OAuth 2.0) │  │ (Open Finance)│  │ (Processamento)  │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │Categorization│  │ Prediction   │  │  Subscription    │  │
│  │  Service (AI)│  │  Service     │  │  Service         │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐                         │
│  │  Chat Service│  │ Notification │                         │
│  │  (LLM)       │  │  Service     │                         │
│  └──────────────┘  └──────────────┘                         │
│                                                              │
└──────────────────┬──────────────────────────────────────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
┌────────▼────────┐  ┌───────▼──────────┐
│  CACHE LAYER    │  │  MESSAGE QUEUE   │
│  (Redis)        │  │  (RabbitMQ/Kafka)│
│                 │  │                  │
│ - Sessions      │  │ - Async Jobs     │
│ - Rate Limit    │  │ - Event Stream   │
│ - Cache         │  │ - Notifications  │
└────────┬────────┘  └───────┬──────────┘
         │                   │
         └─────────┬─────────┘
                   │
    ┌──────────────┴────────────────┐
    │                               │
┌───▼────────────────┐  ┌──────────▼──────────┐
│  DATA LAYER        │  │  ML ENGINE           │
│                    │  │                      │
│ ┌────────────────┐ │  │  ┌────────────────┐ │
│ │  PostgreSQL    │ │  │  │  Python/TF     │ │
│ │  (Primary DB)  │ │  │  │  FastAPI       │ │
│ └────────────────┘ │  │  │  Services      │ │
│                    │  │  └────────────────┘ │
│ ┌────────────────┐ │  │                     │
│ │ Milvus/Vector │ │  │  Models:            │
│ │ Search (Vetor)│ │  │  - Categorization   │
│ └────────────────┘ │  │  - Forecasting      │
│                    │  │  - Anomaly Detect   │
│ ┌────────────────┐ │  │                     │
│ │  TimeSeries DB │ │  └─────────────────────┘
│ │  (InfluxDB)    │ │
│ └────────────────┘ │
└────────────────────┘

         ┌──────────────────────────────┐
         │   EXTERNAL INTEGRATIONS      │
         │                              │
         │ - Open Finance Providers     │
         │ - LLM APIs (Gemini, GPT-4)   │
         │ - Payment Gateways           │
         │ - Notification Services      │
         └──────────────────────────────┘
```

## 🔑 Componentes Principais

### 1. API Gateway
- **Tecnologia:** Nginx/Kong
- **Responsabilidades:**
  - Roteamento de requisições
  - Autenticação e autorização
  - Rate limiting
  - Compressão de respostas
  - Load balancing

### 2. Serviço de Autenticação (Auth Service)
- **Linguagem:** Node.js
- **Porta:** 3001
- **Responsabilidades:**
  - OAuth 2.0 com OIDC
  - 2FA (TOTP)
  - JWT management
  - Sessões de usuário
  - Integração com Open Finance providers

**Endpoints principais:**
```
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
POST   /auth/logout
POST   /auth/2fa/verify
GET    /auth/openfinance/redirect
GET    /auth/openfinance/callback
```

### 3. Serviço Bancário (Banking Service)
- **Linguagem:** Go (performance crítica)
- **Porta:** 3002
- **Responsabilidades:**
  - Integração com Open Finance
  - Sincronização de contas
  - Sincronização de transações
  - Gerenciamento de credenciais
  - Validação de dados bancários

**Endpoints principais:**
```
GET    /banking/accounts
GET    /banking/accounts/:id
GET    /banking/transactions
GET    /banking/transactions/:id
POST   /banking/sync
GET    /banking/sync/status
```

### 4. Serviço de Transações (Transaction Service)
- **Linguagem:** Node.js
- **Porta:** 3003
- **Responsabilidades:**
  - CRUD de transações
  - Normalização de dados
  - Detecção de duplicatas
  - Búsca semântica
  - Histórico de alterações

**Endpoints principais:**
```
GET    /transactions
GET    /transactions/:id
POST   /transactions
PUT    /transactions/:id
DELETE /transactions/:id
GET    /transactions/search
POST   /transactions/bulk-update
```

### 5. Serviço de Categorização (Categorization Service)
- **Linguagem:** Python (FastAPI)
- **Porta:** 3004
- **Responsabilidades:**
  - Categorização com IA
  - Aprendizado contínuo
  - Sugestões de categorias
  - Reclassificação em lote
  - Feedback loop

**Endpoints principais:**
```
POST   /categorization/predict
POST   /categorization/batch
POST   /categorization/feedback
GET    /categorization/suggestions/:transactionId
POST   /categorization/retrain
GET    /categorization/metrics
```

### 6. Serviço de Previsão (Prediction Service)
- **Linguagem:** Python (FastAPI)
- **Porta:** 3005
- **Responsabilidades:**
  - Previsão de saldo mensal
  - Análise de gastos futuros
  - Detecção de anomalias
  - Alertas de saldo crítico

**Endpoints principais:**
```
GET    /prediction/monthly-forecast
GET    /prediction/cashflow/:period
GET    /prediction/anomalies
POST   /prediction/budget-alert
GET    /prediction/trends/:category
```

### 7. Serviço de Assinaturas (Subscription Service)
- **Linguagem:** Node.js
- **Porta:** 3006
- **Responsabilidades:**
  - Detecção de recorrências
  - Análise de custo-benefício
  - Sugestões de cancelamento
  - Rastreamento de assinaturas

**Endpoints principais:**
```
GET    /subscriptions
GET    /subscriptions/:id
POST   /subscriptions/detect
GET    /subscriptions/recommendations
POST   /subscriptions/track
DELETE /subscriptions/:id
```

### 8. Serviço de Chat (Chat Service)
- **Linguagem:** Node.js
- **Porta:** 3007
- **Stack:** LangChain + OpenAI/Gemini
- **Responsabilidades:**
  - Interface conversacional
  - Processamento de linguagem natural
  - Análises customizadas
  - Contexto financeiro do usuário

**Endpoints principais:**
```
POST   /chat/message
GET    /chat/history
POST   /chat/context
GET    /chat/suggestions
```

### 9. Serviço de Notificações (Notification Service)
- **Linguagem:** Node.js
- **Porta:** 3008
- **Responsabilidades:**
  - Notificações em tempo real
  - Nudges comportamentais
  - Alertas de saldo
  - Lembretes de assinaturas

**Canais:**
- Push notifications
- Email
- SMS
- In-app notifications

## 🗄️ Camada de Dados

### PostgreSQL (Principal Database)
```sql
-- Tabelas principais
users
accounts (Open Finance)
transactions
categories
subscriptions
budgets
user_preferences
audit_logs
```

### Redis (Cache & Sessions)
- Sessões de usuário
- Cache de transações
- Rate limit counters
- Dados em tempo real

### Milvus/Weaviate (Vector Search)
- Embeddings de descrições de transações
- Busca semântica
- Similarity matching

### InfluxDB (Time Series)
- Histórico de saldos
- Métricas de gastos por dia
- Previsões históricas

## 📡 Padrões de Comunicação

### Síncrono (REST/GraphQL)
- Requisições diretas entre serviços
- Queries e mutations
- Rate limited

### Assíncrono (Message Queue)
- Eventos de transações
- Jobs de ML (categorização, previsão)
- Notificações
- Auditoria

**Sistema de Eventos:**
```
transaction.created
transaction.categorized
transaction.updated
subscription.detected
budget.alert
forecast.generated
anomaly.detected
chat.message
```

## 🔄 Fluxos Principais

### Fluxo 1: Sincronização de Transações
```
1. Banking Service → Open Finance Provider
2. Busca novas transações
3. Normaliza dados
4. Detecta duplicatas
5. Insere no PostgreSQL
6. Publica evento: transaction.created
7. Categorization Service consome evento
8. IA categoriza transação
9. Publica evento: transaction.categorized
10. Transaction Service atualiza categoria
11. Notificação enviada ao usuário
```

### Fluxo 2: Previsão de Fluxo de Caixa
```
1. Usuário acessa dashboard
2. Frontend requisita: GET /prediction/monthly-forecast
3. Prediction Service:
   - Busca transações do mês atual
   - Busca gastos fixos configurados
   - Busca parcelamentos ativos
   - Executa modelo de ML
   - Retorna previsão com intervalo de confiança
4. Frontend renderiza visualização
```

### Fluxo 3: Chat Financeiro
```
1. Usuário envia mensagem
2. Chat Service recebe
3. Extrai intenção (query financeira)
4. Busca contexto do usuário
   - Saldo atual
   - Gastos do mês
   - Categoria com maior gasto
5. LLM gera resposta contextualizada
6. Retorna para o frontend
7. Armazena conversa no histórico
```

## 🔐 Segurança em Camadas

### Camada 1: API Gateway
- TLS 1.3
- CORS policies
- Rate limiting

### Camada 2: Autenticação
- OAuth 2.0 + OIDC
- JWT com refresh tokens
- 2FA obrigatório

### Camada 3: Autorização
- RBAC (Role-Based Access Control)
- Verificação de propriedade de recursos
- Auditoria de acessos

### Camada 4: Dados
- Criptografia em repouso (AES-256)
- Criptografia em trânsito (TLS)
- Hashing de senhas (bcrypt)

### Camada 5: Infraestrutura
- Network policies
- Secrets management
- WAF (Web Application Firewall)

## 📊 Observabilidade

### Logging
- ELK Stack (Elasticsearch, Logstash, Kibana)
- Structured logging (JSON)
- Logs centralizados

### Métricas
- Prometheus para coleta
- Grafana para visualização
- Alertas automáticos

### Tracing Distribuído
- Jaeger/Zipkin
- Rastreamento de requisições
- Análise de performance

## 🚀 Deployment

### Local (Docker Compose)
```
docker-compose up -d
```

### Staging (Kubernetes)
```
kubectl apply -f kubernetes/staging/
```

### Produção (Kubernetes + Terraform)
```
terraform plan -var-file=prod.tfvars
terraform apply
```

## ⚡ Performance

### Otimizações
- Cache multi-nível (Redis)
- Indexação otimizada (PostgreSQL)
- Vector search (Milvus)
- Batch processing para ML
- Connection pooling

### SLA
- Resposta API: <200ms (p95)
- Disponibilidade: 99.9%
- RTO: 1 hora
- RPO: 15 minutos

## 🔄 Escalabilidade

- **Horizontal:** Múltiplas instâncias de serviços via Kubernetes
- **Vertical:** Aumento de recursos quando necessário
- **Cache:** Redis para reduzir carga do banco
- **CDN:** Para arquivos estáticos e imagens
- **Load Balancing:** Distribuição de tráfego

---

**Última atualização:** 15 de janeiro de 2026
