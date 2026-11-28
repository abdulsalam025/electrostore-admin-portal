import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { ProductsComponent } from './pages/products/products.component';
import { CustomersComponent } from './pages/customers/customers.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { ReportsComponent } from './pages/reports/reports.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | ElectroStore' },
  { path: 'categories', component: CategoriesComponent, title: 'Categories | ElectroStore' },
  { path: 'products', component: ProductsComponent, title: 'Products | ElectroStore' },
  { path: 'customers', component: CustomersComponent, title: 'Customers | ElectroStore' },
  { path: 'orders', component: OrdersComponent, title: 'Orders | ElectroStore' },
  { path: 'reports', component: ReportsComponent, title: 'Reports | ElectroStore' },
  { path: '**', redirectTo: 'dashboard' }
];