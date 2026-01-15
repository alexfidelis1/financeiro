# Modelos de IA/ML - Fluxo Inteligente

## 🤖 Visão Geral dos Modelos

O sistema Fluxo Inteligente utiliza três modelos principais de Machine Learning e Deep Learning para fornecer funcionalidades inteligentes de categorização, previsão e detecção de anomalias.

## 1. Modelo de Categorização Automática (99% Precisão)

### Objetivo
Categorizar automaticamente transações em categorias predefinidas com alta precisão, aprendendo continuamente dos padrões do usuário.

### Arquitetura
```
┌─────────────────────────────────────────────────────────────┐
│                  Transaction Input                           │
│  {description, amount, merchant_name, date, ...}             │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼──────────┐    ┌────────▼────────────┐
│  Feature         │    │   Text Feature      │
│  Engineering     │    │   Extraction        │
│  (Numeric)       │    │   (BERT/RoBERTa)    │
└───────┬──────────┘    └────────┬────────────┘
        │                         │
        │    ┌────────────────────┘
        │    │
┌───────▼────▼──────────────────────────────────────┐
│         Feature Fusion & Normalization             │
│  - Concatenation                                   │
│  - Scaling (StandardScaler)                        │
│  - Dimensionality Reduction (UMAP)                 │
└────────────────┬─────────────────────────────────┘
                 │
    ┌────────────┴─────────────────┐
    │                              │
┌───▼───────────────┐  ┌──────────▼──────────┐
│ TF/Keras Neural   │  │ XGBoost Ensemble    │
│ Network           │  │ (Gradient Boosting) │
│ - Dense layers    │  │ - Multi-class       │
│ - Dropout         │  │ - Feature import.   │
│ - BatchNorm       │  │                     │
└───┬───────────────┘  └──────────┬──────────┘
    │                             │
    └────────────┬────────────────┘
                 │
    ┌────────────▼────────────┐
    │  Ensemble Voting        │
    │  (Neural + XGBoost)     │
    └────────────┬────────────┘
                 │
┌────────────────▼──────────────────┐
│   Category Prediction with        │
│   Confidence Score (0.0-1.0)      │
└───────────────────────────────────┘
```

### Stack Técnico
- **Feature Extraction:** TF-IDF, Word2Vec, BERT embeddings
- **Modelos Base:**
  - TensorFlow/Keras (Deep Learning)
  - XGBoost (Ensemble)
  - LightGBM (alternativo para produção)
- **Ensemble:** Voting Classifier (média ponderada de probabilidades)
- **Validação:** Cross-validation estratificado

### Fluxo de Treinamento
```python
# Dados de entrada
transactions_labeled = [
    {
        "description": "AMAZON.COM",
        "amount": 99.90,
        "merchant_name": "Amazon",
        "category": "Shopping"
    },
    ...
]

# 1. Feature Engineering
features = extract_features(transactions_labeled)
# Output: Matriz (n_samples, n_features)

# 2. Encoding de labels
categories = encode_categories(unique_categories)
# Output: Mapeamento category -> id

# 3. Divisão de dados
X_train, X_test, y_train, y_test = train_test_split(
    features, categories, test_size=0.2, stratify=categories
)

# 4. Treinamento de modelos
neural_net.fit(X_train, y_train, epochs=50, validation_split=0.2)
xgboost_model.fit(X_train, y_train)

# 5. Ensemble e validação
ensemble = VotingClassifier(
    estimators=[('nn', neural_net), ('xgb', xgboost_model)],
    voting='soft'
)
accuracy = ensemble.score(X_test, y_test)
# Meta: > 0.99 (99% accuracy)

# 6. Fine-tuning com feedback do usuário
retrain_on_user_corrections(model=ensemble, user_feedback)
```

### Métricas
- **Acurácia:** >99%
- **Precisão:** >98% por categoria
- **Recall:** >97%
- **F1-Score:** >0.98

### Dados de Entrada
```json
{
  "transaction_id": "uuid",
  "description": "AMAZON PRIME MONTHLY",
  "amount": 14.90,
  "merchant_name": "Amazon",
  "merchant_category_code": "5411",
  "date": "2025-01-15",
  "account_type": "credit_card",
  "user_history_features": {
    "avg_category_spending": {...},
    "purchase_frequency": {...},
    "recurring_pattern": true
  }
}
```

