# 🚀 Quick Start Guide - Fluxo Inteligente

## ⚡ 5-Minute Setup

### 1. Pré-requisitos
```bash
# Verificar instalações necessárias
docker --version        # Docker 24.0+
docker-compose --version # Docker Compose 2.20+
node --version         # Node.js 20+
python --version       # Python 3.11+
git --version         # Git 2.40+
```

### 2. Clone e Setup
```bash
# Clonar repositório
git clone https://github.com/seu-org/fluxo-inteligente.git
cd fluxo-inteligente

# Copiar arquivo de configuração
cp .env.example .env.local

# Inicia todos os serviços
docker-compose -f docker-compose.dev.yml up -d
```

### 3. Criar banco de dados
```bash
# Executar migrações
docker-compose -f docker-compose.dev.yml exec -T postgres psql -U postgres -f /docker-entrypoint-initdb.d/01-init.sql

# Inserir dados de teste
docker-compose -f docker-compose.dev.yml exec -T postgres psql -U postgres -f /docker-entrypoint-initdb.d/02-seed.sql
```

### 4. Acessar aplicação
```
Frontend:  http://localhost:3000
API Docs:  http://localhost/api/docs
Adminer:   http://localhost:8080
RabbitMQ:  http://localhost:15672
Grafana:   http://localhost:3009
```

### 5. Credenciais padrão
```
Email:    admin@fluxo-inteligente.com
Senha:    12345678Abcdef!

DB:       postgres/postgres
RabbitMQ: guest/guest
Grafana:  admin/admin
```

---

## 📁 Estrutura de Diretórios

```
fluxo-inteligente/
├── frontend/                    # Aplicação React/Next.js
│   ├── app/                    # Páginas e rotas
│   ├── components/             # Componentes reutilizáveis
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utilities
│   └── public/                 # Assets estáticos
│
├── backend/                    # Serviços Node.js
│   ├── services/
│   │   ├── auth-service/
│   │   ├── banking-service/
│   │   ├── transaction-service/
│   │   ├── subscription-service/
│   │   ├── chat-service/
│   │   └── notification-service/
│   ├── shared/                 # Código compartilhado
│   └── scripts/                # Scripts de DB
│
├── ml-engine/                  # Modelos Python
│   ├── models/                 # Modelos de IA
│   ├── training/               # Scripts de treinamento
│   ├── inference/              # APIs de inferência
│   └── requirements.txt        # Dependências
│
├── infrastructure/             # DevOps
│   ├── docker/                 # Dockerfiles
│   ├── kubernetes/             # Configurações K8s
│   ├── terraform/              # Infrastructure as Code
│   ├── nginx/                  # Configurações Nginx
│   └── monitoring/             # Prometheus/Grafana
│
├── docs/                       # Documentação
│   ├── ARCHITECTURE.md         # Arquitetura geral
│   ├── DATABASE_SCHEMA.md      # Schema BD
│   ├── ML_MODELS.md            # Modelos de IA
│   ├── API_SPECIFICATION.md    # APIs
│   ├── SECURITY.md             # Segurança
│   └── DEPLOYMENT.md           # Deployment
│
└── .github/
    └── workflows/              # GitHub Actions (CI/CD)
```

---

## 🔧 Comandos Úteis

### Docker Compose

```bash
# Iniciar todos os serviços
docker-compose -f docker-compose.dev.yml up -d

# Ver logs de um serviço
docker-compose -f docker-compose.dev.yml logs -f frontend

# Parar serviços
docker-compose -f docker-compose.dev.yml down

# Parar e remover volumes
docker-compose -f docker-compose.dev.yml down -v

# Rebuild de uma imagem
docker-compose -f docker-compose.dev.yml build --no-cache frontend

# Acessar shell do container
docker-compose -f docker-compose.dev.yml exec backend /bin/bash
```

### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build produção
npm run build

# Executar testes
npm run test

# Lint e format
npm run lint
npm run format
```

### Backend

```bash
cd backend/services/auth-service

# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Migrar banco de dados
npm run migrate

# Seed com dados de teste
npm run seed

# Executar testes
npm run test

# Build produção
npm run build
```

### ML Engine

```bash
cd ml-engine

# Criar ambiente virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Treinar modelos
python training/train_categorization.py

# Testar API
python -m pytest tests/

# Executar inferência
uvicorn inference.api:app --reload
```

---

## 🧪 Testes

### Frontend
```bash
cd frontend
npm run test                  # Executar testes
npm run test:watch          # Watch mode
npm run test:coverage       # Com cobertura
```

### Backend
```bash
cd backend
npm run test                 # Executar testes
npm run test:integration    # Testes de integração
npm run test:e2e           # E2E tests
```

### ML Engine
```bash
cd ml-engine
pytest tests/               # Testes unitários
pytest tests/ -v --cov     # Com cobertura
```

---

## 🔍 Debugging

### VS Code

1. Instalar extensão: "Debugger for Chrome" e "Remote - Containers"
2. Criar arquivo `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/frontend/node_modules/.bin/next",
      "args": ["dev"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "name": "Backend Service",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/backend/services/auth-service/src/index.ts",
      "preLaunchTask": "tsc: build",
      "console": "integratedTerminal"
    }
  ]
}
```

### Database

```bash
# Acessar psql
docker-compose -f docker-compose.dev.yml exec postgres psql -U postgres -d fluxo_auth

# Exemplo de query
\dt                          # Listar tabelas
SELECT * FROM users LIMIT 5; # Ver dados
\q                           # Sair
```

---

## 📚 Documentação

- [Arquitetura Completa](./docs/ARCHITECTURE.md)
- [Schema do Banco de Dados](./docs/DATABASE_SCHEMA.md)
- [Modelos de IA/ML](./docs/ML_MODELS.md)
- [Especificação de APIs](./docs/API_SPECIFICATION.md)
- [Segurança](./docs/SECURITY.md)
- [Deployment](./docs/DEPLOYMENT.md)

---

## 🐛 Troubleshooting

### Container não inicia
```bash
# Verificar logs
docker-compose -f docker-compose.dev.yml logs backend

# Rebuild imagem
docker-compose -f docker-compose.dev.yml build --no-cache backend

# Remover containers órfãos
docker-compose -f docker-compose.dev.yml down --remove-orphans
```

### Porta em uso
```bash
# Mudar porta no docker-compose.dev.yml
# OU
# Liberar porta
lsof -i :3000          # Encontrar processo
kill -9 <PID>          # Matar processo
```

### Conexão com banco falhando
```bash
# Verificar saúde do serviço
docker-compose -f docker-compose.dev.yml ps postgres

# Verificar logs
docker-compose -f docker-compose.dev.yml logs postgres

# Reiniciar PostgreSQL
docker-compose -f docker-compose.dev.yml restart postgres
```

---

## 🤝 Contributing

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Commit as mudanças: `git commit -am 'Adicionar feature'`
4. Push para a branch: `git push origin feature/minha-feature`
5. Abra um Pull Request

---

## 📞 Suporte

- 📧 Email: suporte@fluxo-inteligente.com
- 📱 Slack: [Link do workspace]
- 🐛 Issues: [GitHub Issues](https://github.com/seu-org/fluxo-inteligente/issues)

---

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

---

**Última atualização:** 15 de janeiro de 2026
