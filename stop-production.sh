#!/bin/bash

echo "⏹️  Parando aplicação..."

# Parar servidor
if [ -f logs/servidor.pid ]; then
    SERVIDOR_PID=$(cat logs/servidor.pid)
    if kill -0 $SERVIDOR_PID 2>/dev/null; then
        kill $SERVIDOR_PID
        echo "✅ Servidor (API) parado"
    fi
    rm logs/servidor.pid
fi

# Parar frontend
if [ -f logs/frontend.pid ]; then
    FRONTEND_PID=$(cat logs/frontend.pid)
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        kill $FRONTEND_PID
        echo "✅ Frontend parado"
    fi
    rm logs/frontend.pid
fi

# Limpar processos restantes nas portas
if lsof -ti:3000 > /dev/null 2>&1; then
    lsof -ti:3000 | xargs kill -9
    echo "🧹 Limpa porta 3000"
fi

if lsof -ti:3001 > /dev/null 2>&1; then
    lsof -ti:3001 | xargs kill -9
    echo "🧹 Limpa porta 3001"
fi

echo "🎯 Aplicação parada com sucesso!"
