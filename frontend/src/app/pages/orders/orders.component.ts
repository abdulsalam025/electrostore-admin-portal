import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Customer, OrderStatus, Product, SalesOrder } from '../../models/electrostore.models';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Orders</h3>
      <div class="d-flex gap-2">
        <select class="form-select form-select-sm" style="width: 180px" [(ngModel)]="statusFilter" (change)="load(0)">
          <option value="">All Statuses</option>
          <option value="PENDING">PENDING</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="SHIPPED">SHIPPED</option>
          <option value="DELIVERED">DELIVERED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>
    </div>

    @if (alertMsg()) {
      <div class="alert" [class.alert-danger]="alertType() === 'danger'" [class.alert-success]="alertType() === 'success'">
        {{ alertMsg() }}
      </div>
    }

    <div class="row g-4">
      <!-- Create Order -->
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm mb-4">
          <div class="card-header bg-white fw-semibold">Create New Order</div>
          <div class="card-body">
            <div class="mb-2">
              <label class="form-label">Customer *</label>
              <select class="form-select form-select-sm" [(ngModel)]="newOrderCustomerId">
                @for (c of customers(); track c.customerId) {
                  <option [ngValue]="c.customerId">{{ c.fullName }} ({{ c.customerCode }})</option>
                }
              </select>
            </div>
            <div class="mb-2">
              <label class="form-label">Product *</label>
              <select class="form-select form-select-sm" [(ngModel)]="newOrderProductId">
                @for (p of products(); track p.productId) {
                  <option [ngValue]="p.productId">{{ p.productName }} (₹{{ p.unitPrice }} | Stock: {{ p.stockQuantity }})</option>
                }
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Quantity *</label>
              <input type="number" min="1" class="form-control form-control-sm" [(ngModel)]="newOrderQty">
            </div>
            <button class="btn btn-primary btn-sm w-100" (click)="createOrder()">
              Place Order (Backend Calculates 18% GST)
            </button>
          </div>
        </div>

        @if (selectedOrder(); as o) {
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white fw-semibold d-flex justify-content-between">
              <span>Order {{ o.orderNumber }}</span>
              <span class="badge bg-secondary">{{ o.orderStatus }}</span>
            </div>
            <div class="card-body small">
              <div><strong>Customer:</strong> {{ o.customerName }}</div>
              <div><strong>Subtotal:</strong> ₹{{ o.subtotal | number:'1.2-2' }}</div>
              <div><strong>Tax (18%):</strong> ₹{{ o.taxAmount | number:'1.2-2' }}</div>
              <div class="fs-6 fw-bold mt-1">Grand Total: ₹{{ o.grandTotal | number:'1.2-2' }}</div>
              <hr>
              <div class="fw-semibold mb-1">Items ({{ o.items.length }}):</div>
              <ul class="list-group list-group-flush">
                @for (item of o.items; track item.orderItemId) {
                  <li class="list-group-item px-0 d-flex justify-content-between">
                    <span>{{ item.productName }} x{{ item.quantity }}</span>
                    <span>₹{{ item.lineTotal | number:'1.2-2' }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        }
      </div>

      <!-- Orders Table -->
      <div class="col-lg-8">
        <div class="card border-0 shadow-sm">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-light">
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (o of orders(); track o.orderId) {
                  <tr>
                    <td>
                      <button class="btn btn-link btn-sm p-0 fw-semibold" (click)="selectedOrder.set(o)">
                        {{ o.orderNumber }}
                      </button>
                    </td>
                    <td>{{ o.customerName }}</td>
                    <td class="fw-semibold">₹{{ o.grandTotal | number:'1.2-2' }}</td>
                    <td>
                      <select class="form-select form-select-sm" style="width: 135px"
                              [ngModel]="o.orderStatus"
                              (ngModelChange)="changeStatus(o.orderId!, $event)">
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                    <td class="text-end">
                      <button class="btn btn-sm btn-outline-danger" (click)="remove(o.orderId!)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <div class="card-footer bg-white d-flex justify-content-between align-items-center">
            <small class="text-muted">Page {{ page() + 1 }} of {{ totalPages() || 1 }}</small>
            <div class="btn-group btn-group-sm">
              <button class="btn btn-outline-secondary" [disabled]="page() === 0" (click)="load(page() - 1)">Prev</button>
              <button class="btn btn-outline-secondary" [disabled]="page() + 1 >= totalPages()" (click)="load(page() + 1)">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrdersComponent implements OnInit {
  private api = inject(ApiService);

  orders = signal<SalesOrder[]>([]);
  customers = signal<Customer[]>([]);
  products = signal<Product[]>([]);
  selectedOrder = signal<SalesOrder | null>(null);
  page = signal(0);
  totalPages = signal(1);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');

  statusFilter = '';
  newOrderCustomerId = 1;
  newOrderProductId = 1;
  newOrderQty = 1;

  ngOnInit(): void {
    this.api.getAllCustomers().subscribe((res) => {
      this.customers.set(res.content);
      if (res.content.length) this.newOrderCustomerId = res.content[0].customerId!;
    });
    this.api.getAllProducts().subscribe((res) => {
      this.products.set(res.content);
      if (res.content.length) this.newOrderProductId = res.content[0].productId!;
    });
    this.load(0);
  }

  load(p: number): void {
    this.page.set(p);
    this.api.getOrders(p, 10, this.statusFilter).subscribe({
      next: (res) => {
        this.orders.set(res.content);
        this.totalPages.set(res.totalPages);
      },
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load orders', 'danger')
    });
  }

  createOrder(): void {
    this.api.createOrder({
      customerId: this.newOrderCustomerId,
      items: [{ productId: this.newOrderProductId, quantity: this.newOrderQty }]
    }).subscribe({
      next: (created) => {
        this.showAlert(`Order ${created.orderNumber} created (Total: ₹${created.grandTotal})`, 'success');
        this.selectedOrder.set(created);
        this.load(0);
      },
      error: (err) => this.showAlert(err?.error?.message || 'Failed to create order', 'danger')
    });
  }

  changeStatus(orderId: number, status: OrderStatus): void {
    this.api.updateOrderStatus(orderId, status).subscribe({
      next: (updated) => {
        this.showAlert(`Order ${updated.orderNumber} moved to ${updated.orderStatus}`, 'success');
        this.load(this.page());
      },
      error: (err) => {
        this.showAlert(err?.error?.message || 'Invalid status transition (409 Conflict)', 'danger');
        this.load(this.page());
      }
    });
  }

  remove(id: number): void {
    if (!confirm('Delete this order?')) return;
    this.api.deleteOrder(id).subscribe({
      next: () => {
        this.showAlert('Order deleted', 'success');
        this.load(this.page());
      },
      error: (err) => this.showAlert(err?.error?.message || 'Cannot delete order (409 Conflict)', 'danger')
    });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void {
    this.alertMsg.set(msg);
    this.alertType.set(type);
  }
}