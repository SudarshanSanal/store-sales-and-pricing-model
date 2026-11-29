import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
const W = doc.internal.pageSize.getWidth();
const H = doc.internal.pageSize.getHeight();

function drawHeader(title, subtitle) {
  // Banner background
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, W, 28, 'F');

  // Gradient indicator bar
  doc.setFillColor(79, 70, 229); // indigo-600
  doc.rect(0, 26, W / 2, 2, 'F');
  doc.setFillColor(6, 182, 212); // cyan-500
  doc.rect(W / 2, 26, W / 2, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(title, 14, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text(subtitle, 14, 20);

  // Reset text color
  doc.setTextColor(30, 41, 59);
}

function drawFooter(page, total) {
  doc.setDrawColor(226, 232, 240);
  doc.line(14, H - 12, W - 14, H - 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('SV Forecast AI | Academic Project Presentation & Exhibition Document', 14, H - 7);
  doc.text(`Page ${page} of ${total}`, W - 32, H - 7);
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE 1: TITLE & EXECUTIVE SUMMARY
// ─────────────────────────────────────────────────────────────────────────────
drawHeader('SV FORECAST AI', 'Academic Exhibition & Technical Project Presentation Dossier');

let y = 38;

// Big Title Card
doc.setFillColor(248, 250, 252);
doc.setDrawColor(203, 213, 225);
doc.roundedRect(14, y, W - 28, 54, 3, 3, 'FD');

doc.setFont('helvetica', 'bold');
doc.setFontSize(16);
doc.setTextColor(30, 41, 59);
doc.text('Dual-Target Hybrid XGBoost + LSTM Sales Forecaster', 20, y + 13);

doc.setFont('helvetica', 'normal');
doc.setFontSize(10);
doc.setTextColor(71, 85, 105);
doc.text('A Unified Machine Learning & Econometric Dynamic Pricing Intelligence Platform', 20, y + 20);

doc.setFontSize(9);
doc.setTextColor(14, 165, 233); // sky-500
doc.setFont('helvetica', 'bold');
doc.text('Live Deployment URL: https://store-sales-and-pricing-model-vx80.onrender.com/', 20, y + 29);

doc.setFont('helvetica', 'normal');
doc.setTextColor(100, 116, 139);
doc.text('Authors: Sudarshan Sanal & Team', 20, y + 38);
doc.text('Technology: Python FastAPI + TensorFlow LSTM + XGBoost + Node.js Express + React 18 + MongoDB', 20, y + 46);

y += 62;

// Section: Problem Statement & Motivation
doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('1. Executive Problem Statement & Motivation', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'grid',
  headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255], fontStyle: 'bold' },
  styles: { fontSize: 8.5, cellPadding: 3 },
  head: [['Industry Bottleneck', 'Traditional Limitation', 'SV Forecast AI Innovation']],
  body: [
    [
      'Stockouts vs Overstocking',
      'Models predict volume only; ignores supplier lead time & cost spikes.',
      'Auto-connects forecasts to Economic Order Quantity (EOQ) & Reorder Point (ROP).'
    ],
    [
      'Static Pricing Strategy',
      'Fixed prices lead to margin loss during peaks or zero sales in dips.',
      'Computes Price Elasticity of Demand (PED) to find profit-maximizing price corridor.'
    ],
    [
      'Single-Model Biases',
      'XGBoost misses long seasonal trends; LSTM overfits on small spikes.',
      'Stacked Ridge Meta-Learner dynamically ensembles XGBoost + LSTM weights per SKU.'
    ],
    [
      'Black-Box Reporting',
      'Engineers see charts; business stakeholders get no summaries.',
      'GenAI Voice Copilot, automated Executive PDF, & direct email dispatch via Mailjet.'
    ]
  ]
});

y = doc.lastAutoTable.finalY + 10;

// Section: Key Project Objectives
doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('2. Core Project Objectives', 14, y);
y += 5;

const objectives = [
  'Simultaneous Dual Prediction: Predict both sales demand (quantity) and unit sales price for 30, 60, and 90 days.',
  'Data-Leakage Free Pipeline: Chronological train/validation splits with IQR outlier capping and lag engineering.',
  'Operational Supply Chain Integration: Instant calculation of Safety Stock, Reorder Point, and Runout Days.',
  'Interactive Executive Copilot: Multilingual chat, speech recognition, and instant clickable action chips.',
  'Production Cloud Deployment: Containerized on Render with robust HTTPS HTTP API email delivery.'
];

doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(51, 65, 85);
objectives.forEach(obj => {
  doc.circle(18, y + 1.5, 1, 'F');
  doc.text(obj, 22, y + 3, { maxWidth: W - 38 });
  y += 7;
});

drawFooter(1, 4);

// ─────────────────────────────────────────────────────────────────────────────
// PAGE 2: ARCHITECTURE & TECHNICAL STACK
// ─────────────────────────────────────────────────────────────────────────────
doc.addPage();
drawHeader('SYSTEM ARCHITECTURE & TECHNICAL STACK', 'End-to-End Three-Tier Decoupled Enterprise Design');

