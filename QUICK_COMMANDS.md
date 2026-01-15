# ⚡ COMANDOS RÁPIDOS - FLUXO INTELIGENTE

## 🚀 INICIAR EM 5 MINUTOS

```bash
# 1. Entre no diretório
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

# 2. Inicie todos os serviços (primeiro tempo: ~2-3 min)
docker-compose -f docker-compose.dev.yml up -d

# 3. Aguarde os serviços ficarem saudáveis
docker-compose -f docker-compose.dev.yml ps

# 4. Acesse a aplicação
# Frontend:   http://localhost:3000
# Grafana:    http://localhost:3009
# Prometheus: http://localhost:9090
# pgAdmin:    http://localhost:5050
# Adminer:    http://localhost:8080
# Mailhog:    http://localhost:8025
```

---

## 📖 LEITURA RECOMENDADA

```bash
# Comece aqui
cat README.md

# Entenda a visão
cat PROJECT_OVERVIEW.md

# Setup detalhado
cat QUICKSTART.md

# Arquitetura
cat docs/ARCHITECTURE.md

# Banco de dados
cat docs/DATABASE_SCHEMA.md

# APIs
cat docs/API_SPECIFICATION.md

# IA/ML
cat docs/ML_MODELS.md

# Segurança
cat docs/SECURITY.md

# Deploy
cat docs/DEPLOYMENT.md

# Roadmap
cat ROADMAP.md

# Contribuir
cat CONTRIBUTING.md
```

---

## 🐳 DOCKER COMMANDS

```bash
# Ver status de todos os serviços
docker-compose -f docker-compose.dev.yml ps

# Ver logs em tempo real
docker-compose -f docker-compose.dev.yml logs -f

# Ver logs de um serviço específico
docker-compose -f docker-compose.dev.yml logs -f [service-name]

# Parar todos os serviços
docker-compose -f docker-compose.dev.yml down

# Parar e remover volumes
docker-compose -f docker-compose.dev.yml down -v

# Reconstruir imagens
docker-compose -f docker-compose.dev.yml build

# Iniciar novamente
docker-compose -f docker-compose.dev.yml up -d

# Entrar em um container
docker exec -it [container-name] bash

# Ver uso de recursos
docker stats

# Limpar espaço em disco
docker system prune -a
```

---

## 🗄️ BANCO DE DADOS

```bash
# Acessar PostgreSQL direto
docker exec -it postgres psql -U postgres -d fluxo_inteligente

# Dentro do psql
\dt                 # Ver tabelas
\d [table-name]     # Ver estrutura da tabela
SELECT * FROM users LIMIT 5;  # Ver dados

# Criar backup
docker exec postgres pg_dump -U postgres fluxo_inteligente > backup.sql

# Restaurar backup
docker exec -i postgres psql -U postgres fluxo_inteligente < backup.sql

# Acessar pgAdmin (interface web)
# http://localhost:5050
# Email: admin@example.com
# Senha: admin
```

---

## 📡 APIs

```bash
# Listar todos os endpoints
curl http://localhost:3001/api/v1/health

# Auth Service (porta 3001)
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Banking Service (porta 3002)
curl -X GET http://localhost:3002/banking/accounts \
  -H "Authorization: Bearer YOUR_TOKEN"

# Transaction Service (porta 3003)
curl -X GET http://localhost:3003/transactions \
  -H "Authorization: Bearer YOUR_TOKEN"

# Categorization Service (porta 3004)
curl -X POST http://localhost:3004/categorization/predict \
  -H "Content-Type: application/json" \
  -d '{"description":"Compra no supermercado"}'

# Prediction Service (porta 3005)
curl -X GET http://localhost:3005/prediction/monthly-forecast \
  -H "Authorization: Bearer YOUR_TOKEN"

# Subscription Service (porta 3006)
curl -X GET http://localhost:3006/subscriptions \
  -H "Authorization: Bearer YOUR_TOKEN"

# Chat Service (porta 3007)
curl -X POST http://localhost:3007/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message":"Qual é meu gasto em alimentação?"}'

# Notification Service (porta 3008)
curl -X GET http://localhost:3008/notifications \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📊 MONITORAMENTO

```bash
# Prometheus (métricas)
# http://localhost:9090

# Grafana (dashboards)
# http://localhost:3009
# Email: admin
# Senha: admin

