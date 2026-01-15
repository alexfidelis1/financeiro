# 🚀 GUIA COMPLETO: FLUXO INTELIGENTE EM PRODUÇÃO

## 📊 ÍNDICE

1. [Status Atual](#status-atual)
2. [Sistema Rodando Localmente](#sistema-rodando-localmente)
3. [Como Testar Localmente](#como-testar-localmente)
4. [Fazer Deploy em Servidor Gratuito (Render.com)](#fazer-deploy-em-servidor-gratuito)
5. [Endpoints Documentados](#endpoints-documentados-em-português)
6. [Troubleshooting](#troubleshooting)

---

## ✅ STATUS ATUAL

```
✅ Backend (Node.js + Express):      ATIVO EM http://localhost:3001
✅ Frontend (HTML + CSS + JS):       ATIVO EM http://localhost:3000
✅ Banco de Dados (SQLite):          ATIVO
✅ Autenticação (JWT):              IMPLEMENTADA
✅ Tela de Login:                   PRONTA
✅ Dashboard:                        PRONTO
✅ Endpoints API:                   20+ ENDPOINTS

CREDENCIAIS DE ACESSO:
👤 Usuário: afsantos
🔑 Senha: fidelis27
🔷 Função: administrador
```

---

## 🖥️ SISTEMA RODANDO LOCALMENTE

### 📍 URLs de Acesso

```
🌐 Frontend:  http://localhost:3000
🔌 Backend:   http://localhost:3001
📊 Dados:     SQLite em /servidor/banco_dados.db
```

### 🚀 Como Iniciar (em caso de parada)

#### Terminal 1 - Servidor Backend
```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira/servidor
node index.js

# Saída esperada:
# ✅ Conectado ao banco de dados SQLite
# ✅ Usuário admin já existe
# ╔═════════════════════════════════════════════════════════╗
# ║  🎯 FLUXO INTELIGENTE - SERVIDOR ATIVO                 ║
# ╚═════════════════════════════════════════════════════════╝
# ✅ Servidor rodando em: http://localhost:3001
```

#### Terminal 2 - Servidor Frontend
```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira/frontend
node servidor-frontend.js

# Saída esperada:
# ✅ Frontend: http://localhost:3000
```

---

## ✅ COMO TESTAR LOCALMENTE

### 1. Acessar a Tela de Login

Abra no navegador:
```
http://localhost:3000
```

**Login com:**
- 👤 Usuário: `afsantos`
- 🔑 Senha: `fidelis27`

### 2. Testar via API (Terminal)

#### Teste 1: Verificar saúde da API
```bash
curl http://localhost:3001/api/saude
```

Esperado:
```json
{
  "sucesso": true,
  "mensagem": "✅ Servidor funcionando",
  "timestamp": "2025-01-15T13:35:00.000Z",
  "versao": "1.0.0"
}
```

#### Teste 2: Fazer login
```bash
curl -X POST http://localhost:3001/api/autenticacao/entrar \
  -H "Content-Type: application/json" \
  -d '{"nome_usuario":"afsantos","senha":"fidelis27"}'
```

Esperado:
```json
{
  "sucesso": true,
  "mensagem": "✅ Login realizado com sucesso",
  "token": "eyJhbGc...",
  "usuario": {
    "id": 1,
    "nome_usuario": "afsantos",
    "nome_completo": "Admin Fluxo",
    "email": "admin@fluxointeligente.com",
    "funcao": "administrador"
  }
}
```

#### Teste 3: Criar uma transação
```bash
# Primeiro, faça login para obter o token (veja Teste 2)
TOKEN="seu_token_aqui"

curl -X POST http://localhost:3001/api/transacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "descricao": "Compra no supermercado",
    "valor": 125.50,
    "tipo": "despesa",
    "categoria": "Alimentação",
    "data_transacao": "2025-01-15"
  }'
```

---

## 🌐 FAZER DEPLOY EM SERVIDOR GRATUITO (RENDER.COM)

### Passo 1: Criar Conta no Render.com

1. Acesse: **https://render.com**
2. Clique em **"Sign Up"**
3. Use sua conta GitHub ou email
4. Confirme seu email

### Passo 2: Preparar Repositório Git

```bash
# Entre no diretório do projeto
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

# Inicializar git (se não estiver inicializado)
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "🎯 Fluxo Inteligente - Versão 1.0.0"

# Adicionar remoto GitHub (você precisa criar um repo no GitHub)
# git remote add origin https://github.com/seu-usuario/fluxo-inteligente.git
# git push -u origin main
```

### Passo 3: Fazer Push para GitHub

1. Crie um novo repositório em **github.com**
2. Nomeie como: `fluxo-inteligente`
3. Execute:

```bash
git remote add origin https://github.com/SEU_USUARIO/fluxo-inteligente.git
git branch -M main
git push -u origin main
```

### Passo 4: Deploy do Backend no Render

1. No **Render Dashboard**, clique em **"New +"**
2. Selecione **"Web Service"**
3. Conecte seu repositório GitHub
4. Configure conforme abaixo:

```
CONFIGURAÇÃO DO SERVIÇO BACKEND
================================

Name:                  fluxo-inteligente-api
Environment:           Node
Region:                São Paulo (selecione mais próximo)
Branch:                main

Build Command:         cd servidor && npm install
Start Command:         cd servidor && node index.js

ENVIRONMENT VARIABLES
PORTA=10000
CHAVE_SECRETA=chave_super_secreta_fluxo_2025
```

5. Clique em **"Create Web Service"**
6. Aguarde ~10 minutos para o deploy completar

### Passo 5: Deploy do Frontend no Render

1. No **Render Dashboard**, clique em **"New +"**
2. Selecione **"Web Service"** (não Static Site)
3. Configure:

```
CONFIGURAÇÃO DO SERVIÇO FRONTEND
=================================

Name:                  fluxo-inteligente-web
Environment:           Node
Branch:                main

Build Command:         cd frontend && npm install
Start Command:         cd frontend && node servidor-frontend.js

PORT:                  10001 (Render define automaticamente)
```

4. Clique em **"Create Web Service"**

### Passo 6: Atualizar URL da API no Frontend

Após o backend estar deployado, você terá uma URL assim:
```
https://fluxo-inteligente-api.onrender.com
```

Edite o arquivo `frontend/index.html` e altere:

```javascript
// ANTES:
const URL_API = localStorage.getItem('url_api') || 'http://localhost:3001';

// DEPOIS:
const URL_API = localStorage.getItem('url_api') || 'https://fluxo-inteligente-api.onrender.com';
```

Faça commit e push:
```bash
git add frontend/index.html
git commit -m "🔧 Atualizar URL da API para produção"
git push origin main
```

### Passo 7: URLs Finais em Produção

Após deploy completar:

```
🌐 Frontend:  https://fluxo-inteligente-web.onrender.com
🔌 Backend:   https://fluxo-inteligente-api.onrender.com
```

---

## 📡 ENDPOINTS DOCUMENTADOS (EM PORTUGUÊS)

### 🔐 Autenticação

#### `POST /api/autenticacao/entrar`
**Fazer login no sistema**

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
  "token": "eyJhbGc...",
  "usuario": {
    "id": 1,
    "nome_usuario": "afsantos",
    "nome_completo": "Admin Fluxo",
    "email": "admin@fluxointeligente.com",
    "funcao": "administrador"
  }
}
```

#### `GET /api/autenticacao/perfil`
**Obter dados do usuário autenticado**

Headers:
```
Authorization: Bearer {token}
```

Response:
```json
{
  "sucesso": true,
  "usuario": {
    "id": 1,
    "nome_usuario": "afsantos",
    "email": "admin@fluxointeligente.com",
    "nome_completo": "Admin Fluxo",
    "funcao": "administrador"
  }
}
```

---

### 👥 Usuários

#### `GET /api/usuarios`
**Listar todos os usuários (apenas administrador)**

Headers:
```
Authorization: Bearer {token}
```

Response:
```json
{
  "sucesso": true,
  "total": 1,
  "usuarios": [
    {
      "id": 1,
      "nome_usuario": "afsantos",
      "email": "admin@fluxointeligente.com",
      "nome_completo": "Admin Fluxo",
      "funcao": "administrador",
      "ativo": 1,
      "data_criacao": "2025-01-15..."
    }
  ]
}
```

#### `POST /api/usuarios`
**Criar novo usuário (apenas administrador)**

Request:
```json
{
  "nome_usuario": "joao_silva",
  "email": "joao@example.com",
  "senha": "senha_secreta",
  "nome_completo": "João Silva",
  "funcao": "usuario"
}
```

---

### 💰 Transações

#### `GET /api/transacoes`
**Listar transações do usuário autenticado**

Query parameters:
- `mes`: número do mês (1-12)
- `ano`: ano (ex: 2025)

Example:
```
GET /api/transacoes?mes=1&ano=2025
```

Response:
```json
{
  "sucesso": true,
  "total": 2,
  "transacoes": [
    {
      "id": 1,
      "usuario_id": 1,
      "descricao": "Compra no supermercado",
      "valor": 125.50,
      "tipo": "despesa",
      "categoria": "Alimentação",
      "data_transacao": "2025-01-15",
      "data_criacao": "2025-01-15..."
    }
  ]
}
```

#### `POST /api/transacoes`
**Criar nova transação**

Request:
```json
{
  "descricao": "Salário recebido",
  "valor": 3500.00,
  "tipo": "receita",
  "categoria": "Salário",
  "data_transacao": "2025-01-15"
}
```

#### `PUT /api/transacoes/:id`
**Atualizar transação existente**

Request:
```json
{
  "descricao": "Compra na farmácia",
  "valor": 85.00,
  "tipo": "despesa",
  "categoria": "Saúde"
}
```

#### `DELETE /api/transacoes/:id`
**Deletar transação**

---

### 📂 Categorias

#### `GET /api/categorias`
**Listar categorias**

Query parameters:
- `tipo`: "receita" ou "despesa"

Example:
```
GET /api/categorias?tipo=despesa
```

#### `POST /api/categorias`
**Criar nova categoria (apenas administrador)**

Request:
```json
{
  "nome": "Educação",
  "tipo": "despesa",
  "cor": "#FF5252"
}
```

---

### 📊 Estatísticas

#### `GET /api/estatisticas/resumo`
**Obter resumo financeiro (receitas, despesas, saldo)**

Query parameters:
- `mes`: número do mês
- `ano`: ano

Example:
```
GET /api/estatisticas/resumo?mes=1&ano=2025
```

Response:
```json
{
  "sucesso": true,
  "receitas": 3500.00,
  "despesas": 500.00,
  "saldo": 3000.00
}
```

#### `GET /api/estatisticas/por-categoria`
**Gastos agrupados por categoria**

Example:
```
GET /api/estatisticas/por-categoria?mes=1&ano=2025
```

Response:
```json
{
  "sucesso": true,
  "dados": [
    {
      "categoria": "Alimentação",
      "quantidade": 5,
      "total": 350.00
    },
    {
      "categoria": "Transporte",
      "quantidade": 10,
      "total": 150.00
    }
  ]
}
```

---

### 🏥 Saúde da API

#### `GET /api/saude`
**Verificar se a API está funcionando**

Response:
```json
{
  "sucesso": true,
  "mensagem": "✅ Servidor funcionando",
  "timestamp": "2025-01-15T13:35:00.000Z",
  "versao": "1.0.0"
}
```

---

## 🐛 TROUBLESHOOTING

### Problema: "Porta 3001 já está em uso"

```bash
# Encontrar o processo usando a porta
lsof -i :3001

# Matar o processo
kill -9 {PID}

# Ou usar uma porta diferente
PORT=3002 node index.js
```

### Problema: "Cannot find module 'express'"

```bash
# Reinstalar dependências
cd servidor
rm -rf node_modules
npm install
```

### Problema: "Token inválido"

Certifique-se de:
1. O token está no formato correto: `Authorization: Bearer {token}`
2. O token não expirou (validade: 24 horas)
3. O token é do usuário autenticado

### Problema: Login falha no frontend

1. Verifique se o backend está rodando: `curl http://localhost:3001/api/saude`
2. Verifique a URL da API em `frontend/index.html`
3. Limpe o cache do navegador: `Ctrl+Shift+Del`

### Problema: Servidor sai do ar em produção (Render)

Render pode desligar serviços inativos. Solução:

1. Adicione um "ping" automático ao seu frontend
2. Use um serviço como **UptimeRobot** para manter vivo
3. Use **dynos pagos** no Heroku (alternativa)

---

## 📝 RESUMO RÁPIDO

| Componente | Status | URL Local | URL Produção |
|-----------|--------|-----------|--------------|
| Backend | ✅ Ativo | http://localhost:3001 | https://fluxo-inteligente-api.onrender.com |
| Frontend | ✅ Ativo | http://localhost:3000 | https://fluxo-inteligente-web.onrender.com |
| Banco de Dados | ✅ SQLite | Arquivo local | Será criado em produção |
| Autenticação | ✅ JWT | Funcional | Funcional |

---

## 🎯 PRÓXIMOS PASSOS

1. ✅ Testar localmente (FEITO)
2. 📦 Fazer push para GitHub
3. 🚀 Deploy no Render.com
4. 🧪 Testar em produção
5. 📊 Adicionar mais categorias
6. 📱 (Opcional) Criar app mobile

---

## 📞 SUPORTE

**URLs importantes:**
- Documentação oficial do Render: https://render.com/docs
- Documentação Express: https://expressjs.com
- SQLite: https://www.sqlite.org/docs.html

**Credenciais de acesso padrão:**
```
👤 Usuário: afsantos
🔑 Senha: fidelis27
🔷 Função: administrador
```

---

**Última atualização:** 15 de janeiro de 2026  
**Versão:** 1.0.0  
**Status:** ✅ PRONTO PARA PRODUÇÃO

---

# 🎉 SISTEMA COMPLETO E FUNCIONAL!

Seu **Fluxo Inteligente** está pronto para revolucionar a gestão financeira! 🚀
