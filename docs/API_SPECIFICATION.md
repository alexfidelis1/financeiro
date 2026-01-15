# Especificação de APIs - Fluxo Inteligente

## 📡 Overview

Todas as APIs seguem padrões RESTful com suporte a JSON. Autenticação via JWT Bearer token.

**Base URL:** `https://api.fluxo-inteligente.com/v1`

**Timeout:** 30 segundos  
**Rate Limit:** 100 requests/min por usuário

## 🔐 Autenticação

### Header
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

### Exemplo
```bash
curl -H "Authorization: Bearer eyJhbGc..." \
     https://api.fluxo-inteligente.com/v1/transactions
```

## 📋 Endpoints por Serviço

---

## 1️⃣ Auth Service (Porta 3001)

### POST /auth/register
Criar nova conta

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "full_name": "João Silva",
  "accept_terms": true
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "full_name": "João Silva",
  "created_at": "2025-01-15T10:30:00Z",
  "two_factor_enabled": false
}
```

---

### POST /auth/login
Login com email/senha

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "expires_in": 3600,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "two_factor_enabled": true
  }
}
```

---

### POST /auth/2fa/verify
Verificar código 2FA

**Request:**
```json
{
  "code": "123456",
  "user_id": "uuid"
}
```

**Response (200):**
```json
{
  "verified": true,
  "access_token": "eyJhbGc..."
}
```

---

### GET /auth/openfinance/redirect
Iniciar fluxo Open Finance

**Query Params:**
```
?bank_code=001&return_url=https://app.example.com/callback
```

**Response (302):**
```
Redirect para: https://openfinance-provider.com/authorize?...
```

---

### GET /auth/openfinance/callback
Callback do Open Finance

**Query Params:**
```
?code=auth_code&state=random_state
```

**Response (302):**
```
Redirect para: app://account-linked?account_id=uuid
```

---

## 2️⃣ Banking Service (Porta 3002)

### GET /banking/accounts
Listar contas vinculadas

**Response (200):**
```json
{
  "accounts": [
    {
      "id": "account-uuid",
      "account_number": "12345-6",
      "bank_code": "001",
      "institution_name": "Banco do Brasil",
      "account_type": "checking",
      "balance": 5000.00,
      "currency": "BRL",
      "is_active": true,
      "is_default": true,
      "last_sync_at": "2025-01-15T10:30:00Z"
    }
  ],
  "total": 2
}
```

---

### GET /banking/accounts/:id
Detalhes de conta específica

**Response (200):**
```json
{
  "id": "account-uuid",
  "account_number": "12345-6",
  "bank_code": "001",
  "institution_name": "Banco do Brasil",
  "holder_name": "João Silva",
  "balance": 5000.00,
  "currency": "BRL",
  "account_type": "checking",
  "is_active": true,
  "last_sync_at": "2025-01-15T10:30:00Z",
  "transactions_count": 1250,
  "transactions_this_month": 42
}
```

---

### GET /banking/transactions
Listar transações

**Query Params:**
```
?account_id=uuid&start_date=2025-01-01&end_date=2025-01-31&limit=50&offset=0
```

**Response (200):**
```json
{
  "transactions": [
    {
      "id": "trans-uuid",
      "account_id": "account-uuid",
      "description": "SUPERMERCADO EXTRA",
      "amount": -150.50,
      "currency": "BRL",
      "transaction_type": "expense",
      "transaction_date": "2025-01-15",
      "category_id": "cat-uuid",
      "category_name": "Groceries",
      "merchant_name": "Extra Supermercados",
      "is_reconciled": false,
      "created_at": "2025-01-15T10:30:00Z"
    }
  ],
  "total": 145,
  "limit": 50,
  "offset": 0
}
```

---

### POST /banking/sync
Sincronizar transações

**Request (optional):**
```json
{
  "account_id": "account-uuid",
  "force_full_sync": false
}
```

**Response (202):**
```json
{
  "sync_id": "sync-uuid",
  "status": "processing",
  "account_id": "account-uuid",
  "estimated_time_seconds": 30
}
```

