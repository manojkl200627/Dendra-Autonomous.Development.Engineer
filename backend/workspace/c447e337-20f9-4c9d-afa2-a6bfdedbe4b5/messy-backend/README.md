# Messy Backend — Refactoring Practice

This is a deliberately messy Express + Mongoose backend. It runs (conceptually),
but has two categories of problems for you to find and fix:

## 1. Structural / architecture issues
- `mongoose.connect()` is called **three separate times**, independently, in:
  - `server.js`
  - `controllers/userController.js`
  - `controllers/productController.js`

  There's an unused `config/db.js` already scaffolded for you — the fix is to
  centralize the connection there and import `connectDB()` once from `server.js`.
- Controllers mix concerns: request/response handling, business logic, and
  in some cases duplicate math (e.g. order total is computed in both
  `orderController.calculateOrderTotal` and `orderController.getTotalRevenue`
  in two different ways).
- `utils/helpers.js` contains general-purpose functions that some controllers
  reimplement inline instead of importing (e.g. dedupe logic, string reversal).
- No service/repository layer — controllers talk to Mongoose models directly,
  which is part of why logic gets duplicated.
- `models/Order.js` has two business-logic `statics` methods
  (`recalculateTotal`, `findRelatedOrders`) bolted onto the schema file —
  that logic belongs in a service/controller, not the model.
- `routes/productRoutes.js` has a route (`/low-stock/:threshold`) with its
  own inline DB query and filtering logic instead of calling a controller
  function, plus a `Product` model required directly into a route file.

## 2. Time-complexity issues
There are 78 functions total spread across:
- `controllers/userController.js` (16)
- `controllers/productController.js` (16)
- `controllers/orderController.js` (16)
- `controllers/analyticsController.js` (14)
- `utils/helpers.js` (14)
- `models/Order.js` (2 statics)

Many of them use an inefficient approach on purpose — nested loops where a
hash map/Set would do, N+1 database queries inside loops instead of a single
query or `.populate()`, naive recursion, bubble sort instead of native sort,
brute-force scans instead of formulas, etc.

**Your task:** go file by file, identify which functions have suboptimal time
complexity or awkward structure, and rewrite them — e.g.:
- Replace nested-loop duplicate/intersection/dedupe checks with `Set`/`Map`.
- Replace per-item DB queries inside loops with a single query
  (`$in`, `.populate()`, or an aggregation pipeline).
- Replace naive recursive Fibonacci with memoization or an iterative version.
- Replace bubble sort with `Array.prototype.sort()` or a DB-level sort.
- Move the Mongo connection into `config/db.js` and call it once.
- Pull duplicated business logic (like order-total math) into one shared
  function/service.

## Running it (once refactored)
```bash
npm install
cp .env.example .env
npm run dev
```

Requires a local or remote MongoDB instance reachable via `MONGO_URI`.
