# 🚀 Modern Full-Stack E-Commerce Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

An ultra-modern, professional e-commerce platform built with a high-performance tech stack. This application features a sleek glassmorphic UI, robust backend architecture, and seamless inventory management.

---

## ✨ Key Features

- 👤 **Advanced Authentication**: Secure login and registration using JWT and Bcrypt encryption.
- 🛍️ **Dynamic Product Catalog**: Interactive product browsing with high-quality imagery and detailed descriptions.
- 🛒 **Real-Time Shopping Cart**: Smooth persistent cart management for a seamless user experience.
- 📋 **Order Management**: Comprehensive order tracking and history for users.
- 🎨 **Premium UI/UX**: Built with React 19 and Tailwind CSS 4, featuring Lucide icons and responsive design.
- ⚙️ **Robust Backend**: Express 5 powered API with Sequelize ORM for efficient data handling.
- 🐳 **Containerized Setup**: One-command database environment with Docker Compose.

---

## 🛠️ Tech Stack

### Frontend
- **React 19**: Standard for modern UI development.
- **Vite 8**: Ultra-fast build tool and dev server.
- **Tailwind CSS 4**: Next-gen utility-first styling.
- **React Router 7**: Sophisticated client-side routing.
- **Axios**: Promised-based HTTP client for API requests.
- **Lucide React**: Beautiful, consistent icon set.

### Backend
- **Express 5**: Fast, unopinionated web framework for Node.js.
- **Sequelize ORM**: Promise-based Node.js ORM for MySQL.
- **JWT**: Industry-standard secure authentication.
- **Bcrypt**: Professional password hashing.
- **MySQL 8**: Reliable relational database.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Setup the Database**
   Start the MySQL container using Docker:
   ```bash
   docker-compose up -d
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=root
   DB_NAME=ecommerce
   DB_PORT=3310
   JWT_SECRET=your_super_secret_key
   NODE_ENV=development
   ```
   Import seed data:
   ```bash
   npm run data:import
   ```
   Start the backend server:
   ```bash
   npm run dev
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 📱 Project Structure

```text
ecommerce-app/
├── backend/            # Express API, Sequelize models, and controllers
│   ├── config/         # Database configuration
│   ├── routes/         # API endpoints
│   ├── models/         # Database schemas
│   └── seeders/        # Initial data scripts
├── frontend/           # React application with Vite
│   ├── src/            # Components, pages, and hooks
│   └── public/         # Static assets
└── docker-compose.yml  # MySQL infrastructure
```

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ by [Your Name/Company]
</p>