# Ver métricas do Prometheus
curl http://localhost:9090/api/v1/query?query=up

# Ver status dos targets
curl http://localhost:9090/api/v1/targets
```

---

## 🧠 IA/ML

```bash
# Diretório do ML Engine
cd ml-engine

# Criar ambiente Python
python3 -m venv venv
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Treinar modelo de categorização
python train_categorization.py

# Treinar modelo de previsão
python train_forecasting.py

# Avaliar modelos
python evaluate_models.py

# Servir modelos via API
python serve.py
```

---

## 📁 ESTRUTURA DO PROJETO

```
/media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira/
├── README.md                          # Visão geral
├── 00_START_HERE.md                   # Guia visual
├── QUICKSTART.md                      # Setup 5 min
├── PROJECT_OVERVIEW.md                # Visão do projeto
├── ROADMAP.md                         # Plano 2025-2026
├── CONTRIBUTING.md                    # Contribuir
├── INDEX.md                           # Índice
├── STRUCTURE.md                       # Estrutura detalhada
├── SUMMARY.md                         # Resumo executivo
├── FILES_CREATED.md                   # Listagem de arquivos
│
├── docs/
│   ├── ARCHITECTURE.md                # Arquitetura (8 microsserviços)
│   ├── DATABASE_SCHEMA.md             # Banco (12 tabelas)
│   ├── API_SPECIFICATION.md           # APIs (50+ endpoints)
│   ├── ML_MODELS.md                   # Modelos IA
│   ├── SECURITY.md                    # Segurança 6 camadas
│   └── DEPLOYMENT.md                  # DevOps
│
├── backend/
│   ├── auth-service/                  # OAuth 2.0 + 2FA
│   ├── banking-service/               # Open Finance
│   ├── transaction-service/           # CRUD transações
│   ├── categorization-service/        # IA 99%
│   ├── prediction-service/            # Forecasting
│   ├── subscription-service/          # Detecção
│   ├── chat-service/                  # LLM integrado
│   └── notification-service/          # Alertas
│
├── frontend/
│   ├── app/                           # Páginas Next.js
│   ├── components/                    # Componentes Shadcn/ui
│   ├── hooks/                         # Hooks customizados
│   ├── lib/                           # Utilitários
│   └── styles/                        # TailwindCSS
│
├── ml-engine/
│   ├── models/                        # Modelos treinados
│   ├── training/                      # Scripts treino
│   ├── evaluation/                    # Métricas
│   └── serving/                       # APIs FastAPI
│
├── infrastructure/
│   ├── kubernetes/                    # Manifests K8s
│   ├── terraform/                     # IaC Terraform
│   └── scripts/                       # Scripts DevOps
│
├── docker-compose.dev.yml             # 17 serviços
├── .env.example                       # Variáveis (100+)
├── .config.yml                        # Configurações
├── .gitignore                         # Git ignore
└── LICENSE                            # MIT License
```

---

## 🔍 DEBUGGING

```bash
# Ver logs do frontend
docker-compose -f docker-compose.dev.yml logs -f frontend

# Ver logs de um microsserviço
docker-compose -f docker-compose.dev.yml logs -f auth-service

# Ver logs do banco
docker-compose -f docker-compose.dev.yml logs -f postgres

# Ver logs de todos em tempo real
docker-compose -f docker-compose.dev.yml logs -f

# Acessar bash de um container
docker exec -it [container-name] bash

# Verificar saúde dos serviços
docker-compose -f docker-compose.dev.yml ps

# Checar portas
netstat -tuln | grep LISTEN

# Testar conectividade
curl -i http://localhost:3001/health
curl -i http://localhost:3002/health
```

---

## 🧪 TESTES

```bash
# Backend (Node.js)
npm test                              # Todos os testes
npm run test:watch                    # Watch mode
npm run test:coverage                 # Cobertura

# Frontend (Next.js)
npm test                              # Jest tests
npm run test:e2e                      # E2E tests (Cypress)

# ML Engine (Python)
pytest                                # Todos os testes
pytest -v                             # Verbose
pytest --cov                          # Cobertura
```

---

## 🚀 DEPLOYMENT

```bash
# Local (Docker Compose) - Dev
docker-compose -f docker-compose.dev.yml up -d