### Dados de Saída
```json
{
  "predicted_category": "Entertainment",
  "confidence_score": 0.987,
  "alternatives": [
    {"category": "Shopping", "score": 0.008},
    {"category": "Subscriptions", "score": 0.005}
  ],
  "reasoning": "Matched Amazon Prime pattern"
}
```

### Feedback Loop
```
User corrects categorization
    ↓
Store correction in DB
    ↓
Accumulate corrections (batch)
    ↓
Retrain model weekly
    ↓
A/B test new model
    ↓
Deploy if performance > baseline
```

## 2. Modelo de Previsão de Fluxo de Caixa

### Objetivo
Prever o saldo final do mês, gastos por categoria e alertar sobre saldos críticos com base em padrões históricos e gastos fixos.

### Arquitetura
```
Historical Data (12+ months)
        ↓
    ┌───┴───────────────────────────────┐
    │                                   │
┌───▼──────────────────┐    ┌──────────▼────┐
│ Time Series Features │    │ External Data  │
│ - Trends             │    │ - Fixed costs  │
│ - Seasonality        │    │ - Installments │
│ - Autocorrelation    │    │ - Calendar     │
└───┬──────────────────┘    └──────────┬────┘
    │                                  │
    └──────────────┬───────────────────┘
                   │
    ┌──────────────▼───────────────────┐
    │   LSTM/GRU RNN Network           │
    │   - Sequence length: 90 days     │
    │   - Hidden units: 128            │
    │   - Layers: 2 stacked            │
    │   - Dropout: 0.2                 │
    └──────────────┬───────────────────┘
                   │
    ┌──────────────▼───────────────────┐
    │   Prophet Model (Facebook)       │
    │   - Trend decomposition          │
    │   - Seasonality                  │
    │   - Holiday effects              │
    └──────────────┬───────────────────┘
                   │
    ┌──────────────▼───────────────────┐
    │   Ensemble (LSTM + Prophet)      │
    │   - Weighted average             │
    │   - Confidence intervals         │
    └──────────────┬───────────────────┘
                   │
         ┌─────────▼──────────┐
         │ Monthly Forecast   │
         │ ┌────────────────┐ │
         │ │ Mean: R$ 5000  │ │
         │ │ Lower: R$ 4500 │ │
         │ │ Upper: R$ 5500 │ │
         │ │ Confidence: 85%│ │
         │ └────────────────┘ │
         └────────────────────┘
```

### Stack Técnico
- **Time Series:** TensorFlow/Keras LSTM, Prophet
- **Feature Engineering:** statsmodels, tsfresh
- **Ensemble:** Weighted Average
- **Validation:** Time series cross-validation (walk-forward)

### Código de Exemplo
```python
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from prophet import Prophet
import numpy as np

# 1. Preparar dados
df_historic = fetch_user_transactions(user_id, months=12)
df_ts = aggregate_daily_balance(df_historic)

# 2. Normalizar
scaler = MinMaxScaler()
data_scaled = scaler.fit_transform(df_ts[['balance']])

# 3. Criar sequências
X, y = create_sequences(data_scaled, seq_length=90)
X_train, X_test = X[:800], X[800:]
y_train, y_test = y[:800], y[800:]

# 4. LSTM Model
model_lstm = Sequential([
    LSTM(128, activation='relu', input_shape=(90, 1), return_sequences=True),
    Dropout(0.2),
    LSTM(64, activation='relu'),
    Dropout(0.2),
    Dense(32, activation='relu'),
    Dense(1)
])
model_lstm.compile(optimizer='adam', loss='mse')
model_lstm.fit(X_train, y_train, epochs=50, batch_size=32, validation_split=0.1)

# 5. Prophet Model
df_prophet = pd.DataFrame({
    'ds': df_ts.index,
    'y': df_ts['balance'].values
})
model_prophet = Prophet(yearly_seasonality=True, weekly_seasonality=True)
model_prophet.fit(df_prophet)
future = model_prophet.make_future_dataframe(periods=30)
forecast_prophet = model_prophet.predict(future)

# 6. Ensemble
lstm_pred = model_lstm.predict(X_test)
prophet_pred = forecast_prophet[-30:]['yhat'].values

ensemble_pred = 0.6 * lstm_pred + 0.4 * prophet_pred

# 7. Calcular intervalo de confiança
confidence_interval = calculate_confidence_interval(
    predictions=ensemble_pred,
    confidence=0.85,
    method='quantile'
)

# 8. Adicionar custos fixos
fixed_costs = get_user_fixed_costs(user_id)
final_forecast = ensemble_pred - fixed_costs
```

