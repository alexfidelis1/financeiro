#!/bin/bash

echo "🚀 Iniciando aplicação em modo produção..."

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale o Node.js."
    exit 1
fi

# Verificar se as portas estão em uso
if lsof -ti:3000 > /dev/null 2>&1; then
    echo "⚠️  Porta 3000 em uso. Finalizando processo..."
    lsof -ti:3000 | xargs kill -9
fi

if lsof -ti:3001 > /dev/null 2>&1; then
    echo "⚠️  Porta 3001 em uso. Finalizando processo..."
    lsof -ti:3001 | xargs kill -9
fi

# Instalar dependências
echo "📦 Instalando dependências do servidor..."
cd servidor && npm install && cd ..

echo "📦 Instalando dependências do frontend..."
cd frontend && npm install && cd ..

# Iniciar servidor em background
echo "🔧 Iniciando servidor (API)..."
cd servidor
nohup node index.js > ../logs/servidor.log 2>&1 &
SERVIDOR_PID=$!
cd ..

echo "🎨 Iniciando frontend..."
cd frontend
nohup node servidor-frontend.js > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Criar diretório de logs se não existir
mkdir -p logs

# Salvar PIDs
echo $SERVIDOR_PID > logs/servidor.pid
echo $FRONTEND_PID > logs/frontend.pid

echo ""
echo "✅ Aplicação iniciada com sucesso!"
echo ""
echo "📍 URLs:"
echo "   Frontend: http://localhost:3000"
echo "   API: http://localhost:3001"
echo ""
echo "📋 Credenciais:"
echo "   Usuário: afsantos"
echo "   Senha: fidelis27"
echo ""
echo "📝 Logs:"
echo "   Servidor: logs/servidor.log"
echo "   Frontend: logs/frontend.log"
echo ""
echo "⏹️  Para parar: ./stop-production.sh"
