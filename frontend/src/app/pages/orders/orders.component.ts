import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container-fluid px-0">
      <!-- Hero Banner -->
      <div class="rounded-4 p-4 mb-4 text-white position-relative overflow-hidden shadow-sm"
           style="background: linear-gradient(125deg, #3b28cc 0%, #5b21b6 55%, #7c3aed 100%);">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 position-relative" style="z-index:2;">
          <div>
            <h3 class="fw-bold mb-1">Manage Customer <span style="color:#fbbf24;">Orders</span></h3>
            <p class="mb-0 text-white-50 small">Create, update and track orders with items, totals and status.</p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <img src="images/banner-laptop.png" alt="Orders" style="height:68px;object-fit:contain;filter:drop-shadow(0 8px 18px rgba(0,0,0,0.35));">
            <div class="rounded-4 px-3 py-2 d-flex align-items-center gap-2"
                 style="background:rgba(255,255,255,0.14); backdrop-filter: blur(8px);">
              <i class="bi bi-box-seam fs-4 text-warning"></i>
              <div class="small fw-semibold">Live Order Tracking</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 5 KPI Cards -->
      <div class="row g-3 mb-4 row-cols-2 row-cols-md-3 row-cols-xl-5">
        <div class="col">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width:42px;height:42px;background:#f3e8ff;color:#7c3aed;">
                <i class="bi bi-cart3 fs-5"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-muted" style="font-size:0.75rem;">Total Orders</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-5 fw-bold text-dark">{{ orders().length }}</span>
                  <span class="badge rounded-pill bg-success-subtle text-success-emphasis" style="font-size:0.65rem;">&#9650; +15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#eff6ff;">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width:42px;height:42px;background:#dbeafe;color:#2563eb;">
                <i class="bi bi-truck fs-5"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-muted" style="font-size:0.75rem;">Confirmed Orders</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-5 fw-bold text-dark">{{ confirmedCount() }}</span>
                  <span class="text-muted small">({{ pct(confirmedCount()) }}%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#fffbeb;">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width:42px;height:42px;background:#fef3c7;color:#d97706;">
                <i class="bi bi-arrow-repeat fs-5"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-muted" style="font-size:0.75rem;">Processing Orders</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-5 fw-bold text-dark">{{ processingCount() }}</span>
                  <span class="text-muted small">({{ pct(processingCount()) }}%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#fef2f2;">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width:42px;height:42px;background:#fee2e2;color:#dc2626;">
                <i class="bi bi-x-lg fs-5"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-muted" style="font-size:0.75rem;">Cancelled Orders</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-5 fw-bold text-dark">{{ cancelledCount() }}</span>
                  <span class="text-muted small">({{ pct(cancelledCount()) }}%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#f0fdf4;">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                   style="width:42px;height:42px;background:#dcfce7;color:#16a34a;">
                <i class="bi bi-cash-stack fs-5"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-muted" style="font-size:0.75rem;">Total Sales</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-6 fw-bold text-dark">{{ formatINR(totalSales()) }}</span>
                  <span class="badge rounded-pill bg-success-subtle text-success-emphasis" style="font-size:0.65rem;">&#9650; +18%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Toolbar -->
      <div class="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
        <div class="row g-2 align-items-center">
          <div class="col-12 col-md-5">
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0 text-muted"><i class="bi bi-search"></i></span>
              <input type="text" class="form-control border-start-0 ps-0"
                     placeholder="Search by Order No., Customer or Phone..."
                     [ngModel]="search()" (ngModelChange)="search.set($event); page.set(1)">
            </div>
          </div>
          <div class="col-6 col-md-2">
            <select class="form-select" [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event); page.set(1)">
              <option value="ALL">Status: All</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PROCESSING">Processing</option>
              <option value="PENDING">Pending</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <select class="form-select" [ngModel]="dateFilter()" (ngModelChange)="dateFilter.set($event); page.set(1)">
              <option value="ALL">Order Date: All</option>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
            </select>
          </div>
          <div class="col-12 col-md-2 text-md-end">
            <button class="btn text-white fw-semibold w-100 rounded-3 py-2"
                    style="background: linear-gradient(135deg, #6d28d9, #7c3aed);"
                    (click)="openCreate()">
              <i class="bi bi-plus-lg me-1"></i> Create Order
            </button>
          </div>
        </div>
      </div>

      <!-- Orders Table -->
      <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="bg-light text-muted small">
              <tr>
                <th class="ps-4 py-3">#</th>
                <th class="py-3">Order No.</th>
                <th class="py-3">Customer</th>
                <th class="py-3">Order Date</th>
                <th class="py-3">Items</th>
                <th class="py-3">Subtotal</th>
                <th class="py-3">Tax (18%)</th>
                <th class="py-3">Grand Total</th>
                <th class="py-3">Status</th>
                <th class="py-3 text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (o of pagedOrders(); track o.orderId; let i = $index) {
                <tr>
                  <td class="ps-4 fw-semibold text-muted">{{ (page() - 1) * pageSize + i + 1 }}</td>
                  <td>
                    <span class="badge rounded-pill px-3 py-1 fw-semibold"
                          style="background:#f3e8ff;color:#6d28d9;">
                      ORD-{{ 10090 + (o.orderId || i + 1) }}
                    </span>
                  </td>
                  <td>
                    <div class="d-flex align-items-center gap-2">
                      <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                           style="width:32px;height:32px;font-size:0.75rem;"
                           [style.background]="avatarColor(i)">
                        {{ initials(o.customerName || 'Customer') }}
                      </div>
                      <span class="fw-semibold text-dark">{{ o.customerName || 'Customer #' + o.customerId }}</span>
                    </div>
                  </td>
                  <td class="text-muted small">{{ (o.orderDate || o.createdAt || '') | date:'dd-MMM-yyyy' }}</td>
                  <td class="small fw-semibold">{{ o.items?.length || 1 }} Items</td>
                  <td class="text-muted small">{{ formatINR(subtotal(o)) }}</td>
                  <td class="text-muted small">{{ formatINR(tax(o)) }}</td>
                  <td class="fw-bold text-dark">{{ formatINR((o.grandTotal ?? o.totalAmount) || 0) }}</td>
                  <td>
                    <span class="badge rounded-pill px-3 py-1" [ngClass]="statusClass((o.orderStatus ?? o.status))">
                      {{ (o.orderStatus ?? o.status) || 'PENDING' }}
                    </span>
                  </td>
                  <td class="text-end pe-4">
                    <div class="d-inline-flex gap-1">
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#f3e8ff;color:#7c3aed;"
                              (click)="viewing.set(o)" title="View"><i class="bi bi-eye"></i></button>
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#eff6ff;color:#2563eb;"
                              (click)="openStatus(o)" title="Update Status"><i class="bi bi-pencil"></i></button>
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#f3e8ff;color:#6d28d9;"
                              (click)="viewing.set(o)" title="Invoice"><i class="bi bi-file-earmark-text"></i></button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="10" class="text-center py-5 text-muted">No orders match your filters.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="d-flex flex-wrap align-items-center justify-content-between px-4 py-3 border-top bg-white">
          <div class="text-muted small">
            Showing {{ filtered().length ? (page() - 1) * pageSize + 1 : 0 }} &ndash;
            {{ Math.min(page() * pageSize, filtered().length) }} of {{ filtered().length }} orders
          </div>
          <div class="d-flex align-items-center gap-1">
            <button class="btn btn-sm btn-outline-secondary rounded-2" [disabled]="page() === 1" (click)="page.set(page() - 1)">
              <i class="bi bi-arrow-left"></i>
            </button>
            @for (pNum of pageNumbers(); track pNum) {
              <button class="btn btn-sm rounded-2 px-3"
                      [ngClass]="pNum === page() ? 'text-white' : 'btn-outline-secondary'"
                      [style.background]="pNum === page() ? '#6d28d9' : ''"
                      (click)="page.set(pNum)">{{ pNum }}</button>
            }
            <button class="btn btn-sm btn-outline-secondary rounded-2" [disabled]="page() >= totalPages()" (click)="page.set(page() + 1)">
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- View / Invoice Modal -->
      @if (viewing()) {
        <div class="modal d-block" style="background:rgba(15,23,42,0.55);z-index:1050;">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 shadow-lg p-3">
              <div class="modal-header border-0">
                <h5 class="modal-title fw-bold">Order ORD-{{ 10090 + (viewing()?.orderId || 0) }}</h5>
                <button type="button" class="btn-close" (click)="viewing.set(null)"></button>
              </div>
              <div class="modal-body pt-0">
                <div class="mb-2"><strong>Customer:</strong> {{ viewing()?.customerName }}</div>
                <div class="mb-2"><strong>Status:</strong> {{ viewing()?.status }}</div>
                <div class="mb-2"><strong>Subtotal:</strong> {{ formatINR(subtotal(viewing())) }}</div>
                <div class="mb-2"><strong>Tax (18%):</strong> {{ formatINR(tax(viewing())) }}</div>
                <div class="mb-0 fs-5 fw-bold text-primary">Grand Total: {{ formatINR(viewing()?.totalAmount || 0) }}</div>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Update Status Modal -->
      @if (editingOrder()) {
        <div class="modal d-block" style="background:rgba(15,23,42,0.55);z-index:1050;">
          <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content border-0 rounded-4 shadow-lg p-3">
              <div class="modal-header border-0 pb-2">
                <h6 class="modal-title fw-bold">Update Order Status</h6>
                <button type="button" class="btn-close" (click)="editingOrder.set(null)"></button>
              </div>
              <div class="modal-body pt-0">
                <select class="form-select mb-3" [(ngModel)]="newStatus">
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="PROCESSING">PROCESSING</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
                <button class="btn text-white w-100 rounded-3" style="background:#6d28d9;" (click)="saveStatus()">Save Status</button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class OrdersComponent implements OnInit {
  private api = inject(ApiService);
  Math = Math;

  orders = signal<any[]>([]);
  search = signal('');
  statusFilter = signal('ALL');
  dateFilter = signal('ALL');
  page = signal(1);
  pageSize = 5;

  viewing = signal<any | null>(null);
  editingOrder = signal<any | null>(null);
  newStatus = 'CONFIRMED';

  confirmedCount = computed(() => this.orders().filter(o => ((o.orderStatus ?? o.status) || '').toUpperCase() === 'CONFIRMED' || ((o.orderStatus ?? o.status) || '').toUpperCase() === 'DELIVERED').length);
  processingCount = computed(() => this.orders().filter(o => ((o.orderStatus ?? o.status) || '').toUpperCase() === 'PROCESSING' || ((o.orderStatus ?? o.status) || '').toUpperCase() === 'PENDING').length);
  cancelledCount = computed(() => this.orders().filter(o => ((o.orderStatus ?? o.status) || '').toUpperCase() === 'CANCELLED').length);
  totalSales = computed(() => this.orders().reduce((s, o) => s + Number((o.grandTotal ?? o.totalAmount) || 0), 0));

  filtered = computed(() => {
    const q = this.search().toLowerCase().trim();
    const st = this.statusFilter();
    return this.orders().filter(o => {
      const code = `ord-${10090 + (o.orderId || 0)}`;
      const matchQ = !q || code.includes(q) || (o.customerName || '').toLowerCase().includes(q);
      const matchSt = st === 'ALL' || ((o.orderStatus ?? o.status) || '').toUpperCase() === st;
      return matchQ && matchSt;
    });
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));
  pagedOrders = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  ngOnInit() { this.load(); }

  load() {
    this.api.getOrders().subscribe({
      next: (data: any) => this.orders.set(data.content || data || []),
      error: () => {}
    });
  }

  openCreate() { alert('Use Customer Checkout or API to create a new order.'); }
  openStatus(o: any) { this.editingOrder.set(o); this.newStatus = (o.orderStatus ?? o.status) || 'CONFIRMED'; }

  saveStatus() {
    const o = this.editingOrder();
    if (!o) return;
    this.api.updateOrderStatus(o.orderId, this.newStatus as any).subscribe({
      next: () => { this.editingOrder.set(null); this.load(); },
      error: () => { o.orderStatus = this.newStatus; o.status = this.newStatus; this.editingOrder.set(null); }
    });
  }

  subtotal(o: any): number { return Math.round(Number((o?.grandTotal ?? o?.totalAmount) || 0) / 1.18); }
  tax(o: any): number { return Math.round(Number((o?.grandTotal ?? o?.totalAmount) || 0) - this.subtotal(o)); }
  pct(n: number): number { return this.orders().length ? Math.round((n / this.orders().length) * 100) : 0; }

  statusClass(s: string): string {
    const u = (s || 'PENDING').toUpperCase();
    if (u === 'CONFIRMED' || u === 'DELIVERED') return 'bg-success-subtle text-success-emphasis';
    if (u === 'PROCESSING') return 'bg-warning-subtle text-warning-emphasis';
    if (u === 'CANCELLED') return 'bg-danger-subtle text-danger';
    return 'bg-primary-subtle text-primary';
  }

  initials(name: string): string {
    return (name || 'C').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }

  avatarColor(i: number): string {
    const colors = ['#6d28d9', '#2563eb', '#059669', '#d97706', '#dc2626'];
    return colors[i % colors.length];
  }

  formatINR(val: number): string {
    return '\u20B9' + Number(val || 0).toLocaleString('en-IN');
  }
}