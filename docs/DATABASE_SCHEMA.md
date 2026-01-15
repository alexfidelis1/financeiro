# Schema do Banco de Dados - Fluxo Inteligente

## 📊 Diagrama Entidade-Relacionamento

```
┌─────────────────┐
│     users       │
├─────────────────┤
│ id (PK)         │
│ email (UQ)      │
│ password_hash   │
│ full_name       │
│ avatar_url      │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
    ┌────┴────┬──────────┬──────────┬──────────┬──────────┐
    │          │          │          │          │          │
┌───▼───┐  ┌──▼──┐  ┌─────▼──┐  ┌──▼──┐  ┌───▼───┐  ┌───▼────┐
│accounts│  │trans│  │categor │  │budg │  │subscr │  │settings│
└────────┘  │ acs │  │ies     │  │ets  │  │ptions │  └────────┘
            └─────┘  └────────┘  └─────┘  └───────┘

┌──────────────────────────────┐
│ transaction_categorization   │
│ (Histórico de mudanças)      │
└──────────────────────────────┘
```

## 🗄️ Tabelas Principais

### 1. **users**
Usuários do sistema

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    email_verified BOOLEAN DEFAULT FALSE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    phone VARCHAR(20),
    
    -- 2FA
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(32),
    
    -- Status
    status VARCHAR(50) DEFAULT 'active' -- active, suspended, deleted
    is_onboarded BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP,
    
    -- Auditoria
    created_by UUID,
    updated_by UUID,
    
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_created_at ON users(created_at DESC);
```

### 2. **accounts**
Contas bancárias vinculadas (Open Finance)

```sql
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Identificadores
    account_number VARCHAR(50) NOT NULL,
    bank_code VARCHAR(10) NOT NULL,
    institution_name VARCHAR(255) NOT NULL,
    
    -- Tipo de conta
    account_type VARCHAR(50) NOT NULL, -- checking, savings, credit_card, investment
    
    -- Dados da conta
    holder_name VARCHAR(255) NOT NULL,
    balance DECIMAL(15, 2) NOT NULL DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'BRL',
    
    -- Open Finance
    openfinance_provider VARCHAR(100),
    openfinance_account_id VARCHAR(255),
    access_token BYTEA, -- Encrypted
    refresh_token BYTEA, -- Encrypted
    token_expires_at TIMESTAMP,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    is_default BOOLEAN DEFAULT FALSE,
    
    -- Metadata
    icon_url TEXT,
    color_hex VARCHAR(7),
    notes TEXT,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_sync_at TIMESTAMP,
    
    UNIQUE(user_id, account_number, bank_code)
);

CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE INDEX idx_accounts_is_active ON accounts(is_active);
CREATE INDEX idx_accounts_last_sync_at ON accounts(last_sync_at);
```

### 3. **transactions**
Transações bancárias

```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    
    -- Dados da transação
    description VARCHAR(500) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BRL',
    
    -- Tipo
    transaction_type VARCHAR(50) NOT NULL, -- income, expense, transfer, fee
    
    -- Datas
    transaction_date DATE NOT NULL,
    posting_date DATE NOT NULL,
    
    -- Categoria
    category_id UUID REFERENCES categories(id),
    category_confidence DECIMAL(3, 2), -- 0.00 to 1.00 (confiança da IA)
    
    -- Detalhes
    merchant_name VARCHAR(255),
    merchant_category_code VARCHAR(10),
    card_last_four VARCHAR(4),
    
    -- Status
    is_reconciled BOOLEAN DEFAULT FALSE,
    is_duplicate BOOLEAN DEFAULT FALSE,
    duplicate_of_id UUID,
    
    -- Parcelamento
    installment_number INTEGER,
    total_installments INTEGER,
    original_transaction_id UUID,
    
    -- Metadata
    tags TEXT[], -- Array de tags
    notes TEXT,
    attachment_urls TEXT[],
    
    -- Sync
    external_id VARCHAR(255), -- ID do provider Open Finance
    sync_provider VARCHAR(100),
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT valid_amount CHECK (amount != 0)
);

CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_account_id ON transactions(account_id);
CREATE INDEX idx_transactions_transaction_date ON transactions(transaction_date DESC);
CREATE INDEX idx_transactions_category_id ON transactions(category_id);
CREATE INDEX idx_transactions_merchant_name ON transactions(merchant_name);
CREATE INDEX idx_transactions_is_duplicate ON transactions(is_duplicate);
CREATE UNIQUE INDEX idx_transactions_external_id ON transactions(account_id, external_id) WHERE external_id IS NOT NULL;
```

### 4. **categories**
Categorias de gastos

```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    -- Categoria padrão ou customizada
    is_default BOOLEAN DEFAULT TRUE,
    
    -- Dados
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    icon_name VARCHAR(50),
    color_hex VARCHAR(7),
    
    -- Hierarquia
    parent_category_id UUID REFERENCES categories(id),
    
    -- Regras de categorização automática
    keywords TEXT[],
    merchant_patterns TEXT[], -- REGEX patterns
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, name) WHERE is_active = TRUE
);