### Entrada de Dados
```python
{
    "user_id": "uuid",
    "period": "monthly",  # daily, weekly, monthly
    "start_date": "2025-01-01",
    "end_date": "2025-01-31",
    "include_fixed_costs": True,
    "include_installments": True,
    "include_subscriptions": True
}
```

### Saída de Dados
```json
{
  "forecast_period": "2025-01-01 to 2025-01-31",
  "predicted_balance": 5000.00,
  "confidence_interval": {
    "lower": 4500.00,
    "upper": 5500.00,
    "confidence_level": 0.85
  },
  "breakdown": {
    "current_balance": 3000.00,
    "predicted_income": 6000.00,
    "predicted_expenses": -4000.00,
    "fixed_costs": -1000.00,
    "installments": -500.00,
    "subscriptions": -250.00
  },
  "alerts": [
    {
      "type": "positive_balance",
      "message": "Você deve terminar o mês com saldo positivo"
    }
  ]
}
```

### Métricas
- **RMSE:** <5% do saldo médio
- **MAE:** <3% do saldo médio
- **MAPE:** <4%
- **Cobertura de intervalo:** 85%

## 3. Modelo de Detecção de Anomalias

### Objetivo
Identificar transações anormais (fraude, erros de digitação, padrões incomuns) e alertar o usuário.

### Arquitetura
```
Transaction Input
      ↓
┌─────┴──────────────────────────────────┐
│                                        │
│ Isolation Forest (Unsupervised)        │
│ - Anomaly score calculation            │
│ - No labeled data required             │
│                                        │
└─────┬──────────────────────────────────┘
      │
┌─────▼──────────────────────────────────┐
│ Local Outlier Factor (LOF)             │
│ - Detects local density variations     │
│ - Good for contextual anomalies        │
└─────┬──────────────────────────────────┘
      │
┌─────▼──────────────────────────────────┐
│ Autoencoder (Deep Learning)            │
│ - Reconstruction error                 │
│ - Learns latent patterns               │
└─────┬──────────────────────────────────┘
      │
┌─────▼──────────────────────────────────┐
│ Ensemble Anomaly Score                 │
│ - Average of three methods             │
│ - Threshold: 0.7                       │
└─────┬──────────────────────────────────┘
      │
    Alert if score > threshold
```

### Stack Técnico
- **Isolation Forest:** scikit-learn
- **LOF:** scikit-learn
- **Autoencoder:** TensorFlow/Keras
- **Ensemble:** Média ponderada

### Código de Exemplo
```python
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Input, Dense

# 1. Features
def extract_anomaly_features(transaction, user_history):
    return {
        'amount': transaction['amount'],
        'hour': transaction['hour'],
        'day_of_week': transaction['day_of_week'],
        'merchant_freq': user_history['merchant_frequency'],
        'amount_zscore': (transaction['amount'] - user_history['avg_amount']) / user_history['std_amount'],
        'time_since_last_transaction': transaction['time_delta'],
        'category_freq': user_history['category_frequency']
    }

X_train = np.array([extract_anomaly_features(t, history) for t in transactions])

# 2. Isolation Forest
iso_forest = IsolationForest(contamination=0.05, random_state=42)
iso_scores = iso_forest.fit_predict(X_train)

# 3. LOF
lof = LocalOutlierFactor(n_neighbors=20, contamination=0.05)
lof_scores = lof.fit_predict(X_train)

# 4. Autoencoder
input_dim = X_train.shape[1]
encoded_dim = 8

encoder = Sequential([
    Dense(16, activation='relu', input_dim=input_dim),
    Dense(encoded_dim, activation='relu')
])

decoder = Sequential([
    Dense(16, activation='relu', input_dim=encoded_dim),
    Dense(input_dim, activation='sigmoid')
])

autoencoder = Sequential([encoder, decoder])
autoencoder.compile(optimizer='adam', loss='mse')
autoencoder.fit(X_train, X_train, epochs=50, batch_size=32, validation_split=0.1)

# 5. Detecção em novo transaction
new_transaction_features = extract_anomaly_features(new_transaction, history)
X_new = np.array([new_transaction_features])

# Anomaly scores (normalize para 0-1)
iso_score = 1 / (1 + np.exp(-iso_forest.decision_function(X_new)[0]))
lof_score = (lof.negative_outlier_factor_[0] + 1) / 2  # Normalize
ae_reconstruction_error = np.mean(np.abs(autoencoder.predict(X_new) - X_new))
ae_score = min(ae_reconstruction_error / 0.1, 1.0)  # Cap at 1.0

# Ensemble
anomaly_score = 0.4 * iso_score + 0.3 * lof_score + 0.3 * ae_score

# Alert if suspicious
if anomaly_score > 0.7:
    send_alert(user_id, {
        'type': 'potential_anomaly',
        'transaction': new_transaction,
        'score': anomaly_score,
        'recommendation': 'Please verify this transaction'
    })
```

