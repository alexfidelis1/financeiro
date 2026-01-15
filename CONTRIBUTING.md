# Contribuindo para Fluxo Inteligente

Obrigado por estar interessado em contribuir para o Fluxo Inteligente! Este documento fornece diretrizes e instruções para fazer isso.

## 📋 Código de Conduta

Este projeto segue o Covenant Code of Conduct. Esperamos que todos os participantes concordem com ele. Por favor, reporte comportamentos inaceitáveis para suporte@fluxo-inteligente.com.

## 🐛 Como Reportar Bugs

Antes de criar um relatório de bug, por favor verifique a [lista de issues](https://github.com/seu-org/fluxo-inteligente/issues) pois você pode descobrir que o bug já foi reportado.

Ao criar um relatório de bug, inclua o máximo de detalhes possível:

- **Resumo:** Descreva brevemente o problema
- **Passos para reproduzir:** Forneça um exemplo específico que demonstre os passos
- **Comportamento esperado:** Descreva qual era o comportamento esperado
- **Comportamento atual:** Qual é o comportamento atual?
- **Versão:** Qual versão do software?
- **Ambiente:** Sistema operacional, navegador (se aplicável)
- **Screenshots:** Se relevante, inclua screenshots

## ✨ Sugestões de Melhorias

Sugestões de melhorias são sempre bem-vindas! Para sugerir uma melhoria:

1. Use um título claro e descritivo
2. Forneça uma descrição detalhada da melhoria sugerida
3. Descreva o comportamento atual e o comportamento esperado
4. Inclua exemplos práticos quando possível
5. Descreva o motivo para essa melhoria (é mais fácil/mais seguro/melhor performance?)

## 🚀 Pull Requests

- Siga o estilo de código TypeScript/Python do projeto
- Inclua testes apropriados para novos features
- Atualize a documentação conforme necessário
- Siga o modelo de commit convencional (ver abaixo)
- Certifique-se de que seus testes passam antes de submeter

### Conventional Commits

Usamos Conventional Commits para melhor rastreabilidade:

```
<type>(<scope>): <subject>
<BLANK LINE>
<body>
<BLANK LINE>
<footer>
```

**Types:**
- `feat:` Uma nova feature
- `fix:` Um bug fix
- `docs:` Mudanças na documentação
- `style:` Mudanças que não afetam código (espaços, formatação, etc)
- `refactor:` Refatoring de código sem mudanças de funcionalidade
- `perf:` Melhorias de performance
- `test:` Adição ou atualização de testes
- `ci:` Mudanças em CI/CD
- `chore:` Mudanças em dependências ou configuração

**Exemplos:**
```
feat(auth): adicionar autenticação 2FA com TOTP

Implementa suporte para autenticação de dois fatores usando TOTP.
Usuários podem habilitar 2FA nas configurações.

Closes #123
```

```
fix(transactions): corrigir categorização duplicada

O serviço de categorização estava processando a mesma transação
duas vezes quando recebia eventos do Kafka.

Fixes #456
```

## 🔍 Processo de Review

1. Um maintainer irá revisar seu PR
2. Solicitações de mudança podem ser feitas
3. Após aprovação, será feito merge
4. Seu nome será adicionado aos contribuidores

## 🎯 Diretrizes de Desenvolvimento

### TypeScript/Node.js

```typescript
// Use tipos explícitos
function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// Use async/await ao invés de callbacks
async function fetchUser(id: string): Promise<User> {
  return await db.users.findById(id);
}

// Use const ao invés de let/var
const USER_ROLE = 'admin';

// Use template literals
const greeting = `Hello, ${name}!`;
```

### Python

```python
# Use type hints
def process_transaction(transaction: dict) -> bool:
    """Process a single transaction."""
    pass

# Use docstrings
def calculate_category_confidence(features: List[float]) -> float:
    """
    Calculate confidence score for transaction categorization.
    
    Args:
        features: List of feature values
        
    Returns:
        Confidence score between 0 and 1
    """
    pass

# Follow PEP 8
import os
from typing import Optional

def main():
    pass

if __name__ == "__main__":
    main()
```

## 📦 Setup do Ambiente

```bash
# Clone seu fork
git clone https://github.com/seu-usuario/fluxo-inteligente.git
cd fluxo-inteligente

# Adicione o upstream
git remote add upstream https://github.com/seu-org/fluxo-inteligente.git

# Crie uma branch para sua feature
git checkout -b feature/sua-feature

# Setup completo veja QUICKSTART.md
```

## 🧪 Testes

**Todos os PRs devem incluir testes relevantes:**

```bash
# Frontend
cd frontend
npm run test -- seu-arquivo.test.ts

# Backend
cd backend/services/seu-servico
npm run test -- seu-arquivo.spec.ts

# ML Engine
cd ml-engine
pytest tests/seu-teste.py -v
```

## 📝 Checklist antes de submeter PR

- [ ] Código segue o estilo do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] Documentação foi atualizada
- [ ] Nenhum problema de linting
- [ ] Todos os testes passam
- [ ] Mudanças de breaking são documentadas
- [ ] Commit messages são descritivas

## 🔐 Segurança

Se você descobrir uma vulnerabilidade de segurança, **não abra uma issue pública**. Em vez disso, envie para security@fluxo-inteligente.com com:

- Descrição detalhada da vulnerabilidade
- Passos para reproduzi-la
- Possível impacto
- Sugestões de fix (se houver)

## 📚 Recursos

- [README.md](../README.md) - Visão geral do projeto
- [QUICKSTART.md](../QUICKSTART.md) - Guia de início rápido
- [Documentação Técnica](../docs/) - Documentação detalhada
- [GitHub Issues](https://github.com/seu-org/fluxo-inteligente/issues) - Encontrar issues para trabalhar
- [Discussions](https://github.com/seu-org/fluxo-inteligente/discussions) - Discutir features

## 🎓 Aprendizado

Se você é novo no projeto e quer começar:

1. Leia [README.md](../README.md)
2. Siga [QUICKSTART.md](../QUICKSTART.md)
3. Procure por issues com label `good-first-issue`
4. Leia a documentação técnica relevante em `/docs`
5. Pergunte em Discussions se tiver dúvidas

## 🎉 Pronto para começar?

1. Escolha uma issue
2. Comentar que você vai trabalhar nela
3. Criar sua branch
4. Fazer seu trabalho
5. Submeter PR
6. Esperar review

**Obrigado por contribuir! 🙌**

---

**Última atualização:** 15 de janeiro de 2026
