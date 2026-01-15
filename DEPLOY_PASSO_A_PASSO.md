# 📱 GUIA VISUAL: DEPLOY FLUXO INTELIGENTE NO RENDER (Passo-a-Passo)

## 🎯 OBJETIVO

Colocar sua aplicação Fluxo Inteligente na internet de forma gratuita e rápida usando Render.

---

## 📋 CHECKLIST PRÉ-DEPLOYMENT

```
☐ Código pronto e testado localmente
☐ Backend respondendo em http://localhost:3001
☐ Frontend respondendo em http://localhost:3000
☐ Login funcionando (afsantos/fidelis27)
☐ Categorias criadas e gerenciáveis
☐ Repositório Git inicializado
```

---

## 🔥 PASSO 1: GITHUB (5 minutos)

### 1️⃣ Criar conta

```
URL: https://github.com
Clique em "Sign Up"
Email → Senha → Confirmar email
```

### 2️⃣ Criar novo repositório

```
URL: https://github.com/new

Preencha:
┌─────────────────────────────────────────┐
│ Repository name: fluxo-inteligente      │
│ Description: Sistema de Gestão          │
│ Public: ✓ Selecionado                   │
│ Add .gitignore: Selecione "Node"        │
│ License: MIT                            │
└─────────────────────────────────────────┘

Clique: "Create repository"
```

### 3️⃣ Copiar código para GitHub

No terminal:

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

# 1. Inicializar git (se não estiver)
git init
git config user.name "Seu Nome"
git config user.email "seu-email@gmail.com"

# 2. Adicionar arquivos
git add .

# 3. Commit
git commit -m "🎯 Fluxo Inteligente v1.0.0"

# 4. Copiar URL HTTPS do repositório GitHub
# Clique em "Code" → "HTTPS" → Copie
# Exemplo: https://github.com/seu-usuario/fluxo-inteligente.git

# 5. Fazer push
git remote add origin https://github.com/SEU_USUARIO/fluxo-inteligente.git
git branch -M main
git push -u origin main

# Resultado esperado:
# ✅ Arquivo enviado
# ✅ Branch 'main' definida
```

**Verificar:**
- Acesse https://github.com/seu-usuario/fluxo-inteligente
- Você deve ver todos os arquivos lá ✅

---

## 🎨 PASSO 2: RENDER.COM (30 minutos)

### 1️⃣ Criar conta

```
URL: https://render.com
Clique em "Sign Up"
Selecione "Continue with GitHub"
Autorize Render
```

### 2️⃣ Conectar repositório GitHub

```
Dashboard Render → "+ New" → "Web Service"

Você verá lista de repositórios:
┌─────────────────────────────┐
│ ✓ fluxo-inteligente         │
│  Clique aqui                │
└─────────────────────────────┘
```

### 3️⃣ DEPLOY DO BACKEND

**Configuração 1: Backend**

```
┌────────────────────────────────────────────────────────────┐
│  CRIAR WEB SERVICE - BACKEND                               │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Name:                                                     │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ fluxo-inteligente-api                                 │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Environment:                                              │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ Node                                                   │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Region:                                                   │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ São Paulo (South America - São Paulo)                 │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Branch:                                                   │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ main                                                   │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Build Command:                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ cd servidor && npm install                            │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Start Command:                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ cd servidor && node index.js                          │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Adicionar Variáveis:**

Scroll down → "Environment Variables"

```
┌──────────────────────────────────────────┐
│ PORTA = 10000                             │
│ CHAVE_SECRETA = chave-aleatoria-segura   │
│ NODE_ENV = production                    │
└──────────────────────────────────────────┘
```

**Iniciar Deploy:**

```
Botão: "Create Web Service"

Você verá:
┌──────────────────────────────────────────┐
│ ⏳ Building...                            │
│                                          │
│ Logs em tempo real:                      │
│ ✅ npm install completo                  │
│ ✅ node index.js iniciado                │
│ ✅ Conectado ao banco SQLite             │
│                                          │
│ URL: https://fluxo-inteligente-api...   │
└──────────────────────────────────────────┘

Aguarde ~5-10 minutos até ficar VERDE ✅
```

**Copie a URL gerada:**
```
https://fluxo-inteligente-api.onrender.com
```

---

### 4️⃣ DEPLOY DO FRONTEND

Repita o processo, mas para frontend:

```
┌────────────────────────────────────────────────────────────┐
│  CRIAR WEB SERVICE - FRONTEND                              │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Name:                                                     │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ fluxo-inteligente-web                                 │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Environment: Node                                         │
│  Region: São Paulo                                         │
│  Branch: main                                              │
│                                                            │
│  Build Command:                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ cd frontend && npm install                            │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Start Command:                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ cd frontend && node servidor-frontend.js              │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  ⚠️ NÃO adicione variáveis de ambiente                    │
│                                                            │
│  Clique: "Create Web Service"                             │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Aguarde o deploy completar**

```
URL gerada:
https://fluxo-inteligente-web.onrender.com
```

---

## ⚙️ PASSO 3: ATUALIZAR URLs (5 minutos)

### 1️⃣ Editar arquivo `frontend/index.html`

Procure:
```javascript
const URL_API = localStorage.getItem('url_api') || 'http://localhost:3001';
```

Altere para:
```javascript
const URL_API = localStorage.getItem('url_api') || 'https://fluxo-inteligente-api.onrender.com';
```

**Salve o arquivo.**

### 2️⃣ Editar arquivo `frontend/dashboard.html`

Mesma alteração (procure a mesma linha).

### 3️⃣ Fazer commit e push

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

git add frontend/index.html frontend/dashboard.html
git commit -m "🔧 Atualizar URL API para produção"
git push origin main
```

**Resultado:**
```
✅ Arquivos enviados para GitHub
✅ Render detecta mudança automaticamente
✅ Frontend refaz deploy em 2-3 minutos
```

---

## ✅ PASSO 4: TESTAR EM PRODUÇÃO (5 minutos)

### 1️⃣ Acessar aplicação

```
Abra no navegador:
https://fluxo-inteligente-web.onrender.com
```

### 2️⃣ Fazer Login

```
Usuário: afsantos
Senha: fidelis27

Clique: "Entrar"

Esperado: Redirecionado para dashboard ✅
```

### 3️⃣ Testar Funcionalidades

```
┌─────────────────────────────────────┐
│ 📊 Resumo                            │
│ ✅ Ver receitas, despesas, saldo    │
│                                     │
│ 💰 Transações                       │
│ ✅ Criar transação                  │
│ ✅ Editar transação                 │
│ ✅ Deletar transação                │
│                                     │
│ ➕ Nova Transação                   │
│ ✅ Formulário funcionando           │
│                                     │
│ 🏷️ Categorias (NOVO!)              │
│ ✅ Criar categoria                  │
│ ✅ Editar categoria                 │
│ ✅ Deletar categoria                │
│ ✅ Escolher cor                     │
│                                     │
│ 📈 Relatórios                       │
│ ✅ Ver gastos por categoria         │
│                                     │
│ 👤 Perfil                           │
│ ✅ Ver dados do usuário             │
└─────────────────────────────────────┘
```

---

## 🎉 SUCESSO!

```
┌────────────────────────────────────────────┐
│  ✅ FLUXO INTELIGENTE ESTÁ ONLINE!        │
├────────────────────────────────────────────┤
│                                            │
│  🌐 Frontend:  https://fluxo-inteligente-web.onrender.com
│  🔌 Backend:   https://fluxo-inteligente-api.onrender.com
│                                            │
│  👤 Acesso:                               │
│     Usuário: afsantos                     │
│     Senha: fidelis27                      │
│                                            │
│  📊 Funcionalidades:                      │
│     ✅ Transações (CRUD)                  │
│     ✅ Categorias (CRUD)                  │
│     ✅ Receitas e Despesas                │
│     ✅ Relatórios                         │
│     ✅ Autenticação JWT                   │
│                                            │
│  🔐 Segurança:                            │
│     ✅ HTTPS automático                   │
│     ✅ Senhas hasheadas                   │
│     ✅ JWT tokens                         │
│     ✅ Admin apenas                       │
│                                            │
└────────────────────────────────────────────┘
```

---

## 🆘 TROUBLESHOOTING RÁPIDO

| Problema | Solução |
|----------|---------|
| ❌ Build falha | Veja logs no Render → "Logs" tab |
| ❌ Login não funciona | Limpe cache: Ctrl+Shift+Del |
| ❌ Frontend não acessa API | Verifique URL em index.html/dashboard.html |
| ❌ Categorias não aparecem | Faça login primeiro, depois acesse aba Categorias |
| ❌ Deploy congelado | Clique "Redeploy" no Render |

---

## 📱 COMPARTILHAR COM OUTROS

```
Após tudo funcionando, compartilhe:

https://fluxo-inteligente-web.onrender.com

Credenciais demo:
Usuário: afsantos
Senha: fidelis27

⚠️ Não compartilhe a senha em público!
Para produção real, crie um novo usuário.
```

---

## 🔄 COMO ATUALIZAR A APLICAÇÃO

Se fizer mudanças no código:

```bash
# 1. Fazer commit
git add .
git commit -m "descrição da mudança"

# 2. Fazer push
git push origin main

# 3. Render faz deploy automaticamente
# Acompanhe em: Dashboard → Serviço → "Deploys"
```

---

## 💡 DICAS PRÓ

### Usar variáveis de ambiente customizadas
```
Render Dashboard → Serviço → "Environment"
Edite e salve, redeploy automático acontece
```

### Monitorar performance
```
Render Dashboard → Serviço → "Metrics"
Veja CPU, memória, requisições em tempo real
```

### Ver logs
```
Render Dashboard → Serviço → "Logs"
Procure por erros ou investigar problemas
```

---

**Parabéns! 🎊 Seu Fluxo Inteligente está ONLINE!**

Qualquer dúvida, acesse: https://render.com/docs
