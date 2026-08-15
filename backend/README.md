# 📊 Project 55 – Dashboard UI + Stats API | Full Stack Dashboard System | Single Repo

<p align="left">

<img src="https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white" alt="React 18.2.0">

<img src="https://img.shields.io/badge/Java-21-E76F00?logo=openjdk&logoColor=white" alt="Java 21">

<img src="https://img.shields.io/badge/Spring%20Boot-3.3.4-6DB33F?logo=springboot&logoColor=white" alt="Spring Boot 3.3.4">

<img src="https://img.shields.io/badge/Recharts-Chart-22B5BF?logo=recharts&logoColor=white" alt="Recharts">

<img src="https://img.shields.io/badge/TailwindCSS-3.4.1-38BDF8?logo=tailwindcss&logoColor=white" alt="TailwindCSS">

<img src="https://img.shields.io/badge/Axios-REST%20Client-D4AF00?logo=axios&logoColor=white" alt="Axios REST Client">

<img src="https://img.shields.io/badge/Apache%20Tomcat-10.1.30-D4AF00?logo=apachetomcat&logoColor=white" alt="Apache Tomcat 10.1.30">

<img src="https://img.shields.io/badge/Status-Completed-20B000" alt="Completed">

</p>

---

# 📖 Project Overview

**Full Stack Dashboard System** is Project 55 of **Tier 6 – Frontend Mastery with React**, developed using **React 18**, **Spring Boot 3.3.4**, **Recharts**, **TailwindCSS 3.4.1**, and **Axios** in a **single monorepo**.

React frontend running on port 3000 communicates with Spring Boot REST API running on port 8099 via Axios HTTP client. Backend provides 3 REST endpoints - `/api/stats`, `/api/orders`, and `/api/users` returning live JSON data. Frontend visualizes it with stat cards, revenue bar chart, and recent orders table.

This single repository contains both **backend** and **frontend** - eliminating double repo management. One clone gives full stack.

**Bug Fixed:** `Whitelabel Error Page 404 for /api/orders and /api/users` - Controller only had `/stats` mapping. Fixed by adding `@GetMapping("/orders")` and `@GetMapping("/users")` with `@CrossOrigin(origins="*")` and sample data.

---

# ✨ Features

- Total Users stat card with 1240 count + 12.5% growth indicator
- Total Revenue stat card with $85600 + growth indicator
- Total Orders stat card with 342 count + growth indicator
- Revenue Overview Bar Chart (Jan-Jun) with Recharts - ResponsiveContainer
- Recent Orders table with Customer, Amount, Status - Live from API
- Live API integration from `localhost:8099`
- Single repo - backend + frontend together
- Axios REST API integration - `http://localhost:8099/api`
- CORS handling with `@CrossOrigin(origins = "*")`
- TailwindCSS responsive styling
- React Hooks - useState, useEffect
- Real-time data fetching
- 3 REST endpoints - `/api/stats`, `/api/orders`, `/api/users`
- Modern card-based dashboard layout

---

# 🛠 Technologies Used

- React 18.2.0 (Create React App)
- Java 21
- Spring Boot 3.3.4
- Recharts 2.12+
- TailwindCSS 3.4.1
- PostCSS + Autoprefixer
- Axios 1.6+
- Spring Web - REST API
- Maven 3.9+
- JavaScript (ES6+)
- Node.js & npm
- Apache Tomcat 10.1.30 (Embedded)
- VS Code / STS / Eclipse IDE

---

# 📂 Project Structure - Single Repo

```text
55-dashboard
│
├── backend
│   ├── src
│   │   └── main
│   │       ├── java
│   │       │   └── com
│   │       │       └── raviteja
│   │       │           └── dashboard
│   │       │               ├── Application.java
│   │       │               │
│   │       │               └── controller
│   │       │                   └── DashboardController.java
│   │       │
│   │       └── resources
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── frontend
│   ├── public
│   │   └── index.html
│   │
│   ├── src
│   │   ├── api
│   │   │   └── api.js
│   │   │
│   │   ├── components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── RevenueChart.jsx
│   │   │   └── RecentOrders.jsx
│   │   │
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css
│   │   └── App.css
│   │
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── package-lock.json
│
├── screenshots
│   ├── demo1.png
│   ├── demo2.png
│   ├── demo3.png
│   └── demo4.png
│
├── .gitignore
└── README.md
```

---

