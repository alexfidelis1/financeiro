import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORTA = process.env.PORTA || 3001;
const CHAVE_SECRETA = process.env.CHAVE_SECRETA || 'chave_super_secreta_fluxo_2025';
const dbPath = path.join(__dirname, 'banco_dados.db');

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Conectar ao banco de dados
const db = new sqlite3.Database(dbPath, (erro) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao banco:', erro);
  } else {
    console.log('✅ Conectado ao banco de dados SQLite');
    inicializarTabelas();
  }
});

// Helper para executar queries
const executarSQL = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
};

const buscarUm = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const buscarTodos = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
};

// Inicializar tabelas
function inicializarTabelas() {
  // Tabela de usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_usuario TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha_hash TEXT NOT NULL,
      nome_completo TEXT NOT NULL,
      funcao TEXT DEFAULT 'usuario',
      ativo BOOLEAN DEFAULT 1,
      data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (erro) => {
    if (erro) console.error('Erro na tabela usuarios:', erro);
    else criarAdminPadrao();
  });

  // Tabela de transações
  db.run(`
    CREATE TABLE IF NOT EXISTS transacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      descricao TEXT NOT NULL,
      valor REAL NOT NULL,
      tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
      categoria TEXT NOT NULL,
      data_transacao TEXT NOT NULL,
      data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    )
  `, (erro) => {
    if (erro) console.error('Erro na tabela transacoes:', erro);
  });

  // Tabela de categorias
  db.run(`
    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT UNIQUE NOT NULL,
      tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
      cor TEXT DEFAULT '#808080',
      data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (erro) => {
    if (erro) console.error('Erro na tabela categorias:', erro);
  });

  // Tabela de contas a pagar
  db.run(`
    CREATE TABLE IF NOT EXISTS contas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      descricao TEXT NOT NULL,
      categoria TEXT NOT NULL,
      valor REAL NOT NULL,
      data_vencimento TEXT NOT NULL,
      status TEXT DEFAULT 'pendente' CHECK(status IN ('pendente', 'pago', 'falta_pagar')),
      data_pagamento TEXT,
      data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    )
  `, (erro) => {
    if (erro) console.error('Erro na tabela contas:', erro);
  });
}

// Criar usuário admin padrão
function criarAdminPadrao() {
  db.get(
    'SELECT * FROM usuarios WHERE nome_usuario = ?',
    ['afsantos'],
    (erro, usuario) => {
      if (!usuario) {
        const senha_hash = bcrypt.hashSync('fidelis27', 10);
        db.run(
          `INSERT INTO usuarios (nome_usuario, email, senha_hash, nome_completo, funcao) 
           VALUES (?, ?, ?, ?, ?)`,
          ['afsantos', 'admin@fluxointeligente.com', senha_hash, 'Admin Fluxo', 'administrador'],
          (erro) => {
            if (erro) console.error('❌ Erro ao criar admin:', erro);
            else console.log('✅ Usuário admin criado: afsantos');
          }
        );
      } else {
        console.log('✅ Usuário admin já existe');
      }
    }
  );
}

// Middleware de autenticação
function verificarToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ sucesso: false, mensagem: '❌ Token não fornecido' });
  }

  try {
    const decodificado = jwt.verify(token, CHAVE_SECRETA);
    req.usuario = decodificado;
    next();
  } catch (erro) {
    res.status(401).json({ sucesso: false, mensagem: '❌ Token inválido' });
  }
}

// Verificar admin
function verificarAdmin(req, res, next) {
  if (req.usuario.funcao !== 'administrador') {
    return res.status(403).json({ sucesso: false, mensagem: '❌ Acesso negado' });
  }
  next();
}

// ===== AUTENTICAÇÃO =====
app.post('/api/autenticacao/entrar', async (req, res) => {
  try {
    const { nome_usuario, senha } = req.body;

    if (!nome_usuario || !senha) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    const usuario = await buscarUm(
      'SELECT * FROM usuarios WHERE nome_usuario = ? AND ativo = 1',
      [nome_usuario]
    );

    if (!usuario || !bcrypt.compareSync(senha, usuario.senha_hash)) {
      return res.status(401).json({ sucesso: false, mensagem: '❌ Credenciais inválidas' });
    }

    const token = jwt.sign(
      { id: usuario.id, nome_usuario: usuario.nome_usuario, funcao: usuario.funcao },
      CHAVE_SECRETA,
      { expiresIn: '24h' }
    );

    res.json({
      sucesso: true,
      mensagem: '✅ Login realizado com sucesso',
      token,
      usuario: {
        id: usuario.id,
        nome_usuario: usuario.nome_usuario,
        nome_completo: usuario.nome_completo,
        email: usuario.email,
        funcao: usuario.funcao
      }
    });
  } catch (erro) {
    console.error('Erro no login:', erro);
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.get('/api/autenticacao/perfil', verificarToken, async (req, res) => {
  try {
    const usuario = await buscarUm(
      'SELECT id, nome_usuario, email, nome_completo, funcao FROM usuarios WHERE id = ?',
      [req.usuario.id]
    );

    if (!usuario) {
      return res.status(404).json({ sucesso: false, mensagem: '❌ Usuário não encontrado' });
    }

    res.json({ sucesso: true, usuario });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

// ===== USUÁRIOS =====
app.get('/api/usuarios', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const usuarios = await buscarTodos(
      'SELECT id, nome_usuario, email, nome_completo, funcao, ativo, data_criacao FROM usuarios ORDER BY data_criacao DESC'
    );

    res.json({ sucesso: true, total: usuarios.length, usuarios });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.post('/api/usuarios', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const { nome_usuario, email, senha, nome_completo, funcao } = req.body;

    if (!nome_usuario || !email || !senha || !nome_completo) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    const senha_hash = bcrypt.hashSync(senha, 10);

    await executarSQL(
      `INSERT INTO usuarios (nome_usuario, email, senha_hash, nome_completo, funcao)
       VALUES (?, ?, ?, ?, ?)`,
      [nome_usuario, email, senha_hash, nome_completo, funcao || 'usuario']
    );

    res.status(201).json({ sucesso: true, mensagem: '✅ Usuário criado' });
  } catch (erro) {
    res.status(400).json({ sucesso: false, mensagem: '❌ Erro ao criar usuário' });
  }
});

// ===== TRANSAÇÕES =====
app.get('/api/transacoes', verificarToken, async (req, res) => {
  try {
    const { mes, ano } = req.query;
    let sql = 'SELECT * FROM transacoes WHERE usuario_id = ?';
    let params = [req.usuario.id];

    if (mes && ano) {
      sql += ` AND strftime('%m', data_transacao) = ? AND strftime('%Y', data_transacao) = ?`;
      params.push(String(mes).padStart(2, '0'), ano);
    }

    sql += ' ORDER BY data_transacao DESC';

    const transacoes = await buscarTodos(sql, params);
    res.json({ sucesso: true, total: transacoes.length, transacoes });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.post('/api/transacoes', verificarToken, async (req, res) => {
  try {
    const { descricao, valor, tipo, categoria, data_transacao } = req.body;

    if (!descricao || !valor || !tipo || !categoria || !data_transacao) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    await executarSQL(
      `INSERT INTO transacoes (usuario_id, descricao, valor, tipo, categoria, data_transacao)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.usuario.id, descricao, valor, tipo, categoria, data_transacao]
    );

    res.status(201).json({ sucesso: true, mensagem: '✅ Transação criada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.put('/api/transacoes/:id', verificarToken, async (req, res) => {
  try {
    const { descricao, valor, tipo, categoria } = req.body;

    if (!descricao || !valor || !tipo || !categoria) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    await executarSQL(
      `UPDATE transacoes SET descricao = ?, valor = ?, tipo = ?, categoria = ? 
       WHERE id = ? AND usuario_id = ?`,
      [descricao, valor, tipo, categoria, req.params.id, req.usuario.id]
    );

    res.json({ sucesso: true, mensagem: '✅ Transação atualizada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.delete('/api/transacoes/:id', verificarToken, async (req, res) => {
  try {
    await executarSQL(
      'DELETE FROM transacoes WHERE id = ? AND usuario_id = ?',
      [req.params.id, req.usuario.id]
    );

    res.json({ sucesso: true, mensagem: '✅ Transação deletada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

// ===== CATEGORIAS =====
app.get('/api/categorias', verificarToken, async (req, res) => {
  try {
    const { tipo } = req.query;
    let sql = 'SELECT * FROM categorias';
    let params = [];

    if (tipo) {
      sql += ' WHERE tipo = ?';
      params.push(tipo);
    }

    sql += ' ORDER BY nome ASC';

    const categorias = await buscarTodos(sql, params);
    res.json({ sucesso: true, total: categorias.length, categorias });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.post('/api/categorias', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const { nome, tipo, cor } = req.body;

    if (!nome || !tipo) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    await executarSQL(
      `INSERT INTO categorias (nome, tipo, cor) VALUES (?, ?, ?)`,
      [nome, tipo, cor || '#808080']
    );

    res.status(201).json({ sucesso: true, mensagem: '✅ Categoria criada' });
  } catch (erro) {
    res.status(400).json({ sucesso: false, mensagem: '❌ Erro ao criar categoria' });
  }
});

app.put('/api/categorias/:id', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, tipo, cor } = req.body;

    if (!nome || !tipo) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    await executarSQL(
      `UPDATE categorias SET nome = ?, tipo = ?, cor = ? WHERE id = ?`,
      [nome, tipo, cor || '#808080', id]
    );

    res.json({ sucesso: true, mensagem: '✅ Categoria atualizada' });
  } catch (erro) {
    res.status(400).json({ sucesso: false, mensagem: '❌ Erro ao atualizar categoria' });
  }
});

app.delete('/api/categorias/:id', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se categoria está sendo usada
    const usada = await buscarUm(
      `SELECT COUNT(*) as count FROM transacoes WHERE categoria IN (
        SELECT nome FROM categorias WHERE id = ?
      )`,
      [id]
    );

    if (usada && usada.count > 0) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Categoria em uso, não pode deletar' });
    }

    await executarSQL(`DELETE FROM categorias WHERE id = ?`, [id]);

    res.json({ sucesso: true, mensagem: '✅ Categoria deletada' });
  } catch (erro) {
    res.status(400).json({ sucesso: false, mensagem: '❌ Erro ao deletar categoria' });
  }
});


// ===== ESTATÍSTICAS =====
app.get('/api/estatisticas/resumo', verificarToken, async (req, res) => {
  try {
    const { mes, ano } = req.query;
    let whereClause = 'WHERE usuario_id = ?';
    let params = [req.usuario.id];

    if (mes && ano) {
      whereClause += ` AND strftime('%m', data_transacao) = ? AND strftime('%Y', data_transacao) = ?`;
      params.push(String(mes).padStart(2, '0'), ano);
    }

    const resultados = await buscarTodos(
      `SELECT tipo, SUM(valor) as total FROM transacoes ${whereClause} GROUP BY tipo`,
      params
    );

    let receitas = 0, despesas = 0;
    resultados.forEach(r => {
      if (r.tipo === 'receita') receitas = r.total || 0;
      if (r.tipo === 'despesa') despesas = r.total || 0;
    });

    res.json({ sucesso: true, receitas, despesas, saldo: receitas - despesas });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.get('/api/estatisticas/por-categoria', verificarToken, async (req, res) => {
  try {
    const { mes, ano } = req.query;
    let whereClause = 'WHERE usuario_id = ? AND tipo = "despesa"';
    let params = [req.usuario.id];

    if (mes && ano) {
      whereClause += ` AND strftime('%m', data_transacao) = ? AND strftime('%Y', data_transacao) = ?`;
      params.push(String(mes).padStart(2, '0'), ano);
    }

    const dados = await buscarTodos(
      `SELECT categoria, COUNT(*) as quantidade, SUM(valor) as total FROM transacoes 
       ${whereClause} GROUP BY categoria ORDER BY total DESC`,
      params
    );

    res.json({ sucesso: true, dados });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

// ===== SAÚDE =====
app.get('/api/saude', (req, res) => {
  res.json({
    sucesso: true,
    mensagem: '✅ Servidor funcionando',
    timestamp: new Date().toISOString(),
    versao: '1.0.0'
  });
});

app.get('/', (req, res) => {
  res.json({
    sucesso: true,
    mensagem: '🎯 Fluxo Inteligente API',
    versao: '1.0.0',
    endpoints: [
      'POST /api/autenticacao/entrar',
      'GET /api/autenticacao/perfil',
      'GET /api/usuarios',
      'GET /api/transacoes',
      'POST /api/transacoes',
      'GET /api/categorias',
      'POST /api/categorias',
      'GET /api/estatisticas/resumo',
      'GET /api/saude'
    ]
  });
});
// ===== CONTAS A PAGAR =====
app.get('/api/contas', verificarToken, async (req, res) => {
  try {
    const contas = await buscarTodos(
      'SELECT * FROM contas WHERE usuario_id = ? ORDER BY data_vencimento ASC',
      [req.usuario.id]
    );
    res.json({ sucesso: true, contas });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro ao buscar contas' });
  }
});

app.post('/api/contas', verificarToken, async (req, res) => {
  try {
    const { descricao, categoria, valor, data_vencimento, status, data_pagamento } = req.body;

    if (!descricao || !categoria || !valor || !data_vencimento) {
      return res.status(400).json({ sucesso: false, mensagem: '❌ Campos obrigatórios' });
    }

    await executarSQL(
      `INSERT INTO contas (usuario_id, descricao, categoria, valor, data_vencimento, status, data_pagamento)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.usuario.id, descricao, categoria, valor, data_vencimento, status || 'pendente', data_pagamento || null]
    );

    res.status(201).json({ sucesso: true, mensagem: '✅ Conta registrada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro no servidor' });
  }
});

app.put('/api/contas/:id', verificarToken, async (req, res) => {
  try {
    const { descricao, categoria, valor, data_vencimento, status, data_pagamento } = req.body;

    await executarSQL(
      `UPDATE contas SET descricao = ?, categoria = ?, valor = ?, data_vencimento = ?, status = ?, data_pagamento = ?
       WHERE id = ? AND usuario_id = ?`,
      [descricao, categoria, valor, data_vencimento, status, data_pagamento, req.params.id, req.usuario.id]
    );

    res.json({ sucesso: true, mensagem: '✅ Conta atualizada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro ao atualizar' });
  }
});

app.delete('/api/contas/:id', verificarToken, async (req, res) => {
  try {
    await executarSQL(
      'DELETE FROM contas WHERE id = ? AND usuario_id = ?',
      [req.params.id, req.usuario.id]
    );

    res.json({ sucesso: true, mensagem: '✅ Conta deletada' });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: '❌ Erro ao deletar' });
  }
});

// Iniciar servidor
app.listen(PORTA, () => {
  console.log(`
╔═════════════════════════════════════════════════════════╗
║  🎯 FLUXO INTELIGENTE - SERVIDOR ATIVO                 ║
╚═════════════════════════════════════════════════════════╝

✅ Servidor rodando em: http://localhost:${PORTA}
✅ Banco de dados: SQLite
✅ Autenticação: JWT

📋 CREDENCIAIS PADRÃO:
   Usuário: afsantos
   Senha: fidelis27
   Função: administrador

🔗 ENDPOINTS PRINCIPAIS:
   POST   /api/autenticacao/entrar
   GET    /api/autenticacao/perfil
   GET    /api/usuarios
   POST   /api/usuarios
   GET    /api/transacoes
   POST   /api/transacoes
   GET    /api/categorias
   GET    /api/estatisticas/resumo
   GET    /api/saude

📍 Acesse: http://localhost:${PORTA}
  `);
});
