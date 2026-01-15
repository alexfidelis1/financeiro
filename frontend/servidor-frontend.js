import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORTA = process.env.PORTA || 3000;

// Middlewares
app.use(cors());
app.use(express.static(__dirname));

// Servir arquivos estáticos
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Iniciar servidor
app.listen(PORTA, () => {
    console.log(`
╔═══════════════════════════════════════════════╗
║  🎯 FLUXO INTELIGENTE - FRONTEND RODANDO      ║
╚═══════════════════════════════════════════════╝

✅ Frontend: http://localhost:${PORTA}
✅ Arquivos estáticos servidos

🔗 Acesse:
   http://localhost:${PORTA}
   http://localhost:${PORTA}/dashboard

🎨 Recursos:
   - Login seguro com JWT
   - Dashboard interativo
   - Gerenciamento de transações
   - Relatórios financeiros
    `);
});
