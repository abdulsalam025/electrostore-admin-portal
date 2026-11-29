🚀 ElectroStore — E-Commerce Admin Portal
<p align="center"> <img src="https://readme-typing-svg.pages.dev/?lines=ElectroStore%20Admin%20Portal%20%E2%80%94%20E-Commerce%20Control%20Center&center=true&vCenter=true&size=40&width=980&height=110&color=22d3ee&font=mono&multiline=true&loop=true&typerSpeed=110" alt="ElectroStore Admin Portal typing animation" /> </p><p align="center"> <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white&logoSize=28" alt="Angular 21" /> <img src="https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white&logoSize=28" alt="Spring Boot 4.2" /> <img src="https://img.shields.io/badge/Java-21-E76DC0?style=for-the-badge&logo=openjdk&logoColor=white&logoSize=28" alt="Java 21" /> <img src="https://img.shields.io/badge/MySQL-8.0-00758F?style=for-the-badge&logo=mysql&logoColor=white&logoSize=28" alt="MySQL 8.0" /> <img src="https://img.shields.io/badge/Chart.js-4.x-FF6B6B?style=for-the-badge&logo=chartdotjs&logoColor=white&logoSize=28" alt="Chart.js" /> </p><p align="center"> <em>A modern, fully-stacked admin control center for an e-commerce store —<br/> Angular <strong>21</strong> standalone + Signals frontend · Spring Boot <strong>4</strong> REST backend · MySQL <strong>8</strong> database</em> </p><br/><p align="center"> <svg width="100%" height="58" viewBox="0 0 1440 58" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"> <defs> <linearGradient id="animGrad" x1="0" y1="0" x2="1" y2="0"> <stop offset="0%" stop-color="#0ea5e9"> <animate attributeName="stop-color" values="#0ea5e9;#a855f7;#f59e0b;#0ea5e9" dur="9s" repeatCount="indefinite"/> </stop> <stop offset="50%" stop-color="#a855f7"> <animate attributeName="stop-color" values="#a855f7;#f59e0b;#0ea5e9;#a855f7" dur="9s" repeatCount="indefinite"/> </stop> <stop offset="100%" stop-color="#f59e0b"> <animate attributeName="stop-color" values="#f59e0b;#0ea5e9;#a855f7;#f59e0b" dur="9s" repeatCount="indefinite"/> </stop> </linearGradient> </defs> <rect width="1440" height="58" fill="url(#animGrad)"/> </svg> </p>
📖 Table of Contents
<p align="center"> <a href="#-project-overview">🧭 Overview</a> &nbsp;·&nbsp; <a href="#-architecture">🏗️ Architecture</a> &nbsp;·&nbsp; <a href="#-module-breakdown">🧩 Modules</a> &nbsp;·&nbsp; <a href="#-rest-api-endpoints">🔌 REST API</a> &nbsp;·&nbsp; <a href="#-quick-start">⚡ Quick Start</a> &nbsp;·&nbsp; <a href="#-project-structure">🗂️ Structure</a> &nbsp;·&nbsp; <a href="#-license">📄 License</a> </p>
🧭 Project Overview
ElectroStore Admin Portal is a complete admin control center for an e-commerce business. It gives store operators a single, polished dashboard to manage the entire sales lifecycle — categories, products, customers, orders, and analytics — backed by a production-grade three-tier architecture.

Layer	Technology	Role
🖥️ Frontend	Angular 21 — Standalone components + Signals	Reactive admin UI, charts, 3D-style visuals
⚙️ Backend	Spring Boot 4.2 — REST API	Business logic, validation, JSON payloads
🗄️ Database	MySQL 8.0	Persistent source of truth for all store data
📊 Charts	Chart.js	Dashboard trends, doughnuts & analytics visuals
Why ElectroStore? A clean separation of concerns, reactive state with Signals, a well-structured REST contract, and an analytics layer that produces reconciled, self-consistent numbers — every figure you see on screen is traceable back to the database.

