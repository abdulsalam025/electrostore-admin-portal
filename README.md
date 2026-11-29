<p align="center">
  <img src="https://readme-typing-svg.pages.dev/?lines=ElectroStore%20%E2%80%94%20E-Commerce%20Admin%20Portal&center=true&vCenter=true&size=42&width=940&height=110&color=7c3aed&font=mono&multiline=true&loop=true&typerSpeed=100" alt="ElectroStore typing animation" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white&logoSize=28" alt="Angular 21" />
  <img src="https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white&logoSize=28" alt="Spring Boot 4.2" />
  <img src="https://img.shields.io/badge/Java-21-E76DC0?style=for-the-badge&logo=openjdk&logoColor=white&logoSize=28" alt="Java 21" />
  <img src="https://img.shields.io/badge/MySQL-8.0-00758F?style=for-the-badge&logo=mysql&logoColor=white&logoSize=28" alt="MySQL 8.0" />
  <img src="https://img.shields.io/badge/Chart.js-4.x-FF6B6B?style=for-the-badge&logo=chartdotjs&logoColor=white&logoSize=28" alt="Chart.js" />
</p>

<br/>

<!-- HERO BANNER (inline static SVG — renders on GitHub) -->
<p align="center">
  <svg width="100%" height="300" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e3a8a"/>
        <stop offset="50%" stop-color="#4f46e5"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="300" fill="url(#hero)"/>
    <circle cx="1260" cy="50" r="150" fill="#ffffff" opacity="0.08"/>
    <circle cx="1340" cy="120" r="80" fill="#ffffff" opacity="0.06"/>
    <circle cx="90" cy="250" r="120" fill="#ffffff" opacity="0.07"/>
    <circle cx="220" cy="180" r="60" fill="#ffffff" opacity="0.05"/>
    <text x="720" y="120" font-family="Segoe UI, Arial, sans-serif" font-size="86" font-weight="800" fill="#ffffff" text-anchor="middle">🚀 ElectroStore</text>
    <text x="720" y="180" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="600" fill="#ffffff" opacity="0.95" text-anchor="middle">E-Commerce Admin Portal</text>
    <text x="720" y="230" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#ffffff" opacity="0.85" text-anchor="middle">Angular 21  ·  Spring Boot 4.2  ·  Java 21  ·  MySQL 8.0  ·  Chart.js</text>
    <g text-anchor="middle">
      <circle cx="555" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="555" y="280" font-size="22" text-anchor="middle">📊</text>
      <circle cx="655" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="655" y="280" font-size="22" text-anchor="middle">🗂️</text>
      <circle cx="755" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="755" y="280" font-size="22" text-anchor="middle">🛍️</text>
      <circle cx="855" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="855" y="280" font-size="22" text-anchor="middle">👥</text>
      <circle cx="955" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="955" y="280" font-size="22" text-anchor="middle">📦</text>
      <circle cx="1055" cy="272" r="24" fill="#ffffff" opacity="0.18"/>
      <text x="1055" y="280" font-size="22" text-anchor="middle">📈</text>
    </g>
  </svg>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/abdulsalam025/electrostore-admin-portal/main/docs/assets/gradient-divider.svg" alt="animated gradient divider" width="100%" />
</p>

<p align="center">
  <strong>📊 Dashboard</strong> &nbsp;·&nbsp; <strong>🗂️ Categories</strong> &nbsp;·&nbsp; <strong>🛍️ Products</strong> &nbsp;·&nbsp; <strong>👥 Customers</strong> &nbsp;·&nbsp; <strong>📦 Orders</strong> &nbsp;·&nbsp; <strong>📈 Reports</strong>
</p>

---

## 🧭 Project Overview

**ElectroStore Admin Portal** is a modern, fully-stacked **admin control center** for an e-commerce store. One polished dashboard manages the entire sales lifecycle — **categories, products, customers, orders, and analytics** — on a production-grade three-tier architecture.

| Layer | Technology | Role |
|:---|:---|:---|
| 🖥️ **Frontend** | **Angular 21** — Standalone components + Signals | Reactive admin UI, charts, 3D-style visuals |
| ⚙️ **Backend** | **Spring Boot 4.2** — REST API | Business logic, validation, JSON payloads |
| 🗄️ **Database** | **MySQL 8.0** | Persistent source of truth for all store data |
| 📊 **Charts** | **Chart.js** | Dashboard trends, doughnuts & analytics visuals |

