# ElectroStore — E-Commerce Product Catalogue and Order Administration System

<p align="center">
  <img src="https://readme-typing-svg.pages.dev/?lines=ElectroStore%20%E2%80%94%20E-Commerce%20Admin%20Portal&center=true&vCenter=true&size=42&width=940&height=110&color=7c3aed&font=mono&multiline=true&loop=true&typerSpeed=100" alt="ElectroStore typing animation" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21.2-DD0031?style=for-the-badge&logo=angular&logoColor=white&logoSize=28" alt="Angular 21" />
  <img src="https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white&logoSize=28" alt="Spring Boot 4.2" />
  <img src="https://img.shields.io/badge/Java-21-E76DC0?style=for-the-badge&logo=openjdk&logoColor=white&logoSize=28" alt="Java 21" />
  <img src="https://img.shields.io/badge/MySQL-8.0-00758F?style=for-the-badge&logo=mysql&logoColor=white&logoSize=28" alt="MySQL 8.0" />
  <img src="https://img.shields.io/badge/Chart.js-4.6-FF6B6B?style=for-the-badge&logo=chartdotjs&logoColor=white&logoSize=28" alt="Chart.js" />
</p>

<p align="center">
  <em><strong>ElectroStore</strong> is an administrative product catalogue and order management portal —<br/>
  a full-stack system built with <strong>Angular 21</strong>, <strong>Spring Boot 4</strong>, <strong>Java 21</strong> and <strong>MySQL 8</strong>.</em>
</p>

<p align="center">
  <img src="docs/assets/gradient-divider.svg" alt="animated gradient divider" width="100%" />
</p>

> **Important scope note:** ElectroStore is an **admin / back-office portal**, not a customer-facing shopping website. It is used by a store administrator to manage the catalogue (categories, products), customers, sales orders, billing with GST, and reporting — all from a single dashboard.

---

## Table of Contents

