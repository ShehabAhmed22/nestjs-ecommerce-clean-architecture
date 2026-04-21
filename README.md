<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>

# NestJS E-Commerce Clean Architecture API 🚀

A complete scalable backend REST API built with **NestJS**, **PostgreSQL**, **Prisma ORM**, **JWT Authentication**, **Swagger Documentation**, and **Clean Architecture** principles.

---

## 📌 Features

### 🔐 Authentication
- Register User
- Login User
- Refresh Token
- JWT Authentication
- Role Based Access Control (Admin / User)

### 👤 Users
- Create User
- Get All Users
- Get User By ID
- Update User
- Delete User

### 📦 Products
- Create Product (Admin)
- Get All Products
- Get Product By ID
- Update Product (Admin)
- Delete Product (Admin)

### 🗂 Categories
- Create Category (Admin)
- Get All Categories
- Update Category (Admin)
- Delete Category (Admin)

### 🛒 Cart
- Create Cart
- Get User Cart
- Add Item To Cart
- Remove Item From Cart
- Clear Cart

### 🧾 Orders
- Create Order
- Get All Orders (Admin)
- Order Items Included

### 📄 API Docs
- Swagger UI Included

### 🧱 Architecture
- Clean Architecture
- Repository Pattern
- Dependency Injection
- Scalable Modular Design

---

## 🛠 Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT
- Swagger
- Class Validator
- Passport.js

---

## 📁 Project Structure
## 📁 Project Structure

```bash
src/
├── modules/
│
│   ├── auth/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   └── types/
│   │   ├── infrastructure/
│   │   │   ├── guards/
│   │   │   ├── jwt/
│   │   │   └── strategies/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── auth.module.ts
│
│   ├── users/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── tokens/
│   │   ├── infrastructure/
│   │   │   ├── mappers/
│   │   │   └── persistence/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── user.module.ts
│
│   ├── product/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── tokens/
│   │   ├── infrastructure/
│   │   │   └── persistence/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── product.module.ts
│
│   ├── category/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── tokens/
│   │   ├── infrastructure/
│   │   │   └── persistence/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── category.module.ts
│
│   ├── cart/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── tokens/
│   │   ├── infrastructure/
│   │   │   └── persistence/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── cart.module.ts
│
│   ├── order/
│   │   ├── application/
│   │   │   └── use-cases/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── tokens/
│   │   ├── infrastructure/
│   │   │   └── persistence/
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   └── dtos/
│   │   └── order.module.ts
│
├── shared/
│   ├── common/
│   │   ├── decorators/
│   │   ├── guards/
│   │   ├── filters/
│   │   └── interceptors/
│   │
│   └── infrastructure/
│       └── database/
│           └── prisma/
│               ├── prisma.module.ts
│               └── prisma.service.ts
│
├── app.module.ts
└── main.ts
