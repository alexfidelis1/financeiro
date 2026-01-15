# Guia de Deployment - Fluxo Inteligente

## 🚀 Ambientes

| Ambiente | URL | Propósito | Atualização |
|----------|-----|----------|------------|
| **Development** | `dev.fluxo-inteligente.local` | Desenvolvimento local | Contínua |
| **Staging** | `staging.fluxo-inteligente.com` | Testes pré-produção | Semanal |
| **Production** | `api.fluxo-inteligente.com` | Usuários reais | Controlada |

## 🏗️ Arquitetura de Deployment

```
┌─────────────────────────────────────────────────────┐
│         GitHub/GitLab Repository                    │
│         (Monorepo com backend + frontend)           │
└────────────┬────────────────────────────────────────┘
             │
             ├─ Pull Request
             │  └─→ Automated Testing (Jest, SonarQube)
             │
             ├─ Merge to Main
             │  └─→ CI/CD Pipeline Triggered
             │
    ┌────────▼──────────┐
    │  Build Stage      │
    │  - Docker build   │
    │  - Unit tests     │
    │  - Linting        │
    └────────┬──────────┘
             │
    ┌────────▼──────────────────┐
    │  Integration Tests        │
    │  - API tests              │
    │  - Database migrations    │
    │  - Security scans         │
    └────────┬──────────────────┘
             │
    ┌────────▼──────────────────┐
    │  Deploy to Staging        │
    │  - Blue/Green deployment  │
    │  - Health checks          │
    │  - Smoke tests            │
    └────────┬──────────────────┘
             │
    ┌────────▼──────────────────┐
    │  Manual Approval          │
    │  (Release Manager)        │
    └────────┬──────────────────┘
             │
    ┌────────▼──────────────────┐
    │  Deploy to Production     │
    │  - Canary deployment      │
    │  - Monitoring enabled     │
    │  - Rollback ready         │
    └────────────────────────────┘
```

## 🔧 Stack Local (Docker Compose)

### Pré-requisitos
```bash
# macOS/Linux
brew install docker docker-compose git nodejs python3

# Windows
# Instalar Docker Desktop com WSL2

# Verificar instalação
docker --version          # Docker 24.0+
docker-compose --version # Docker Compose 2.20+
node --version           # Node.js 20+
python --version         # Python 3.11+
```

### Setup Local
```bash
# 1. Clone repositório
git clone https://github.com/your-org/fluxo-inteligente.git
cd fluxo-inteligente

# 2. Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com valores para desenvolvimento

# 3. Iniciar serviços
docker-compose -f docker-compose.dev.yml up -d

# 4. Criar banco de dados
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed

# 5. Acessar aplicação
# Frontend: http://localhost:3000
# Backend API: http://localhost:3000/api
# Adminer (DB): http://localhost:8080
# Mailhog (Email): http://localhost:1025
```

### docker-compose.dev.yml
```yaml
version: '3.8'

services:
  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:3000/api
      - NODE_ENV=development
    volumes:
      - ./frontend:/app
      - /app/node_modules
    command: npm run dev

  # Backend API Gateway
  api-gateway:
    image: nginx:alpine
    ports:
      - "3000:80"
    volumes:
      - ./infrastructure/nginx/dev.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - auth-service
      - banking-service
      - transaction-service

  # Microservices
  auth-service:
    build: ./backend/services/auth-service
    ports:
      - "3001:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/fluxo_auth
      - JWT_SECRET=dev-secret-key-change-in-prod
      - NODE_ENV=development
    depends_on:
      - postgres
      - redis
    volumes:
      - ./backend/services/auth-service:/app
      - /app/node_modules

  banking-service:
    build: ./backend/services/banking-service
    ports:
      - "3002:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/fluxo_banking
      - NODE_ENV=development
    depends_on:
      - postgres
      - rabbitmq
    volumes:
      - ./backend/services/banking-service:/app
      - /app/node_modules

  transaction-service:
    build: ./backend/services/transaction-service
    ports:
      - "3003:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/fluxo_transactions
      - REDIS_URL=redis://redis:6379
      - NODE_ENV=development
    depends_on:
      - postgres
      - redis
    volumes:
      - ./backend/services/transaction-service:/app
      - /app/node_modules

  # ML Engine
  ml-engine:
    build: ./ml-engine
    ports:
      - "3004:8000"
    environment:
      - PYTHONUNBUFFERED=1
      - LOG_LEVEL=DEBUG
    volumes:
      - ./ml-engine:/app
    command: uvicorn main:app --host 0.0.0.0 --port 8000 --reload

  # Database
  postgres:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_INITDB_ARGS=--encoding=UTF8
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./infrastructure/postgres/init-db.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Cache
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  # Message Queue
  rabbitmq:
    image: rabbitmq:3-management-alpine
    ports:
      - "5672:5672"
      - "15672:15672"
    environment:
      - RABBITMQ_DEFAULT_USER=guest
      - RABBITMQ_DEFAULT_PASS=guest
    volumes:
      - rabbitmq_data:/var/lib/rabbitmq

  # Database Management
  adminer:
    image: adminer:latest
    ports:
      - "8080:8080"
    depends_on:
      - postgres

  # Email Testing
  mailhog:
    image: mailhog/mailhog:latest
    ports:
      - "1025:1025"
      - "8025:8025"

volumes:
  postgres_data:
  redis_data:
  rabbitmq_data:
```