---

### GET /banking/sync/status/:sync_id
Status da sincronização

**Response (200):**
```json
{
  "sync_id": "sync-uuid",
  "status": "completed",
  "account_id": "account-uuid",
  "transactions_added": 42,
  "transactions_updated": 5,
  "errors": [],
  "started_at": "2025-01-15T10:30:00Z",
  "completed_at": "2025-01-15T10:31:15Z"
}
```

---

## 3️⃣ Transaction Service (Porta 3003)

### GET /transactions
Listar transações do usuário

**Query Params:**
```
?start_date=2025-01-01&end_date=2025-01-31&category_id=uuid&limit=50&offset=0&sort=-transaction_date
```

**Response (200):**
```json
{
  "transactions": [
    {
      "id": "trans-uuid",
      "account_id": "account-uuid",
      "description": "STARBUCKS COFFEE",
      "amount": -25.00,
      "transaction_type": "expense",
      "transaction_date": "2025-01-15",
      "category_id": "cat-uuid",
      "category_name": "Food & Drink",
      "category_confidence": 0.98,
      "merchant_name": "Starbucks",
      "tags": ["coffee", "daily"],
      "is_reconciled": false
    }
  ],
  "pagination": {
    "total": 145,
    "limit": 50,
    "offset": 0,
    "pages": 3
  }
}
```

---

### POST /transactions
Criar transação manualmente

**Request:**
```json
{
  "account_id": "account-uuid",
  "description": "Almoço no restaurante",
  "amount": -85.00,
  "transaction_type": "expense",
  "transaction_date": "2025-01-15",
  "category_id": "cat-uuid",
  "merchant_name": "Restaurante XYZ",
  "notes": "Almoço com cliente"
}
```

**Response (201):**
```json
{
  "id": "trans-uuid",
  "account_id": "account-uuid",
  "description": "Almoço no restaurante",
  "amount": -85.00,
  "transaction_date": "2025-01-15",
  "category_id": "cat-uuid",
  "created_at": "2025-01-15T10:30:00Z"
}
```

---

### PUT /transactions/:id
Atualizar transação

**Request:**
```json
{
  "category_id": "cat-uuid-new",
  "notes": "Atualizado",
  "tags": ["importante", "reconciliado"]
}
```

**Response (200):**
```json
{
  "id": "trans-uuid",
  "category_id": "cat-uuid-new",
  "category_name": "Food & Drink",
  "notes": "Atualizado",
  "tags": ["importante", "reconciliado"],
  "updated_at": "2025-01-15T11:00:00Z"
}
```

---

### DELETE /transactions/:id
Deletar transação

**Response (204):** No content

---

### GET /transactions/search
Busca semântica de transações

**Query Params:**
```
?q=uber&limit=20&fuzzy=true
```

**Response (200):**
```json
{
  "results": [
    {
      "id": "trans-uuid",
      "description": "UBER *UBER SP",
      "amount": -45.50,
      "transaction_date": "2025-01-15",
      "similarity_score": 0.98
    }
  ],
  "total": 3
}
```

---

### POST /transactions/bulk-update
Atualizar múltiplas transações

**Request:**
```json
{
  "transaction_ids": ["uuid1", "uuid2", "uuid3"],
  "updates": {
    "category_id": "cat-uuid",
    "tags": ["bulk-updated"]
  }
}
```

**Response (200):**
```json
{
  "updated": 3,
  "failed": 0,
  "results": [
    {
      "id": "uuid1",
      "status": "success"
    }
  ]
}
```

---

## 4️⃣ Categorization Service (Porta 3004)

### POST /categorization/predict
Predizer categoria de transação

**Request:**
```json
{
  "description": "AMAZON PRIME MONTHLY",
  "amount": 14.90,
  "merchant_name": "Amazon",
  "merchant_category_code": "5411"
}
```