# ▶ How to Run - Single Repo

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/raviteja-dev950/55-dashboard.git
cd 55-dashboard
```

---

## 2️⃣ Run Backend First (Port 8099)

- Open **STS / Eclipse IDE**
- Import the `backend` folder as **Existing Maven Project**
- Verify `backend/src/main/resources/application.properties`

```properties
server.port=8099
spring.application.name=55-dashboard-api
```

- Verify `DashboardController.java`

```java
package com.raviteja.dashboard.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DashboardController {

    @GetMapping("/stats")
    public Map<String, Object> getStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put("totalUsers", 1240);
        stats.put("growth", 12.5);
        stats.put("totalRevenue", 85600);
        stats.put("totalOrders", 342);

        return stats;
    }

    @GetMapping("/orders")
    public List<Map<String, Object>> getOrders() {

        List<Map<String, Object>> orders = new ArrayList<>();

        orders.add(Map.of(
                "id", 1,
                "customer", "Ravi Teja",
                "amount", 250,
                "status", "Paid"
        ));

        orders.add(Map.of(
                "id", 2,
                "customer", "Sai",
                "amount", 120,
                "status", "Pending"
        ));

        orders.add(Map.of(
                "id", 3,
                "customer", "Krishna",
                "amount", 550,
                "status", "Paid"
        ));

        orders.add(Map.of(
                "id", 4,
                "customer", "Arjun",
                "amount", 300,
                "status", "Shipped"
        ));

        return orders;
    }

    @GetMapping("/users")
    public List<Map<String, Object>> getUsers() {

        List<Map<String, Object>> users = new ArrayList<>();

        users.add(Map.of(
                "id", 1,
                "name", "Ravi Teja",
                "email", "ravi@gmail.com"
        ));

        users.add(Map.of(
                "id", 2,
                "name", "Teja",
                "email", "teja@gmail.com"
        ));

        return users;
    }
}
```

- **Run As → Spring Boot App**

- Check logs:

```text
Tomcat initialized with port 8099 (http)
Tomcat started on port 8099 (http) with context path '/'
Started Application in 11.4 seconds
```

- Visit:

```text
http://localhost:8099/api/stats
http://localhost:8099/api/orders
http://localhost:8099/api/users
```

Should return JSON like demo1, demo2, and demo3.

---

## 3️⃣ Run Frontend (Port 3000)

```bash
cd frontend

npm install

npm install axios recharts

npm install -D tailwindcss@3.4.1 postcss autoprefixer

npx tailwindcss init -p
```

Ensure `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}"
    ],
    theme: {
        extend: {}
    },
    plugins: []
};
```

Ensure `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Ensure `src/api/api.js`:

```javascript
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8099/api"
});

export default api;
```

Run:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

Full Dashboard like demo4.

---

## 4️⃣ Application Flow

```text
User (localhost:3000 - React Dashboard UI)
      │
      ▼
React - frontend/src/components/Dashboard.jsx
(useState, useEffect, Axios)
      │
      ├── GET /api/stats
      │      │
      │      ▼
      │   http://localhost:8099/api/stats
      │      │
      │      ▼
      │   backend - DashboardController.getStats()
      │      │
      │      ▼
      │   {
      │      totalUsers: 1240,
      │      growth: 12.5,
      │      totalRevenue: 85600,
      │      totalOrders: 342
      │   }
      │      │
      │      ▼
      │   StatCard x3
      │   Users, Revenue, Orders + Growth
      │
      ├── RevenueChart.jsx
      │      │
      │      ▼
      │   Recharts BarChart
      │   Jan to Jun
      │
      └── RecentOrders.jsx
             │
             ▼
        GET /api/orders
             │
             ▼
        http://localhost:8099/api/orders
             │
             ▼
        backend - DashboardController.getOrders()
             │
             ▼
        [
          Ravi Teja - Paid - $250,
          Sai - Pending - $120,
          Krishna - Paid - $550,
          Arjun - Shipped - $300
        ]
             │
             ▼
        Recent Orders Table
```

---

# 📸 Screenshots

### Demo 1 - Backend Stats API

Spring Boot Stats API running on `localhost:8099/api/stats` - Returns JSON with totalUsers, growth, totalRevenue, and totalOrders.

![Demo 1](screenshots/demo1.png)

---

### Demo 2 - Backend Orders API

Spring Boot Orders API running on `localhost:8099/api/orders` - Returns JSON array of 4 orders.

![Demo 2](screenshots/demo2.png)

