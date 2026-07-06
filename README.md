# Exposys Data Labs - Professional Portfolio

A premium, modern, and interactive professional portfolio web application for Exposys Data Labs. Built with a robust full-stack architecture featuring a React-based client and a Node/Express-based backend proxy gateway.

---

## 🚀 Tech Stack

### Frontend (Client)
* **Framework**: React 19 (TypeScript)
* **Build Tool**: Vite
* **Styling**: Tailwind CSS & Vanilla CSS
* **Animations**: Framer Motion
* **Routing**: Wouter
* **State Management**: TanStack Query & tRPC Client
* **UI Components**: Radix UI (Primitives)

### Backend (Server)
* **Gateway/Vite Dev Server**: Node.js & Express (with tRPC adapters)
* **REST API Server**: Node.js & Express
* **Database**: MySQL (with Drizzle ORM)
* **Authentication**: JWT & OAuth integration

---

## 🛠️ Setup and Installation

### Prerequisites
* **Node.js** (v18+ recommended)
* **MySQL Database** running locally or remotely

### Environment Variables
Configure your database and app credentials by setting up the `.env` files.

#### 1. Root Directory `.env`
Create a `.env` file in the root directory:
```env
DATABASE_URL=mysql://<db_user>:<db_password>@localhost:3306/<db_name>
```

#### 2. Server Directory `server/.env`
Create a `.env` file inside the `server/` directory:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=exposys_portfolio
JWT_SECRET=your_jwt_secret
PORT=5000
```

---

## 🏃 Running the Application

To run the application, you need to start both the backend API server and the frontend proxy gateway.

### Step 1: Start the Backend Server
Open a terminal, navigate to the `server` directory, and run the development command:
```bash
cd server
npm run dev
```
*Runs the Express REST API on `http://localhost:5000`.*

### Step 2: Start the Frontend & Gateway
Open a second terminal at the root directory of the project and run:
```bash
npm run dev
```
*Runs the Vite app and Gateway proxy on `http://localhost:3000`.*

Once both servers are running, access the application at **[http://localhost:3000](http://localhost:3000)** (or via your IDE's web preview URL).

---

## 📁 Project Structure

```text
├── client/                 # Frontend React application
│   ├── public/             # Static assets
│   └── src/                # Components, Pages, Hooks, Styles
├── server/                 # Express Backend API Server
│   ├── _core/              # Vite setup, Gateway proxy & OAuth/SDK handlers
│   ├── config/             # DB & Config settings
│   ├── controllers/        # Express request controllers
│   ├── models/             # Database models
│   ├── routes/             # REST API routes
│   └── server.js           # API server entry point
├── shared/                 # Code/types shared between client & server
├── drizzle/                # Database migrations & schemas
└── package.json            # Main workspace dependencies & scripts
```
