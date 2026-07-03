# Product Inventory System

A small MERN app to manage products — add products, list them with pagination,
search by name, and filter by category. It's split into a `backend` (Node/Express +
MongoDB) and a `frontend` (React + Vite).

## Backend architecture

The backend is layered so each file has one job: a request goes
`route → controller → service → repository → MongoDB`. Everything is grouped by
feature under `modules`.

```
backend/
├── server.js                 # starts the server (connects DB, then listens)
└── src/
    ├── app.js                # express app + middleware
    ├── config/
    │   ├── db.js             # mongoose connection
    │   └── env.js            # loads and validates env vars
    ├── middlewares/
    │   ├── errorHandler.js   # central error handler
    │   ├── notFound.js       # 404 handler
    │   ├── rateLimiter.js    # request throttling
    │   └── validate.js       # runs express-validator rules
    ├── modules/
    │   ├── category/         # model, repository, service, controller, routes, validation
    │   └── product/          # model, repository, service, controller, routes, validation
    ├── routes/
    │   └── index.js          # mounts all module routes
    ├── seeders/
    │   └── category.seeder.js
    └── utils/
        ├── ApiError.js
        ├── ApiResponse.js
        └── asyncHandler.js
```

## Frontend architecture

Every component lives in its own folder with its view (`.jsx`), its logic
(`use*.js` hook), and its styles (`.module.css`). Reusable pieces live under
`components/common`, and all API calls go through one axios client in `api`.

```
frontend/
└── src/
    ├── main.jsx              # entry point
    ├── App.jsx
    ├── index.css / App.css
    ├── api/
    │   ├── axiosClient.js    # shared axios instance
    │   ├── productApi.js
    │   └── categoryApi.js
    ├── hooks/
    │   └── useCategories.js
    ├── pages/
    │   └── ProductsPage/     # composes the form + list
    └── components/
        ├── common/           # reusable UI
        │   ├── Button/
        │   ├── Input/
        │   ├── MultiSelect/  # includes its own useMultiSelect hook
        │   ├── Pagination/
        │   └── Tag/
        ├── ProductForm/      # ProductForm.jsx + useProductForm.js + styles
        └── ProductList/      # ProductList.jsx + useProductList.js + styles
```

## How to run

You'll need Node.js 18+ and MongoDB running locally.

**Backend**

```bash
cd backend
cp .env.example .env      # adjust values if needed
npm install
npm run seed              # adds the starter categories
npm run dev               # runs on http://localhost:5000
```

**Frontend**

```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # runs on http://localhost:5173
```

Then open the frontend URL in your browser.