**Response (200):**
```json
{
  "predicted_category": "Entertainment",
  "predicted_category_id": "cat-uuid",
  "confidence_score": 0.987,
  "alternatives": [
    {
      "category": "Shopping",
      "category_id": "cat-uuid-2",
      "score": 0.008
    }
  ],
  "reasoning": "Matched Amazon Prime pattern"
}
```

---

### POST /categorization/batch
Categorizar múltiplas transações

**Request:**
```json
{
  "transactions": [
    {
      "id": "trans-uuid-1",
      "description": "SPOTIFY MONTHLY",
      "amount": -19.90
    },
    {
      "id": "trans-uuid-2",
      "description": "NIKE STORE",
      "amount": -250.00
    }
  ]
}
```

**Response (200):**
```json
{
  "categorized": [
    {
      "transaction_id": "trans-uuid-1",
      "predicted_category": "Entertainment",
      "confidence_score": 0.992
    },
    {
      "transaction_id": "trans-uuid-2",
      "predicted_category": "Clothing",
      "confidence_score": 0.885
    }
  ]
}
```

---

### POST /categorization/feedback
Enviar feedback de categorização

**Request:**
```json
{
  "transaction_id": "trans-uuid",
  "correct_category_id": "cat-uuid",
  "feedback": "The AI was wrong, this is a subscription"
}
```

**Response (200):**
```json
{
  "feedback_id": "feedback-uuid",
  "transaction_id": "trans-uuid",
  "status": "recorded",
  "impact": "This feedback will improve our model"
}
```

---

### POST /categorization/retrain
Retreinar modelo com feedback recente

**Request (Admin only):**
```json
{
  "feedback_threshold": 5,
  "min_model_improvement": 0.01
}
```

**Response (202):**
```json
{
  "training_id": "train-uuid",
  "status": "in_progress",
  "feedback_used": 127,
  "estimated_completion": "2025-01-15T14:30:00Z"
}
```

---

## 5️⃣ Prediction Service (Porta 3005)

### GET /prediction/monthly-forecast
Previsão de saldo do mês

**Query Params:**
```
?year=2025&month=1
```

**Response (200):**
```json
{
  "forecast_period": "2025-01-01 to 2025-01-31",
  "current_balance": 5000.00,
  "predicted_balance": 7500.00,
  "confidence_interval": {
    "lower": 7000.00,
    "upper": 8000.00,
    "confidence_level": 0.85
  },
  "breakdown": {
    "opening_balance": 5000.00,
    "predicted_income": 10000.00,
    "predicted_expenses": -4000.00,
    "fixed_costs": -1000.00,
    "installments": -500.00,
    "subscriptions": -250.00,
    "closing_balance": 7500.00
  },
  "alerts": [
    {
      "type": "positive_balance",
      "message": "Você deve terminar o mês com saldo positivo"
    }
  ],
  "model_version": "v2.1",
  "accuracy": 0.94
}
```

---

### GET /prediction/cashflow/:period
Análise de fluxo de caixa

**Params:**
```
period: daily, weekly, monthly, quarterly, yearly
start_date: 2025-01-01
end_date: 2025-01-31
```

**Response (200):**
```json
{
  "period": "monthly",
  "data": [
    {
      "date": "2025-01-01",
      "balance": 5000.00,
      "income": 0.00,
      "expenses": 0.00,
      "net_change": 0.00
    },
    {
      "date": "2025-01-15",
      "balance": 7500.00,
      "income": 10000.00,
      "expenses": -2500.00,
      "net_change": 7500.00
    }
  ]
}
```

---

### GET /prediction/anomalies
Detectar anomalias nas transações

**Query Params:**
```
?sensitivity=0.8&limit=10
```

**Response (200):**
```json
{
  "anomalies": [
    {
      "transaction_id": "trans-uuid",
      "anomaly_score": 0.89,
      "type": "high_amount",
      "description": "PURCHASE ONLINE - HIGH VALUE",
      "amount": 5000.00,
      "alert": {
        "type": "verify",
        "message": "Esta transação é 10x maior que seu gasto médio",
        "actions": ["verify", "fraud_report"]
      }
    }
  ],
  "total_anomalies": 1
}
```