CREATE INDEX idx_categories_user_id ON categories(user_id);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent_id ON categories(parent_category_id);
```

### 5. **transaction_categorizations**
Histórico de mudanças de categorização

```sql
CREATE TABLE transaction_categorizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    
    -- Categorias
    from_category_id UUID REFERENCES categories(id),
    to_category_id UUID NOT NULL REFERENCES categories(id),
    
    -- Confiança
    confidence_score DECIMAL(3, 2),
    
    -- Motivo
    change_reason VARCHAR(100), -- manual, ai_feedback, rule_change, merge
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id)
);

CREATE INDEX idx_trans_categorizations_transaction_id ON transaction_categorizations(transaction_id);
```

### 6. **budgets**
Orçamentos por categoria

```sql
CREATE TABLE budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category_id UUID NOT NULL REFERENCES categories(id),
    
    -- Valores
    limit_amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BRL',
    
    -- Período
    period VARCHAR(20) NOT NULL, -- monthly, quarterly, yearly, custom
    start_date DATE NOT NULL,
    end_date DATE,
    
    -- Alertas
    alert_threshold DECIMAL(3, 2) DEFAULT 0.80, -- 80%
    send_notifications BOOLEAN DEFAULT TRUE,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_budgets_user_id ON budgets(user_id);
CREATE INDEX idx_budgets_category_id ON budgets(category_id);
```

### 7. **subscriptions**
Assinaturas recorrentes

```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Dados da assinatura
    name VARCHAR(255) NOT NULL,
    description TEXT,
    merchant_name VARCHAR(255) NOT NULL,
    category_id UUID REFERENCES categories(id),
    
    -- Valores e frequência
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BRL',
    frequency VARCHAR(50) NOT NULL, -- monthly, quarterly, yearly, biweekly
    billing_day_of_month INTEGER,
    
    -- Período
    start_date DATE NOT NULL,
    next_billing_date DATE NOT NULL,
    end_date DATE,
    
    -- Status
    status VARCHAR(50) DEFAULT 'active', -- active, cancelled, paused
    cancellation_reason TEXT,
    cancelled_at TIMESTAMP,
    
    -- Utilização
    usage_frequency VARCHAR(50), -- daily, weekly, never, rare, moderate, frequent
    estimated_monthly_cost DECIMAL(15, 2),
    
    -- Detecção automática
    is_auto_detected BOOLEAN DEFAULT FALSE,
    confidence_score DECIMAL(3, 2),
    
    -- Notificações
    alert_before_billing INTEGER, -- dias
    send_notifications BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_next_billing_date ON subscriptions(next_billing_date);
```

### 8. **budget_alerts**
Alertas de orçamento

```sql
CREATE TABLE budget_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_id UUID NOT NULL REFERENCES budgets(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Alert details
    alert_type VARCHAR(50) NOT NULL, -- threshold_reached, limit_exceeded, trend_warning
    current_spending DECIMAL(15, 2) NOT NULL,
    percentage_used DECIMAL(5, 2) NOT NULL,
    
    -- Status
    is_read BOOLEAN DEFAULT FALSE,
    is_dismissed BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP,
    dismissed_at TIMESTAMP
);

CREATE INDEX idx_budget_alerts_user_id ON budget_alerts(user_id);
CREATE INDEX idx_budget_alerts_is_read ON budget_alerts(is_read);
```

### 9. **predictions**
Previsões de fluxo de caixa

```sql
CREATE TABLE predictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Tipos
    prediction_type VARCHAR(50) NOT NULL, -- monthly_balance, category_spending, anomaly
    
    -- Período
    prediction_date DATE NOT NULL,
    prediction_period_start DATE NOT NULL,
    prediction_period_end DATE NOT NULL,
    
    -- Dados
    predicted_value DECIMAL(15, 2) NOT NULL,
    lower_bound DECIMAL(15, 2),
    upper_bound DECIMAL(15, 2),
    confidence_score DECIMAL(3, 2),
    
    -- Modelo
    model_version VARCHAR(20),
    model_accuracy DECIMAL(3, 2),
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actual_value DECIMAL(15, 2),
    verified_at TIMESTAMP
);