- [1. Project Introduction](#1-project-introduction)
- [2. Project Overview](#2-project-overview)
- [3. Technology Stack](#3-technology-stack)
- [4. System Architecture](#4-system-architecture)
- [5. Frontend Documentation](#5-frontend-documentation)
- [6. UI Design System](#6-ui-design-system)
- [7. Animations and Interactions](#7-animations-and-interactions)
- [8. Dashboard Functionality](#8-dashboard-functionality)
- [9. Product Management](#9-product-management)
- [10. Category Management](#10-category-management)
- [11. Customer Management](#11-customer-management)
- [12. Order Management](#12-order-management)
- [13. Database Documentation](#13-database-documentation)
- [14. Backend Architecture](#14-backend-architecture)
- [15. REST API Documentation](#15-rest-api-documentation)
- [16. Installation Requirements](#16-installation-requirements)
- [17. Database Setup](#17-database-setup)
- [18. Complete Project Setup](#18-complete-project-setup)
- [19. How to Run the Project](#19-how-to-run-the-project)
- [20. Testing](#20-testing)
- [21. Postman Documentation](#21-postman-documentation)
- [22. Reports and Analytics](#22-reports-and-analytics)
- [23. Project Folder Structure](#23-project-folder-structure)
- [24. Configuration and Environment Variables](#24-configuration-and-environment-variables)
- [25. Troubleshooting](#25-troubleshooting)
- [26. Security and Data Integrity](#26-security-and-data-integrity)
- [27. Performance and Maintainability](#27-performance-and-maintainability)
- [28. Git and GitHub](#28-git-and-github)
- [29. Future Enhancements](#29-future-enhancements)
- [30. Academic Project Information](#30-academic-project-information)
- [31. UI Overview](#31-ui-overview)
- [32. Known Issues and Verification Notes](#32-known-issues-and-verification-notes)
- [33. Conclusion](#33-conclusion)

---

## 1. Project Introduction

| Attribute | Detail |
|:---|:---|
| **Project Name** | ElectroStore |
| **Project Title** | E-Commerce Product Catalogue and Order Administration System |
| **Project Type** | Full-Stack Web Application |
| **Domain** | Retail / E-Commerce |
| **Frontend** | Angular 21 (Standalone components + Signals) |
| **Backend** | Java 21 · Spring Boot 4.2 (REST API) |
| **Database** | MySQL 8 (InnoDB) |
| **Build Tool** | Maven (Spring Boot Maven Wrapper) |
| **UI Framework** | Bootstrap 5 + Bootstrap Icons |
| **Charts** | Chart.js 4 |
| **Development Environment** | Visual Studio Code |

### 1.1 Project Description

**ElectroStore** is a complete administrative portal for an electronics retail business. It provides a single, modern console from which a store administrator can manage every operational aspect of the business: the **product catalogue** (categories and SKUs), the **customer directory**, the **order lifecycle** (with GST billing), and **reports & analytics**. The system is structured as a classic three-tier application: an Angular presentation layer, a Spring Boot REST backend, and a MySQL database that acts as the single source of truth for all data.

### 1.2 Purpose of the Application

The purpose of ElectroStore is to replace scattered, manual store-management tasks with one integrated, data-driven admin console:

- Centralise catalogue, customer and order data in one place.
- Automate price, tax and stock calculations so totals are always correct.
- Give the administrator instant visibility of store performance through KPIs and charts.
- Keep the database as the authoritative store of every record, with referential integrity enforced by constraints.

### 1.3 Problems It Solves

- **Manual, error-prone totals** — line totals, subtotals, tax and grand totals are calculated and stored by the backend using `BigDecimal`, eliminating spreadsheet or hand-calculation mistakes.
- **No single view of the business** — dashboard KPIs and reports aggregate data across categories, customers and orders in real time from the database.
- **Stock inconsistency** — stock is validated before an order is confirmed and is deducted/restored atomically as orders move through their status lifecycle.
- **Poor data integrity** — duplicate SKUs, customer codes and emails, invalid references and orphan records are prevented by unique constraints, foreign keys and service-layer validation.

### 1.4 Main Objectives

1. Implement a relational database (MySQL 8, 3NF) modelling categories, products, customers, sales orders and order items.
2. Build a REST API that exposes CRUD operations plus order-specific workflows (items, status transitions, totals).
3. Build a responsive admin UI with six modules: Dashboard, Categories, Products, Customers, Orders and Reports & Analytics.
4. Enforce business rules in the service layer: duplicate prevention, stock validation, GST calculation, order-status transitions.
5. Present analytics with Chart.js and allow CSV export of key report data.

### 1.5 Target Users

- **Store administrator / manager** — the primary user, responsible for catalogue, customers, orders and reporting.
- **Developers** — as a reference implementation of a three-tier full-stack architecture for learning and extension.

### 1.6 Project Scope

**In scope:** dashboard analytics, category management, product catalogue management, customer management, order management with GST, reporting with charts and CSV export, relational database design, REST API.

**Out of scope (not implemented):** customer-facing storefront, user authentication/login, role-based access control, payment gateway, product image upload, PDF invoice generation, cloud deployment.

### 1.7 Key Features

- 📊 **Dashboard** with KPI cards, monthly sales trend and order-status distribution
- 🗂️ **Categories** — full CRUD with duplicate prevention and safe deletion rules
- 🛍️ **Products** — 30 seeded SKUs, grid/list views, filters, 3D-style card animations
- 👥 **Customers** — searchable directory with order history and total spend in INR
- 📦 **Orders** — full lifecycle: create, confirm, ship, deliver, cancel — with 18% GST and stock handling
- 📈 **Reports** — date-range analytics, category revenue with 100% reconciliation, CSV export

### 1.8 Technologies Used

Angular 21 · Spring Boot 4.2 · Java 21 · MySQL 8 · Maven · Bootstrap 5 · Bootstrap Icons · Chart.js 4 · Visual Studio Code

## 2. Project Overview

ElectroStore is a three-tier system. The Angular frontend communicates with the Spring Boot backend over HTTP/JSON; the backend persists and retrieves all data from MySQL using Spring Data JPA. The backend is the only component that performs business calculations — the frontend renders what the database returns.

### 2.1 Complete Workflow

1. **Administrator opens the application** — the Angular app loads at `http://localhost:4200` and defaults to the Dashboard.
2. **Dashboard displays business statistics** — KPIs (products, customers, orders, sales), status counts, monthly trend and top products are loaded from `GET /api/dashboard/summary`.
3. **Administrator manages categories** — creates, edits, searches and deletes categories via `/api/categories`.
4. **Administrator creates and manages products** — adds SKUs with price, stock and category; filters and searches via `/api/products`.
5. **Administrator registers customers** — adds customers with codes like `CUST-0001`, validated via `/api/customers`.
6. **Administrator creates sales orders** — selects a customer, adds one or more products with quantities via `POST /api/orders`; the order starts as `PENDING`.
7. **Order items are associated with products** — each item stores the product, quantity, the unit price at the time of ordering and the computed line total.
8. **Backend calculates order totals** — subtotal, tax (18% GST) and grand total are computed with `BigDecimal` and stored on the order.
9. **Stock is validated and updated according to order status** — confirming an order validates and deducts stock; cancelling a confirmed order restores it.
10. **Reports display sales, orders, products and customer information** — analytics are computed from the database and rendered with Chart.js, with CSV export.

### 2.2 Workflow Diagram

```mermaid
flowchart TD
    A[Admin opens Angular app] --> B[Dashboard loads KPIs from /api/dashboard/summary]
    B --> C{Admin action}
    C -->|Manage catalogue| D[Categories CRUD via /api/categories]
    C -->|Manage inventory| E[Products CRUD via /api/products]
    C -->|Manage buyers| F[Customers CRUD via /api/customers]
    C -->|Process sales| G[Create order via POST /api/orders]
    G --> H[Order starts as PENDING with items + totals]
    H --> I{Status transition}
    I -->|Confirm| J[Validate & deduct stock → CONFIRMED]
    I -->|Cancel from PENDING| K[CANCELLED]
    J -->|Ship| L[SHIPPED]
    L -->|Deliver| M[DELIVERED - terminal]
    J -->|Cancel before shipping| N[Restore stock → CANCELLED]
    I -->|Invalid transition| O[409 Conflict]
    D & E & F & G --> P[(MySQL 8 - electrostore_db)]
    B --> P
```

## 3. Technology Stack

| Category | Technology | Version (as used) | Purpose | Where It Is Used | Why Selected |
|:---|:---|:---|:---|:---|:---|
| **Frontend framework** | Angular | `21.2.x` (`^21.2.0` core, `^21.2.31` CLI/build) | Component-based SPA UI | `frontend/src/app` | Modern standalone components + Signals; strong typing; built-in tooling |
| **Frontend language** | TypeScript | `~5.9.2` | Type-safe frontend code | All `.ts` files | Compile-time error detection; interfaces mirror backend DTOs |
| **State management** | Angular Signals | part of Angular 21 | Reactive, fine-grained state | `signal()`, `computed()` in all pages | Minimal, lightweight reactivity without external state libraries |
| **UI framework** | Bootstrap | `^5.3.9` | Responsive layout, components | `frontend/src/styles.css` (`@import "bootstrap/dist/css/bootstrap.min.css"`) | Fast, consistent, responsive grid and components |
| **Icons** | Bootstrap Icons | `^1.13.2` | Icon set | `bi bi-*` classes across templates | Consistent vector icons that match Bootstrap |
| **Charts** | Chart.js | `^4.6.2` | Dashboard & reports visualisations | Dashboard and Reports components (`chart.js/auto`) | Lightweight, well-documented, canvas-based charts |
| **HTTP client** | Angular `HttpClient` (with fetch backend) | part of Angular | API communication | `frontend/src/app/services/api.service.ts` | Native, observable-based HTTP |
| **Backend framework** | Spring Boot | `4.2.0` (Maven parent) | REST API & dependency injection | `backend/` | Rapid REST development, auto-configuration, embedded server |
| **Backend language** | Java | `21` (`<java.version>21</java.version>`) | Backend implementation | `backend/src/main/java` | LTS release with virtual threads and modern language features |
| **Persistence** | Spring Data JPA (Hibernate) | managed by Boot | ORM / repository layer | `repository/` interfaces | Declarative repository methods + JPQL for complex searches |
| **Database** | MySQL | `8.0` (connector `mysql-connector-j`) | Relational storage, InnoDB | `database/schema.sql`, `application-local.properties` | Widely used, robust transactions, FK/CHECK support |
| **Build tool** | Maven (via `mvnw` wrapper) | wrapper-managed | Backend build & dependency resolution | `backend/pom.xml`, `backend/mvnw.cmd` | Standard Java build tool; wrapper ensures consistent Maven version |
| **Backend utilities** | Lombok | optional dependency | Reduce boilerplate (`@Getter/@Setter`, `@Data`, `@RequiredArgsConstructor`) | Entities, DTOs, services | Less boilerplate, fewer mistakes |
| **Validation** | Jakarta Bean Validation | `spring-boot-starter-validation` | Request validation | `@Valid` + `@NotBlank`, `@Pattern`, `@Size` in DTOs | Declarative, standard validation with structured error responses |
| **Test framework (backend)** | JUnit 5 + Spring Boot Test | `spring-boot-starter-*-test` | Backend tests | `backend/src/test` | Standard, integrated testing |
| **Test framework (frontend)** | Vitest (Angular unit-test builder) | `^4.0.8` + `jsdom` | Frontend unit tests | `app.spec.ts` | Fast modern test runner used by Angular's unit-test builder |
| **Code quality** | Prettier | `^3.8.1` | Formatting | `.prettierrc` | Consistent formatting |
| **Dev server (frontend)** | Angular CLI dev server | via `npx ng serve` | Frontend dev server | `angular.json` | Zero-config dev server with HMR |
| **IDE** | Visual Studio Code | — | Development environment | `.vscode/` (tasks, launch configs) | Lightweight, excellent Java/Angular extensions |

## 4. System Architecture

### 4.1 Architecture Overview

ElectroStore follows a **three-tier, layered architecture**:

```mermaid
flowchart TB
    subgraph FE["Presentation Layer - Angular 21 (Standalone + Signals)"]
        PAGES["Pages: Dashboard · Categories · Products<br/>Customers · Orders · Reports"]
        SERVICES["ApiService (HttpClient, RxJS Observables)"]
        MODELS["TypeScript interfaces (models)"]
        PAGES --> SERVICES --> MODELS
    end

    subgraph BE["Application Layer - Spring Boot 4.2 REST API"]
        CONTROLLERS["@RestController (8 controllers)"]
        SERVICE["@Service business logic (6 services)"]
        REPOS["Spring Data JPA repositories (5)"]
        DTO["DTOs + Bean Validation"]
        EXC["GlobalExceptionHandler + ApiError"]
        CONTROLLERS --> SERVICE --> REPOS
        DTO --> CONTROLLERS
        EXC -.handles.-> CONTROLLERS
    end

    subgraph DB["Data Layer - MySQL 8 (InnoDB)"]
        T1[("categories")]
        T2[("products")]
        T3[("customers")]
        T4[("sales_orders")]
        T5[("order_items")]
    end

    FE -->|"HTTP / JSON (CORS enabled)"| BE
    REPOS -->|"JDBC / Hibernate"| DB
    CORS["CorsConfig<br/>allows localhost:4200 → /api/**"] -.-> CONTROLLERS
```

### 4.2 Layer Responsibilities

| Layer | Components | Responsibilities |
|:---|:---|:---|
| **Presentation** | Angular standalone components, Signals, `ApiService` | Render UI, capture user input, call the API, show loading/empty/error states, render Chart.js visuals |
| **REST API** | 8 `@RestController` classes | Map HTTP requests to service calls, validate request bodies (`@Valid`), return correct status codes |
| **Business logic** | 6 `@Service` classes | Duplicate checks, stock validation/deduction/restoration, total calculations, status-transition rules, dashboard aggregation |
| **Persistence** | 5 JPA repositories | CRUD + custom JPQL search queries; transactions via `@Transactional` |
| **Data** | MySQL 8 InnoDB | 5 tables with primary keys, foreign keys, unique and CHECK constraints, indexes |

### 4.3 Request–Response Lifecycle (Example: Creating a Product)

1. The administrator clicks **Add Product** and submits the form in the Products page.
2. The component builds a `Product` object and calls `apiService.createProduct(product)` → `POST /api/products` with a JSON body.
3. Spring's dispatcher servlet routes the request to `ProductController.create(...)`.
4. `@Valid` triggers `ProductDto` validation. If invalid, `GlobalExceptionHandler` returns **400** with field errors. If the SKU already exists, `ProductService` throws `BusinessConflictException` → **409**.
5. `ProductService.create()` loads the category (404 if missing), maps the DTO to the `Product` entity and saves it via `ProductRepository`.
6. The controller returns **201 Created** with the created `ProductDto`.
7. The Angular service's observable resolves; the component shows a success message and reloads the product list.

## 5. Frontend Documentation

### 5.1 Overview

The frontend is an **Angular 21 single-page application** using **standalone components** (no NgModules) and **Signals** for state. Routing is configured in `app.routes.ts`; all HTTP communication is centralised in a single `ApiService`. UI styling uses **Bootstrap 5** + **Bootstrap Icons** with a custom design-system stylesheet (`styles.css`, `app.css`) and per-component styles.

### 5.2 Routing (`app.routes.ts`)

| Path | Component | Page Title |
|:---|:---|:---|
| `''` | redirect → `dashboard` | — |
| `/dashboard` | `DashboardComponent` | Dashboard \| ElectroStore |
| `/categories` | `CategoriesComponent` | Categories \| ElectroStore |
| `/products` | `ProductsComponent` | Products \| ElectroStore |
| `/customers` | `CustomersComponent` | Customers \| ElectroStore |
| `/orders` | `OrdersComponent` | Orders \| ElectroStore |
| `/reports` | `ReportsComponent` | Reports \| ElectroStore |
| `**` | redirect → `dashboard` | — |

The root `App` component renders a persistent shell: a **sidebar** (brand, navigation, quick stats, admin profile) plus a **header** (page title/subtitle, global search, notifications). Page titles/subtitles are set reactively from the route via `NavigationEnd`.

### 5.3 Application Bootstrap (`app.config.ts`)

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    { provide: LOCALE_ID, useValue: 'en-IN' }   // Indian locale for currency formatting
  ]
};
```

### 5.4 Modules / Pages

#### Dashboard (`pages/dashboard/dashboard.component.ts`)

- **Purpose:** Store-at-a-glance performance overview.
- **Main UI sections:** Hero welcome banner; four KPI cards (Total Products, Total Customers, Total Orders, Total Sales in ₹); Monthly Sales Trend chart (bar + line combo with 6M/12M period toggle); Orders-by-Status doughnut; Quick Action tiles; Recent Orders list; Top Products.
- **Data displayed:** All figures come from `GET /api/dashboard/summary`.
- **API communication:** `apiService.getDashboardSummary()`.
- **Loading states:** Skeleton shimmer placeholders for KPI cards while loading.
- **Error handling:** Dismissible red error alert with a **Retry** button that re-calls the summary.
- **Interactions:** KPI cards are links to their respective modules; period toggle re-renders the trend chart; hover animations on KPI cards and banner product images.
- **Responsive:** Cards wrap from 4-up (`xl`) down to 2-up on small screens.

#### Categories (`pages/categories/categories.component.ts`)

- **Purpose:** Create, read, update and delete product categories.
- **Main UI sections:** Category list (3D-style cards showing category name, description, product count, active badge), search box, add/edit modal form.
- **User interactions:** Search filters by name; add/edit opens a modal with a form; delete asks confirmation; inactive categories are flagged.
- **Forms and validation:** Category name (required, 2–100 chars) and description (≤500 chars) — validated on the backend via `CategoryDto`.
- **API communication:** `GET/POST/PUT/DELETE /api/categories` (`getCategories`, `createCategory`, `updateCategory`, `deleteCategory`).
- **Loading / empty / error states:** Loading spinner/skeleton, empty-state message when no categories match, success/error alerts on operations.
- **Responsive:** Grid of cards that collapses to a single column on mobile.

#### Products (`pages/products/products.component.ts`)

- **Purpose:** Manage the product catalogue (SKUs, pricing, stock, images).
- **Main UI sections:** Four KPI cards (Total Products, Active Products, Low Stock, Categories); left **filter sidebar** (category radio list, low-stock checkbox, search); right product area with **Grid / List** toggle and product cards (studio-style product imagery with 3D hover pop-up); add/edit form (inline card form).
- **User interactions:** Filter by category/stock/search; switch grid/list; hover a card to see the enlarged 3D-style pop-up; add/edit/deactivate products; delete with confirmation.
- **Forms and validation:** Reactive form (`FormBuilder` + `Validators`) with SKU, name, brand, category, price, stock, description, image URL; backend re-validates everything via `ProductDto` (SKU pattern `^[A-Z]{2,5}-\d{4,6}$`, price > 0, stock ≥ 0).
- **API communication:** `getProducts(page, size, search, categoryId)`, `getAllProducts()`, `createProduct`, `updateProduct`, `deleteProduct`.
- **Loading / empty / error states:** Skeleton cards, empty-state placeholder, dismissible success/error alerts.
- **Responsive:** Filter sidebar stacks above the grid below `lg`.

#### Customers (`pages/customers/customers.component.ts`)

- **Purpose:** Directory of registered customers with spend profiles.
- **Main UI sections:** Customer table/cards (code `CUST-xxxx`, name, email, phone, total orders, total spend in INR, status badge); search box; add/edit modal; detail modal showing **order history**.
- **User interactions:** Search by name/email/phone/code; open a customer's order-history modal; add/edit/deactivate customers; delete with confirmation.
- **Forms and validation:** Customer code pattern `CUST-\d{4,6}`, valid email, 10-digit Indian mobile (`^[6-9]\d{9}$`), addresses 5–300 chars — enforced via `CustomerDto`.
- **API communication:** `getCustomers(page, size, search)`, `getAllCustomers()`, `createCustomer`, `updateCustomer`, `deleteCustomer`.
- **Loading / empty / error states:** Pagination loading, empty state, modal-based detail views, success/error alerts.
- **Responsive:** Tables convert to cards on small screens.

#### Orders (`pages/orders/orders.component.ts`)

- **Purpose:** Create and process customer orders through their lifecycle.
- **Main UI sections:** Hero banner; five KPI cards (Total Orders, Confirmed, Processing, Cancelled, Total Sales); toolbar with search, status filter and date filter; order list/table with status badges; **create-order modal** (pick customer, add multiple products with quantities, live line totals, subtotal/tax/grand total preview); **invoice modal**; status action buttons (Confirm, Ship, Deliver, Cancel).
- **User interactions:** Search orders; filter by status and date range; open an order to view line items and totals; change order status; print/view invoice; delete PENDING/CANCELLED orders.
- **Forms and validation:** Order creation posts `{ customerId, items: [{ productId, quantity }] }`; quantities validated backend-side (≥1, stock availability, active product).
- **API communication:** `getOrders(page, size, status)`, `getOrderById(id)`, `createOrder`, `updateOrderStatus(id, status)`, `deleteOrder`, plus order-item operations (`addOrderItem`, `updateOrderItem`, `deleteOrderItem`).
- **Loading / empty / error states:** Skeleton/loading indicators, empty order state, error alerts.
- **Responsive:** KPI cards reflow; table scrolls horizontally on narrow screens.

#### Reports & Analytics (`pages/reports/reports.component.ts`)

- **Purpose:** Business analytics with date-range filtering and CSV export.
- **Main UI sections:** Hero banner; compact **date-range filter bar** (All Time, This Month, Last Month, This Year, Custom date inputs); four KPI cards; Monthly Sales & Orders Trend chart (bar + line); Orders-by-Status doughnut with legend; **Category Revenue** table with reconciled percentages (totals exactly 100%); Top Products; recent orders.
- **User interactions:** Switch period presets or pick a custom date range; charts re-render; export buttons download CSV files (products, customers, categories, orders); toast confirms each export.
- **API communication:** `getOrders()`, `getProducts(0, 100)`, `getCustomers()`, `getCategories()` — the page then computes filtered statistics locally with Signals/`computed` and renders Chart.js. (Note: the frontend service also declares `getSalesByCategory`, `getLowStockProducts`, `getTopProducts` methods that target report endpoints — see [Section 32: Known Issues](#32-known-issues-and-verification-notes)).
- **Loading / empty / error states:** Charts render only in the browser (guarded with `isPlatformBrowser`), toast notifications, empty-data handling.
- **Responsive:** Cards and charts reflow below `xl`/`md` breakpoints.

### 5.5 Services and HTTP Communication

All HTTP calls are centralised in **`ApiService`** (`providedIn: 'root'`). It uses `HttpClient` with the base URL from `environment.ts`:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api'
};
```

The service exposes typed methods per resource (categories, products, customers, orders, order items, config, dashboard, reports) returning RxJS `Observable`s that components subscribe to with `next`/`error` handlers.

### 5.6 Forms Strategy

- **Template-driven (ngModel)** for filters, search boxes and quick forms (products, customers, orders, categories pages).
- **Reactive forms** (`ReactiveFormsModule`, `FormBuilder`, `Validators`) for the product add/edit form.
- Backend validation is always the final authority (`@Valid` on every write endpoint).

### 5.7 Reusable Components

The app is intentionally built with **standalone page components** plus shared shell markup in `app.html`/`app.css`. There are no separate shared UI components currently — the shell (sidebar, header, notifications) lives in the root `App` component, and each page owns its markup and styles.

## 6. UI Design System

### 6.1 Brand Identity

ElectroStore uses a **navy / indigo / violet** theme: a deep navy sidebar with a violet-indigo gradient accent system on a light grey-blue canvas. The visual identity is "modern retail admin console": soft cards, rounded corners, subtle shadows and violet accent gradients.

### 6.2 Colour Palette (actual values from `frontend/src/styles.css`)

| CSS Variable | HEX | Usage |
|:---|:---|:---|
| `--es-navy` | `#11152F` | Primary brand navy (sidebar text, brand) |
| `--es-indigo` | `#5145CD` | Indigo accent |
| `--es-violet` | `#7C3AED` | Primary violet accent (buttons, active states, charts) |
| `--es-bg` | `#F6F7FB` | App background |
| `--es-surface` | `#FFFFFF` | Card/panel surfaces |
| `--es-text` | `#0F172A` | Primary text |
| `--es-muted` | `#475569` | Secondary text |
| `--es-border` | `#E2E8F0` | Borders |

**Additional inline values used across components:**

| Colour | HEX | Usage |
|:---|:---|:---|
| Sidebar gradient (top → bottom) | `#0B1025` → `#111936` | Sidebar background |
| Sidebar radial glow | `rgba(113, 56, 242, 0.22)` | Sidebar decorative glow |
| Active nav gradient | `#7138F2` → `#9333EA` | Active menu item |
| Brand text accent | `#B56CFF` | "Store" in the wordmark |
| Hero gradient (dashboard) | `#2d1b69` → `#5b21b6` → `#7c3aed` | Welcome banner |
| Hero gradient (orders/reports) | `#3b28cc` → `#5b21b6` → `#7c3aed` | Page hero banners |
| Trend chart bars | `#7c3aed` | Sales revenue bars |
| Trend chart line | `#2563eb` | Orders line |
| Status doughnut | `#16a34a`, `#2563eb`, `#06b6d4`, `#f59e0b`, `#dc2626` | CONFIRMED, SHIPPED, DELIVERED, PENDING, CANCELLED |

### 6.3 Typography

- **Font family:** `"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (body, `styles.css`).
- **Numerals:** `.tabular-nums` class (`font-variant-numeric: tabular-nums`) keeps KPI numbers aligned.
- **Icons:** Bootstrap Icons (`bi bi-*`).

### 6.4 Layout

- **Sidebar:** fixed, `268px` wide (collapses to `76px`), full-height, navy gradient background with a right border `rgba(255,255,255,0.06)`, `z-index: 1040`. Below `992px` it becomes an off-canvas drawer (`left: -280px`) toggled with a backdrop.
- **Header:** sticky top bar with toggle button, page title + subtitle, global search (with `Ctrl K` hint) and notifications bell.
- **Main area:** `margin-left: 268px` (adjusts with sidebar collapse), min-height `100vh`, background `--es-bg`.

### 6.5 Components

- **Cards:** white surface, `1px` border (`--es-border`), `16px` radius (`--es-radius-lg`), `--es-shadow-sm`; hover lift on KPI cards.
- **Buttons:** Bootstrap buttons (`btn-primary`, `btn-light`, outline variants), pill-rounded (`rounded-pill`) for filter chips; icon-only action buttons (`32px` rounded squares in products).
- **Tables:** Bootstrap tables inside cards; horizontal scroll on small screens; status rendered as coloured badges.
- **Forms:** Bootstrap form controls; input groups with search icons; `form-control-sm` density in filter panels.
- **Modals:** Bootstrap modals for add/edit forms (categories, customers) and order creation / invoice / detail views.
- **Badges:** pill badges for order status (colour-coded) and quick-stat chips in the sidebar.
- **Icons:** Bootstrap Icons throughout (cart, layers, box, people, chart, bell, etc.).

### 6.6 Spacing, Radius, Shadows, Breakpoints

| Token | Value |
|:---|:---|
| Radius — small / medium / large / XL | `8px` / `12px` / `16px` / `20px` |
| Shadow — small / medium | `0 1px 3px rgba(15,23,42,0.06)` / `0 8px 20px rgba(15,23,42,0.08)` |
| Card hover shadow | `0 20px 40px rgba(109,40,217,0.22)` (violet tint) |
| Responsive breakpoints | Bootstrap defaults; sidebar behaviour changes at `992px` (`max-width: 991.98px`); grid reflows at `sm`/`md`/`lg`/`xl` |

## 7. Animations and Interactions

All animations in ElectroStore are implemented with **plain CSS** (transitions and keyframes) — there are no Angular `@angular/animations`, no JavaScript animation libraries. The relevant CSS lives in `frontend/src/styles.css`, `frontend/src/app/app.css` and per-component inline styles.

### 7.1 Sidebar Collapse Transition

- **Where:** Root app shell.
- **Trigger:** Clicking the toggle button in the header.
- **What the user sees:** The sidebar width animates from `268px` to `76px` (icon-only), and the main area's `margin-left`/`width` adjust to fill the space.
- **Implementation:** CSS transition on the `.sidebar` and `.main-area` rules.
- **Files/classes:** `app.css` — `.sidebar { transition: width 0.2s ease, left 0.2s ease; }`, `.sidebar.collapsed { width: 76px; }`, `.main-area { transition: margin-left 0.2s ease, width 0.2s ease; }`.
- **Type:** CSS transition.

### 7.2 Mobile Off-Canvas Navigation

- **Where:** Sidebar on screens `< 992px`.
- **Trigger:** Clicking the toggle button on small screens.
- **What the user sees:** The sidebar slides in from the left (`left: -280px` → `left: 0`) with a dark backdrop overlay behind it.
- **Implementation:** `.sidebar { left: -280px }` + `.sidebar.mobile-open { left: 0 }` inside `@media (max-width: 991.98px)`; backdrop is `.mobile-backdrop` (`rgba(15,23,42,0.5)`, `z-index: 1035`).
- **Type:** CSS transition on `left`.

### 7.3 Navigation Hover & Active Transitions

- **Where:** Sidebar navigation links.
- **Trigger:** Hover / active route.
- **What the user sees:** Hover darkens the item (`rgba(255,255,255,0.07)`) and whitens text; the active item gets a violet gradient bar (`#7138F2 → #9333EA`) with a soft violet shadow.
- **Implementation:** `.nav-link { transition: all 0.15s ease }`, `.nav-link:hover:not(.active)`, `.nav-link.active { background: linear-gradient(90deg, #7138F2, #9333EA); box-shadow: 0 6px 18px rgba(113,56,242,0.4) }`.
- **Type:** CSS transition.

### 7.4 Product Card 3D Hover Effects (3D-style visuals)

- **Where:** Products page cards (and category cards).
- **Trigger:** Mouse hover over a product/category card.
- **What the user sees:** The card lifts, scales up (`translateY(-12px) scale(1.06)`), gains a strong violet shadow and a violet border; the product image inside scales (`scale(1.12)`); sibling cards in the same row dim to `opacity: 0.85` for a focus effect (the "3D pop-up" look).
- **Implementation:**
  ```css
  .product-card { transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease; }
  .product-card:hover { transform: translateY(-12px) scale(1.06); box-shadow: 0 24px 48px rgba(109, 40, 217, 0.25); border-color: #7c3aed; z-index: 20; position: relative; }
  .product-card:hover img { transform: scale(1.12); }
  app-products .row:has(.card:hover) .card:not(:hover) { opacity: 0.85; }
  ```
- **Files/classes:** `styles.css` (`.product-card`, `app-products .card` rules) and inline styles in `products.component.ts`.
- **Type:** CSS transitions (cubic-bezier easing).

### 7.5 Dashboard Hero & KPI Hover Effects

- **Where:** Dashboard hero banner and KPI cards; also Orders/Reports hero banners.
- **Trigger:** Hover over KPI cards or banner product images.
- **What the user sees:** KPI cards lift slightly (`translateY(-2px)`) with a stronger shadow; banner product images lift, scale and brighten (`translateY(-8px) scale(1.14)`, `brightness(1.3)` + drop shadow).
- **Implementation:** `.kpi-card { transition: transform 0.18s ease-out, box-shadow 0.18s ease-out }`, `.banner-product-img { transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.22s ease }`.
- **Files/classes:** Inline styles in `dashboard.component.ts`.
- **Type:** CSS transitions.

### 7.6 Skeleton Loading (Shimmer)

- **Where:** Dashboard KPI cards (and loading states on other pages).
- **Trigger:** While data is being fetched.
- **What the user sees:** A pulsing shimmer bar sweeping across a placeholder block.
- **Implementation:**
  ```css
  .skeleton {
    background: linear-gradient(90deg, #eef0f6 25%, #f8f9fc 50%, #eef0f6 75%);
    background-size: 200% 100%;
    animation: es-shimmer 1.4s infinite;
  }
  @keyframes es-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  ```
- **Files/classes:** `styles.css` (`.skeleton`, `@keyframes es-shimmer`).
- **Type:** CSS keyframes animation.

### 7.7 Button & Tile Hover Effects

- **Where:** Filter chips, quick-action tiles, action buttons.
- **Trigger:** Hover.
- **What the user sees:** Tiles lift (`translateY(-2px)`); filter chips toggle to solid violet when active; action buttons reveal on card hover.
- **Implementation:** `.qa-tile { transition: transform 0.15s ease }`, `.qa-tile:hover { transform: translateY(-2px) }`, Bootstrap button state classes.
- **Type:** CSS transitions.

### 7.8 Chart Rendering

- **Where:** Dashboard and Reports.
- **Trigger:** Data loads / period filter changes.
- **What the user sees:** Chart.js draws the trend bars/lines and doughnut with its built-in animations; charts are destroyed and re-created when filters change.
- **Implementation:** Chart.js `new Chart(canvas, {...})` with `responsive: true, maintainAspectRatio: false`; `chart.destroy()` before re-render. Charts are guarded with `isPlatformBrowser()` so they only render in the browser (SSR-safe).
- **Type:** Chart.js built-in canvas animation.

### 7.9 Toast / Notification Transitions

- **Where:** Reports page export confirmations.
- **Trigger:** After a CSV export.
- **What the user sees:** A green success pill appears ("Exported orders CSV") and fades out after ~3 seconds.
- **Implementation:** A Signal-driven badge (`toast()`) toggled with `setTimeout`; the badge uses Bootstrap `bg-success-subtle` styling.
- **Type:** Conditional rendering (no CSS keyframes).

### 7.10 Page Transitions, Modal Animations, Dropdowns

- **Page transitions:** Not implemented — route changes swap the `<router-outlet>` content instantly.
- **Modal animations:** Bootstrap modal default fade/backdrop animations (from Bootstrap 5 CSS) for all modals.
- **Dropdown animations:** Not implemented beyond Bootstrap defaults.
- **Loading spinners:** Not a dedicated component; loading is represented with skeleton blocks and Bootstrap spinners where used.

## 8. Dashboard Functionality

The dashboard is powered entirely by **`GET /api/dashboard/summary`**, computed by `DashboardService` from the database (no hardcoded numbers).

| Statistic | Source | Calculation |
|:---|:---|:---|
| **Total Products** | `productRepository.count()` | Count of rows in `products` |
| **Total Customers** | `customerRepository.count()` | Count of rows in `customers` |
| **Total Orders** | `salesOrderRepository.count()` | Count of rows in `sales_orders` |
| **Total Sales** | Sum of `grand_total` | Sum of `grand_total` for orders with status **CONFIRMED, SHIPPED or DELIVERED** (PENDING and CANCELLED excluded) |
| **Pending Orders** | `statusCounts["PENDING"]` | Count of orders with status `PENDING` |
| **Low Stock** | Products with `stock_quantity <= reorderLevel` | See **Known Issue 1** in Section 32 regarding `reorderLevel` |
| **Order Status Distribution** | `statusCounts` map | Count per status: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED |
| **Monthly Sales Trend** | `monthlySales` map | Sum of `grand_total` per month (`yyyy-MM`) for CONFIRMED/SHIPPED/DELIVERED orders |
| **Top Products** | `topProducts` (top 4) | Aggregated from `order_items`: units sold and revenue per product, sorted by revenue |
| **Returns** | Not implemented | No returns entity/status exists in the system |

**Recent orders** and the **Orders-by-Status doughnut** shown on the dashboard are computed from the same summary payload plus orders data; the trend chart supports **6M / 12M** period toggles.

**Where each statistic comes from:** all of the above are **backend-calculated** (SQL/JPA aggregation in `DashboardService`); the frontend only formats and renders them (INR currency formatting with the `en-IN` locale).

## 9. Product Management

### 9.1 Capabilities

- **Product creation:** `POST /api/products` with SKU, name, category, unit price, stock quantity, description, image URL and active flag.
- **Product listing:** Paginated search (`GET /api/products?search=&categoryId=&stockStatus=&minPrice=&maxPrice=&page=&size=`), default page size **10**.
- **Product details:** `GET /api/products/{id}`.
- **Product updating:** `PUT /api/products/{id}` (only PENDING orders can be edited at order level, not product level — products are always editable).
- **Deletion / deactivation:** `DELETE /api/products/{id}` is **blocked** if the product appears in any historical order (`BusinessConflictException`, HTTP 409: *"Cannot delete product ... because it is used in historical orders. Deactivate it instead."*). The recommended path is setting `active = false`.
- **SKU generation:** The administrator supplies the SKU; it must match `^[A-Z]{2,5}-\d{4,6}$` (e.g., `ELE-0001`) and is **unique**.
- **Category assignment:** Every product belongs to exactly one category (`category_id` NOT NULL, FK → `categories`).
- **Product image handling:** Images are referenced by `image_url`; the seed data references `assets/products/ele-XXXX.jpg`, while the frontend maps product names to studio images in `frontend/public/images/` (e.g., `images/prod-*.png`) at render time.
- **Unit price:** `DECIMAL(12,2)`, must be > 0 (CHECK constraint + `@DecimalMin("0.01")`).
- **Stock quantity:** `INT`, ≥ 0 (CHECK constraint + `@Min(0)`).
- **Active/inactive status:** `active BOOLEAN` — inactive products cannot be added to orders.
- **Searching / filtering / sorting / pagination:** search by name or SKU (case-insensitive), filter by category, price range, stock status; sorting via Spring `Pageable`; pagination via Spring `Page`.

### 9.2 Stock Status Filter Values

Defined in `ProductRepository.searchProducts` JPQL:

| Value | Condition |
|:---|:---|
| `IN_STOCK` | `stock_quantity > 10` |
| `LOW_STOCK` | `stock_quantity BETWEEN 1 AND 10` |
| `OUT_OF_STOCK` | `stock_quantity = 0` |

### 9.3 Product Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Active: Create product (active=true)
    [*] --> Inactive: Create product (active=false)
    Active --> Inactive: Deactivate
    Inactive --> Active: Reactivate
    Active --> Deleted: Delete (only if never ordered)
    Inactive --> Deleted: Delete (only if never ordered)
    Active --> Blocked: Delete attempted while used in orders (409)
    Blocked --> Active: Deactivate instead
```

## 10. Category Management

- **Creating categories:** `POST /api/categories`; name unique (case-insensitive), 2–100 characters.
- **Updating categories:** `PUT /api/categories/{id}`; duplicate-name check skipped only when the name is unchanged.
- **Viewing categories:** `GET /api/categories?search=` (search by name, case-insensitive) or `GET /api/categories/{id}`; each category includes a computed `productCount`.
- **Deleting categories:** `DELETE /api/categories/{id}` — **restricted**: if the category contains any products, the API returns **409 Conflict** with the message *"Cannot delete category 'X' because it has N products. Deactivate it instead."* The intended path is to deactivate the category or move its products first.
- **Category–product relationship:** One-to-many — one category contains many products (`products.category_id → categories.category_id`, `ON DELETE RESTRICT`).
- **Category validation:** `CategoryDto` enforces name length (2–100), description length (≤500); uniqueness is enforced both in the service (case-insensitive check) and by the DB unique constraint `uk_categories_name`.

## 11. Customer Management

- **Customer registration:** `POST /api/customers` with code, full name, email, phone, billing address, shipping address, active flag.
- **Customer code:** Must match `CUST-\d{4,6}` (e.g., `CUST-0001`); **unique** (service check + `uk_customers_code`). Codes are upper-cased on save.
- **Customer details:** `GET /api/customers/{id}` returns full details plus computed `totalOrders` and `totalSpending` (sum of `grand_total` of non-CANCELLED orders).
- **Email and phone validation:** Email must be valid format and unique (`uk_customers_email`); phone must match `^[6-9]\d{9}$` (10-digit Indian mobile).
- **Billing address / Shipping address:** Both required, 5–300 characters each.
- **Updating customer details:** `PUT /api/customers/{id}` with duplicate-code/email checks (skipped for unchanged values).
- **Deletion restrictions:** `DELETE /api/customers/{id}` is **blocked** (409) if the customer has any orders: *"Cannot delete customer 'X' because they have N orders."* Deactivate instead.
- **Modals:** The UI opens detail modals showing the customer's order history and spend without leaving the list.

## 12. Order Management

### 12.1 Order Lifecycle

Orders are created as `PENDING` and advance through a strict state machine implemented in `SalesOrderService.updateStatus()`:

```mermaid
stateDiagram-v2
    [*] --> PENDING: Create order (POST /api/orders)
    PENDING --> CONFIRMED: Confirm (validates stock, deducts, sets confirmed_at)
    PENDING --> CANCELLED: Cancel (sets cancelled_at)
    CONFIRMED --> SHIPPED: Ship (sets shipped_at)
    CONFIRMED --> CANCELLED: Cancel (restores stock, sets cancelled_at)
    SHIPPED --> DELIVERED: Deliver (sets delivered_at)
    DELIVERED --> [*]: Terminal
    CANCELLED --> [*]: Terminal
```

**Transition rules (enforced server-side, 409 on violation):**

| Current → Target | Allowed | Side effects |
|:---|:---:|:---|
| PENDING → CONFIRMED | ✅ | Order must have ≥ 1 item; every item's stock is validated then deducted; `confirmed_at` set |
| PENDING → CANCELLED | ✅ | `cancelled_at` set |
| CONFIRMED → SHIPPED | ✅ | `shipped_at` set |
| CONFIRMED → CANCELLED | ✅ | Stock **restored** for every item; `cancelled_at` set |
| SHIPPED → DELIVERED | ✅ | `delivered_at` set |
| SHIPPED → CANCELLED | ❌ | *"SHIPPED orders cannot be cancelled"* |
| DELIVERED / CANCELLED → anything | ❌ | *"Cannot change status of a DELIVERED/CANCELLED order"* (terminal) |
| Same status → same status | ❌ | *"Order is already in status: X"* |

### 12.2 Creating an Order and Adding Items

- **Creating an order:** `POST /api/orders` with `{ customerId, orderDate?, items: [{ productId, quantity }] }`. The order number is generated server-side as **`ORD-{year}-{0000}`** (e.g., `ORD-2026-0001`) from the current order count.
- **Selecting a customer:** `customerId` must reference an existing customer (FK enforced).
- **Adding multiple products:** Items are added one at a time (`POST /api/order-items`) or in bulk at creation. Each product is checked for `active` status and sufficient stock.
- **Duplicate prevention:** Adding the same product twice to one order returns 409 (*"Product already exists in this order; update the existing item instead"*) — enforced by the unique constraint `uk_order_items_order_product (order_id, product_id)`.
- **Updating item quantities / removing items:** Allowed **only while the order is PENDING** (409 otherwise).
- **Editing the order:** `PUT /api/orders/{id}` (customer/date) allowed only while PENDING.

### 12.3 Total Calculations (backend, `BigDecimal`)

All monetary values are `BigDecimal` with `DECIMAL(12,2)` precision, rounded to **2 decimal places with `RoundingMode.HALF_UP`**:

```
Line Total  = Quantity × Unit Price
Subtotal    = Σ (all Line Totals)
Tax Amount  = Subtotal × Tax Rate          (tax rate default 0.18 → 18% GST)
Grand Total = Subtotal + Tax Amount
```

**Actual tax configuration:** the tax rate is **not** hardcoded — it is injected via Spring's `@Value("${app.tax.rate:0.18}")`, defaulting to **0.18 (18%)**, and the currency via `@Value("${app.currency:INR}")`. The current `application-local.properties` in the repo does **not** override these keys, so the **default 18% GST applies**. It can be changed by adding e.g. `app.tax.rate=0.18` to the properties file, and the effective values are exposed to the UI at `GET /api/config`.

**Historical price preservation:** each `order_items` row stores its own `unit_price` and `line_total` captured at order time. Later price changes to the product do **not** affect historical orders — the stored item price is the price of record.

### 12.4 Stock Handling

| Event | Effect |
|:---|:---|
| Order confirmed (PENDING → CONFIRMED) | Stock **deducted** for every line item (validated first; any shortfall → 409) |
| Order cancelled (CONFIRMED → CANCELLED) | Stock **restored** for every line item |
| Order cancelled from PENDING | No stock touched (nothing was deducted) |
| Item quantity updated (PENDING orders) | Stock is re-validated against the new quantity |

## 13. Database Documentation

The database is **MySQL 8, InnoDB engine, utf8mb4**. Five tables model the domain in **3NF**.

### 13.1 Entity: Category → `categories`

| Column | Type | Key / Constraint | Description |
|:---|:---|:---|:---|
| `category_id` | `BIGINT AUTO_INCREMENT` | **PK** | Unique category identifier |
| `category_name` | `VARCHAR(100)` | NOT NULL, **UNIQUE** (`uk_categories_name`) | Category display name |
| `description` | `VARCHAR(500)` | nullable | Category description |
| `active` | `BOOLEAN` | NOT NULL, default `TRUE` | Whether the category is in use |

### 13.2 Entity: Product → `products`

| Column | Type | Key / Constraint | Description |
|:---|:---|:---|:---|
| `product_id` | `BIGINT AUTO_INCREMENT` | **PK** | Unique product identifier |
| `sku` | `VARCHAR(30)` | NOT NULL, **UNIQUE** (`uk_products_sku`) | Stock-keeping unit, e.g. `ELE-0001` |
| `product_name` | `VARCHAR(150)` | NOT NULL | Product name |
| `category_id` | `BIGINT` | NOT NULL, **FK** → `categories.category_id` (`fk_products_category`, `ON DELETE RESTRICT ON UPDATE CASCADE`) | Owning category |
| `unit_price` | `DECIMAL(12,2)` | NOT NULL, CHECK `> 0` (`chk_products_price`) | Unit price in INR |
| `stock_quantity` | `INT` | NOT NULL, default 0, CHECK `>= 0` (`chk_products_stock`) | Units in stock |
| `description` | `VARCHAR(1000)` | nullable | Product description |
| `image_url` | `VARCHAR(255)` | nullable | Product image reference |
| `active` | `BOOLEAN` | NOT NULL, default `TRUE` | Whether the product can be ordered |

Indexes: `idx_products_category_id (category_id)`, `idx_products_name (product_name)`.

### 13.3 Entity: Customer → `customers`

| Column | Type | Key / Constraint | Description |
|:---|:---|:---|:---|
| `customer_id` | `BIGINT AUTO_INCREMENT` | **PK** | Unique customer identifier |
| `customer_code` | `VARCHAR(30)` | NOT NULL, **UNIQUE** (`uk_customers_code`) | Human-readable code, e.g. `CUST-0001` |
| `full_name` | `VARCHAR(120)` | NOT NULL | Customer full name |
| `email` | `VARCHAR(150)` | NOT NULL, **UNIQUE** (`uk_customers_email`) | Contact email |
| `phone` | `VARCHAR(20)` | NOT NULL | Contact phone |
| `billing_address` | `VARCHAR(300)` | NOT NULL | Billing address |
| `shipping_address` | `VARCHAR(300)` | NOT NULL | Shipping address |
| `active` | `BOOLEAN` | NOT NULL, default `TRUE` | Whether the customer is active |

Indexes: `idx_customers_phone (phone)`, `idx_customers_full_name (full_name)`.

### 13.4 Entity: SalesOrder → `sales_orders`

| Column | Type | Key / Constraint | Description |
|:---|:---|:---|:---|
| `order_id` | `BIGINT AUTO_INCREMENT` | **PK** | Unique order identifier |
| `order_number` | `VARCHAR(30)` | NOT NULL, **UNIQUE** (`uk_orders_number`) | Business order number, e.g. `ORD-2026-0001` |
| `customer_id` | `BIGINT` | NOT NULL, **FK** → `customers.customer_id` (`fk_orders_customer`, `ON DELETE RESTRICT ON UPDATE CASCADE`) | Placing customer |
| `order_date` | `DATETIME` | NOT NULL | Order creation timestamp |
| `order_status` | `VARCHAR(20)` | NOT NULL, CHECK IN (`PENDING`, `CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED`) (`chk_orders_status`) | Lifecycle status |
| `subtotal` | `DECIMAL(12,2)` | NOT NULL, default 0 | Sum of line totals |
| `tax_amount` | `DECIMAL(12,2)` | NOT NULL, default 0 | 18% GST amount |
| `grand_total` | `DECIMAL(12,2)` | NOT NULL, default 0 | Subtotal + tax |
| `confirmed_at` | `DATETIME` | nullable | Confirmation timestamp |
| `shipped_at` | `DATETIME` | nullable | Shipment timestamp |
| `delivered_at` | `DATETIME` | nullable | Delivery timestamp |
| `cancelled_at` | `DATETIME` | nullable | Cancellation timestamp |

Indexes: `idx_orders_customer_id`, `idx_orders_status`, `idx_orders_date`.

### 13.5 Entity: OrderItem → `order_items`

| Column | Type | Key / Constraint | Description |
|:---|:---|:---|:---|
| `order_item_id` | `BIGINT AUTO_INCREMENT` | **PK** | Unique line-item identifier |
| `order_id` | `BIGINT` | NOT NULL, **FK** → `sales_orders.order_id` (`fk_order_items_order`, `ON DELETE CASCADE ON UPDATE CASCADE`) | Belongs to this order |
| `product_id` | `BIGINT` | NOT NULL, **FK** → `products.product_id` (`fk_order_items_product`, `ON DELETE RESTRICT ON UPDATE CASCADE`) | Ordered product |
| `quantity` | `INT` | NOT NULL, CHECK `> 0` (`chk_order_items_qty`) | Units ordered |
| `unit_price` | `DECIMAL(12,2)` | NOT NULL, CHECK `> 0` (`chk_order_items_price`) | Price at order time (historical) |
| `line_total` | `DECIMAL(12,2)` | NOT NULL | `quantity × unit_price` |

Indexes: `idx_order_items_order_id`, `idx_order_items_product_id`. Unique: `uk_order_items_order_product (order_id, product_id)`.

### 13.6 ER Diagram

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : "contains"
    CUSTOMER ||--o{ SALES_ORDER : "places"
    SALES_ORDER ||--|{ ORDER_ITEM : "has"
    PRODUCT ||--o{ ORDER_ITEM : "appears in"

    CATEGORY {
        bigint category_id PK
        varchar category_name UK "NOT NULL"
        varchar description
        boolean active
    }
    PRODUCT {
        bigint product_id PK
        varchar sku UK "NOT NULL"
        varchar product_name "NOT NULL"
        bigint category_id FK
        decimal unit_price "NOT NULL, > 0"
        int stock_quantity "NOT NULL, >= 0"
        varchar description
        varchar image_url
        boolean active
    }
    CUSTOMER {
        bigint customer_id PK
        varchar customer_code UK "NOT NULL"
        varchar full_name "NOT NULL"
        varchar email UK "NOT NULL"
        varchar phone "NOT NULL"
        varchar billing_address "NOT NULL"
        varchar shipping_address "NOT NULL"
        boolean active
    }
    SALES_ORDER {
        bigint order_id PK
        varchar order_number UK "NOT NULL"
        bigint customer_id FK
        datetime order_date "NOT NULL"
        varchar order_status "CHECK IN (...)"
        decimal subtotal
        decimal tax_amount
        decimal grand_total
        datetime confirmed_at
        datetime shipped_at
        datetime delivered_at
        datetime cancelled_at
    }
    ORDER_ITEM {
        bigint order_item_id PK
        bigint order_id FK
        bigint product_id FK
        int quantity "CHECK > 0"
        decimal unit_price "historical"
        decimal line_total
    }
```

### 13.7 Relationship Summary

| Relationship | Cardinality | Implementation |
|:---|:---|:---|
| Category → Product | One to many | `products.category_id` FK; `ON DELETE RESTRICT` prevents deleting a category that has products |
| Customer → SalesOrder | One to many | `sales_orders.customer_id` FK; `ON DELETE RESTRICT` prevents deleting a customer with orders |
| SalesOrder → OrderItem | One to many (required) | `order_items.order_id` FK; `ON DELETE CASCADE` (orders carry their items) |
| Product → OrderItem | One to many | `order_items.product_id` FK; `ON DELETE RESTRICT` protects historical order data |

### 13.8 Database Concepts Applied

- **Primary keys:** surrogate `BIGINT AUTO_INCREMENT` on every table.
- **Foreign keys & referential integrity:** four FK constraints with explicit delete behaviour (RESTRICT for protected parents, CASCADE for order→items).
- **Unique constraints:** `category_name`, `sku`, `customer_code`, `email`, `order_number`, and the composite `(order_id, product_id)`.
- **NOT NULL constraints:** enforced on all business-critical columns.
- **CHECK constraints:** positive prices/quantities and the order-status enum.
- **Indexes:** on all FK columns and common search columns (`product_name`, `phone`, `full_name`, `order_status`, `order_date`).
- **InnoDB:** all tables use the InnoDB engine (transactional, FK-capable).
- **Transaction management:** service methods that mutate data (`create`, `update`, `delete`, status changes) are annotated `@Transactional`; a failed status change rolls back stock adjustments.
- **Normalization:** tables are in **3NF** — no transitive dependencies; order items store their own price (historical snapshot) instead of denormalising prices into the order.

## 14. Backend Architecture

### 14.1 Layered Structure

```
com.electrostore.backend
├── BackendApplication.java        # @SpringBootApplication entry point
├── config/CorsConfig.java         # CORS policy for /api/**
├── controller/                    # REST layer (8 controllers)
├── service/                       # Business logic (6 services)
├── repository/                    # Spring Data JPA repositories (5)
├── entity/                       # JPA entities + OrderStatus enum
├── dto/                          # Request/response DTOs with validation
└── exception/                    # Custom exceptions + global handler
```

### 14.2 Layers

| Layer | Files | Responsibilities |
|:---|:---|:---|
| **Controllers** | `CategoryController`, `ProductController`, `CustomerController`, `SalesOrderController`, `OrderItemController`, `DashboardController`, `ReportController`, `ConfigController` | HTTP mapping, `@Valid` request validation, status codes |
| **Services** | `CategoryService`, `ProductService`, `CustomerService`, `SalesOrderService`, `OrderItemService`, `DashboardService` | Business rules, calculations, duplicate checks, stock logic, transitions, aggregation |
| **Repositories** | `CategoryRepository`, `ProductRepository`, `CustomerRepository`, `SalesOrderRepository`, `OrderItemRepository` | CRUD + custom JPQL search queries |
| **Entities** | `Category`, `Product`, `Customer`, `SalesOrder`, `OrderItem`, `OrderStatus` | JPA mappings of the five tables |
| **DTOs** | `CategoryDto`, `ProductDto`, `CustomerDto`, `SalesOrderDto`, `OrderItemDto`, `OrderStatusUpdateDto` | API contracts with Jakarta Bean Validation |
| **Configuration** | `CorsConfig` | Cross-origin policy (`/api/**`) |
| **Exception handling** | `ResourceNotFoundException`, `BusinessConflictException`, `GlobalExceptionHandler`, `ApiError` | Uniform error responses |

### 14.3 Validation

All write endpoints use `@Valid`. DTO constraints include:

| DTO | Rules |
|:---|:---|
| `CategoryDto` | `categoryName` required, 2–100 chars; `description` ≤ 500 chars |
| `ProductDto` | `sku` required, pattern `^[A-Z]{2,5}-\d{4,6}$`; `productName` 2–150; `categoryId` required; `unitPrice` > 0, ≤ 2 decimals; `stockQuantity` ≥ 0; `description` ≤ 1000; `imageUrl` ≤ 255 |
| `CustomerDto` | `customerCode` required, pattern `CUST-\d{4,6}`; `fullName` 2–120; `email` valid + ≤ 150; `phone` pattern `^[6-9]\d{9}$`; billing/shipping 5–300 chars |
| `SalesOrderDto` | `customerId` required; `orderDate` not in the future; items cascade-validated (`@Valid`) |
| `OrderItemDto` | `productId` required; `quantity` ≥ 1 |
| `OrderStatusUpdateDto` | `status` required |

### 14.4 Global Exception Handling

`GlobalExceptionHandler` (`@RestControllerAdvice`) maps exceptions to consistent `ApiError` JSON:

```json
{
  "timestamp": "2026-11-29T12:00:00",
  "status": 409,
  "error": "Conflict",
  "message": "SKU already exists: ELE-0001",
  "fieldErrors": {}
}
```

| Exception | HTTP Status |
|:---|:---|
| `ResourceNotFoundException` | **404 Not Found** |
| `BusinessConflictException` | **409 Conflict** |
| `IllegalArgumentException` | **400 Bad Request** |
| `MethodArgumentNotValidException` (validation) | **400 Bad Request** (with `fieldErrors` map) |
| `DataIntegrityViolationException` | **409 Conflict** (constraint violation) |
| `Exception` (fallback) | **500 Internal Server Error** |

### 14.5 Transactions

Mutating service methods (`create`, `update`, `delete`, `updateStatus`, order-item operations) are `@Transactional`. This guarantees atomicity: for example, confirming an order either deducts stock for **all** items or for **none** if any validation fails.

### 14.6 Why Business Calculations Live in the Service Layer

All monetary maths (line totals, subtotal, tax, grand total), stock rules and status transitions are implemented in the **backend service layer**, not in the Angular UI:

- **Single source of truth:** the same rules apply to every client (browser, Postman, future mobile app).
- **Data integrity:** calculations use `BigDecimal` on the server so rounding and precision are consistent and auditable.
- **Security:** a malicious client cannot bypass stock checks or constraint rules by manipulating the UI.
- The frontend only **displays** server-calculated values; it performs no authoritative calculations.

## 15. REST API Documentation

Base URL: `http://localhost:8080/api`. All responses are JSON. All write endpoints require a valid JSON body; validation errors return 400 with a `fieldErrors` map.

### 15.1 Endpoint Reference

| Method | Endpoint | Purpose | Success | Errors |
|:---|:---|:---|:---|:---|
| GET | `/api/config` | Current tax rate and currency | 200 `{taxRate, currency}` | — |
| GET | `/api/dashboard/summary` | Dashboard KPIs and aggregates | 200 summary map | 500 |
| GET | `/api/categories?search=` | List/search categories | 200 `CategoryDto[]` | — |
| GET | `/api/categories/{id}` | Get one category | 200 | 404 |
| POST | `/api/categories` | Create category | 201 | 400, 409 |
| PUT | `/api/categories/{id}` | Update category | 200 | 400, 404, 409 |
| DELETE | `/api/categories/{id}` | Delete category (blocked if products exist) | 204 | 404, 409 |
| GET | `/api/products?search=&categoryId=&stockStatus=&minPrice=&maxPrice=&page=&size=` | Paginated product search | 200 `Page<ProductDto>` | 400 |
| GET | `/api/products/{id}` | Get one product | 200 | 404 |
| POST | `/api/products` | Create product | 201 | 400, 404 (bad category), 409 |
| PUT | `/api/products/{id}` | Update product | 200 | 400, 404, 409 |
| DELETE | `/api/products/{id}` | Delete product (blocked if ordered) | 204 | 404, 409 |
| GET | `/api/customers?search=&page=&size=` | Paginated customer search (default size 10) | 200 `Page<CustomerDto>` | 400 |
| GET | `/api/customers/{id}` | Get customer with totals | 200 | 404 |
| POST | `/api/customers` | Create customer | 201 | 400, 409 |
| PUT | `/api/customers/{id}` | Update customer | 200 | 400, 404, 409 |
| DELETE | `/api/customers/{id}` | Delete customer (blocked if orders exist) | 204 | 404, 409 |
| GET | `/api/orders?status=&fromDate=&toDate=&search=&page=&size=` | Paginated order search (default size 10, newest first) | 200 `Page<SalesOrderDto>` | 400 (bad date range) |
| GET | `/api/orders/{id}` | Get order with items | 200 | 404 |
| POST | `/api/orders` | Create order (auto order number) | 201 | 400, 404, 409 |
| PUT | `/api/orders/{id}` | Update order (PENDING only) | 200 | 400, 404, 409 |
| PUT | `/api/orders/{id}/status` | Change order status (lifecycle rules) | 200 | 400, 404, 409 |
| DELETE | `/api/orders/{id}` | Delete order (PENDING/CANCELLED only) | 204 | 404, 409 |
| GET | `/api/order-items?orderId=` | List order items (optionally by order) | 200 `OrderItemDto[]` | — |
| GET | `/api/order-items/{id}` | Get one order item | 200 | 404 |
| POST | `/api/order-items` | Add item to a PENDING order | 201 | 400, 404, 409 |
| PUT | `/api/order-items/{id}` | Update item (PENDING orders only) | 200 | 400, 404, 409 |
| DELETE | `/api/order-items/{id}` | Remove item (PENDING orders only) | 204 | 404, 409 |
| GET | `/api/reports/sales` | Sales report (dashboard summary) | 200 summary map | 500 |

### 15.2 Realistic JSON Examples

**Create a product:**
```json
POST /api/products
{
  "sku": "ELE-0031",
  "productName": "UltraView 27 4K Monitor",
  "categoryId": 1,
  "unitPrice": 21999.00,
  "stockQuantity": 15,
  "description": "27-inch 4K IPS monitor",
  "imageUrl": "assets/products/ele-0031.jpg",
  "active": true
}
```
Response `201 Created`:
```json
{
  "productId": 31,
  "sku": "ELE-0031",
  "productName": "UltraView 27 4K Monitor",
  "categoryId": 1,
  "categoryName": "Laptops & Computers",
  "unitPrice": 21999.00,
  "stockQuantity": 15,
  "description": "27-inch 4K IPS monitor",
  "imageUrl": "assets/products/ele-0031.jpg",
  "active": true
}
```

**Create a customer:**
```json
POST /api/customers
{
  "customerCode": "CUST-0016",
  "fullName": "Test Customer",
  "email": "test.customer@example.com",
  "phone": "9876543230",
  "billingAddress": "1 Test Street, Bengaluru, KA 560001",
  "shippingAddress": "1 Test Street, Bengaluru, KA 560001",
  "active": true
}
```

**Create an order with multiple items:**
```json
POST /api/orders
{
  "customerId": 1,
  "items": [
    { "productId": 6, "quantity": 2 },
    { "productId": 12, "quantity": 1 }
  ]
}
```
Response `201 Created` (order number generated server-side, totals computed):
```json
{
  "orderId": 11,
  "orderNumber": "ORD-2026-0011",
  "customerId": 1,
  "customerName": "Aarav Sharma",
  "customerCode": "CUST-0001",
  "orderDate": "2026-11-29T10:30:00",
  "orderStatus": "PENDING",
  "subtotal": 114997.00,
  "taxAmount": 20699.46,
  "grandTotal": 135696.46,
  "confirmedAt": null,
  "shippedAt": null,
  "deliveredAt": null,
  "cancelledAt": null,
  "items": [
    {
      "orderItemId": 21,
      "orderId": 11,
      "productId": 6,
      "productName": "NovaPhone 15 Pro 5G",
      "sku": "ELE-0006",
      "quantity": 2,
      "unitPrice": 54999.00,
      "lineTotal": 109998.00
    },
    {
      "orderItemId": 22,
      "orderId": 11,
      "productId": 12,
      "productName": "AirPods Studio Buds",
      "sku": "ELE-0012",
      "quantity": 1,
      "unitPrice": 6499.00,
      "lineTotal": 6499.00
    }
  ]
}
```

**Change order status:**
```json
PUT /api/orders/11/status
{ "status": "CONFIRMED" }
```

**Validation error (400):**
```json
{
  "timestamp": "2026-11-29T10:31:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Invalid input data",
  "fieldErrors": {
    "sku": "SKU must match pattern like ELE-0001"
  }
}
```

**Conflict error (409):**
```json
{
  "timestamp": "2026-11-29T10:31:00",
  "status": 409,
  "error": "Conflict",
  "message": "Cannot delete category 'Audio & Headphones' because it has 5 products. Deactivate it instead.",
  "fieldErrors": {}
}
```

### 15.3 HTTP Status Codes

| Code | Meaning | When used |
|:---|:---|:---|
| **200 OK** | Success | GET/PUT that returns the entity |
| **201 Created** | Success | POST creations |
| **204 No Content** | Success | DELETE with empty body |
| **400 Bad Request** | Invalid input | Validation failures, bad date ranges |
| **404 Not Found** | Missing resource | Unknown id in path |
| **409 Conflict** | Business rule / duplicate | Duplicate SKU/code/email, blocked delete, invalid status transition |
| **500 Internal Server Error** | Unexpected failure | Fallback handler |

## 16. Installation Requirements

| Requirement | Version | Verification command |
|:---|:---|:---|
| **Java (JDK)** | 21+ | `java -version` |
| **Maven** | Any recent (or use the bundled wrapper) | `mvn -version` (optional; wrapper recommended) |
| **MySQL** | 8.0+ (InnoDB) | `mysql --version` |
| **Node.js** | 20+ (repo uses npm `10.9.3`) | `node -v` and `npm -v` |
| **Angular CLI** | 21 (via `npx ng` — no global install needed) | `npx ng version` (from `frontend/`) |
| **Visual Studio Code** | Latest | — |
| **Git** | Latest | `git --version` |

**Recommended VS Code extensions:** Angular, Java Extension Pack, Spring Boot Extension Pack, Prettier, GitLens.

## 17. Database Setup

### 17.1 Install and Start MySQL 8

Install MySQL 8 from the official MySQL installer or via your package manager, then start the server. On Windows services typically start automatically after installation; verify:

```bash
mysql --version
mysqladmin status   # or check the Windows Services app for "MySQL80"
```

### 17.2 Create the Database and Load the Schema

Open a MySQL command line (or MySQL Workbench) and run:

```sql
CREATE DATABASE IF NOT EXISTS electrostore_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE electrostore_db;
```

Then execute the two scripts (from the repository root, using the `root` user — replace credentials with your own):

```bash
mysql -u root -p electrostore_db < database/schema.sql
mysql -u root -p electrostore_db < database/data.sql
```

- **`database/schema.sql`** creates the five tables with constraints, foreign keys and indexes (it also drops and recreates tables, so run it on a fresh/empty database).
- **`database/data.sql`** seeds: **6 categories**, **30 products** (`ELE-0001` … `ELE-0030`), **15 customers** (`CUST-0001` … `CUST-0015`) and sample sales orders across all statuses (with real GST-computed totals).

### 17.3 Verify Tables and Records

```sql
USE electrostore_db;
SHOW TABLES;                        -- categories, products, customers, sales_orders, order_items
SELECT COUNT(*) FROM categories;    -- 6
SELECT COUNT(*) FROM products;      -- 30
SELECT COUNT(*) FROM customers;     -- 15
SELECT order_number, order_status, grand_total FROM sales_orders ORDER BY order_id DESC LIMIT 5;
```

### 17.4 Configure Spring Boot Database Properties

Edit **`backend/src/main/resources/application-local.properties`** to match your MySQL credentials (**never commit real passwords**):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/electrostore_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=CHANGE_ME_TO_YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

The base `application.properties` only sets `spring.application.name=backend`; the `local` profile supplies the datasource.

## 18. Complete Project Setup

Workflow for a fresh clone on Windows (PowerShell + VS Code):

### Step 1 — Clone and Open

```powershell
git clone https://github.com/abdulsalam025/electrostore-admin-portal.git
cd electrostore-admin-portal
code .
```

### Step 2 — Database (see Section 17)

```powershell
mysql -u root -p electrostore_db < database\schema.sql
mysql -u root -p electrostore_db < database\data.sql
```
Then edit `backend/src/main/resources/application-local.properties` with your MySQL password.

### Step 3 — Backend (terminal in `backend/`)

```powershell
cd backend
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```
The Maven wrapper downloads dependencies automatically. The API starts on `http://localhost:8080`.

**Build without running:**
```powershell
.\mvnw.cmd clean package
```

### Step 4 — Frontend (separate terminal in `frontend/`)

```powershell
cd frontend
npm install --legacy-peer-deps
npx ng serve
```
The UI opens at `http://localhost:4200`.

> **Why `--legacy-peer-deps`:** it resolves peer-dependency conflicts between the pinned Angular 21 packages and tooling, and is the supported workaround for this project's dependency set.

### Step 5 — Verify Connectivity

1. With both servers running, open `http://localhost:8080/api/config` in your browser — you should see `{"taxRate":0.18,"currency":"INR"}`.
2. Open `http://localhost:8080/api/dashboard/summary` — you should see the seeded KPIs.
3. Open `http://localhost:4200` — the ElectroStore dashboard should load with data from the backend.

## 19. How to Run the Project

**Startup order matters:** MySQL → backend → frontend.

1. **Start MySQL 8** (ensure the service is running and `electrostore_db` is loaded).
2. **Start the Spring Boot backend** — from `backend/`: `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"` → API at `http://localhost:8080`.
3. **Verify backend health** — open `http://localhost:8080/api/config` and `http://localhost:8080/api/dashboard/summary`.
4. **Start the Angular frontend** — from `frontend/`: `npx ng serve` → UI at `http://localhost:4200`.
5. **Open the application** — `http://localhost:4200` in your browser; the app redirects to the Dashboard.
6. **Test the application** — create a category, a product, a customer, then create an order, confirm it and watch stock change.

| Service | URL | Port |
|:---|:---|:---|
| MySQL | `localhost:3306` (TCP) | 3306 |
| Spring Boot API | `http://localhost:8080/api` | 8080 |
| Angular dev server | `http://localhost:4200` | 4200 |

## 20. Testing

### 20.1 Tests That Exist

| Test | Location | Type | Notes |
|:---|:---|:---|:---|
| `BackendApplicationTests` | `backend/src/test/java/com/electrostore/backend/` | Spring Boot context test | Single `contextLoads()` test that verifies the Spring application context boots (requires a reachable MySQL with the schema loaded) |
| `app.spec.ts` | `frontend/src/app/` | Angular unit test (Vitest via Angular unit-test builder) | Scaffold-level: checks the `App` component is created and renders — **note: the committed test expects an `h1` "Hello, frontend" that no longer matches the shell template; see Section 32** |

```bash
# Backend
cd backend && .\mvnw.cmd test

# Frontend
cd frontend && npx ng test
```

### 20.2 Manual Test Scenarios (recommended)

These scenarios exercise the implemented rules and should be run against a running stack:

1. **Create a category** — verify 201 and that it appears in the list; try a duplicate name → expect 409.
2. **Create a product** — valid SKU → 201; invalid SKU (e.g., `bad-1`) → 400; duplicate SKU → 409.
3. **Create a customer** — valid `CUST-0016` → 201; duplicate code or email → 409; invalid phone → 400.
4. **Create an order with multiple products** — verify order number format `ORD-YYYY-####` and PENDING status.
5. **Verify line totals** — `lineTotal = unitPrice × quantity` per item.
6. **Verify subtotal, tax, grand total** — subtotal = Σ line totals; tax = subtotal × 0.18; grand total = subtotal + tax (compare with `GET /api/orders/{id}`).
7. **Update an order item quantity** (PENDING order) — totals re-calculate automatically.
8. **Confirm an order** — stock is deducted for every item; `confirmed_at` is set; verify stock in `products`.
9. **Verify stock deduction** — compare stock before/after confirmation.
10. **Cancel an eligible order** (CONFIRMED) — stock is restored; `cancelled_at` is set.
11. **Verify stock restoration** — compare stock before/after cancellation.
12. **Test invalid quantities** — quantity 0 or negative → 400; insufficient stock on confirm → 409.
13. **Test insufficient stock** — request more units than available → 409 with a clear message.
14. **Test invalid category/customer references** — POST with a non-existent `categoryId`/`customerId` → 404.
15. **Test duplicate SKU or customer code** — expect 409 with descriptive messages.
16. **Invalid status transitions** — e.g., confirming an already-DELIVERED order → 409.

### 20.3 API Testing with Postman

See Section 21. There is **no committed Postman collection** — build one with the endpoints in Section 15 (or import the JSON snippets in Section 21).

## 21. Postman Documentation

No Postman collection file is included in the repository. Create a new collection **"ElectroStore API"** with base URL `http://localhost:8080/api` and add these example requests.

### 21.1 GET — List categories

```
GET http://localhost:8080/api/categories
```
**Test:** expect `200` and an array of categories. Add `?search=audio` to test name search.

### 21.2 POST — Create a product

**Body (raw JSON):**
```json
{
  "sku": "ELE-0099",
  "productName": "Postman Test Product",
  "categoryId": 1,
  "unitPrice": 999.00,
  "stockQuantity": 10,
  "active": true
}
```
**Test:** expect `201`. Repeat with the same SKU → expect `409`. Send `{"sku":"x"}` → expect `400` with `fieldErrors`.

### 21.3 PUT — Update an order status

```
PUT http://localhost:8080/api/orders/1/status
```
**Body:**
```json
{ "status": "CONFIRMED" }
```
**Test:** expect `200` with `orderStatus: "CONFIRMED"`. Send `{"status":"DELIVERED"}` on an already-confirmed order → expect `409` (invalid transition).

### 21.4 DELETE — Delete a category

```
DELETE http://localhost:8080/api/categories/1
```
**Test:** expect `204 No Content`. Deleting a category that still has products → expect `409`.

**Tip:** use Postman's **Tests** tab to assert `pm.response.code === 201` etc., and save the collection to re-run the whole suite after changes.

## 22. Reports and Analytics

### 22.1 Report Data Sources

The Reports page (`reports.component.ts`) loads four datasets via the API and computes filtered statistics locally with Signals/`computed`:

| Data | API call |
|:---|:---|
| Orders | `GET /api/orders` (page 0) |
| Products | `GET /api/products?page=0&size=100` |
| Customers | `GET /api/customers` |
| Categories | `GET /api/categories` |

> **Data honesty:** these are **live backend data** from MySQL — not hardcoded sample data. All figures are derived from the orders/products/customers currently stored in the database and filtered by the selected date range.

### 22.2 Available Reports

| Report | Description |
|:---|:---|
| **Total Sales** | Sum of grand totals of non-CANCELLED orders in the selected period |
| **Total Orders** | Count of all orders in the selected period |
| **Total Products / Total Customers** | Counts of catalogue/customer records |
| **Monthly Sales & Orders Trend** | Chart.js combo chart: violet bars (sales revenue ₹) + blue line (order count), 12 months |
| **Orders by Status** | Chart.js doughnut with CONFIRMED, SHIPPED, DELIVERED, PENDING, CANCELLED counts |
| **Category Revenue** | Revenue share per category with **largest-remainder rounding** so percentages total exactly 100% |
| **Top Products** | Top 4 products by revenue and units sold (computed from order items, excluding cancelled orders) |
| **Recent Orders** | Five most recent orders in the filtered set |

### 22.3 Category Revenue Reconciliation

Category revenue is allocated per order item and then rounded with the **largest-remainder method**:

```ts
// Each row gets its exact percentage; floor it, then distribute the
// remaining percentage points to the largest fractional remainders
rows.forEach(r => { r.pct = Math.floor(r.exactPct); sumFloor += r.pct; });
const rem = 100 - sumFloor;
[...rows].sort((a, b) => (b.exactPct - b.pct) - (a.exactPct - a.pct))
        .slice(0, rem)
        .forEach(r => r.pct += 1);
```

This guarantees the displayed percentages always sum to **100%**, avoiding the common "99%/101%" rounding artefact.

### 22.4 CSV Export

Four exports are implemented client-side (Blob + `URL.createObjectURL`):

| Export | Columns |
|:---|:---|
| Products | Product, SKU, Category, Price, Stock |
| Customers | Name, Email, Phone, Status |
| Categories | Category, Revenue, Share % |
| Orders | Order No, Customer, Date, Status, Grand Total |

Each download is named `electrostore-{type}-report.csv` and confirmed with a toast.

### 22.5 Chart.js Usage

Chart.js (`^4.6.2`) is used in two components:

- **Dashboard:** `Chart.register(...registerables)` at module scope; bar+line trend chart and status doughnut.
- **Reports:** `import Chart from 'chart.js/auto'`; bar+line trend chart and status doughnut.

Charts are created on `<canvas>` elements, destroyed before re-render (`this.trendChart?.destroy()`), and guarded with `isPlatformBrowser()` for SSR safety. Chart data is always derived from **live API responses**, never hardcoded.

## 23. Project Folder Structure

```
electrostore-admin-portal/
│
├── backend/                            # Spring Boot 4.2 REST API (Maven)
│   ├── .mvn/wrapper/                   # Maven wrapper configuration
│   ├── mvnw / mvnw.cmd                 # Maven wrapper scripts
│   ├── pom.xml                         # Dependencies & build config
│   ├── .gitignore / .gitattributes
│   └── src/
│       ├── main/
│       │   ├── java/com/electrostore/backend/
│       │   │   ├── BackendApplication.java       # @SpringBootApplication
│       │   │   ├── config/CorsConfig.java         # CORS for /api/**
│       │   │   ├── controller/                    # 8 REST controllers
│       │   │   ├── service/                       # 6 business-logic services
│       │   │   ├── repository/                    # 5 JPA repositories
│       │   │   ├── entity/                        # 5 JPA entities + OrderStatus
│       │   │   ├── dto/                           # 6 validated DTOs
│       │   │   └── exception/                     # Custom exceptions + global handler
│       │   └── resources/
│       │       ├── application.properties         # spring.application.name
│       │       └── application-local.properties   # DB connection (local profile)
│       └── test/java/com/electrostore/backend/
│           └── BackendApplicationTests.java       # Context-load test
│
├── database/
│   ├── schema.sql                      # DDL: 5 tables, constraints, indexes
│   └── data.sql                       # Seed: 6 categories, 30 products,
│                                      #       15 customers, sample orders
│
├── frontend/                          # Angular 21 standalone app
│   ├── angular.json                   # Build/serve/test configuration (SSR enabled)
│   ├── package.json / package-lock.json
│   ├── .prettierrc / .editorconfig
│   ├── .vscode/                       # tasks.json, launch.json, extensions.json
│   ├── public/
│   │   ├── favicon.ico
│   │   └── images/                    # Studio product/banner images (prod-*.png, banner-*.png, …)
│   └── src/
│       ├── index.html
│       ├── main.ts / main.server.ts   # Bootstrap entry points
│       ├── server.ts                  # SSR server entry
│       ├── styles.css                 # Global theme: CSS variables, skeleton, animations
│       ├── environments/environment.ts # API base URL
│       └── app/
│           ├── app.ts / app.html / app.css   # App shell (sidebar, header, search)
│           ├── app.config.ts                  # Router, HttpClient, locale
│           ├── app.routes.ts                  # Route table
│           ├── app.spec.ts                    # App unit test
│           ├── models/electrostore.models.ts  # TypeScript interfaces
│           ├── services/api.service.ts        # Centralised HTTP API service
│           └── pages/
│               ├── dashboard/dashboard.component.ts
│               ├── categories/categories.component.ts
│               ├── products/products.component.ts
│               ├── customers/customers.component.ts
│               ├── orders/orders.component.ts
│               └── reports/reports.component.ts
│
├── docs/
│   └── assets/                       # Animated README visuals (SVG)
├── README.md
└── .gitignore
```

## 24. Configuration and Environment Variables

### 24.1 Backend — `backend/src/main/resources/`

**`application.properties`** (base):
```properties
spring.application.name=backend
```

**`application-local.properties`** (local profile — contains connection settings):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/electrostore_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=YOUR_LOCAL_PASSWORD   # keep private; never commit real credentials
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

**Optional keys with defaults (not set in the repo, shown for reference):**

| Property | Default | Meaning |
|:---|:---|:---|
| `server.port` | `8080` (Spring default) | API port — not overridden in this project |
| `app.tax.rate` | `0.18` | GST/tax rate applied to order totals (e.g., add `app.tax.rate=0.18` to pin it) |
| `app.currency` | `INR` | Currency code returned by `/api/config` and used for formatting |
| `app.cors.allowed-origins` | `http://localhost:4200` | Comma-separated list of allowed frontend origins |

### 24.2 CORS Configuration

`CorsConfig` enables cross-origin requests for `/api/**`:

```java
registry.addMapping("/api/**")
        .allowedOrigins(allowedOrigins.split(","))
        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
        .allowedHeaders("*");
```

### 24.3 Frontend — `frontend/src/environments/environment.ts`

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api'
};
```

Change `apiBaseUrl` only when the backend runs on a different host/port. **Never store secrets in frontend code.**

### 24.4 Image Assets

Product and banner images live in `frontend/public/images/` (served at `/images/...`). The frontend maps product names to images (e.g., `images/prod-soundbar.png`, `images/banner-laptop.png`). The seed SQL references `assets/products/ele-XXXX.jpg` in `image_url`; the UI uses its own image mapping, so the database value is informational.

## 25. Troubleshooting

| Problem | Likely Cause | Solution |
|:---|:---|:---|
| **MySQL connection refused** | MySQL server not running, or wrong host/port | Start MySQL; verify `jdbc:mysql://localhost:3306` and that the service is up (`mysqladmin status`) |
| **Access denied for MySQL user** | Wrong username/password in `application-local.properties` | Correct `spring.datasource.username/password`; re-test with `mysql -u root -p` |
| **Unknown database `electrostore_db`** | `schema.sql` not executed | Run `mysql -u root -p electrostore_db < database/schema.sql` |
| **Port already in use (8080/4200)** | Previous backend/frontend instance still running | Stop the other process, or start the backend with `--server.port=8081` and update `environment.ts` |
| **Maven build failure** | Network/proxy, or wrapper download issue | Use the bundled wrapper `.\mvnw.cmd`; check proxy/network; clear the local repo cache if needed |
| **Java version mismatch** | JDK older than 21 | Install JDK 21 and set `JAVA_HOME`; verify with `java -version` |
| **Angular dependency install failure** | Peer dependency conflicts in the Angular 21 toolchain | Use `npm install --legacy-peer-deps` (documented setup path) |
| **Angular compilation errors** | Type errors or missing deps | Re-run `npm install --legacy-peer-deps`; check `npm run build` output for the failing file |
| **CORS errors in browser** | Frontend origin not allowed | Ensure `app.cors.allowed-origins` includes `http://localhost:4200` (default) |
| **API returns 404** | Wrong endpoint, backend not running, or frontend/backend mismatch | Check `http://localhost:8080/api/config`; compare the call against Section 15; see Known Issues in Section 32 |
| **API returns 500** | Unexpected server error | Check backend console logs; the response body contains the exception message |
| **Products not loading** | Backend down or DB empty | Verify `GET /api/products`; re-run `data.sql` if the catalogue is empty |
| **Images not displaying** | Missing files under `frontend/public/images/` or wrong mapping | Confirm the PNG files are present and the name-mapping function in the component matches product names |
| **Charts not rendering** | Canvas not in DOM yet, or SSR guard | Charts re-render in `setTimeout`; ensure you're in a browser context (`isPlatformBrowser` guard) |
| **Incorrect order totals** | Tax rate changed or manual DB edits | Recalculate via `recalculateTotals` (status change) or check `app.tax.rate`; totals are always server-computed |
| **Stock not updating** | Order not confirmed, or update failed | Status changes must go through `PUT /api/orders/{id}/status`; check for 409 errors (insufficient stock, invalid transition) |
| **Delete returns 409** | Protected data (category with products, product in orders, customer with orders) | Deactivate instead, or remove dependent records first — this is intentional referential protection |

## 26. Security and Data Integrity

**Implemented safeguards:**

- **Backend validation:** every write endpoint validates the request body with Jakarta Bean Validation (`@Valid`) before any business logic runs; invalid input is rejected with 400 + field errors.
- **Duplicate prevention:** case-insensitive uniqueness checks in services for category names, SKUs, customer codes and emails, backed by MySQL unique constraints (race-condition-safe at the DB level).
- **Referential integrity:** foreign keys with `ON DELETE RESTRICT` (categories, products, customers) and `ON DELETE CASCADE` (order items) prevent orphaned or destructive deletions.
- **Business-rule enforcement server-side:** stock validation/deduction/restoration, order-status transition rules, PENDING-only order edits — all in the service layer, so the UI cannot bypass them.
- **Transaction management:** `@Transactional` service methods guarantee atomic multi-step operations (e.g., stock deduction on confirmation).
- **Safe configuration:** credentials live in a local profile file that should never be committed with real values; CORS is restricted to the configured frontend origins.
- **Error handling:** a global `@RestControllerAdvice` prevents raw stack traces from leaking to clients; errors are returned as structured `ApiError` JSON.

**Not implemented (do not assume these exist):**

- **Authentication / authorization** — there is **no login, no user accounts, no role management** in this project. The UI shows a static "Admin" identity purely for presentation. All endpoints are open. This must be added before any production use.
- **Input sanitisation / XSS hardening** beyond standard Angular template escaping — no CSP headers, no rate limiting.

## 27. Performance and Maintainability

**Implemented:**

- **Pagination:** products, customers and orders are paginated via Spring `Pageable` (default page size 10).
- **Database indexes:** indexes on every foreign key and on common search columns (`product_name`, `phone`, `full_name`, `order_status`, `order_date`).
- **Efficient queries:** custom JPQL searches use null-safe parameters (`:param IS NULL OR ...`) so filters compose without N+1 multiplication; lazy loading (`FetchType.LAZY`) on associations.
- **Centralised API service:** one `ApiService` keeps all HTTP calls in one typed place.
- **DTOs:** entities never leak to the API; DTOs define explicit contracts with validation.
- **Service-layer business logic:** calculation and rule code is reusable and testable, independent of the UI.
- **Reusable, self-contained components:** standalone components with encapsulated styles.

**Planned / recommended improvements:**

- **Lazy loading of route-level code** (Angular `loadComponent` in the route table) — currently all pages are eagerly imported.
- **Server-side report endpoints** — the frontend currently computes report aggregates client-side; dedicated backend report endpoints (and the already-declared `getSalesByCategory`, `getLowStockProducts`, `getTopProducts` methods) would scale better.
- **Database-level aggregation** for dashboard/top-products queries instead of loading all orders into memory.
- **Add indexes** on `order_items (product_id)` queries used for top-products aggregation (already present: `idx_order_items_product_id`).
- **Add authentication** (see Section 29).

## 28. Git and GitHub

```powershell
# Initialise (only if starting a new repo; this project already has Git history)
git init

# Check status
git status

# Stage changes
git add .                    # or specific files: git add README.md backend/ frontend/

# Commit
git commit -m "feat: add product catalogue module"

# Connect to GitHub and push (do NOT paste personal access tokens into files)
git remote add origin https://github.com/<your-username>/electrostore-admin-portal.git
git push -u origin main

# Update after pulling remote changes
git pull --rebase
git push
```

**Commit hygiene:** never commit `application-local.properties` with real credentials (it is covered by `.gitignore` for `backend/`; double-check before pushing). Use descriptive commit messages.

## 29. Future Enhancements

These are **planned ideas, not implemented features**:

1. **Admin authentication & role management** — login, JWT/session auth, admin roles (the single most important missing piece for production use).
2. **Advanced inventory management** — reorder levels, purchase orders, supplier tracking, per-warehouse stock.
3. **Product image uploads** — a backend file-upload endpoint and storage integration instead of static assets.
4. **PDF invoice generation** — server-side invoice documents from the invoice modal.
5. **Advanced sales filtering** — server-side date-range search on `/api/orders` is implemented; richer multi-filter report APIs would extend it.
6. **Export to Excel** — alongside the current CSV exports.
7. **Automated low-stock alerts** — push/email notifications when products cross their reorder threshold.
8. **Audit logs** — an `audit_logs` table recording who changed what and when.
9. **Advanced reporting** — server-side aggregation, forecasting, and scheduled report jobs.
10. **Cloud deployment** — containerised backend (Docker) + static frontend hosting (e.g., Angular SSR build to a CDN).

## 30. Academic Project Information

| Item | Content |
|:---|:---|
| **Project title** | E-Commerce Product Catalogue and Order Administration System (ElectroStore) |
| **Domain** | Retail / E-Commerce administration |
| **Technologies** | Angular 21, Spring Boot 4.2, Java 21, MySQL 8, Maven, Bootstrap 5, Chart.js |
| **Project objectives** | Build a three-tier admin portal for catalogue, customers, orders and analytics; enforce business rules and data integrity at the database and service layers |
| **Main modules** | Dashboard · Categories · Products · Customers · Orders · Reports & Analytics |
| **Database entities** | Category, Product, Customer, SalesOrder, OrderItem (5 tables, 3NF) |
| **Important DBMS concepts** | Relational model, 3NF normalisation, primary/foreign keys, one-to-many relationships, unique & CHECK constraints, NOT NULL constraints, indexes, referential integrity, InnoDB transactions, pagination, BigDecimal precision |
| **Important Java / Spring Boot concepts** | REST controllers, service layer, Spring Data JPA repositories, DTOs, Bean Validation, `@Transactional`, global exception handling, `BigDecimal` arithmetic, `@Value` configuration injection, Lombok |
| **Important Angular concepts** | Standalone components, Signals, routing, dependency injection, `HttpClient` + RxJS, template-driven & reactive forms, Chart.js integration, locale-aware currency formatting |
| **Learning outcomes** | Full-stack application design, layered architecture, API-first development, database schema design, business-logic placement, validation and error handling, responsive UI engineering |

## 31. UI Overview

The portal is a single-page admin shell with a collapsible sidebar (`#0B1025` → `#111936`, violet accent) and six main screens. The cards below summarise each screen and its key interactions.

<table align="center">
  <tr>
    <th style="text-align:left;color:#7C3AED;">Screen</th>
    <th style="text-align:left;">What it shows</th>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>1. Dashboard</strong></td>
    <td style="text-align:left;">KPI tiles (total products, orders, customers, revenue) plus Chart.js bar/doughnut charts for sales by category and recent orders.</td>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>2. Products</strong></td>
    <td style="text-align:left;">Searchable / paginated catalogue grid with 3D-hover product cards, add/edit modal with validation, and delete confirmation.</td>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>3. Categories</strong></td>
    <td style="text-align:left;">Category list with product counts, create/edit modal, and delete protection for categories that still have products.</td>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>4. Customers</strong></td>
    <td style="text-align:left;">Customer table with total orders and spending per customer, plus a customer detail modal listing their orders and order items.</td>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>5. Orders</strong></td>
    <td style="text-align:left;">Order list with status filter / date range / search, order detail modal with line items, and status transitions (PENDING → CONFIRMED → SHIPPED → DELIVERED / CANCELLED).</td>
  </tr>
  <tr>
    <td style="text-align:left;color:#5145CD;"><strong>6. Reports</strong></td>
    <td style="text-align:left;">Charts for sales by category and top products, low-stock alerts, and CSV export of the sales report.</td>
  </tr>
</table>

> **Adding real screenshots later:** capture each screen while the app is running (backend + frontend + database loaded), save the images in `docs/screenshots/`, and reference them from this section — e.g. `![Dashboard](docs/screenshots/dashboard.png)`.

## 32. Known Issues and Verification Notes

This section documents inconsistencies found while writing this README by inspecting the committed source code. They **do not affect the accuracy of the rest of this document**, but the application will not run end-to-end until they are fixed.

### Issue 1 — `DashboardService` references a `Product` field that does not exist

`backend/.../service/DashboardService.java` calls `p.getReorderLevel()` for the low-stock count, but the `Product` entity has **no `reorderLevel` field** (and `schema.sql` has no `reorder_level` column). **The backend will not compile as committed.**

**Fix (either):** add a `reorderLevel` column to `products` + the entity field, or change the low-stock rule to a fixed threshold (e.g., `stockQuantity <= 10`). Note the frontend model (`electrostore.models.ts`) also declares `reorderLevel` on `Product`, so adding the column/field aligns both sides.

### Issue 2 — Frontend API service calls endpoints the backend does not implement

`frontend/src/app/services/api.service.ts` declares calls that do not match the backend controllers:

| Frontend call | Backend actually exposes | Status |
|:---|:---|:---|
| `PATCH /api/orders/{id}/status` (`updateOrderStatus`) | `PUT /api/orders/{id}/status` | **Mismatch** — change to `PUT` |
| `POST /api/order-items/order/{orderId}` (`addOrderItem`) | `POST /api/order-items` | **Mismatch** — change the URL |
| `PUT /api/order-items/{id}` with body `{quantity}` (`updateOrderItem`) | `PUT /api/order-items/{id}` requires `productId` + `quantity` (both `@NotNull`) | **Validation failure** — send both fields |
| `GET /api/reports/sales-by-category` | `GET /api/reports/sales` only | **404** — not implemented |
| `GET /api/reports/low-stock` | — | **404** — not implemented |
| `GET /api/reports/top-products` | — | **404** — not implemented |

The Reports page currently works around the missing report endpoints by computing category revenue, top products and low-stock client-side from the orders/products/customers/categories lists. The declared service methods should either be wired to new backend report endpoints or removed.

### Issue 3 — Frontend model fields not present in backend DTOs

`electrostore.models.ts` declares `Product.brand`, `Product.reorderLevel`, `Customer.city`, `Customer.totalSpent`, `Category.createdAt` — none of which exist in the backend DTOs/entities. They simply serialise as `null`/`undefined`; harmless but should be aligned (the DTOs expose `totalSpending`, `totalOrders`, `productCount` etc.).

### Issue 4 — Frontend unit test is stale

`app.spec.ts` expects an `<h1>` containing `"Hello, frontend"`, which does not exist in the current shell template (the shell uses `<h5>` page titles). The test will fail until updated to match the actual template.

### Issue 5 — Orders status filter offers `PROCESSING`

The Orders page status dropdown includes a `PROCESSING` option, but `PROCESSING` is **not** a valid `OrderStatus` (valid: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED). Selecting it will produce a validation error from the backend. Remove the option or map it to a valid status.

### Issue 6 — Seed data image URLs

`database/data.sql` sets `image_url` to `assets/products/ele-XXXX.jpg`, but the repository contains `frontend/public/images/*.png` (no `assets/products` folder). The UI maps product names to images at render time, so the mismatch is cosmetic; align the seed values if you want `image_url` to be authoritative.

## 33. Conclusion

**ElectroStore** demonstrates a complete, professionally structured full-stack application: an **Angular 21** admin frontend with a reactive Signals-based UI and Chart.js analytics, a **Spring Boot 4.2** REST backend with a clean controller → service → repository layering, and a **MySQL 8** database in 3NF that acts as the authoritative store for categories, products, customers, sales orders and order items.

The frontend and backend work together through a documented REST contract: the UI captures input, the backend validates and enforces every business rule — duplicate prevention, stock validation/deduction/restoration, GST calculation with `BigDecimal` precision, and a strict order-status state machine — and the database guarantees referential integrity through foreign keys, unique and CHECK constraints, and transactional updates.

The project is a practical showcase of core software-engineering concepts: layered architecture, API-first design, centralised HTTP services, DTO-based contracts, global error handling, pagination, indexes, and reactive, responsive UI engineering. With the known issues in Section 32 addressed (and authentication added per Section 29), it serves as a solid foundation for a production admin system or a strong academic full-stack deliverable.

---

<p align="center">
  <img src="docs/assets/wave-footer.svg" alt="animated wave footer" width="100%" />
</p>

<p align="center">
  <strong>Angular 21 · Spring Boot 4.2 · Java 21 · MySQL 8 · Maven · Bootstrap 5 · Chart.js</strong><br/>
  <em>ElectroStore — E-Commerce Product Catalogue and Order Administration System</em>
</p>