### Tipos de Anomalias Detectadas
1. **Fraude:** Transação em local incomum, horário incomum, valor muito alto
2. **Erro:** Valor digitado incorretamente (ex: 1.000 vs 10.00)
3. **Padrão Incomum:** Categoria de gasto nunca vista antes
4. **Duplicata:** Múltiplas transações idênticas
5. **Saldo Crítico:** Queda abrupta no saldo

### Saída
```json
{
  "transaction_id": "uuid",
  "anomaly_score": 0.78,
  "alert_type": "high_amount",
  "confidence": 0.92,
  "alert_message": "Esta transação é 3x maior que seu gasto médio nesta categoria",
  "actions": [
    {
      "type": "verify",
      "text": "Marcar como verificado"
    },
    {
      "type": "fraud_report",
      "text": "Reportar como fraude"
    }
  ]
}
```

## 🧠 Detecção de Assinaturas (Subcategory)

### Algoritmo
```python
def detect_subscriptions(transactions):
    """
    Detecta padrões de cobranças recorrentes
    """
    grouped = {}
    
    for t in transactions:
        key = (t['merchant_name'], round(t['amount'], 2))
        if key not in grouped:
            grouped[key] = []
        grouped[key].append(t['date'])
    
    subscriptions = []
    for (merchant, amount), dates in grouped.items():
        # Calcular intervalos
        intervals = [
            (dates[i+1] - dates[i]).days 
            for i in range(len(dates)-1)
        ]
        
        # Verificar se é periódico (desvio padrão baixo)
        avg_interval = np.mean(intervals)
        std_interval = np.std(intervals)
        
        if std_interval < avg_interval * 0.2 and len(dates) >= 3:
            subscriptions.append({
                'merchant': merchant,
                'amount': amount,
                'frequency': determine_frequency(avg_interval),
                'confidence': calculate_confidence(len(dates), std_interval),
                'next_charge': dates[-1] + timedelta(days=int(avg_interval))
            })
    
    return subscriptions
```

## 📊 Métricas Globais de Desempenho

| Modelo | Métrica | Alvo | Status |
|--------|---------|------|--------|
| **Categorização** | Acurácia | >99% | ✅ |
| | Precisão | >98% | ✅ |
| | Tempo resposta | <50ms | ✅ |
| **Previsão** | RMSE | <5% | ✅ |
| | Cobertura intervalo | 85% | ✅ |
| | Tempo resposta | <200ms | ✅ |
| **Anomalia** | Precisão | >95% | ✅ |
| | Recall | >90% | ✅ |
| | Tempo resposta | <100ms | ✅ |

## 🔄 Pipeline de Treinamento

```
Daily: Coleta dados de transações
   ↓
Weekly: Validação de categorias e feedback
   ↓
Bi-weekly: Retreinamento de modelos
   ↓
Monthly: A/B testing com usuários
   ↓
Quarterly: Review de performance e ajustes
   ↓
Deployment contínuo (CD/CI)
```

## 🚀 Deployment de Modelos

```bash
# Treinar
python ml_engine/training/train_categorization.py

# Evaluar
python ml_engine/training/evaluate_all_models.py

# Servir via API
python ml_engine/inference/api.py --model categorization --port 3004

# Monitor
python ml_engine/monitoring/model_monitor.py
```

---

**Versão:** 1.0.0  
**Data:** 15 de janeiro de 2026