CREATE INDEX idx_predictions_user_id ON predictions(user_id);
CREATE INDEX idx_predictions_prediction_date ON predictions(prediction_date DESC);
```

### 10. **chat_messages**
Histórico de conversa do chat financeiro

```sql
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Mensagem
    role VARCHAR(20) NOT NULL, -- user, assistant
    content TEXT NOT NULL,
    
    -- Contexto
    session_id UUID,
    parent_message_id UUID,
    
    -- Análise
    intent VARCHAR(100), -- query, suggestion, alert, analysis
    entities JSONB, -- Extração de entidades
    
    -- Resposta (apenas para assistant)
    source_transactions TEXT[], -- IDs de transações usadas
    confidence_score DECIMAL(3, 2),
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX idx_chat_messages_session_id ON chat_messages(session_id);
CREATE INDEX idx_chat_messages_created_at ON chat_messages(created_at DESC);
```

### 11. **user_preferences**
Preferências do usuário

```sql
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    
    -- UI
    theme VARCHAR(20) DEFAULT 'light', -- light, dark, auto
    language VARCHAR(10) DEFAULT 'pt-BR',
    timezone VARCHAR(50) DEFAULT 'America/Sao_Paulo',
    
    -- Notificações
    notifications_enabled BOOLEAN DEFAULT TRUE,
    email_digests BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    
    -- Privacidade
    data_sharing_consent BOOLEAN DEFAULT FALSE,
    analytics_enabled BOOLEAN DEFAULT TRUE,
    
    -- Funcionalidades
    ai_categorization_enabled BOOLEAN DEFAULT TRUE,
    budget_alerts_enabled BOOLEAN DEFAULT TRUE,
    subscription_alerts_enabled BOOLEAN DEFAULT TRUE,
    
    -- Frequências
    digest_frequency VARCHAR(20) DEFAULT 'weekly', -- daily, weekly, monthly
    
    -- Metadata
    settings_version INTEGER DEFAULT 1,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_preferences_user_id ON user_preferences(user_id);
```

### 12. **audit_logs**
Auditoria de operações

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    
    -- Ação
    action VARCHAR(100) NOT NULL, -- create, update, delete, login, export
    resource_type VARCHAR(100) NOT NULL, -- user, transaction, account
    resource_id VARCHAR(255),
    
    -- Mudanças
    old_values JSONB,
    new_values JSONB,
    
    -- Contexto
    ip_address INET,
    user_agent TEXT,
    
    -- Timestamp
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_resource_type ON audit_logs(resource_type);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
```

## 🔑 Views Úteis

```sql
-- View: Gastos do mês atual por categoria
CREATE VIEW v_current_month_spending AS
SELECT 
    u.id as user_id,
    c.id as category_id,
    c.name as category_name,
    SUM(t.amount) as total_amount,
    COUNT(t.id) as transaction_count,
    DATE_TRUNC('month', CURRENT_DATE) as month
FROM users u
LEFT JOIN transactions t ON u.id = t.user_id 
    AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
LEFT JOIN categories c ON t.category_id = c.id
GROUP BY u.id, c.id, c.name;

-- View: Status de orçamentos
CREATE VIEW v_budget_status AS
SELECT 
    b.id,
    b.user_id,
    b.category_id,
    c.name as category_name,
    b.limit_amount,
    COALESCE(SUM(t.amount), 0) as spent_amount,
    ROUND(100.0 * COALESCE(SUM(t.amount), 0) / b.limit_amount, 2) as percentage_used,
    CASE 
        WHEN COALESCE(SUM(t.amount), 0) >= b.limit_amount THEN 'exceeded'
        WHEN COALESCE(SUM(t.amount), 0) >= b.limit_amount * b.alert_threshold THEN 'warning'
        ELSE 'ok'
    END as status
FROM budgets b
LEFT JOIN categories c ON b.category_id = c.id
LEFT JOIN transactions t ON b.user_id = t.user_id 
    AND t.category_id = b.category_id
    AND t.transaction_date >= b.start_date
    AND (b.end_date IS NULL OR t.transaction_date <= b.end_date)
GROUP BY b.id, b.user_id, b.category_id, c.name, b.limit_amount, b.alert_threshold;

-- View: Assinaturas ativas com próximo pagamento
CREATE VIEW v_active_subscriptions AS
SELECT 
    s.id,
    s.user_id,
    s.name,
    s.merchant_name,
    s.amount,
    s.frequency,
    s.next_billing_date,
    s.estimated_monthly_cost,
    CASE 
        WHEN s.next_billing_date <= CURRENT_DATE + INTERVAL '7 days' THEN 'upcoming'
        ELSE 'active'
    END as status
FROM subscriptions s
WHERE s.status = 'active'
ORDER BY s.next_billing_date ASC;
```

## 📈 Índices de Performance

```sql
-- Índices de busca semântica (para Milvus)
CREATE TABLE transaction_embeddings (
    id UUID PRIMARY KEY,
    transaction_id UUID NOT NULL UNIQUE REFERENCES transactions(id),
    user_id UUID NOT NULL REFERENCES users(id),
    embedding VECTOR(384), -- OpenAI Embedding (1536d) ou similar
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transaction_embeddings_user_id ON transaction_embeddings(user_id);
```

## 🔐 Políticas de RLS (Row Level Security)

```sql
-- Habilitar RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;

-- Políticas
CREATE POLICY user_own_transactions ON transactions
    USING (user_id = auth.uid());

CREATE POLICY user_own_accounts ON accounts
    USING (user_id = auth.uid());

CREATE POLICY user_own_budgets ON budgets
    USING (user_id = auth.uid());
```

## 🚀 Scripts de Inicialização

Ver `backend/scripts/init-db.sql` para:
- Criação de categorias padrão
- Inserção de dados de exemplo
- Configuração inicial de orçamentos

---

**Versão:** 1.0.0  
**Data:** 15 de janeiro de 2026