---

### Demo 3 - Backend Users API

Spring Boot Users API running on `localhost:8099/api/users` - Returns JSON array of users.

![Demo 3](screenshots/demo3.png)

---

### Demo 4 - Frontend Dashboard UI - Full Stack

Full Stack Dashboard running on `localhost:3000` - Shows 3 stat cards (1240 Users, $85600 Revenue, 342 Orders), Revenue Overview Bar Chart, and Recent Orders table with live data from backend 8099.

![Demo 4](screenshots/demo4.png)

---

# 🧪 API Testing Examples

```bash
# GET Stats
curl http://localhost:8099/api/stats

# GET Orders
curl http://localhost:8099/api/orders

# GET Users
curl http://localhost:8099/api/users
```

### Expected Stats Response

```json
{
    "totalUsers": 1240,
    "growth": 12.5,
    "totalRevenue": 85600,
    "totalOrders": 342
}
```

### Expected Orders Response

```json
[
    {
        "amount": 250,
        "customer": "Ravi Teja",
        "id": 1,
        "status": "Paid"
    },
    {
        "amount": 120,
        "customer": "Sai",
        "id": 2,
        "status": "Pending"
    },
    {
        "amount": 550,
        "customer": "Krishna",
        "id": 3,
        "status": "Paid"
    },
    {
        "amount": 300,
        "customer": "Arjun",
        "id": 4,
        "status": "Shipped"
    }
]
```

### Expected Users Response

```json
[
    {
        "email": "ravi@gmail.com",
        "name": "Ravi Teja",
        "id": 1
    },
    {
        "email": "teja@gmail.com",
        "name": "Teja",
        "id": 2
    }
]
```

**Frontend Testing:**

1. Open `http://localhost:8099/api/stats` - demo1
2. Open `http://localhost:8099/api/orders` - demo2
3. Open `http://localhost:8099/api/users` - demo3
4. Open `http://localhost:3000` - demo4 - Full Dashboard
5. Verify stat cards show 1240, $85600, 342
6. Verify chart shows Jan-Jun bars
7. Verify Recent Orders table shows 4 customers

---

# 🎯 Learning Outcomes

- Understanding Full Stack Dashboard architecture in Single Repo - Monorepo
- Creating REST APIs with Spring Boot `@RestController`
- Implementing `@RequestMapping` and `@GetMapping` for 3 endpoints
- Configuring CORS with `@CrossOrigin(origins = "*")` for React integration
- Using Axios instance with baseURL
- Fetching data with `useEffect` and `useState`
- Creating reusable components - `StatCard.jsx`
- Using Recharts for data visualization - `BarChart`, `Bar`, `XAxis`, `YAxis`, `Tooltip`, `ResponsiveContainer`
- Building responsive UI with TailwindCSS 3.4.1
- Running two servers simultaneously - Port 3000 and 8099
- Handling JSON data between React and Java
- Debugging Whitelabel Error Page 404 - missing mappings
- Fixing missing API endpoints
- Creating professional Single Repo structure - `backend/` + `frontend/`
- Creating README with badges and screenshots
- Managing React props and component composition
- Understanding monorepo vs separate repos

---

# 🚀 Future Enhancements

- 📈 Add Line Chart and Pie Chart for revenue breakdown
- 🔍 Add Search and Filter for Recent Orders table
- 📄 Add pagination for orders
- 🌗 Add Dark / Light theme toggle
- 🔐 Add JWT Authentication for protected dashboard
- 👤 Add Users management page with `/api/users` integration
- 📊 Add Real-time data with WebSocket
- 🐬 Switch in-memory data to MySQL with JPA + H2
- ☁ Deploy Frontend to Vercel and Backend to Render - Single repo deploy
- 🧪 Add Jest + React Testing Library tests
- 📱 Make fully mobile responsive with sidebar navigation
- ⏰ Add date range filter for Revenue chart
- 📁 Add Docker Compose for one-click run of backend + frontend

---

# 👨‍💻 Author

**Ravi Teja**

**Java Full Stack Developer**

**100 Java Full Stack Projects Challenge**

**Project 55 / 100**

**Tier 6 – Frontend Mastery with React**

**Monorepo - Backend + Frontend**

---

## ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub.

**Single Repo:** [55-dashboard](https://github.com/raviteja-dev950/55-dashboard)

**Backend:** `backend/` - Port 8099

**Frontend:** `frontend/` - Port 3000