> 💡 **The idea:** Buses of features into a single clean console — reactive state with Signals, a predictable REST contract, and analytics that always reconcile back to the database.

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph FE["🖥️ Angular 21 — Standalone + Signals"]
        UI1[Dashboard] --- UI2[Categories]
        UI3[Products] --- UI4[Customers]
        UI5[Orders] --- UI6[Reports]
    end

    subgraph BE["⚙️ Spring Boot 4.2 — REST API"]
        API[REST Controllers] --- VAL[Validation & Error Handling]
        VAL --- SVC[Service Layer]
        SVC --- MAP[JPA / Repository]
    end

    subgraph DB["🗄️ MySQL 8.0"]
        T1[(categories)]
        T2[(products)]
        T3[(customers)]
        T4[(orders)]
    end

    UI1 & UI2 & UI3 & UI4 & UI5 & UI6 -->|"HTTP / JSON"| API
    MAP -->|"JDBC / JPA"| T1 & T2 & T3 & T4
```

**Key design decisions**

- **Standalone + Signals** — no NgModule boilerplate, fine-grained reactive UI
- **RESTful contract** — predictable `/api/...` endpoints with loading / success / error states
- **Database as source of truth** — all state lives in MySQL 8
- **Chart.js analytics** — live rendering of database aggregates

## 🧩 6-Module Breakdown

Every module is fully functional — pick any to expand its details.

| # | Module | What it does |
|:---:|:---|:---|
| 📊 | **Dashboard** | KPIs · sales & orders trends · top products · low stock |
| 🗂️ | **Categories** | Full CRUD · 3D visuals · search · pagination |
| 🛍️ | **Products** | 20+ SKUs · studio photography · 3D hover · grid/list · filters |
| 👥 | **Customers** | IDs like `CUST-1001` · order history · INR spend · modals |
| 📦 | **Orders** | Status pipeline · 18% GST · invoice modal |
| 📈 | **Reports** | Date ranges · reconciled revenue · doughnut · CSV export |

<details open>
<summary><h3>📊 1. Dashboard</h3></summary>

The operator's home screen — an instant snapshot of store performance.

- **KPI cards** — revenue, orders, customers, and low-stock counts at a glance
- **Monthly Sales & Orders Trend** — line/area charts powered by **Chart.js**
- **Top Products** — best performers ranked by sales
- **Low Stock** — products nearing reorder, flagged for action

</details>

<details>
<summary><h3>🗂️ 2. Categories Management</h3></summary>

Full lifecycle management of the store's product categories.

- **Complete CRUD** — create, read, update, delete
- **3D visuals** — category cards with a striking 3D-style treatment
- **Search** — instant filtering by name
- **Pagination** — clean navigation across large lists

</details>

<details>
<summary><h3>🛍️ 3. Product Catalogue</h3></summary>

The heart of inventory management.

- **20+ SKUs** — realistic catalogue with stock, pricing & categories
- **Studio photography** — polished product imagery
- **3D hover pop-up** — rich detail card revealed on hover
- **Grid / List view** — switchable layouts
- **Filters** — by category, price, stock status and more

</details>

<details>
<summary><h3>👥 4. Customers Management</h3></summary>

A complete customer directory with spend profiles.

- **Stable IDs** — such as **`CUST-1001`**
- **Order history** — every order in one view
- **Total spend in INR** — lifetime revenue per customer, in ₹
- **Modals** — rich detail views without leaving the list

</details>

<details>
<summary><h3>📦 5. Orders Management</h3></summary>

The full order lifecycle.

- **Status pipeline** — `PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED`, plus `CANCELLED`
- **18% GST** — applied to totals and shown transparently
- **Invoice modal** — professional, printable invoice per order
- **Order details** — line items, customer, totals, status tracking

</details>

<details>
<summary><h3>📈 6. Reports & Analytics</h3></summary>

Data-driven insights for decision-making.

- **Date-range filters** — analyze any business window
- **Reconciled Category Revenue** — **100% rounding reconciliation** so every share totals exactly 100%
- **Status Doughnut** — order status distribution in a clean Chart.js doughnut
- **CSV exports** — download filtered reports for offline use

</details>

<p align="center">
  <img src="https://raw.githubusercontent.com/abdulsalam025/electrostore-admin-portal/main/docs/assets/gradient-divider.svg" alt="animated gradient divider" width="100%" />
</p>

## 🔌 REST API Endpoints

A clean, RESTful API consumed by the Angular frontend.

| Endpoint | Method | Description |
|:---|:---:|:---|
| `/api/categories` | `GET` | List all categories (search & pagination) |
| `/api/categories` | `POST` | Create a new category |
| `/api/categories/{id}` | `GET` | Fetch a single category |
| `/api/categories/{id}` | `PUT` | Update a category |
| `/api/categories/{id}` | `DELETE` | Delete a category |
| `/api/products` | `GET` | List products (filters: category, price, stock) |
| `/api/products` | `POST` | Create a product / SKU |
| `/api/products/{id}` | `GET` | Fetch a product |
| `/api/products/{id}` | `PUT` | Update a product |
| `/api/products/{id}` | `DELETE` | Delete a product |
| `/api/customers` | `GET` | List customers with spend data |
| `/api/customers/{id}` | `GET` | Customer + order history (e.g. `CUST-1001`) |
| `/api/orders` | `GET` | List orders with status & GST totals |
| `/api/orders` | `POST` | Create a new order |
| `/api/orders/{id}` | `GET` | Order with line items & invoice data |
| `/api/orders/{id}` | `PUT` | Update order status (`CONFIRMED`, `SHIPPED`, …) |
| `/api/reports` | `GET` | Revenue & analytics aggregates (category, status, date range) |

> 📦 All responses are standard JSON with validation and error handling — the UI shows dedicated **loading / success / error** states for every call.

## ⚡ Quick Start

Three steps — one per tier.

### 📋 Prerequisites

| Tool | Version |
|:---|:---|
| **Java** | 21+ |
| **Maven** | bundled via `mvnw` |
| **MySQL** | 8.0+ |
| **Node.js** | 20+ (with npm) |
| **Angular CLI** | 21 (via `npx ng`) |

### 🗄️ 1 · Database (MySQL 8)

```bash
mysql -u root -p -e "CREATE DATABASE electrostore;"
mysql -u root -p electrostore < database/schema.sql
mysql -u root -p electrostore < database/data.sql
```

- `schema.sql` — creates all tables
- `data.sql` — seeds sample data (20+ SKUs, `CUST-1001`, orders across all statuses)

> Update the DB credentials in the backend config (`application-local.yml` / `application.yml`) before starting.

### ⚙️ 2 · Backend (Spring Boot 4)

```bat
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

