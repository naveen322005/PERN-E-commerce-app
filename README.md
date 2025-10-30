# Mini E-Commerce Web App (PERN Stack)

A fully functional mini e-commerce application built with PostgreSQL, Express, React, and Node.js.

## Features

- **Backend**: REST API with JWT authentication, CRUD operations for products, users, cart, and orders.
- **Frontend**: React app with pages for home, product details, cart, login, and signup.
- **Database**: PostgreSQL with tables for products, users, orders, and cart items.
- **Styling**: TailwindCSS for responsive UI.

## Project Structure

```
pern-ecommerce/
├── server/          # Backend (Express + Node.js)
│   ├── models/      # Database models
│   ├── routes/      # API routes
│   ├── middleware/  # Auth middleware
│   ├── db.js        # Database connection
│   ├── server.js    # Main server file
│   ├── seed.js      # Seed data script
│   ├── package.json
│   └── .env
├── client/          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env
├── database/        # SQL scripts
│   └── schema.sql
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database:
   - Create a PostgreSQL database named `pern_store`.
   - Run the schema script:
     ```
     psql -U postgres -d pern_store -f ../database/schema.sql
     ```

4. Configure environment variables:
   - Copy `.env` and update with your values.

5. Seed the database:
   ```
   node seed.js
   ```

6. Start the server:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the client directory:
   ```
   cd ../client
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables:
   - Copy `.env` and update `VITE_API_URL`.

4. Start the development server:
   ```
   npm run dev
   ```

The app will be running at:
- Frontend: http://localhost:5173
- Backend: http://localhost:9000

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)
- `POST /api/users/signup` - User signup
- `POST /api/users/login` - User login
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders

## Deployment

### Backend (Render)

1. Create a new Web Service on Render.
2. Connect your GitHub repository.
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard.

### Frontend (Render)

1. Create a new Static Site on Render.
2. Connect your GitHub repository (client folder).
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Database (Railway or Supabase)

Use Railway or Supabase for PostgreSQL hosting and update `.env` accordingly.

## Technologies Used

- **Backend**: Node.js, Express, PostgreSQL, JWT, bcrypt
- **Frontend**: React, Vite, TailwindCSS
- **Database**: PostgreSQL
