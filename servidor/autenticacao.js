import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './banco_dados.js';

const CHAVE_SECRETA = process.env.CHAVE_SECRETA || 'chave_super_secreta_fluxo_2025';

// Gerar token JWT
export function gerarToken(usuario) {
  return jwt.sign(
    { id: usuario.id, nome_usuario: usuario.nome_usuario, funcao: usuario.funcao },
    CHAVE_SECRETA,
    { expiresIn: '24h' }
  );
}

// Verificar token
export function verificarToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ 
      sucesso: false, 
      mensagem: '❌ Token não fornecido' 
    });
  }

  try {
    const decodificado = jwt.verify(token, CHAVE_SECRETA);
    req.usuario = decodificado;
    next();
  } catch (erro) {
    return res.status(401).json({ 
      sucesso: false, 
      mensagem: '❌ Token inválido ou expirado' 
    });
  }
}

// Verificar se é administrador
export function verificarAdmin(req, res, next) {
  if (req.usuario.funcao !== 'administrador') {
    return res.status(403).json({ 
      sucesso: false, 
      mensagem: '❌ Acesso negado. Apenas administradores podem acessar.' 
    });
  }
  next();
}

// Hash de senha
export function gerarHashSenha(senha) {
  return bcrypt.hashSync(senha, 10);
}

// Comparar senha
export function compararSenha(senha, hash) {
  return bcrypt.compareSync(senha, hash);
}
