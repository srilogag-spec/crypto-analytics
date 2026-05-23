# Crypto Analytics Dashboard

A full-stack crypto analytics dashboard built using Django REST Framework and React.js.

This project provides:
- Real-time crypto market data
- Analytics dashboard
- Strategy signal generation
- Interactive charts
- Filtering and search
- Historical market tracking

---

# Tech Stack

## Backend
- Python
- Django
- Django REST Framework
- SQLite
- APScheduler

## Frontend
- React.js
- Vite
- Recharts
- CSS

---

# Project Structure

```bash
CRYPTO-ANALYTICS/
│
├── backend/
│   │
│   ├── analytics/
│   ├── config/
│   ├── market/
│   ├── strategy/
│   ├── venv/
│   ├── db.sqlite3
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   │
│   ├── node_modules/
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   │   ├── AnalyticsCard.jsx
│   │   │   ├── MarketTable.jsx
│   │   │   ├── PriceChart.jsx
│   │   │   └── StrategyPanel.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── run.bat
```

---

# Features

## Backend Features

- Django REST APIs
- CoinGecko API integration
- Historical market storage
- Analytics engine
- Strategy engine
- APScheduler automation
- Modular architecture

---

## Frontend Features

- React dashboard
- Market table
- Price chart
- Analytics visualization
- Strategy signals
- Dropdown filters
- Scrollable analytics section
- Loading spinner overlay
- Responsive UI

---

# API Endpoints

## Market APIs

### Get Market Data

```http
GET /api/markets/
```

---

### Ingest Market Data

```http
GET /api/ingest/
```

---

## Analytics APIs

### Get Analytics

```http
GET /api/analytics/
```

---

## Strategy APIs

### Run Strategy

```http
POST /api/strategy/run/
```

---

### Get Strategy Results

```http
GET /api/strategy/results/
```

---

# Strategy Logic

This project uses a Moving Average Strategy.

## BUY Signal
When:
```text
Short-Term Average > Long-Term Average
```

## SELL Signal
When:
```text
Short-Term Average < Long-Term Average
```

## HOLD Signal
When:
```text
Short-Term Average == Long-Term Average
```

---

# Installation

## Backend Setup

### Navigate to backend

```bash
cd backend
```

### Create virtual environment

```bash
python -m venv venv
```

### Activate virtual environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux
source venv\bin\activate

---

### Install dependencies

```bash
pip install -r requirements.txt
```

---

### Run migrations

```bash
python manage.py migrate
```

---

### Start backend server

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000
```

---

# Frontend Setup

### Navigate to frontend

```bash
cd frontend
```

### Install dependencies

```bash
npm install
```

---

### Start frontend server

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# Run Full Project

Use:

```bash
run.bat
```

This starts:
- Django backend
- React frontend

---

# Dashboard Features

- Refresh market data
- Run trading strategy
- Symbol filtering
- Signal filtering
- Interactive chart visualization
- Responsive analytics dashboard

---

# Future Improvements

- JWT Authentication
- Docker deployment


---
# Possible Improvements

- JWT Authentication
- Docker deployment
- Advanced technical indicators
- Real-time notifications

# Author

Sri Loga