---

### POST /prediction/budget-alert
Configurar alerta de orçamento

**Request:**
```json
{
  "category_id": "cat-uuid",
  "limit_amount": 1000.00,
  "alert_threshold": 0.80,
  "period": "monthly"
}
```

**Response (201):**
```json
{
  "budget_id": "budget-uuid",
  "category_id": "cat-uuid",
  "limit_amount": 1000.00,
  "current_spending": 450.00,
  "percentage_used": 45,
  "status": "ok"
}
```

---

### GET /prediction/trends/:category
Tendências de gasto por categoria

**Query Params:**
```
?months=6&compare_year=true
```

**Response (200):**
```json
{
  "category": "Food & Drink",
  "current_period": "2025-01-01 to 2025-01-15",
  "trend": {
    "current_month_avg": 450.00,
    "previous_month_avg": 420.00,
    "trend_direction": "up",
    "trend_percentage": 7.14,
    "comparison": "7.14% higher than last month"
  },
  "monthly_history": [
    {
      "month": "2024-07",
      "amount": 380.00
    },
    {
      "month": "2024-08",
      "amount": 420.00
    },
    {
      "month": "2024-09",
      "amount": 450.00
    }
  ],
  "forecast_next_month": 490.00
}
```

---

## 6️⃣ Subscription Service (Porta 3006)

### GET /subscriptions
Listar assinaturas

**Query Params:**
```
?status=active&sort=-next_billing_date
```

**Response (200):**
```json
{
  "subscriptions": [
    {
      "id": "sub-uuid",
      "name": "Netflix Premium",
      "merchant_name": "Netflix",
      "category_id": "cat-uuid",
      "amount": 49.90,
      "frequency": "monthly",
      "next_billing_date": "2025-02-15",
      "status": "active",
      "usage_frequency": "frequent",
      "estimated_monthly_cost": 49.90,
      "alert_before_billing": 7
    }
  ],
  "total_active": 8,
  "total_monthly_cost": 245.50
}
```

---

### POST /subscriptions/detect
Detectar assinaturas automaticamente

**Request:**
```json
{
  "months_to_analyze": 6,
  "min_confidence": 0.8
}
```

**Response (202):**
```json
{
  "detection_id": "detect-uuid",
  "status": "processing",
  "estimated_detections": 12,
  "estimated_time_seconds": 60
}
```

---

### GET /subscriptions/recommendations
Recomendações de cancelamento

**Response (200):**
```json
{
  "recommendations": [
    {
      "subscription_id": "sub-uuid",
      "name": "Gym Premium",
      "monthly_cost": 99.90,
      "usage_frequency": "never",
      "last_used": "2024-06-15",
      "months_inactive": 6,
      "potential_savings": 99.90,
      "confidence": 0.95,
      "reason": "You haven't used this service in 6 months"
    }
  ],
  "total_potential_savings": 299.70
}
```

---

### DELETE /subscriptions/:id
Cancelar assinatura

**Request:**
```json
{
  "reason": "Not using anymore",
  "request_refund": false
}
```

**Response (200):**
```json
{
  "id": "sub-uuid",
  "status": "cancelled",
  "cancelled_at": "2025-01-15T10:30:00Z"
}
```

---

## 7️⃣ Chat Service (Porta 3007)

### POST /chat/message
Enviar mensagem para chat financeiro

**Request:**
```json
{
  "message": "Quanto eu gastei com Uber nos últimos 3 meses comparado ao mesmo período do ano passado?"
}
```

**Response (200):**
```json
{
  "message_id": "msg-uuid",
  "response": "Você gastou R$ 450 com Uber nos últimos 3 meses (Nov-Jan 2024/25), comparado aos R$ 380 do mesmo período do ano passado (Nov-Jan 2023/24). Isso representa um aumento de 18.4%.",
  "context_used": {
    "transactions_analyzed": 42,
    "date_range": "2024-11-01 to 2025-01-15",
    "comparison_range": "2023-11-01 to 2024-01-15",
    "categories": ["transportation"]
  },
  "confidence": 0.92,
  "sources": [
    {
      "type": "transaction_analysis",
      "count": 42
    }
  ]
}
```

