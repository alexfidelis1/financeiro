# 🚀 GUIA COMPLETO: DEPLOY FLUXO INTELIGENTE NO RENDER

## 📊 RESUMO DO PROJETO

```
Sistema: Fluxo Inteligente v1.0.0
Linguagem: Node.js + Express (Backend)
Frontend: HTML5 + CSS3 + JavaScript puro
Banco de Dados: SQLite
Autenticação: JWT
Funcionalidades:
  ✅ Login e Autenticação
  ✅ Gerenciar Transações (CRUD)
  ✅ Gerenciar Categorias (CRUD)
  ✅ Receitas e Despesas
  ✅ Relatórios por Categoria
  ✅ Perfil de Usuário
```

---

## 📋 PRÉ-REQUISITOS

- [x] Conta GitHub (https://github.com)
- [x] Conta Render (https://render.com)
- [x] Git instalado na máquina
- [x] Código pronto no diretório local

---

## 🎯 PASSO 1: PREPARAR REPOSITÓRIO GIT

### 1.1 Inicializar Git (se não estiver)

```bash
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira

# Verificar se já tem git
git status

# Se não tiver, inicializar
git init
git config user.name "Seu Nome"
git config user.email "seu-email@gmail.com"
```

### 1.2 Adicionar Arquivos

```bash
# Adicionar todos os arquivos
git add .

# Ver o que vai ser commitado
git status

# Fazer commit inicial
git commit -m "🎯 Fluxo Inteligente v1.0.0 - Sistema de Gestão Financeira"
```

### 1.3 Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Preencha:
   - **Repository name:** `fluxo-inteligente`
   - **Description:** Sistema de Gestão Financeira Inteligente
   - **Public:** Deixar público
   - **Add .gitignore:** Node
   - **License:** MIT
3. Clique **Create repository**
4. Copie a URL HTTPS

### 1.4 Fazer Push para GitHub

```bash
# Adicionar remoto
git remote add origin https://github.com/SEU_USUARIO/fluxo-inteligente.git

# Renomear branch (GitHub usa 'main' por padrão)
git branch -M main

# Fazer push
git push -u origin main

# Verificar
git log --oneline
```

**Resultado esperado:**
```
✅ Código enviado para GitHub
✅ Repositório visível em github.com/seu-usuario/fluxo-inteligente
```

---

## 🎯 PASSO 2: CRIAR CONTA NO RENDER

1. Acesse: https://render.com
2. Clique **Sign Up**
3. Escolha **GitHub** como opção de login
4. Autorize o Render a acessar seus repositórios
5. Confirme seu email
6. Você verá o Dashboard do Render

---

## 🎯 PASSO 3: FAZER DEPLOY DO BACKEND

### 3.1 Criar Web Service do Backend

1. No Dashboard do Render, clique **+ New**
2. Selecione **Web Service**
3. Clique **Connect** no repositório `fluxo-inteligente`
4. Configure conforme abaixo:

```
═══════════════════════════════════════════════════════════
                    CONFIGURAÇÃO BACKEND
═══════════════════════════════════════════════════════════

Name:                   fluxo-inteligente-api
Environment:            Node
Region:                 São Paulo (South America - São Paulo)
Branch:                 main
Build Command:          cd servidor && npm install
Start Command:          cd servidor && node index.js

═══════════════════════════════════════════════════════════
```

### 3.2 Adicionar Variáveis de Ambiente

Na seção **Environment Variables** (abaixo de Start Command):

```
PORTA = 10000
CHAVE_SECRETA = gere-uma-chave-aleatoria-super-secreta-2025
NODE_ENV = production
```

**⚠️ IMPORTANTE:** Gere uma chave forte! Você pode usar:
```bash
# No terminal, execute:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copie o resultado e cole em `CHAVE_SECRETA`.

### 3.3 Deploy

1. Clique **Create Web Service**
2. Aguarde ~5-10 minutos
3. Você verá logs de build em tempo real
4. Quando estiver verde ✅, copie a URL gerada
   - Exemplo: `https://fluxo-inteligente-api.onrender.com`

**Teste o backend:**
```bash
curl https://seu-backend.onrender.com/api/saude

# Resposta esperada:
# {"sucesso": true, "mensagem": "✅ Servidor funcionando", ...}
```

---

## 🎯 PASSO 4: ATUALIZAR URL DA API NO FRONTEND

### 4.1 Editar Arquivo index.html

Abra: `/frontend/index.html`

Procure por:
```javascript
const URL_API = localStorage.getItem('url_api') || 'http://localhost:3001';
```

Altere para:
```javascript
const URL_API = localStorage.getItem('url_api') || 'https://seu-backend.onrender.com';
```

### 4.2 Editar Arquivo dashboard.html

Abra: `/frontend/dashboard.html`

Procure pela mesma linha e altere igual.

### 4.3 Fazer Commit e Push

```bash
git add frontend/index.html frontend/dashboard.html
git commit -m "🔧 Atualizar URL API para produção"
git push origin main
```

---

## 🎯 PASSO 5: FAZER DEPLOY DO FRONTEND

### 5.1 Criar Web Service do Frontend

1. No Dashboard do Render, clique **+ New**
2. Selecione **Web Service**
3. Clique **Connect** no repositório `fluxo-inteligente` novamente
4. Configure conforme abaixo:

```
═══════════════════════════════════════════════════════════
                    CONFIGURAÇÃO FRONTEND
═══════════════════════════════════════════════════════════

Name:                   fluxo-inteligente-web
Environment:            Node
Region:                 São Paulo (South America - São Paulo)
Branch:                 main
Build Command:          cd frontend && npm install
Start Command:          cd frontend && node servidor-frontend.js

═══════════════════════════════════════════════════════════
```

### 5.2 Não é necessário variáveis de ambiente

Deixe em branco.

### 5.3 Deploy

1. Clique **Create Web Service**
2. Aguarde ~5-10 minutos
3. Copie a URL do frontend quando estiver pronto
   - Exemplo: `https://fluxo-inteligente-web.onrender.com`

---

## 🎯 PASSO 6: TESTAR EM PRODUÇÃO

### 6.1 Acessar Frontend

```
URL: https://seu-frontend.onrender.com
```

### 6.2 Fazer Login

```
Usuário: afsantos
Senha: fidelis27
```

### 6.3 Testar Funcionalidades

✅ **Resumo:** Ver receitas, despesas e saldo
✅ **Transações:** Criar, editar, deletar transações
✅ **Categorias:** Criar, editar, deletar categorias
✅ **Relatórios:** Ver gastos por categoria
✅ **Perfil:** Ver informações do usuário

---

## 🔗 INTEGRAÇÃO DE CATEGORIAS (CONFIRMADA)

### Backend Endpoints (✅ Implementados)

```bash
# 1. Listar categorias
GET /api/categorias
Authorization: Bearer {token}

# 2. Criar categoria (admin)
POST /api/categorias
Content-Type: application/json
Authorization: Bearer {token}

{
  "nome": "Alimentação",
  "tipo": "despesa",
  "cor": "#FF5252"
}

# 3. Atualizar categoria (admin)
PUT /api/categorias/:id
Content-Type: application/json
Authorization: Bearer {token}

{
  "nome": "Supermercado",
  "tipo": "despesa",
  "cor": "#FF9800"
}

# 4. Deletar categoria (admin)
DELETE /api/categorias/:id
Authorization: Bearer {token}
```

### Frontend Features (✅ Integrado)

**Nova Aba: 🏷️ Categorias**

Funcionalidades:
- ✅ Formulário para criar nova categoria
- ✅ Tabela listando todas as categorias
- ✅ Botão editar com modal
- ✅ Botão deletar com confirmação
- ✅ Seletor de cor
- ✅ Filtro por tipo (receita/despesa)

**Localização:**
- Menu: Nova aba "🏷️ Categorias"
- Path: Dashboard → Categorias

---

## 🐛 TROUBLESHOOTING

### ❌ Problema: Backend não faz build

**Solução:**
1. Verifique se package.json está em `/servidor/`
2. Verifique se `"type": "module"` está no package.json
3. Veja logs no Render

### ❌ Problema: Frontend não consegue acessar API

**Solução:**
1. Confirme que atualizou a URL em ambos os arquivos HTML
2. Limpe cache do navegador: Ctrl+Shift+Del
3. Verifique CORS no backend (deve estar habilitado)

### ❌ Problema: Login não funciona

**Solução:**
1. Teste login localmente primeiro
2. Verifique se banco de dados está inicializando
3. Veja logs do backend no Render

### ❌ Problema: Categorias não aparecem

**Solução:**
1. Faça login primeiro
2. Vá na aba "Categorias"
3. Crie uma nova categoria
4. Verifique console do navegador (F12) para erros

---

## 📊 MONITORAR APLICAÇÃO

### No Dashboard do Render

1. Clique no serviço (backend ou frontend)
2. Veja em tempo real:
   - **Logs:** Atividade da aplicação
   - **Metrics:** CPU, memória, requisições
   - **Events:** Deploy, restart, erros
3. Clique em **Logs** para troubleshooting

---

## 🔐 MELHORIAS RECOMENDADAS PÓS-DEPLOY

### 1. Alterar Credencial Admin

```bash
# Via API (após logar com afsantos/fidelis27):
curl -X POST https://seu-api.onrender.com/api/usuarios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {seu-token}" \
  -d '{
    "nome_usuario": "seu-novo-usuario",
    "email": "seu-email@exemplo.com",
    "senha": "nova-senha-super-segura",
    "nome_completo": "Seu Nome",
    "funcao": "administrador"
  }'
```

### 2. Fazer Backup do Banco

```bash
# Render guarda dados em volumes
# Faça backup manual regularmente:
scp seu-usuario@seu-servidor:/app/banco_dados.db ./backup.db
```

### 3. Habilitar Domain Customizado

No Render:
1. Serviço → Settings
2. Custom Domain
3. Adicione seu domínio próprio

---

## 📞 PRÓXIMAS AÇÕES

### Imediato
- [x] Código em GitHub
- [x] Backend deployado
- [x] Frontend deployado
- [x] URLs anotadas

### Curto Prazo
- [ ] Alterar credencial admin
- [ ] Fazer backup primeira vez
- [ ] Testar login
- [ ] Criar primeiras categorias

### Médio Prazo
- [ ] Adicionar mais usuários
- [ ] Documentar fluxo
- [ ] Monitorar logs
- [ ] Otimizar performance

---

## 📝 RESUMO RÁPIDO - DEPLOY

```bash
# 1. Preparar código
git init
git add .
git commit -m "Fluxo Inteligente v1.0.0"

# 2. Enviar para GitHub
git remote add origin https://github.com/seu-usuario/fluxo-inteligente.git
git push -u origin main

# 3. No Render:
- Criar Web Service Backend
  Build: cd servidor && npm install
  Start: cd servidor && node index.js
  
- Criar Web Service Frontend
  Build: cd frontend && npm install
  Start: cd frontend && node servidor-frontend.js

# 4. Atualizar URLs no frontend para as URLs do Render

# 5. Push final
git push origin main

# 6. Testar em produção
https://seu-frontend.onrender.com
```

---

## 🎊 PARABÉNS!

Seu **Fluxo Inteligente** está:
- ✅ No GitHub
- ✅ Deployado no Render
- ✅ Com gestão de categorias completa
- ✅ Pronto para uso em produção

**URLs Finais:**
```
🌐 Frontend:  https://seu-frontend.onrender.com
🔌 Backend:   https://seu-backend.onrender.com
```

---

**Última atualização:** 15 de janeiro de 2026  
**Versão:** 1.0.0  
**Status:** ✅ PRONTO PARA PRODUÇÃO
