#!/bin/bash

echo "🚀 Iniciando Fluxo Inteligente..."

# Verificar se Node está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"

# Mudar para diretório do servidor
cd /media/pdv/ALEX_1TB/Aplicacoes/GestaoFinanceira/servidor

# Instalar dependências se necessário
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

# Iniciar servidor
echo "🔥 Iniciando servidor na porta 3001..."
node index.js