---

### GET /chat/history
Histórico de conversa

**Query Params:**
```
?limit=50&offset=0&session_id=uuid
```

**Response (200):**
```json
{
  "messages": [
    {
      "id": "msg-uuid",
      "role": "user",
      "content": "How much did I spend on groceries?",
      "created_at": "2025-01-15T10:30:00Z"
    },
    {
      "id": "msg-uuid-2",
      "role": "assistant",
      "content": "You spent R$ 1,245.50 on groceries in January so far.",
      "created_at": "2025-01-15T10:30:15Z",
      "confidence": 0.95
    }
  ],
  "total": 156
}
```

---

### POST /chat/context
Atualizar contexto da conversa

**Request:**
```json
{
  "focus_period": "last_3_months",
  "include_categories": ["food", "transport"],
  "comparison_enabled": true
}
```

**Response (200):**
```json
{
  "context_id": "context-uuid",
  "status": "updated",
  "context_summary": "Analyzing Food & Transport for last 3 months with year-over-year comparison"
}
```

---

## 8️⃣ Notification Service (Porta 3008)

### POST /notifications/preferences
Configurar preferências de notificação

**Request:**
```json
{
  "email_digests": true,
  "push_notifications": true,
  "sms_alerts": false,
  "email_frequency": "weekly",
  "notification_types": {
    "budget_alert": true,
    "subscription_alert": true,
    "anomaly_detected": true,
    "forecast_update": false
  }
}
```

**Response (200):**
```json
{
  "preferences_id": "pref-uuid",
  "status": "updated",
  "updated_at": "2025-01-15T10:30:00Z"
}
```

---

### GET /notifications
Listar notificações do usuário

**Query Params:**
```
?limit=20&unread_only=false&sort=-created_at
```

**Response (200):**
```json
{
  "notifications": [
    {
      "id": "notif-uuid",
      "type": "budget_alert",
      "title": "Alerta de Orçamento",
      "message": "Você já gastou 85% do seu orçamento de Alimentação",
      "read": false,
      "action_url": "/analytics/food",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ],
  "unread_count": 3,
  "total": 45
}
```

---

## ⚠️ Error Responses

### Padrão de Erro
```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The request was invalid",
    "details": [
      {
        "field": "email",
        "issue": "Invalid email format"
      }
    ]
  },
  "timestamp": "2025-01-15T10:30:00Z",
  "request_id": "req-uuid"
}
```

### Códigos Comuns
| Código | HTTP | Descrição |
|--------|------|-----------|
| INVALID_REQUEST | 400 | Requisição inválida |
| UNAUTHORIZED | 401 | Não autenticado |
| FORBIDDEN | 403 | Sem permissão |
| NOT_FOUND | 404 | Recurso não encontrado |
| CONFLICT | 409 | Conflito (ex: email duplicado) |
| RATE_LIMITED | 429 | Limite de requisições excedido |
| INTERNAL_ERROR | 500 | Erro interno do servidor |

---

## 📊 Paginação

Todas as respostas com listas usam este padrão:

```json
{
  "data": [...],
  "pagination": {
    "total": 1000,
    "limit": 50,
    "offset": 0,
    "pages": 20,
    "has_next": true,
    "has_prev": false
  }
}
```

---

## 🔄 Webhooks

Eventos importantes podem ser recebidos via webhooks:

```bash
POST your-endpoint/webhooks
```

**Tipos de eventos:**
- `transaction.created`
- `transaction.categorized`
- `budget.alert`
- `subscription.detected`
- `prediction.updated`
- `anomaly.detected`

---

**Versão:** 1.0.0  
**Data:** 15 de janeiro de 2026
