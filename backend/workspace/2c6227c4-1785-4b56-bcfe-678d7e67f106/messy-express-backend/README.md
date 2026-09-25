# Messy Express Backend (Refactoring Exercise)

This is a working Express + Mongoose backend (Users, Products, Orders with
JWT auth) but the code is **intentionally disorganized** — good for practicing
refactoring / code review.

## Setup
```
npm install
cp .env.example .env   # fill in your own values
npm run dev
```

## Known issues to find & fix
Each file has `NOTE:` / `MESSY:` comments marking the problems, but roughly:

- **Mongoose connection** (`connectDB`) is defined in `middleware/auth.js`
  instead of `config/db.js`.
- `config/db.js` instead holds `generateToken`, `hashPassword`,
  `comparePassword` — auth helpers that don't belong there.
- `models/User.js` contains `sendEmail` (a generic utility) and `createOrder`
  (order business logic) bolted onto the schema file.
- `models/Product.js` contains `searchProducts`, which is controller logic.
- `models/Order.js` contains `validateEmail`, an unrelated string utility.
- `controllers/userController.js` contains `getProductById`, which belongs
  in the product controller.
- `controllers/productController.js` contains `cancelOrder`, which belongs
  in the order controller.
- `controllers/orderController.js` is missing `createOrder`/`cancelOrder`
  because they live elsewhere.
- Routes import directly from models in places (`productRoutes.js`), and
  cross-import from the "wrong" controller in others (`orderRoutes.js`).
- `server.js` has an inline route handler and calls a model function
  directly instead of going through a service/controller layer.

## Suggested refactor
1. Move the real DB connection into `config/db.js`.
2. Move `generateToken`/`hashPassword`/`comparePassword` into
   `utils/auth.js` or keep them in `middleware/auth.js`, but not `config/db.js`.
3. Move `sendEmail`, `validateEmail`, `formatResponse`, `logger` all into
   `utils/helpers.js`.
4. Move `createOrder` and `cancelOrder` into `controllers/orderController.js`.
5. Move `getProductById` into `controllers/productController.js`.
6. Move `searchProducts` into `controllers/productController.js`.
7. Update all route files to import only from their matching controller.