# Staging (Kubernetes)
kubectl apply -f infrastructure/kubernetes/staging/

# Produção (Terraform + ArgoCD)
cd infrastructure/terraform/production
terraform plan
terraform apply

# GitOps com ArgoCD
argocd app create fluxo-inteligente --repo https://github.com/seu-repo
argocd app sync fluxo-inteligente
```

---

## 📦 BUILDS

```bash
# Build da imagem Docker do frontend
docker build -f frontend/Dockerfile -t fluxo-inteligente-frontend:latest ./frontend

# Build do backend
docker build -f backend/Dockerfile -t fluxo-inteligente-backend:latest ./backend

# Build do ML Engine
docker build -f ml-engine/Dockerfile -t fluxo-inteligente-ml:latest ./ml-engine

# Push para registro
docker tag fluxo-inteligente-frontend:latest seu-registry/fluxo-inteligente-frontend:latest
docker push seu-registry/fluxo-inteligente-frontend:latest
```

---

## 🔐 SEGURANÇA

```bash
# Verificar vulnerabilidades
npm audit                             # Node.js
pip list --outdated                  # Python

# Escanear código
sonarqube-scanner                     # Code quality
snyk test                             # Vulnerabilidades

# Verificar segredos
git-secrets scan

# OWASP checklist
./scripts/security-audit.sh
```

---

## 📊 MÉTRICAS

```bash
# Prometheus queries
curl 'http://localhost:9090/api/v1/query?query=up'

# Grafana API
curl 'http://localhost:3009/api/dashboards'

# Exportar métricas
curl http://localhost:9090/metrics > prometheus_metrics.txt
```

---

## 🎯 COMANDOS ÚTEIS

```bash
# Remover tudo e começar do zero
docker-compose -f docker-compose.dev.yml down -v

# Limpar espaço em disco
docker system prune -a --volumes

# Ver variáveis de ambiente
cat .env.example

# Gerar novas chaves
openssl rand -hex 32                  # Tokens
openssl rand -base64 32               # Secrets

# Validar docker-compose
docker-compose -f docker-compose.dev.yml config

# Atualizar dependências
npm update                            # Node.js
pip install --upgrade -r requirements.txt  # Python

# Contar linhas de código
find . -name "*.ts" -o -name "*.tsx" -o -name "*.py" | xargs wc -l

# Procurar em arquivos
grep -r "TODO" --include="*.ts" --include="*.py"
```

---

## 💡 DICAS

```bash
# Faster builds: use BuildKit
export DOCKER_BUILDKIT=1

# Parallel builds
docker-compose -f docker-compose.dev.yml up -d --parallel

# Inspecionar imagens
docker inspect [image-id]

# Usar containers específicos
docker-compose -f docker-compose.dev.yml up -d postgres redis

# Background mode
docker-compose -f docker-compose.dev.yml up -d

# Veja recursos em tempo real
docker stats --no-stream

# Histórico de comandos
history | grep docker-compose
```

---

## 🆘 TROUBLESHOOTING

### Porta em uso
```bash
# Encontre o processo
lsof -i :[porta]

# Mate o processo
kill -9 [pid]
```

### Container não inicia
```bash
# Veja os logs
docker-compose -f docker-compose.dev.yml logs [service]

# Reconstrua
docker-compose -f docker-compose.dev.yml build [service]

# Reinicie
docker-compose -f docker-compose.dev.yml restart [service]
```

### Problema de conectividade
```bash
# Teste rede
docker network ls
docker network inspect [network-name]

# Teste conectividade
docker exec [container] ping [outro-container]

# Verificar DNS
docker exec [container] nslookup [service-name]
```

---

## 📞 PRÓXIMO PASSO

```bash
# 1. Leia este arquivo
cat QUICK_COMMANDS.md

# 2. Inicie os serviços
docker-compose -f docker-compose.dev.yml up -d

# 3. Acesse a aplicação
open http://localhost:3000

# 4. Explore a documentação
cat README.md
cat docs/ARCHITECTURE.md

# 5. Comece a contribuir!
cat CONTRIBUTING.md
```

---

**Última atualização:** 15 de janeiro de 2026  
**Versão:** 1.0.0  
**Status:** ✅ PRONTO PARA DESENVOLVIMENTO

---

*Para mais informações, consulte [INDEX.md](./INDEX.md)*
