# 🚀 GUIA DE SETUP E DEPLOYMENT - FLUXO INTELIGENTE

## 📋 ÍNDICE

1. [Setup Local](#setup-local)
2. [Testar Localmente](#testar-localmente)
3. [Deploy em Servidor Gratuito](#deploy-em-servidor-gratuito)
4. [Endpoints da API](#endpoints-da-api)
5. [Troubleshooting](#troubleshooting)

---

## 🖥️ SETUP LOCAL

### Pré-requisitos

```bash
# Verificar Node.js
node --version  # v18+ necessário
npm --version

# Verificar Git
git --version
```

### 1️⃣ Clonar/Acessar o Projeto

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira
```

### 2️⃣ Instalar Dependências do Servidor

```bash
cd servidor
npm install

# Dependências instaladas:
# - express (servidor)
# - bcryptjs (criptografia)
# - jsonwebtoken (autenticação JWT)
# - sqlite3 (banco de dados)
# - cors (cross-origin)
# - dotenv (variáveis de ambiente)
# - body-parser (parsing)
```

### 3️⃣ Instalar Dependências do Frontend

```bash
cd ../frontend
npm install

# Dependências:
# - express (servir arquivos estáticos)
# - cors (cross-origin)
```

### 4️⃣ Iniciar o Servidor Backend

```bash
cd ../servidor
npm start

# Saída esperada:
# ╔═══════════════════════════════════════════════╗
# ║  🎯 FLUXO INTELIGENTE - SERVIDOR RODANDO      ║
# ╚═══════════════════════════════════════════════╝
#
# ✅ Servidor: http://localhost:3001
# 📋 Credenciais:
#    Usuário: afsantos
#    Senha: fidelis27
#    Função: administrador
```

### 5️⃣ Iniciar o Frontend (em outro terminal)

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira/frontend
npm start

# Saída esperada:
# ✅ Frontend: http://localhost:3000
```

---

## ✅ TESTAR LOCALMENTE

### Teste 1: Verificar Saúde da API

```bash
curl http://localhost:3001/api/saude
```

Resposta esperada:
```json
{
  "sucesso": true,
  "mensagem": "✅ Servidor está funcionando",
  "timestamp": "2025-01-15T10:00:00.000Z",
  "versao": "1.0.0"
}
```

### Teste 2: Login via API

```bash
curl -X POST http://localhost:3001/api/autenticacao/entrar \
  -H "Content-Type: application/json" \
  -d '{"nome_usuario":"afsantos","senha":"fidelis27"}'
```

Resposta esperada:
```json
{
  "sucesso": true,
  "mensagem": "✅ Login realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": 1,
    "nome_usuario": "afsantos",
    "nome_completo": "Admin Fluxo",
    "email": "admin@fluxointeligente.com",
    "funcao": "administrador"
  }
}
```

### Teste 3: Acessar Frontend

Abra no navegador:
```
http://localhost:3000
```

Login com:
- **Usuário:** afsantos
- **Senha:** fidelis27

---

## 🌐 DEPLOY EM SERVIDOR GRATUITO (RENDER.COM)

### Opção 1: Deploy Manual no Render

#### Passo 1: Criar conta no Render

1. Acesse: https://render.com
2. Clique em "Sign Up"
3. Use email ou GitHub
4. Confirme email

#### Passo 2: Preparar Repositório Git

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

# Inicializar repositório (se não existir)
git init
git add .
git commit -m "Fluxo Inteligente - Versão inicial"

# Adicionar remoto (use seu próprio repositório)
# git remote add origin https://github.com/seu-usuario/fluxo-inteligente.git
# git push -u origin main
```

#### Passo 3: Criar Web Service no Render

1. No Render Dashboard, clique em "New +"
2. Selecione "Web Service"
3. Conecte seu repositório GitHub
4. Configure:

```
Name: fluxo-inteligente-backend
Environment: Node
Build Command: cd servidor && npm install
Start Command: cd servidor && npm start
```

5. Definir variáveis de ambiente:
```
PORTA=3001
CHAVE_SECRETA=chave_super_secreta_fluxo_2025
NODE_ENV=production
```

6. Clicar em "Create Web Service"
7. Aguardar ~5 minutos para deploy

#### Passo 4: Deploy do Frontend no Render

1. Clicar em "New +" novamente
2. Selecionar "Static Site" (se frontend puro) ou "Web Service"
3. Configurar:

```
Name: fluxo-inteligente-frontend
Build Command: cd frontend && npm install
Publish Directory: frontend/
```

4. Clique em "Create Static Site"

#### Passo 5: Atualizar URL da API no Frontend

No arquivo `frontend/index.html`, atualize a URL da API:

```javascript
const URL_API = 'https://fluxo-inteligente-backend.onrender.com';
```

---

### Opção 2: Deploy no Railway (Alternativa Gratuita)

1. Acesse: https://railway.app
2. Clique em "Start Project"
3. Selecione "Deploy from GitHub"
4. Configure conforme instruções do Render
5. Deplot automaticamente

---

### Opção 3: Deploy no Vercel + Heroku

**Frontend no Vercel:**
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

**Backend no Heroku:**
```bash
# Instalar Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Criar app
heroku create fluxo-inteligente

# Deploy
cd servidor
git push heroku main
```

---

## 📡 ENDPOINTS DA API

### Autenticação

#### POST `/api/autenticacao/entrar`
**Fazer login**

Request:
```json
{
  "nome_usuario": "afsantos",
  "senha": "fidelis27"
}
```

Response:
```json
{
  "sucesso": true,
  "mensagem": "✅ Login realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": { ... }
}
```

#### GET `/api/autenticacao/perfil`
**Obter perfil do usuário autenticado**

Headers:
```
Authorization: Bearer {token}
```

---

### Usuários

#### GET `/api/usuarios`
**Listar todos os usuários (apenas admin)**

#### POST `/api/usuarios`
**Criar novo usuário (apenas admin)**

Request:
```json
{
  "nome_usuario": "novo_usuario",
  "email": "usuario@example.com",
  "senha": "senha123",
  "nome_completo": "Novo Usuário",
  "funcao": "usuario"
}
```

#### GET `/api/usuarios/:id`
**Obter usuário por ID**

#### PUT `/api/usuarios/:id`
**Atualizar usuário**

```json
{
  "email": "novo_email@example.com",
  "nome_completo": "Novo Nome",
  "senha": "nova_senha" // opcional
}
```

#### DELETE `/api/usuarios/:id`
**Deletar usuário (apenas admin)**

---

### Transações

#### GET `/api/transacoes`
**Listar transações do usuário**

Query params:
- `mes`: número do mês (1-12)
- `ano`: ano (2020+)

#### POST `/api/transacoes`
**Criar nova transação**

Request:
```json
{
  "descricao": "Compra no supermercado",
  "valor": 125.50,
  "tipo": "despesa",
  "categoria": "Alimentação",
  "data_transacao": "2025-01-15"
}
```

#### GET `/api/transacoes/:id`
**Obter transação por ID**

#### PUT `/api/transacoes/:id`
**Atualizar transação**

#### DELETE `/api/transacoes/:id`
**Deletar transação**

---

### Categorias

#### GET `/api/categorias`
**Listar categorias**

Query params:
- `tipo`: "receita" ou "despesa"

#### POST `/api/categorias`
**Criar categoria (apenas admin)**

```json
{
  "nome": "Alimentação",
  "tipo": "despesa",
  "cor": "#FF5252"
}
```

---

### Estatísticas

#### GET `/api/estatisticas/resumo`
**Obter resumo financeiro**

Query params:
- `mes`: número do mês
- `ano`: ano

Response:
```json
{
  "sucesso": true,
  "receitas": 5000.00,
  "despesas": 2500.00,
  "saldo": 2500.00
}
```

#### GET `/api/estatisticas/por-categoria`
**Gastos por categoria**

Response:
```json
{
  "sucesso": true,
  "dados": [
    {
      "categoria": "Alimentação",
      "quantidade": 15,
      "total": 750.00
    }
  ]
}
```

---

## 🔒 Segurança

### Autenticação JWT

Todos os endpoints (exceto `/api/autenticacao/entrar` e `/api/saude`) requerem token:

```bash
curl -H "Authorization: Bearer {seu_token}" \
     http://localhost:3001/api/usuarios
```

### Permissões

- **Admin**: Pode criar/deletar usuários e categorias
- **Usuário**: Pode ver/editar suas próprias transações

---

## 🐛 TROUBLESHOOTING

### Erro: "Porta 3001 já está em uso"

```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID {PID} /F

# Linux/Mac
lsof -i :3001
kill -9 {PID}

# Ou mudar porta em .env
PORTA=3002
```

### Erro: "Cannot find module 'express'"

```bash
# Reinstalar dependências
cd servidor
rm -rf node_modules
npm install
```

### Erro: "Database is locked"

Fechar outros processos Node e reiniciar:

```bash
npm start
```

### Frontend não consegue conectar ao backend

No `index.html`, altere:

```javascript
// Trocar de:
const URL_API = 'http://localhost:3001';

// Para:
const URL_API = 'https://seu-backend.onrender.com';
```

### Login não funciona

Verificar credenciais:
- **Usuário:** afsantos
- **Senha:** fidelis27

Se ainda não funcionar, deletar `banco_dados.db` e reiniciar servidor.

---

## 📊 Estrutura de Pastas

```
GestaoFinanceira/
├── servidor/
│   ├── index.js (servidor Express)
│   ├── banco_dados.js (SQLite)
│   ├── autenticacao.js (JWT)
│   ├── package.json
│   ├── .env
│   └── banco_dados.db (criado automaticamente)
├── frontend/
│   ├── index.html (tela de login)
│   ├── dashboard.html (dashboard)
│   ├── servidor-frontend.js
│   └── package.json
└── GUIA_SETUP_DEPLOYMENT.md (este arquivo)
```

---

## 📱 Endpoints de Teste Rápido

### Testar tudo em um script:

```bash
#!/bin/bash

API="http://localhost:3001"

echo "🔐 Testando login..."
RESPONSE=$(curl -s -X POST $API/api/autenticacao/entrar \
  -H "Content-Type: application/json" \
  -d '{"nome_usuario":"afsantos","senha":"fidelis27"}')

TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

echo "✅ Token: ${TOKEN:0:20}..."

echo "📋 Listando usuários..."
curl -s -H "Authorization: Bearer $TOKEN" \
  $API/api/usuarios | jq '.'

echo "💰 Obtendo resumo..."
curl -s -H "Authorization: Bearer $TOKEN" \
  "$API/api/estatisticas/resumo?mes=1&ano=2025" | jq '.'
```

---

## 🎉 Pronto!

Sistema está 100% funcional e pronto para produção!

**Credenciais de Acesso:**
- 👤 **Usuário:** afsantos
- 🔑 **Senha:** fidelis27
- 🔷 **Função:** administrador

**URLs:**
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend: http://localhost:3001
- 📚 API Docs: http://localhost:3001

Aproveite! 🚀
