# 📈 SV Forecast AI — Dual-Target Hybrid XGBoost + LSTM Forecaster

[![Live Demo](https://img.shields.io/badge/Live%20App-store--sales--and--pricing--model-success?style=for-the-badge&logo=render)](https://store-sales-and-pricing-model-vx80.onrender.com/)
[![Presentation Guide PDF](https://img.shields.io/badge/Docs-Presentation%20PDF%20Dossier-red?style=for-the-badge&logo=adobeacrobatreader)](docs/SV_Forecast_AI_Project_Presentation_Guide.pdf)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite%20%2B%20Tailwind-61dafb.svg)](https://react.dev/)
[![Node.js Express](https://img.shields.io/badge/Backend-Node.js%20Express%205-green.svg)](https://nodejs.org/)
[![FastAPI](https://img.shields.io/badge/ML%20Service-FastAPI%20%2B%20XGBoost%20%2B%20Keras-009688.svg)](https://fastapi.tiangolo.com/)
[![MongoDB Atlas](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248.svg)](https://www.mongodb.com/)
[![Mailjet](https://img.shields.io/badge/Email-Mailjet%20REST%20API-ff6b00.svg)](https://www.mailjet.com/)

> 🚀 **Live Production Deployment**: **[https://store-sales-and-pricing-model-vx80.onrender.com/](https://store-sales-and-pricing-model-vx80.onrender.com/)**
> 
> **An enterprise-grade, full-stack intelligent sales forecasting & dynamic revenue optimization platform.** Powered by stacked **XGBoost Regressors** and **Multi-Output LSTM Deep Neural Networks**, paired with an **Interactive Voice-enabled GenAI Executive Copilot**, **Automated Inventory Supply Chain Intelligence**, and **Direct-to-Inbox PDF Reports**.

---

## 🎯 Executive Summary & Problem Statement

Retailers, e-commerce brands, and inventory planners face three interconnected financial risks daily:
1. **Stockouts & Overstocking**: Predicting sales volume alone without accounting for supplier lead-time leads to lost revenue or trapped capital.
2. **Static, Unresponsive Pricing**: Setting prices manually without calculating **Price Elasticity of Demand (PED)** forfeits margin during high-demand surges and repels customers during down-turns.
3. **Black-box Predictions**: Pure ML models lack actionable executive summaries, multilingual explanations, and automated email reporting for stakeholders.

**SV Forecast AI** resolves this with a dual-target architecture that forecasts **both Sales Volume (Quantity)** and **Optimal Unit Selling Price** simultaneously, linking projections directly into **Economic Order Quantity (EOQ)**, **Reorder Point (ROP)**, and **Elasticity Revenue Maximization**.

---

## 🏗️ System Architecture

![SV Forecast AI System Architecture](docs/assets/system_architecture.svg)

The platform is engineered across 3 decoupled, horizontally scalable layers:
1. **Client / Presentation Layer (React 18 + Vite + Tailwind CSS + Recharts)**
   - High-performance responsive dashboard with dark/light themes.
   - Dual-mode execution: **In-Browser Heuristic Engine** (instant 2s client execution) and **Remote High-Performance Deep Learning Engine**.
   - Interactive GenAI Copilot supporting voice recognition, suggestion chips, and localized currency formatting.
2. **API & Orchestration Layer (Node.js Express 5 + MongoDB Atlas)**
   - Secure stateless authentication using JSON Web Tokens (JWT) and bcrypt password hashing.
   - Multi-tenant cloud dataset and forecast storage with session management.
   - Outbound transactional email pipeline powered by **Mailjet HTTP REST API** (Port 443 HTTPS), delivering 6-digit OTP codes and automated executive PDF attachments.
   - Server-side executive PDF compilation engine with vector styling and metric tables.
3. **Deep ML Engine (Python 3.11 + FastAPI + XGBoost + TensorFlow/Keras)**
   - Automated IQR outlier capping and missing date imputation.
   - High-dimensional time-series feature engineering (1–30 day lags, rolling means/stds, sin/cos calendar encodings).
   - Dual-head predictive modeling (XGBoost + Multi-Output LSTM) unified by a **Stacking Ridge Meta-Learner**.

---

## 🧠 Machine Learning Pipeline & Mathematics

![Hybrid ML Pipeline Flow](docs/assets/ml_pipeline_flow.svg)

### 1. Data Ingestion & Schema Harmonization
- Input CSV is automatically parsed to map columns for `date`, `product`, `sales/quantity`, `price`, `stock`, and `category`.
- Complete date indexing ensures regular daily frequencies; missing dates are imputed to prevent frequency distortions.
- Extreme sales spikes are capped using the Interquartile Range (IQR) technique:
  $$\text{IQR} = Q_3 - Q_1, \quad \text{Upper} = Q_3 + 2.5 \times \text{IQR}$$

### 2. Time-Series Feature Engineering
- **Autoregressive Lags**: $t-1, t-2, t-3, t-7, t-14, t-21, t-30$.
- **Rolling Window Statistics**: 7-day, 14-day, and 30-day moving averages and standard deviations.
- **Calendar & Seasonal Dynamics**: Day-of-week, day-of-year, and month cyclical transformations:
  $$f_{\text{sin}} = \sin\left(\frac{2\pi \cdot d}{365}\right), \quad f_{\text{cos}} = \cos\left(\frac{2\pi \cdot d}{365}\right)$$
- Strict chronological train/validation splitting ensures zero data leakage prior to scaler transformation.

### 3. Dual-Head Predictive Modeling
* **XGBoost Gradient Boosted Trees**: Excels at tabular lag patterns, promotions, and price elasticity discontinuities.
* **Multi-Output LSTM Neural Network**: A recurrent network with memory cells operating over 30-day sliding sequence windows $(N, 30, F)$ to model complex multi-week seasonal momentum.
* **Stacking Meta-Learner**: Combines validation predictions via non-negative Ridge regression to determine optimal SKU-level weights:
  $$\hat{Y}_{\text{Hybrid}} = w_1 \cdot \hat{Y}_{\text{XGBoost}} + w_2 \cdot \hat{Y}_{\text{LSTM}}$$
* Calculates 95% confidence intervals $(\mu \pm 1.96 \cdot \sigma)$ to deliver actionable risk corridors.

---

## ⚡ Core Functional Modules

| Module | Purpose | Key Metrics / Capabilities |
| :--- | :--- | :--- |
| **Data Upload & Auto-Mapper** | Ingest custom retail CSVs | Auto-detects headers, validates ≥10 rows, supports multi-dataset merging |
| **Sales Forecasting** | Dual Quantity & Price trajectories | 30/60/90-day horizons, 95% confidence bands, interactive product drilldowns |
| **Model Analytics** | Evaluate algorithm accuracy | Side-by-side comparison of XGBoost vs. LSTM vs. Hybrid (MAE, RMSE, WAPE, $R^2$) |
| **Inventory Optimization** | Eliminate stockouts & excess holding | Economic Order Quantity (EOQ), Safety Stock, Reorder Point (ROP), Run-out Day counter |
| **Dynamic Pricing** | Revenue & margin maximization | Price Elasticity of Demand (PED), optimal pricing sweet spot, demand surge triggers |
| **GenAI Executive Copilot** | Conversational business intelligence | Voice query input, contextual revenue insights, interactive suggestion chips, multi-lingual support |
| **Executive PDF Reports** | Audit-ready executive documentation | One-click PDF download, automated email dispatch via Mailjet HTTPS API |

---

## 🚀 Step-by-Step Installation & Local Run Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Python**: v3.11.x (for local Python ML service)

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/SudarshanSanal/store-sales-and-pricing-model.git
cd store-sales-and-pricing-model

# Install Node.js dependencies
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key
MONGODB_URI=your_mongodb_atlas_connection_string

# Email Service (Mailjet HTTP API over port 443)
MAILJET_API_KEY=your_mailjet_api_key
MAILJET_SECRET_KEY=your_mailjet_secret_key
MAILJET_SENDER_EMAIL=your_verified_sender_email@domain.com
EMAIL_FROM_NAME="SV Forecast AI"

# Python ML Service (Local or Remote)
VITE_API_URL=http://localhost:7860
```

### 3. Run the Full Application Locally

**Terminal 1 — Node.js Express API & Auth Backend:**
```bash
node server.js
# Runs on http://localhost:5000
```

**Terminal 2 — React + Vite Frontend:**
```bash
npm run dev
# Runs on http://localhost:8080
```

**Terminal 3 (Optional) — Python FastAPI Deep ML Backend:**
```bash
cd python-ml-service
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 7860 --reload
# Runs on http://localhost:7860
```

---

## 🌐 Production Deployment Architecture (Render)

- **Web Service**: Node.js Express hosting both the REST API endpoints and static pre-built Vite assets (`dist/`).
- **Python ML Worker**: Dockerized FastAPI service executing dual-target training and inference.
- **Transactional Email**: Mailjet REST API over port 443 HTTPS, ensuring guaranteed delivery bypassing cloud SMTP socket restrictions.

---

## 👥 Contributors & Academic Exhibition

Developed for Academic Project Exhibition & Presentation on **Advanced Machine Learning in E-Commerce & Supply Chain Intelligence**.

* **Author / Presenter**: Sudarshan Sanal & Team
* **Domain**: Artificial Intelligence, Machine Learning, Applied Econometrics & Full-Stack Systems Engineering
* **Project Repository**: [https://github.com/SudarshanSanal/store-sales-and-pricing-model.git](https://github.com/SudarshanSanal/store-sales-and-pricing-model.git)