y = 36;
doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('3. Multi-Tier Decoupled Architecture', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'striped',
  headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255] },
  styles: { fontSize: 8.5, cellPadding: 3.5 },
  head: [['Layer', 'Technologies', 'Responsibilities & Key Modules']],
  body: [
    [
      'Frontend / Client Tier',
      'React 18, Vite 5, Tailwind CSS, Recharts, Framer Motion, Lucide',
      'Interactive executive dashboards, dual in-browser heuristic model, dynamic pricing simulator, voice copilot interface, client-side report styling.'
    ],
    [
      'Backend & Gateway Tier',
      'Node.js Express 5, MongoDB Atlas, JWT, Mailjet REST API, PDFKit',
      'REST APIs, stateless JWT token authentication, multi-tenant datasets and forecast cloud sessions, automated notifications, executive PDF report buffer generation & email dispatch.'
    ],
    [
      'Deep ML Engine Tier',
      'Python 3.11, FastAPI, XGBoost 3.3, TensorFlow/Keras LSTM, Scikit-Learn',
      'IQR outlier cleaning, lag & cyclical calendar engineering, training XGBoost Qty & Price heads, 3D LSTM sequence training, Ridge regression stacking, 95% confidence intervals.'
    ]
  ]
});

y = doc.lastAutoTable.finalY + 12;

doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('4. Full-Stack Data & Control Flow', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'grid',
  headStyles: { fillColor: [6, 182, 212], textColor: [255, 255, 255] },
  styles: { fontSize: 8.5, cellPadding: 3 },
  head: [['Flow Stage', 'Action Taken', 'System Behavior']],
  body: [
    ['1. Data Intake', 'User uploads raw CSV with date, product, sales.', 'Auto-detects schema, validates column types, checks minimum row counts.'],
    ['2. Mode Choice', 'Client chooses "In-Browser" or "Python ML".', 'Instant 2s heuristic blend OR comprehensive deep learning execution on FastAPI.'],
    ['3. Training', 'Features engineered with zero future-leakage.', 'Fits scalers on train split only; trains XGBoost and LSTM on parallel threads.'],
    ['4. Ensembling', 'Ridge Regression solves optimal weights.', 'W_xgb + W_lstm evaluated on validation RMSE; bounds calculated.'],
    ['5. Cloud Sync', 'Results dispatched to Node.js backend.', 'MongoDB Atlas updates forecast document; notification trigger created.'],
    ['6. Action & Report', 'Executive triggers PDF download or email.', 'Mailjet HTTPS API dispatches audit-ready executive PDF report directly to inbox.']
  ]
});

drawFooter(2, 4);

// ─────────────────────────────────────────────────────────────────────────────
// PAGE 3: ML MATHEMATICS & SUPPLY CHAIN FORMULAS
// ─────────────────────────────────────────────────────────────────────────────
doc.addPage();
drawHeader('MATHEMATICAL FORMULATIONS & MODELS', 'Machine Learning, Econometrics & Operations Research');

y = 36;
doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('5. Machine Learning Formulation', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'grid',
  headStyles: { fillColor: [16, 185, 129], textColor: [255, 255, 255] },
  styles: { fontSize: 8.5, cellPadding: 3.5 },
  head: [['Algorithm', 'Mathematical Core', 'Role in SV Forecast AI']],
  body: [
    [
      'XGBoost Regressor',
      'Obj = Sum[ l(y_i, y_hat_i) ] + Sum[ Omega(f_k) ]\nOmega(f) = gamma*T + 0.5*lambda*Sum[w_j^2]',
      'Captures sharp localized shifts, promotional price elasticity, and short-term lag dependencies.'
    ],
    [
      'Multi-Output LSTM',
      'f_t = sigmoid(W_f*[h_t-1, x_t] + b_f)\ni_t = sigmoid(W_i*[h_t-1, x_t] + b_i)\nC_t = f_t*C_t-1 + i_t*tanh(W_c*[h_t-1, x_t] + b_c)',
      '30-day sequence sliding window models long-term seasonal momentum and multi-week demand trajectories.'
    ],
    [
      'Stacking Meta-Learner',
      'Y_hat_final = w1 * Y_hat_xgb + w2 * Y_hat_lstm\nSubject to: w1 + w2 = 1, w1,w2 >= 0',
      'Optimizes validation RMSE per individual SKU, guaranteeing the ensemble beats any single baseline.'
    ]
  ]
});

y = doc.lastAutoTable.finalY + 12;

doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('6. Supply Chain & Econometric Intelligence Formulas', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'striped',
  headStyles: { fillColor: [245, 158, 11], textColor: [255, 255, 255] },
  styles: { fontSize: 8.5, cellPadding: 3.5 },
  head: [['Business Metric', 'Formula', 'Operational Purpose']],
  body: [
    [
      'Price Elasticity of Demand (PED)',
      'PED = (% Change in Quantity Demanded) / (% Change in Price)\n= (dQ / dP) * (P / Q)',
      'Identifies if demand is elastic (|PED| > 1) or inelastic (|PED| < 1) to recommend price surges or discounts.'
    ],
    [
      'Economic Order Quantity (EOQ)',
      'EOQ = sqrt( (2 * D * S) / H )\nD: Annual Demand | S: Setup Cost | H: Holding Cost',
      'Calculates the optimal replenishment lot size that minimizes total inventory holding and order costs.'
    ],
    [
      'Reorder Point (ROP)',
      'ROP = (Daily Demand * Lead Time) + Safety Stock\nSafety Stock = Z * sqrt(Lead Time) * sigma_D',
      'Guarantees automated stock alerts before warehouse reaches critical stockout threshold.'
    ],
    [
      'WAPE (Weighted MAPE)',
      'WAPE = Sum[ |Actual - Predicted| ] / Sum[ Actual ] * 100',
      'Industry standard accuracy metric that avoids zero-division skew caused by low sales days.'
    ]
  ]
});

drawFooter(3, 4);

// ─────────────────────────────────────────────────────────────────────────────
// PAGE 4: PRESENTATION GUIDE & LIVE DEMO CHEAT SHEET
// ─────────────────────────────────────────────────────────────────────────────
doc.addPage();
drawHeader('EXHIBITION PRESENTATION GUIDE', 'Step-by-Step Viva & Live Demonstration Script');

y = 36;
doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('7. 5-Minute Live Demonstration Flow for Judges', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'grid',
  headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255] },
  styles: { fontSize: 8.5, cellPadding: 3 },
  head: [['Step', 'Time', 'Action & What to Show', 'Talking Point for Evaluators']],
  body: [
    [
      '1. Introduction',
      '0:00 - 0:45',
      'Open Login screen, authenticate with verified email.',
      '"Most businesses forecast only sales volume. SV Forecast AI forecasts volume AND price simultaneously using hybrid AI."'
    ],
    [
      '2. Data Intake',
      '0:45 - 1:30',
      'Navigate to Data Upload tab; load sample retail CSV.',
      '"Our auto-mapper infers columns and caps extreme outliers using IQR to ensure zero data leakage."'
    ],
    [
      '3. Dual Forecast',
      '1:30 - 2:45',
      'Click Dual Forecast; examine 30-day forecast curves.',
      '"Notice the 95% confidence corridor. We stack XGBoost for fast tabular lags with LSTM for recurrent seasonal trends."'
    ],
    [
      '4. Supply Chain',
      '2:45 - 3:45',
      'Open Inventory Management & Dynamic Pricing tabs.',
      '"Our model directly outputs EOQ, Safety Stock, and Price Elasticity to advise whether to hike price or run promotions."'
    ],
    [
      '5. GenAI Copilot',
      '3:45 - 4:30',
      'Ask GenAI Copilot: "What is the forecasted revenue?"',
      '"Interactive voice copilot parses database context and provides localized INR currency recommendations."'
    ],
    [
      '6. Report Dispatch',
      '4:30 - 5:00',
      'Click "Email Report" in Sales Forecast Reports tab.',
      '"Dispatched via Mailjet REST API over port 443 with a clean, vector executive PDF attached directly to the inbox."'
    ]
  ]
});

y = doc.lastAutoTable.finalY + 12;

doc.setFont('helvetica', 'bold');
doc.setFontSize(12);
doc.setTextColor(15, 23, 42);
doc.text('8. Frequently Asked Questions (Viva / Evaluator Defense)', 14, y);
y += 6;

autoTable(doc, {
  startY: y,
  theme: 'striped',
  headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255] },
  styles: { fontSize: 8, cellPadding: 3 },
  head: [['Evaluator Question', 'Recommended Technical Answer']],
  body: [
    [
      'Why combine XGBoost and LSTM instead of just using LSTM?',
      'LSTMs are powerful at sequence patterns but struggle with tabular promotional flags, price discounts, and small datasets. XGBoost excels at non-linear tabular rules. Stacking both via Ridge Regression delivers higher WAPE accuracy than either alone.'
    ],
    [
      'How do you prevent data leakage in time-series?',
      'We use chronological splitting (train on past, validate on future), fit scalers only on training sets, and strictly construct lags from historical points prior to t.'
    ],
    [
      'How is email delivery handled in cloud environments?',
      'Render free tier blocks standard SMTP socket ports (25, 465, 587). We implemented Mailjet REST HTTP API over HTTPS (port 443), which guarantees OTP and PDF delivery.'
    ]
  ]
});

drawFooter(4, 4);

// Write to PDF file in docs/
const outPath = path.join(__dirname, 'docs', 'SV_Forecast_AI_Project_Presentation_Guide.pdf');
const pdfBytes = doc.output('arraybuffer');
fs.writeFileSync(outPath, Buffer.from(pdfBytes));
console.log('PDF generated successfully at:', outPath);
