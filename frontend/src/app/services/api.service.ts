import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Category,
  Product,
  Customer,
  SalesOrder,
  OrderItem,
  OrderStatus,
  DashboardSummary,
  PageResponse
} from '../models/electrostore.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  // Config & Dashboard
  getConfig(): Observable<{ taxRate: number; currency: string }> {
    return this.http.get<{ taxRate: number; currency: string }>(`${this.base}/config`);
  }

  getDashboardSummary(): Observable<DashboardSummary> {
    return this.http.get<DashboardSummary>(`${this.base}/dashboard/summary`);
  }

  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/categories`);
  }

  createCategory(category: Category): Observable<Category> {
    return this.http.post<Category>(`${this.base}/categories`, category);
  }

  updateCategory(id: number, category: Category): Observable<Category> {
    return this.http.put<Category>(`${this.base}/categories/${id}`, category);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/categories/${id}`);
  }

  // Products
  getProducts(page = 0, size = 10, search = '', categoryId?: number): Observable<PageResponse<Product>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (search) params = params.set('search', search);
    if (categoryId) params = params.set('categoryId', categoryId);
    return this.http.get<PageResponse<Product>>(`${this.base}/products`, { params });
  }

  getAllProducts(): Observable<PageResponse<Product>> {
    return this.http.get<PageResponse<Product>>(`${this.base}/products?page=0&size=200`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.base}/products`, product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.base}/products/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/products/${id}`);
  }

  // Customers
  getCustomers(page = 0, size = 10, search = ''): Observable<PageResponse<Customer>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (search) params = params.set('search', search);
    return this.http.get<PageResponse<Customer>>(`${this.base}/customers`, { params });
  }

  getAllCustomers(): Observable<PageResponse<Customer>> {
    return this.http.get<PageResponse<Customer>>(`${this.base}/customers?page=0&size=200`);
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.base}/customers`, customer);
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.base}/customers/${id}`, customer);
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/customers/${id}`);
  }

  // Orders
  getOrders(page = 0, size = 10, status = ''): Observable<PageResponse<SalesOrder>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<PageResponse<SalesOrder>>(`${this.base}/orders`, { params });
  }

  getOrderById(id: number): Observable<SalesOrder> {
    return this.http.get<SalesOrder>(`${this.base}/orders/${id}`);
  }

  createOrder(order: { customerId: number; items: { productId: number; quantity: number }[] }): Observable<SalesOrder> {
    return this.http.post<SalesOrder>(`${this.base}/orders`, order);
  }

  // FIX: backend exposes PUT /api/orders/{id}/status (was PATCH)
  updateOrderStatus(id: number, status: OrderStatus): Observable<SalesOrder> {
    return this.http.put<SalesOrder>(`${this.base}/orders/${id}/status`, { status });
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/orders/${id}`);
  }

  // Order Items
  // FIX: backend is POST /api/order-items (body needs orderId + productId + quantity)
  addOrderItem(orderId: number, item: { productId: number; quantity: number }): Observable<OrderItem> {
    return this.http.post<OrderItem>(`${this.base}/order-items`, { orderId, productId: item.productId, quantity: item.quantity });
  }

  // FIX: backend OrderItemDto requires productId + quantity (was quantity only)
  updateOrderItem(itemId: number, item: { productId: number; quantity: number }): Observable<OrderItem> {
    return this.http.put<OrderItem>(`${this.base}/order-items/${itemId}`, item);
  }

  deleteOrderItem(itemId: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/order-items/${itemId}`);
  }

  // Reports
  getSalesByCategory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/reports/sales-by-category`);
  }

  getLowStockProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.base}/reports/low-stock`);
  }

  getTopProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/reports/top-products`);
  }
}