🏗️ Architecture
mermaid

flowchart LR
    subgraph FE["🖥️ Frontend — Angular 21 (Standalone + Signals)"]
        UI1[Dashboard] --- UI2[Categories]
        UI3[Products] --- UI4[Customers]
        UI5[Orders] --- UI6[Reports]
    end

    subgraph BE["⚙️ Backend — Spring Boot 4.2 REST API"]
        API[REST Controllers] --- VAL[Validation & Exception Handling]
        VAL --- SVC[Service Layer]
        SVC --- MAP[JPA / Repository]
    end

    subgraph DB["🗄️ Database — MySQL 8.0"]
        T1[(categories)]
        T2[(products)]
        T3[(customers)]
        T4[(orders)]
    end

    UI1 & UI2 & UI3 & UI4 & UI5 & UI6 -->|"HTTP / JSON"| API
    MAP -->|"JDBC / JPA"| T1 & T2 & T3 & T4
Key design decisions

Standalone components + Signals — no NgModule boilerplate, fine-grained reactive UI that updates instantly.
RESTful contract — predictable /api/... endpoints consumed by the frontend with loading / success / error states.
Database as source of truth — all state lives in MySQL 8; the UI never fabricates or duplicates data.
Chart.js analytics — client-side rendering of live database aggregates.
🧩 Module Breakdown
ElectroStore is organized into 6 fully-functional modules, each with its own screens, data flow, and interactions.

<details open> <summary><h3>📊 1. Dashboard</h3></summary>
The operator's home screen — an instant snapshot of store performance.

KPI cards — revenue, orders, customers, and low-stock counts at a glance
Monthly Sales & Orders Trend — line/area charts powered by Chart.js
Top Products — best-selling products ranked by performance
Low Stock — products nearing reorder thresholds, flagged for action
</details><details> <summary><h3>🗂️ 2. Categories Management</h3></summary>
Full lifecycle management of the store's product categories.

Complete CRUD — create, read, update, delete categories
3D visuals — category cards rendered with striking 3D-style visual treatment
Search — instant filtering by category name
Pagination — clean, performant navigation across large category lists
</details><details> <summary><h3>🛍️ 3. Product Catalogue</h3></summary>
The heart of the store's inventory management.

20+ SKUs — a realistic product catalogue with stock, pricing, and categorization
Studio photography — polished product imagery for a premium feel
3D hover pop-up — rich product detail revealed on hover with a 3D-style card effect
Grid / List view — switchable layouts to suit the operator's preference
Filters — filter by category, price range, stock status and more
</details><details> <summary><h3>👥 4. Customers Management</h3></summary>
A complete customer directory with spend profiles.

Customer IDs such as CUST-1001 — stable, human-readable identifiers
Order history — every order a customer has placed, in one view
Total spend in INR — lifetime revenue per customer, formatted in ₹
Modals — rich detail views for customers without leaving the list
</details><details> <summary><h3>📦 5. Orders Management</h3></summary>
Full order lifecycle from placement to delivery.

Status pipeline — PENDING → CONFIRMED → SHIPPED → DELIVERED, plus CANCELLED
18% GST — tax correctly applied to order totals and displayed transparently
Invoice modal — printable, professional invoice for any order
Order details — line items, customer info, totals, and status tracking
</details><details> <summary><h3>📈 6. Reports & Analytics</h3></summary>
Data-driven insights for store decision-making.

Date-range filters — analyze any window of the business
Reconciled Category Revenue — category-level revenue with 100% rounding reconciliation, so every percentage totals exactly 100%
Status Doughnut — order status distribution as a clean Chart.js doughnut
CSV exports — download filtered reports for offline use
</details>
🔌 REST API Endpoints
The backend exposes a clean, RESTful API consumed by the Angular frontend.

