import sqlite3 from 'sqlite3';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';
import bcryptjs from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'banco_dados.db');

// Criar conexão com banco de dados
const db = new sqlite3.Database(dbPath, (erro) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao banco de dados:', erro);
  } else {
    console.log('✅ Conectado ao banco de dados SQLite');
  }
});

// Promisificar métodos do banco
db.run = promisify(db.run.bind(db));
db.get = promisify(db.get.bind(db));
db.all = promisify(db.all.bind(db));

// Inicializar banco de dados
export function inicializarBancoDados() {
  return new Promise((resolver, rejeitar) => {
    db.serialize(() => {
      // Tabela de Usuários
      db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome_usuario TEXT UNIQUE NOT NULL,
          email TEXT UNIQUE NOT NULL,
          senha_hash TEXT NOT NULL,
          nome_completo TEXT NOT NULL,
          funcao TEXT DEFAULT 'usuario',
          ativo BOOLEAN DEFAULT 1,
          data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
          data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (erro) => {
        if (erro) console.error('Erro ao criar tabela usuarios:', erro);
      });

      // Tabela de Transações
      db.run(`
        CREATE TABLE IF NOT EXISTS transacoes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          usuario_id INTEGER NOT NULL,
          descricao TEXT NOT NULL,
          valor DECIMAL(10, 2) NOT NULL,
          tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
          categoria TEXT NOT NULL,
          data_transacao DATETIME NOT NULL,
          data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        )
      `, (erro) => {
        if (erro) console.error('Erro ao criar tabela transacoes:', erro);
      });

      // Tabela de Categorias
      db.run(`
        CREATE TABLE IF NOT EXISTS categorias (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome TEXT UNIQUE NOT NULL,
          tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
          cor TEXT,
          data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (erro) => {
        if (erro) console.error('Erro ao criar tabela categorias:', erro);
      });

      // Criar usuário admin padrão se não existir
      db.get('SELECT * FROM usuarios WHERE nome_usuario = ?', ['afsantos'], (erro, resultado) => {
        if (!resultado) {
          const senha = bcryptjs.hashSync('fidelis27', 10);
          
          db.run(
            `INSERT INTO usuarios (nome_usuario, email, senha_hash, nome_completo, funcao, ativo)
             VALUES (?, ?, ?, ?, ?, ?)`,
            ['afsantos', 'admin@fluxointeligente.com', senha, 'Admin Fluxo', 'administrador', 1],
            (erro) => {
              if (erro) {
                console.error('❌ Erro ao criar usuário admin:', erro);
                rejeitar(erro);
              } else {
                console.log('✅ Usuário admin criado: afsantos');
                resolver();
              }
            }
          );
        } else {
          console.log('✅ Usuário admin já existe');
          resolver();
        }
      });
    });
  });
}

export default db;
