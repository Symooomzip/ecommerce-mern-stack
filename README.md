# E-Commerce Full Stack Application

A modern full-stack e-commerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js). This project includes a customer-facing storefront, an admin dashboard, and a RESTful API backend.

## 🚀 Features

### Customer Storefront

- Browse products by category
- View detailed product information
- User authentication (Register/Login)
- Shopping cart functionality
- Product filtering and sorting
- Responsive design for mobile and desktop

### Admin Dashboard

- Product management (CRUD operations)
- Order management
- User management
- Sales analytics and charts
- Data grid for efficient data viewing

### API Backend

- RESTful API architecture
- JWT-based authentication
- MongoDB database integration
- Stripe payment integration
- Secure password encryption
- CORS enabled

## 🛠️ Technology Stack

**Frontend (Client & Admin):**

- React 17
- Material-UI v4
- Redux Toolkit (Client)
- Styled Components
- Axios
- React Router DOM v5
- Recharts (Admin - for analytics)

**Backend (API):**

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Crypto-js for encryption
- Stripe for payments

## 📁 Project Structure

```
Projet/
├── api/              # Backend API server
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── .env         # Environment variables (not in git)
│   └── index.js     # Server entry point
├── client/          # Customer-facing React app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── redux/
│   └── public/
└── vndradmin/       # Admin dashboard React app
    ├── src/
    └── public/
```

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (or local MongoDB installation)
- **Stripe account** (for payment processing)

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Symooomzip/ecommerce-mern-stack.git
cd ecommerce-mern-stack
```

### 2. Backend Setup (API)

```bash
cd api
npm install
```

Create a `.env` file in the `api` directory (use `.env.example` as template):

```env
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
PASS_SEC=your_password_secret_key
JWT_SEC=your_jwt_secret_key
STRIPE_KEY=sk_test_your_stripe_secret_key
PORT=5000
```

**Important:** Replace the placeholder values with your actual credentials:

- Get MongoDB connection string from [MongoDB Atlas](https://cloud.mongodb.com/)
- Get Stripe API key from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
- Generate secure random strings for `PASS_SEC` and `JWT_SEC`

### 3. Client Setup (Customer Storefront)

```bash
cd ../client
npm install
```

### 4. Admin Setup (Admin Dashboard)

```bash
cd ../vndradmin
npm install
```

## 🚀 Running the Application

### Start the Backend API

```bash
cd api
npm start
```

The API server will run on `http://localhost:5000`

### Start the Client (Customer App)

```bash
cd client
npm start
```

The client app will run on `http://localhost:3000`

### Start the Admin Dashboard

```bash
cd vndradmin
npm start
```

The admin dashboard will run on `http://localhost:3001` (or next available port)

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Users

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products

- `GET /api/products` - Get all products
- `GET /api/products/find/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart

- `GET /api/carts/:userId` - Get user cart
- `POST /api/carts` - Create cart
- `PUT /api/carts/:id` - Update cart
- `DELETE /api/carts/:id` - Delete cart

### Orders

- `GET /api/orders` - Get all orders (Admin only)
- `GET /api/orders/:userId` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Payment

- `POST /api/checkout/payment` - Process Stripe payment

## 🔧 Build for Production

### Build Client

```bash
cd client
npm run build
```

### Build Admin

```bash
cd vndradmin
npm run build
```

The production-ready files will be in the `build` folder.

## 🐛 Troubleshooting

### PowerShell Execution Policy Error

If you encounter npm errors on Windows, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Dependency Conflicts

The project uses `.npmrc` files with `legacy-peer-deps=true` to handle React version conflicts. If you still encounter issues:

```bash
npm install --legacy-peer-deps
```

### MongoDB Connection Issues

- Verify your MongoDB connection string is correct
- Ensure your IP address is whitelisted in MongoDB Atlas
- Check that your database user has proper permissions

### Port Already in Use

If port 3000 or 5000 is already in use, you can:

- Stop the process using that port
- Or modify the PORT in `.env` (for API) or let React use the next available port

## 🔒 Security Notes

- **Never commit `.env` files** to version control
- The `.env` file contains sensitive credentials
- Use strong, unique values for `PASS_SEC` and `JWT_SEC`
- Rotate API keys regularly
- Use Stripe test keys for development

## 📝 Known Issues

- Some ESLint warnings in production build (non-breaking)
- Security vulnerabilities in dependencies (run `npm audit fix` to address)
- Cart functionality partially implemented (color/size selection needs Redux integration)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Mohammed Fakir - [@Symooomzip](https://github.com/Symooomzip)

## 🙏 Acknowledgments

- Material-UI for the component library
- Stripe for payment processing
- MongoDB Atlas for database hosting
