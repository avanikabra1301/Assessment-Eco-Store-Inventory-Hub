# 🌿 Eco-Store Inventory Hub

> A full-stack inventory management system for eco-friendly retail stores — built with the MERN stack, TypeScript, and Docker.

---

## 📋 Project Description

**Eco-Store Inventory Hub** is a production-ready web application designed to help eco-conscious retail businesses manage their product inventory efficiently. It provides a clean dashboard to monitor stock levels, identify low-stock products, and classify items by their eco-friendly rating.

---

## 🔍 Problem Statement

Eco-store owners managing hundreds of products across multiple categories struggle to:
- Track product stock levels in real time
- Identify which products are running critically low
- Understand which eco-rated products need restocking first

This application solves those problems with a dedicated inventory dashboard featuring live search, visual low-stock alerts, and an aggregated eco-rating report — all accessible through a responsive, minimal UI.

---

## ✨ Key Features

- 📦 **Full Inventory Management** — Create and view products with SKU, category, stock quantity, and eco rating
- 🔍 **Live Search** — Filter inventory instantly by product name or SKU as you type
- 🚨 **Low Stock Alerts** — Rows with fewer than 10 units are automatically highlighted in red
- 📊 **Eco Rating Aggregation** — MongoDB aggregation pipeline groups low-stock items by eco rating (1–5)
- 🐳 **Fully Dockerized** — One command spins up MongoDB, backend, and frontend
- 🌱 **Earth-tone UI** — Minimal, professional design using natural green and beige tones

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express 5, TypeScript |
| Database | MongoDB (via Mongoose) |
| Styling | Vanilla CSS, Times New Roman typography |
| DevOps | Docker, Docker Compose, Nginx |

---

## 🏗️ Backend Architecture

```
backend/
├── src/
│   ├── models/
│   │   └── Product.ts          # Mongoose schema & TypeScript interface
│   ├── controllers/
│   │   └── inventoryController.ts  # Business logic for all endpoints
│   ├── routes/
│   │   └── inventoryRoutes.ts  # Express router
│   └── server.ts               # App entry point, DB connection
├── Dockerfile                  # Multi-stage Docker build
├── tsconfig.json
└── package.json
```

**Architecture pattern:** MVC — Models, Controllers, Routes are cleanly separated for maintainability and testability.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check — confirms API is running |
| `POST` | `/api/inventory` | Create a new product |
| `GET` | `/api/inventory` | Retrieve all products |
| `GET` | `/api/inventory/low-stock` | Aggregated low-stock report |

### Low Stock Response Shape
```json
{
  "lowStockProducts": [
    { "sku": "ECO-001", "name": "Bamboo Brush", "stockQuantity": 5, "ecoRating": 5, "category": "Home" }
  ],
  "ecoRatingCounts": [
    { "_id": 4, "count": 2 },
    { "_id": 5, "count": 1 }
  ]
}
```

### Product Schema
| Field | Type | Constraints |
|-------|------|-------------|
| `sku` | String | Required, Unique |
| `name` | String | Required |
| `stockQuantity` | Number | Default: 0 |
| `ecoRating` | Number | Min: 1, Max: 5 |
| `category` | Enum | `"Home"` \| `"Apparel"` \| `"Beauty"` |

---

## 🖥️ Frontend Features

```
frontend/
├── src/
│   ├── api/inventory.ts          # Axios API client
│   ├── components/
│   │   └── ProductForm.tsx       # Add product form
│   ├── types/index.ts            # Shared TypeScript interfaces
│   ├── App.tsx                   # Main dashboard
│   └── index.css                 # Earth-tone design system
```

**UI Highlights:**
- **Typography:** Times New Roman for a clean editorial feel
- **Color palette:** `#f4f1ea` (background) · `#5c6f57` (primary green) · `#a3b18a` (accent)
- **Low stock row:** Full row highlighted red when `stockQuantity < 10`
- **Eco Rating badges:** Color-coded from light to deep green (1–5)
- **Responsive grid:** Single column on mobile, sidebar layout on desktop

---

## 🐳 Docker Setup

### Services
| Service | Image | Port |
|---------|-------|------|
| `mongodb` | `mongo:latest` | `27017` |
| `backend` | Custom (Node 20 Alpine) | `5000` |
| `frontend` | Custom (Nginx Alpine) | `80` |

### Frontend Dockerfile — Multi-Stage
```
Stage 1 (build):  node:20-alpine  → npm ci + vite build
Stage 2 (serve):  nginx:alpine    → serve /dist with SPA routing
```

The backend waits for MongoDB to pass its healthcheck before starting — eliminating the common startup race condition.

---

## 📁 Project Structure

```
eco-store-inventory/
├── backend/
│   ├── src/
│   │   ├── controllers/inventoryController.ts
│   │   ├── models/Product.ts
│   │   ├── routes/inventoryRoutes.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/inventory.ts
│   │   ├── components/ProductForm.tsx
│   │   ├── types/index.ts
│   │   ├── App.tsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 🚀 How to Run

### Option A — Docker (Recommended, Full Stack)

```bash
# Clone the repository
git clone <your-repo-url>
cd eco-store-inventory

# Start all services (MongoDB + Backend + Frontend)
docker-compose up --build

# Access the app
# Frontend  →  http://localhost
# Backend   →  http://localhost:5000
# API       →  http://localhost:5000/api/inventory
```

> MongoDB data is persisted in a Docker volume (`mongo-data`). All containers restart automatically on failure.

---

### Option B — Local Development

**Prerequisites:** Node.js 18+, MongoDB running locally

```bash
# 1. Backend
cd backend
cp .env.example .env        # Add your local MongoDB URI
npm install
npm run dev                 # Starts on http://localhost:5000

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                 # Starts on http://localhost:5173
```

**Environment Variables (`backend/.env`)**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/eco-store
```

---

## 📸 Screenshots

| Dashboard | Low Stock Alert |
|-----------|----------------|
| *(Add screenshot here)* | *(Add screenshot here)* |

---

## 👤 Author

**Avnik**
- Stack: MERN + TypeScript + Docker
- Assessment: Eco-Store Inventory Hub
- Date: March 2026

---

> Built with clean architecture, TypeScript safety, and Docker-first deployment practices.
