<div align="center">

<a href="https://github.com/abdulsalam025/electrostore-admin-portal">
  <img src="https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=800&size=36&duration=3000&pause=1000&color=7C3AED&center=true&vCenter=true&width=800&height=75&lines=%E2%9A%A1+ElectroStore+Admin+Portal;Angular+21+%2B+Spring+Boot+4+%2B+MySQL+8;Real-Time+Analytics+%26+GST+Billing" alt="ElectroStore" />
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" />
</p>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" />

</div>

## ✨ Core Modules

| Module | Highlights |
| :--- | :--- |
| **📊 Dashboard** | Live KPIs, Monthly Sales & Orders Trend (`Chart.js`), Top Products, Low Stock Alerts |
| **🗂️ Categories** | Full CRUD, 3D Category Visuals, Product Counts, Search & Pagination |
| **📦 Products** | 20+ Electronics SKUs, Studio Product Photography, 3D Hover Pop-Up, Grid/List View |
| **👥 Customers** | Customer Directory (`CUST-1001`), Order History, Total Spend (`₹`), Status Filters |
| **🛒 Orders** | `PENDING → CONFIRMED → SHIPPED → DELIVERED / CANCELLED`, 18% GST Billing |
| **📈 Reports & Analytics** | Date-Range Filters, Reconciled Category Revenue (100%), Status Doughnut, CSV Export |

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" />

## 🚀 Quick Start

1. **MySQL 8:** Run `database/schema.sql` and `database/data.sql` in `electrostore_db`.
2. **Backend (Port 8080):**
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
