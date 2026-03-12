# 🌿 Eco-Store Inventory Hub

A full-stack inventory management system for eco-friendly retail stores, built with the MERN stack, TypeScript, and Docker.

---

## Problem Statement

Eco-store managers tracking hundreds of products across multiple categories face three recurring challenges:

- No centralised view of current stock levels
- No quick way to identify critically low stock
- No visibility into which eco-rated products need restocking first

This application addresses all three with a focused, minimal dashboard.

---

## Key Features

- **Inventory Management** — Create and view products with SKU, category, stock quantity, and eco rating
- **Live Search** — Filter by product name or SKU instantly as you type
- **Low Stock Alerts** — Any row with fewer than 10 units is highlighted red automatically
- **Eco Rating Aggregation** — MongoDB pipeline groups low-stock items by eco rating (1–5)
- **Fully Dockerized** — One command starts MongoDB, backend, and frontend together

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express 5, TypeScript |
| Database | MongoDB, Mongoose |
| Styling | Vanilla CSS (earth-tone design system) |
| DevOps | Docker, Docker Compose, Nginx |

---

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| MVC separation (models / controllers / routes) | Keeps business logic isolated and testable |
| MongoDB aggregation pipeline for low-stock | Efficient server-side grouping — avoids client-side computation |
| Multi-stage Docker build for frontend | Keeps the production image minimal (`nginx:alpine` only) |
| MongoDB healthcheck in Compose | Prevents backend startup failures due to DB not being ready |
| Nginx SPA config (`try_files`) | Prevents 404 errors on page refresh in production |

---

## Backend Architecture

```
backend/src/
├── models/
│   └── Product.ts             # Mongoose schema + TypeScript interface
├── controllers/
│   └── inventoryController.ts # All business logic
├── routes/
│   └── inventoryRoutes.ts     # Express router
└── server.ts                  # Entry point + DB connection
```

### Product Schema

| Field | Type | Constraints |
|-------|------|-------------|
| `sku` | String | Required, Unique |
| `name` | String | Required |
| `stockQuantity` | Number | Default: 0 |
| `ecoRating` | Number | Min: 1, Max: 5 |
| `category` | Enum | `Home` · `Apparel` · `Beauty` |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `POST` | `/api/inventory` | Create a product |
| `GET` | `/api/inventory` | Get all products |
| `GET` | `/api/inventory/low-stock` | Aggregated low-stock report |

**Low-stock response shape:**
```json
{
  "lowStockProducts": [ { "sku": "ECO-001", "stockQuantity": 4, "ecoRating": 5 } ],
  "ecoRatingCounts":  [ { "_id": 5, "count": 1 } ]
}
```

---

## Frontend Features

```
frontend/src/
├── api/inventory.ts           # Axios API client
├── components/ProductForm.tsx # Add product form
├── types/index.ts             # Shared TypeScript interfaces
├── App.tsx                    # Main dashboard
└── index.css                  # Design system (CSS variables)
```

| Feature | Implementation |
|---------|---------------|
| Typography | Times New Roman throughout |
| Colour palette | `#f4f1ea` bg · `#5c6f57` primary · `#a3b18a` accent |
| Live search | `useMemo` filters on every keystroke by SKU and name |
| Low-stock highlight | `.low-stock` CSS class applied when `stockQuantity < 10` |
| Responsive layout | CSS grid — single column mobile, `3fr 1fr` on ≥ 768px |

---

## Docker Setup

| Service | Base Image | Port |
|---------|-----------|------|
| `mongodb` | `mongo:latest` | 27017 |
| `backend` | `node:20-alpine` | 5000 |
| `frontend` | `nginx:alpine` | 80 |

Frontend Dockerfile uses two stages:
1. **Build:** `node:20-alpine` — installs dependencies, runs `vite build`
2. **Serve:** `nginx:alpine` — serves the `/dist` folder with SPA routing

---

## Project Structure

```
eco-store-inventory/
├── backend/
│   ├── src/controllers · models · routes · server.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/api · components · types · App.tsx · index.css
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## How to Run

### Docker (Recommended)

```bash
git clone <repo-url>
cd eco-store-inventory
docker-compose up --build
```

| URL | Service |
|-----|---------|
| http://localhost | Frontend |
| http://localhost:5000 | Backend API |
| http://localhost:5000/api/inventory | Inventory endpoint |

### Local Development

```bash
# Backend
cd backend && cp .env.example .env && npm install && npm run dev

# Frontend (new terminal)
cd frontend && npm install && npm run dev   # → http://localhost:5173
```

**`.env` variables:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/eco-store
```

---

## Performance & Scalability

- **Server-side aggregation** — low-stock grouping runs entirely in MongoDB, not in Node.js
- **Mongoose indexes** — `sku` is indexed (unique constraint) for O(1) lookups
- **Production build** — Vite tree-shakes and minifies to ~239 KB JS (78 KB gzipped)
- **Docker volumes** — MongoDB data persists across container restarts
- **Stateless backend** — the Express API holds no session state, making horizontal scaling straightforward

---

## Future Improvements

- [ ] JWT authentication and role-based access
- [ ] Pagination for large inventories
- [ ] Stock update / delete endpoints
- [ ] Email or webhook alerts when stock drops below threshold
- [ ] Unit and integration tests (Jest + Supertest)

---

## Author

**Avnik** · MERN Stack Assessment · March 2026