## ☁️ Deployment em Staging

### Pré-requisitos
- AWS Account com EKS cluster
- kubectl configurado
- Terraform instalado

### Kubernetes Configuration

```yaml
# backend/services/auth-service/k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
  namespace: staging
spec:
  replicas: 2
  selector:
    matchLabels:
      app: auth-service
  template:
    metadata:
      labels:
        app: auth-service
    spec:
      containers:
      - name: auth-service
        image: your-registry.azurecr.io/auth-service:${VERSION}
        imagePullPolicy: Always
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "staging"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: auth-service-secrets
              key: database-url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: auth-service-secrets
              key: jwt-secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
      nodeSelector:
        workload: services

---
apiVersion: v1
kind: Service
metadata:
  name: auth-service
  namespace: staging
spec:
  selector:
    app: auth-service
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: ClusterIP
```

### Deploy via kubectl
```bash
# 1. Build e push da imagem
docker build -t your-registry.azurecr.io/auth-service:v1.0.0 ./backend/services/auth-service
docker push your-registry.azurecr.io/auth-service:v1.0.0

# 2. Apply configurações
kubectl apply -f backend/services/auth-service/k8s/

# 3. Verificar status
kubectl get pods -n staging
kubectl logs -n staging deployment/auth-service

# 4. Acessar aplicação
kubectl port-forward -n staging svc/api-gateway 8000:80
# http://localhost:8000
```

## 🚀 Deployment em Produção

### GitOps com ArgoCD

```yaml
# infrastructure/argocd/fluxo-inteligente.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: fluxo-inteligente
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/your-org/fluxo-inteligente
    targetRevision: main
    path: infrastructure/kubernetes/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
    - CreateNamespace=true
```

### Terraform para Infraestrutura

```hcl
# infrastructure/terraform/prod/main.tf
terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.23"
    }
  }

  backend "s3" {
    bucket         = "fluxo-inteligente-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"
  }
}

provider "aws" {
  region = var.aws_region
}

# EKS Cluster
resource "aws_eks_cluster" "main" {
  name            = "fluxo-inteligente-prod"
  version         = "1.27"
  role_arn        = aws_iam_role.eks_cluster.arn

  vpc_config {
    subnet_ids              = aws_subnet.private[*].id
    endpoint_private_access = true
    endpoint_public_access  = true
  }

  depends_on = [
    aws_iam_role_policy_attachment.eks_cluster_policy
  ]
}

# RDS PostgreSQL
resource "aws_db_instance" "main" {
  identifier     = "fluxo-inteligente-prod"
  engine         = "postgres"
  engine_version = "16.1"
  instance_class = "db.r6i.xlarge"
  
  allocated_storage    = 100
  storage_encrypted    = true
  storage_type         = "gp3"
  
  db_name  = "fluxo_inteligente"
  username = "postgres"
  password = random_password.db_password.result
  
  multi_az               = true
  publicly_accessible    = false
  skip_final_snapshot    = false
  final_snapshot_identifier = "fluxo-prod-final-snapshot"
  
  backup_retention_period = 30
  backup_window          = "03:00-04:00"
  
  vpc_security_group_ids = [aws_security_group.rds.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  
  monitoring_interval             = 60
  monitoring_role_arn             = aws_iam_role.rds_monitoring.arn
  enable_cloudwatch_logs_exports  = ["postgresql"]
}

# ElastiCache Redis
resource "aws_elasticache_cluster" "main" {
  cluster_id           = "fluxo-inteligente-prod"
  engine               = "redis"
  node_type            = "cache.r6g.xlarge"
  num_cache_nodes      = 3
  parameter_group_name = "default.redis7"
  engine_version       = "7.0"
  port                 = 6379
  
  subnet_group_name       = aws_elasticache_subnet_group.main.name
  security_group_ids      = [aws_security_group.redis.id]
  automatic_failover_enabled = true
  
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  auth_token                = random_password.redis_auth.result
}

# Load Balancer
resource "aws_lb" "main" {
  name               = "fluxo-inteligente-prod"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets            = aws_subnet.public[*].id
}

output "eks_cluster_endpoint" {
  value = aws_eks_cluster.main.endpoint
}

output "rds_endpoint" {
  value = aws_db_instance.main.endpoint
}

output "redis_endpoint" {
  value = aws_elasticache_cluster.main.cache_nodes[0].address
}
```