API runs at `http://localhost:8080`.

### 🎨 3 · Frontend (Angular 21)

```bash
npm install --legacy-peer-deps
npx ng serve
```

UI opens at `http://localhost:4200` — sign in and explore all **6 modules**.

## 🗂️ Project Structure

```
ElectroStore-Admin-Portal/
│
├── database/
│   ├── schema.sql              # MySQL 8 tables & constraints
│   └── data.sql                # Seed data (products, customers, orders)
│
├── backend/                    # Spring Boot 4.2 REST API
│   ├── src/main/java/com/electrostore/
│   │   ├── config/             # Profiles, CORS, configuration
│   │   ├── controller/         # REST endpoints (/api/...)
│   │   ├── dto/                # Request/response payloads
│   │   ├── exception/          # Global error handling
│   │   ├── model/              # JPA entities & enums
│   │   ├── repository/         # JPA repositories
│   │   └── service/            # Business logic
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── application-local.yml
│   └── pom.xml
│
├── frontend/                   # Angular 21 Standalone + Signals
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/           # API service, models, interceptors
│   │   │   ├── shared/         # UI components, layout, charts
│   │   │   └── features/
│   │   │       ├── dashboard/
│   │   │       ├── categories/
│   │   │       ├── products/
│   │   │       ├── customers/
│   │   │       ├── orders/
│   │   │       └── reports/
│   │   ├── assets/             # Images & studio photography
│   │   └── environments/
│   ├── angular.json
│   └── package.json
│
├── docs/
│   └── assets/                 # Animated README visuals (SVG)
│       ├── gradient-divider.svg
│       └── wave-footer.svg
│
├── README.md
└── LICENSE
```

## 📄 License

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logo=mit&logoColor=white" alt="MIT License" />
</p>

Released under the **[MIT License](./LICENSE)** — free to use, modify, and distribute. 💜

<br/>

<p align="center">
  <img src="https://raw.githubusercontent.com/abdulsalam025/electrostore-admin-portal/main/docs/assets/wave-footer.svg" alt="animated wave footer" width="100%" />
</p>

<p align="center">
  <strong>Built with Angular 21 · Spring Boot 4.2 · Java 21 · MySQL 8.0 · Chart.js</strong><br/>
  <em>ElectroStore — E-Commerce Admin Portal</em>
</p>