Endpoint	Method(s)	Description
/api/categories	GET	List all categories (supports search & pagination)
/api/categories	POST	Create a new category
/api/categories/{id}	GET	Fetch a single category by id
/api/categories/{id}	PUT	Update an existing category
/api/categories/{id}	DELETE	Delete a category
/api/products	GET	List products (filters: category, price, stock, view)
/api/products	POST	Create a new product / SKU
/api/products/{id}	GET	Fetch a single product
/api/products/{id}	PUT	Update a product
/api/products/{id}	DELETE	Delete a product
/api/customers	GET	List customers with spend data
/api/customers/{id}	GET	Fetch a customer + order history (e.g. CUST-1001)
/api/orders	GET	List orders with status & GST totals
/api/orders	POST	Create a new order
/api/orders/{id}	GET	Fetch an order with line items & invoice data
/api/orders/{id}	PUT	Update an order's status (CONFIRMED, SHIPPED, …)
/api/reports	GET	Revenue & analytics aggregates (category, status, date range)
All responses are standard JSON with proper validation and error handling — the frontend renders dedicated loading / success / error states for every call.

⚡ Quick Start
Get ElectroStore running locally in three steps — one per tier.

📋 Prerequisites
Tool	Version
Java	21+
Maven	(bundled via mvnw)
MySQL	8.0+
Node.js	20+ (with npm)
Angular CLI	21 (via npx ng)
1️⃣ Database — MySQL 8
Create an empty database, then load the schema and seed data:

Bash

mysql -u root -p -e "CREATE DATABASE electrostore;"
mysql -u root -p electrostore < database/schema.sql
mysql -u root -p electrostore < database/data.sql
schema.sql — creates all tables (categories, products, customers, orders, …)
data.sql — seeds sample data (20+ SKUs, customers like CUST-1001, and orders across all statuses)
Update your database credentials in the backend's configuration (e.g. application-local.properties / application.yml) before starting.

2️⃣ Backend — Spring Boot 4
From the backend/ directory, launch the REST API with the local profile:

bat

.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
The API starts on http://localhost:8080 and connects to your local MySQL instance.

3️⃣ Frontend — Angular 21
From the frontend/ directory, install dependencies (use --legacy-peer-deps to resolve peer-dependency conflicts) and serve the app:

Bash

npm install --legacy-peer-deps
npx ng serve
The admin UI opens at http://localhost:4200 — open it and log in to explore all 6 modules.

<br/>
🗂️ Project Structure
text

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
│   ├── package.json
│   └── vite/ng config files
│
├── README.md
└── LICENSE
📄 License
<p align="center"> <img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logo=mit&logoColor=white" alt="MIT License" /> </p>
This project is released under the 
MIT License
 — free to use, modify, and distribute. Give credit where it's due 💜

<br/><p align="center"> <svg width="100%" height="120" viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"> <defs> <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0"> <stop offset="0%" stop-color="#0ea5e9"/> <stop offset="50%" stop-color="#a855f7"/> <stop offset="100%" stop-color="#f59e0b"/> </linearGradient> </defs> <g> <animateTransform attributeName="transform" type="translate" values="0 0; -240 0; 0 0" dur="14s" repeatCount="indefinite"/> <path fill="rgba(14,165,233,0.18)" d="M0,70 C240,110 480,20 720,60 C960,100 1200,130 1440,72 L1440,120 L0,120 Z"/> </g> <g> <animateTransform attributeName="transform" type="translate" values="-120 0; 120 0; -120 0" dur="18s" repeatCount="indefinite"/> <path fill="url(#waveGrad)" opacity="0.85" d="M0,88 C200,40 440,120 680,82 C920,44 1160,14 1440,78 L1440,120 L0,120 Z"/> </g> </svg> </p><p align="center"> <strong>Built with Angular 21 · Spring Boot 4.2 · Java 21 · MySQL 8.0 · Chart.js</strong><br/> <em>ElectroStore — E-Commerce Admin Portal</em> </p>