### Deployment Script
```bash
#!/bin/bash
# scripts/deploy-prod.sh

set -euo pipefail

VERSION=${1:-}
if [ -z "$VERSION" ]; then
  echo "Usage: ./deploy-prod.sh <version>"
  exit 1
fi

echo "🚀 Deploying Fluxo Inteligente v${VERSION} to Production"

# 1. Build images
echo "📦 Building Docker images..."
docker-compose -f docker-compose.prod.yml build --no-cache

# 2. Push to registry
echo "☁️  Pushing images to registry..."
docker-compose -f docker-compose.prod.yml push

# 3. Update Terraform
echo "🏗️  Applying Terraform changes..."
cd infrastructure/terraform/prod
terraform init
terraform plan -out=tfplan
terraform apply tfplan
cd ../../..

# 4. Deploy via ArgoCD
echo "🔄 Deploying via ArgoCD..."
argocd app sync fluxo-inteligente --prune

# 5. Wait for rollout
echo "⏳ Waiting for rollout..."
kubectl rollout status deployment/api-gateway -n production --timeout=5m

# 6. Run smoke tests
echo "✅ Running smoke tests..."
./tests/smoke-tests.sh

# 7. Notify team
echo "📢 Notifying team..."
curl -X POST $SLACK_WEBHOOK \
  -H 'Content-Type: application/json' \
  -d "{
    \"text\": \"✅ Fluxo Inteligente v${VERSION} deployed to production\"
  }"

echo "✨ Deployment complete!"
```

## 📊 Monitoramento

### Prometheus + Grafana
```bash
# Deploy stack de monitoring
kubectl apply -f infrastructure/monitoring/prometheus/
kubectl apply -f infrastructure/monitoring/grafana/

# Acessar Grafana
kubectl port-forward -n monitoring svc/grafana 3001:80
# URL: http://localhost:3001 (admin/admin)
```

### Logs Centralizados (ELK)
```bash
# Deploy ELK Stack
kubectl apply -f infrastructure/logging/elasticsearch/
kubectl apply -f infrastructure/logging/kibana/

# Acessar Kibana
kubectl port-forward -n logging svc/kibana 5601:5601
# URL: http://localhost:5601
```

## 🔄 Rollback

```bash
# Identificar versão anterior
kubectl rollout history deployment/auth-service -n production

# Rollback para versão anterior
kubectl rollout undo deployment/auth-service -n production --to-revision=2

# Verificar status
kubectl rollout status deployment/auth-service -n production
```

## 🧪 Testes de Deployment

```bash
# Smoke tests
npm run test:smoke

# Integration tests
npm run test:integration

# Performance tests
npm run test:performance

# Security scan
npm run test:security
```

## 📋 Checklist de Deployment

- [ ] Testes passando (todos)
- [ ] Code review aprovado
- [ ] Versão bumped (CHANGELOG.md atualizado)
- [ ] Migrations testadas em staging
- [ ] Secrets configurados em produção
- [ ] Backups confirmados
- [ ] Monitoramento ativo
- [ ] Runbook atualizado
- [ ] Team notificado
- [ ] Rollback plan pronto

## 🆘 Troubleshooting

```bash
# Ver logs do serviço
kubectl logs -f deployment/auth-service -n production

# Descrever pod para problemas
kubectl describe pod <pod-name> -n production

# Acessar shell do container
kubectl exec -it <pod-name> -n production -- /bin/bash

# Ver recursos do cluster
kubectl top nodes
kubectl top pods
```

---

**Versão:** 1.0.0  
**Data:** 15 de janeiro de 2026
