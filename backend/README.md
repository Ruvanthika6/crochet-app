# Crochet Shop Backend API

A comprehensive Node.js backend for a crochet e-commerce application with MySQL database.

## Features

- **User Management**: Registration, login, profile management
- **Product Management**: CRUD operations for crochet patterns and products
- **Shopping Cart**: Add, update, remove items
- **Order Management**: Create orders, track status, payment handling
- **Authentication**: JWT-based authentication with role-based access
- **Database**: MySQL with proper relationships and constraints

## Database Schema

### Tables:
- **users**: User accounts (customers and admins)
- **categories**: Product categories
- **products**: Crochet patterns and products
- **orders**: Customer orders
- **order_items**: Items within each order
- **cart**: Shopping cart items

## Setup Instructions

### 1. Environment Configuration
Create a `.env` file in the backend directory:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=crochet_shop
DB_PORT=3306
PORT=3001
JWT_SECRET=your_super_secret_jwt_key
FRONTEND_URL=http://localhost:5173
```

### 2. MySQL Setup
1. Install MySQL Server
2. Create a database user with appropriate permissions
3. Update the `.env` file with your MySQL credentials

### 3. Initialize Database
```bash
npm run init-db
```

### 4. Start the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:product_id` - Update cart item quantity
- `DELETE /api/cart/:product_id` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

### Orders
- `GET /api/orders/my-orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `PATCH /api/orders/:id/cancel` - Cancel order

### Admin Endpoints
- `GET /api/users` - Get all users
- `GET /api/orders` - Get all orders
- `PATCH /api/orders/:id/status` - Update order status
- `GET /api/orders/admin/stats` - Get order statistics

## Sample Data

The database initialization includes sample data:
- 5 product categories
- 5 sample crochet patterns/products
- Proper relationships and constraints

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## CRUD Operations Demonstrated

### CREATE
- User registration
- Product creation
- Order placement
- Cart item addition

### READ
- Product listings with filters
- User profiles
- Order history
- Cart contents

### UPDATE
- Product information
- User profiles
- Order status
- Cart quantities

### DELETE
- Product removal
- User deletion
- Cart item removal
- Order cancellation (soft delete)

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation
- SQL injection prevention
- CORS configuration

## Error Handling

- Comprehensive error messages
- HTTP status codes
- Database transaction rollbacks
- Validation errors