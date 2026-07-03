# Product Inventory System (MERN)

A basic product inventory app: add products, list them with pagination,
search by name, and filter by categories. Built to demonstrate clean,
modular MERN architecture.

## Tech choices (and why)

| Choice | Why |
| --- | --- |
| **Express + Mongoose** | Standard, well-understood MERN backend. |
| **ES Modules** (`"type": "module"`) | Modern syntax; consistent with the React frontend. |
| **Layered architecture** (routes → controller → service → repository) | Each layer has ONE job → easy to test, change, and scale. |
| **express-validator** | Declarative, middleware-based server-side validation. |
| **helmet + cors + express-rate-limit** | Baseline API security. |
| **React + Vite** | Fast dev server + build. (CRA is deprecated.) |
| **axios** (single client + interceptor) | One place for base URL + error handling. |
| **CSS Modules** | Locally-scoped styles, no class-name clashes. |

## Architecture

### Backend — layered, one responsibility per layer

```
request → route → [validation] → controller → service → repository → MongoDB
                                     (HTTP)     (logic)    (queries)
```

- **routes** — map URL + method to a controller; attach validation.
- **controller** — read req, call service, send response. No logic.
- **service** — business rules (e.g. "name must be unique").
- **repository** — all Mongoose queries. Swappable data layer.

Folder layout (`backend/src`):

```
config/       env.js, db.js
middlewares/  errorHandler, notFound, rateLimiter, validate
utils/        ApiError, ApiResponse, asyncHandler
routes/       index.js  (mounts module routers at root)
modules/
  product/    model, repository, service, controller, routes, validation
  category/   model, repository, service, controller, routes
seeders/      category.seeder.js
```

### Frontend — modular, component-per-folder

Each component owns a folder; its styles and logic live beside it:

```
components/
  common/            reusable UI (Button, Input, MultiSelect, Pagination, Tag)
    Button/
      Button.jsx
      Button.module.css
      index.js
  ProductForm/
    ProductForm.jsx
    ProductForm.module.css
    useProductForm.js     <- co-located logic hook
  ProductList/
    ProductList.jsx
    ProductList.module.css
    useProductList.js
api/       axiosClient.js + one file per resource
pages/     ProductsPage/  (composes components)
```

Rule of thumb: **presentation in `.jsx`, logic in a co-located `use*.js`
hook, styles in a co-located `.module.css`.** Reuse `common/` everywhere.

## Getting started

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a connection string)

### Backend
```bash
cd backend
cp .env.example .env      # then edit values
npm install
npm run seed              # seed categories (after Task 3)
npm run dev               # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # starts on http://localhost:5173
```
