import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models/electrostore.models';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container-fluid px-0">
      <!-- Hero Banner -->
      <div class="rounded-4 p-4 mb-4 text-white position-relative overflow-hidden shadow-sm"
           style="background: linear-gradient(125deg, #3b28cc 0%, #5b21b6 55%, #7c3aed 100%);">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 position-relative" style="z-index:2;">
          <div>
            <h3 class="fw-bold mb-1">Manage Your <span style="color:#fbbf24;">Customers</span></h3>
            <p class="mb-0 text-white-50 small">Maintain customer details, track orders and build stronger relationships.</p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <div class="rounded-circle d-flex align-items-center justify-content-center border border-white border-opacity-25"
                 style="width:52px;height:52px;background:rgba(255,255,255,0.12);">
              <i class="bi bi-people fs-4 text-white"></i>
            </div>
            <div class="rounded-4 px-3 py-2 d-flex flex-column align-items-start"
                 style="background:rgba(255,255,255,0.14); backdrop-filter: blur(8px);">
              <div class="text-warning small mb-1">
                <i class="bi bi-star-fill me-1"></i><i class="bi bi-star-fill me-1"></i><i class="bi bi-star-fill me-1"></i><i class="bi bi-star-fill me-1"></i><i class="bi bi-star-fill"></i>
              </div>
              <div class="bg-white bg-opacity-25 rounded-pill mb-1" style="width:90px;height:6px;"></div>
              <div class="bg-white bg-opacity-25 rounded-pill" style="width:60px;height:6px;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 4 KPI Cards -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center"
                   style="width:46px;height:46px;background:#f3e8ff;color:#7c3aed;">
                <i class="bi bi-people fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Total Customers</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-4 fw-bold text-dark">{{ customers().length }}</span>
                  <span class="badge rounded-pill bg-success-subtle text-success-emphasis" style="font-size:0.7rem;">&#9650; +8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#f0fdf4;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center"
                   style="width:46px;height:46px;background:#dcfce7;color:#16a34a;">
                <i class="bi bi-person-check fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Active Customers</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-4 fw-bold text-dark">{{ activeCount() }}</span>
                  <span class="badge rounded-pill bg-success-subtle text-success-emphasis" style="font-size:0.7rem;">&#9650; +10%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#fef2f2;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center"
                   style="width:46px;height:46px;background:#fee2e2;color:#dc2626;">
                <i class="bi bi-person-x fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Inactive Customers</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-4 fw-bold text-dark">{{ inactiveCount() }}</span>
                  <span class="badge rounded-pill bg-light text-secondary border" style="font-size:0.7rem;">0%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#faf5ff;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center"
                   style="width:46px;height:46px;background:#ede9fe;color:#6d28d9;">
                <i class="bi bi-cart3 fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Customers with Orders</div>
                <div class="d-flex align-items-center justify-content-between">
                  <span class="fs-4 fw-bold text-dark">{{ withOrdersCount() }}</span>
                  <span class="badge rounded-pill bg-success-subtle text-success-emphasis" style="font-size:0.7rem;">&#9650; +12%</span>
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
                     placeholder="Search by name, email, phone or code..."
                     [ngModel]="search()" (ngModelChange)="search.set($event); page.set(1)">
            </div>
          </div>
          <div class="col-6 col-md-2">
            <select class="form-select" [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event); page.set(1)">
              <option value="ALL">Status: All</option>
              <option value="ACTIVE">Status: Active</option>
              <option value="INACTIVE">Status: Inactive</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <select class="form-select" [ngModel]="orderFilter()" (ngModelChange)="orderFilter.set($event); page.set(1)">
              <option value="ALL">Order: All</option>
              <option value="WITH_ORDERS">Order: With Orders</option>
              <option value="NO_ORDERS">Order: No Orders</option>
            </select>
          </div>
          <div class="col-12 col-md-2 text-md-end">
            <button class="btn text-white fw-semibold w-100 rounded-3 py-2"
                    style="background: linear-gradient(135deg, #6d28d9, #7c3aed);"
                    (click)="openAdd()">
              <i class="bi bi-plus-lg me-1"></i> Add Customer
            </button>
          </div>
        </div>
      </div>

      <!-- Customers Table -->
      <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="bg-light text-muted small">
              <tr>
                <th class="ps-4 py-3">#</th>
                <th class="py-3">Customer Code</th>
                <th class="py-3">Customer Name</th>
                <th class="py-3">Email</th>
                <th class="py-3">Phone</th>
                <th class="py-3 text-center">Total Orders</th>
                <th class="py-3">Total Spent</th>
                <th class="py-3">Status</th>
                <th class="py-3 text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (c of pagedCustomers(); track c.customerId; let i = $index) {
                <tr>
                  <td class="ps-4 fw-semibold text-muted">{{ (page() - 1) * pageSize + i + 1 }}</td>
                  <td>
                    <span class="badge rounded-pill px-3 py-1 fw-semibold"
                          style="background:#f3e8ff;color:#6d28d9;">
                      CUST-{{ 1000 + (c.customerId || i + 1) }}
                    </span>
                  </td>
                  <td>
                    <div class="d-flex align-items-center gap-2">
                      <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                           style="width:34px;height:34px;font-size:0.8rem;"
                           [style.background]="avatarColor(i)">
                        {{ initials(c.fullName) }}
                      </div>
                      <span class="fw-semibold text-dark">{{ c.fullName }}</span>
                    </div>
                  </td>
                  <td class="text-muted small">{{ c.email }}</td>
                  <td class="text-muted small">
                    <i class="bi bi-telephone me-1 text-primary"></i>{{ c.phone || '+91 98765 43210' }}
                  </td>
                  <td class="text-center fw-semibold">{{ c.totalOrders ?? 0 }}</td>
                  <td class="fw-bold text-dark">{{ formatINR(c.totalSpent ?? 0) }}</td>
                  <td>
                    @if ((c.status || 'ACTIVE').toUpperCase() === 'ACTIVE') {
                      <span class="badge rounded-pill bg-success-subtle text-success-emphasis px-3 py-1">
                        <i class="bi bi-circle-fill me-1" style="font-size:0.45rem;vertical-align:middle;"></i> Active
                      </span>
                    } @else {
                      <span class="badge rounded-pill bg-danger-subtle text-danger px-3 py-1">
                        <i class="bi bi-circle-fill me-1" style="font-size:0.45rem;vertical-align:middle;"></i> Inactive
                      </span>
                    }
                  </td>
                  <td class="text-end pe-4">
                    <div class="d-inline-flex gap-1">
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#f3e8ff;color:#7c3aed;"
                              (click)="viewCustomer(c)" title="View"><i class="bi bi-eye"></i></button>
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#eff6ff;color:#2563eb;"
                              (click)="editCustomer(c)" title="Edit"><i class="bi bi-pencil"></i></button>
                      <button class="btn btn-sm rounded-2 px-2 py-1" style="background:#fef2f2;color:#dc2626;"
                              (click)="removeCustomer(c.customerId!)" title="Delete"><i class="bi bi-trash"></i></button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="9" class="text-center py-5 text-muted">No customers match your filters.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="d-flex flex-wrap align-items-center justify-content-between px-4 py-3 border-top bg-white">
          <div class="text-muted small">
            Showing {{ filtered().length ? (page() - 1) * pageSize + 1 : 0 }} &ndash;
            {{ Math.min(page() * pageSize, filtered().length) }} of {{ filtered().length }} customers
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

      <!-- Add / Edit Modal -->
      @if (showModal()) {
        <div class="modal d-block" style="background:rgba(15,23,42,0.55);z-index:1050;">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 shadow-lg">
              <div class="modal-header border-0 pb-0">
                <h5 class="modal-title fw-bold">{{ editingId() ? 'Edit Customer' : 'Add Customer' }}</h5>
                <button type="button" class="btn-close" (click)="showModal.set(false)"></button>
              </div>
              <div class="modal-body">
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Full Name</label>
                  <input class="form-control" [(ngModel)]="form.fullName" placeholder="e.g. Rohan Mehta">
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Email</label>
                  <input type="email" class="form-control" [(ngModel)]="form.email" placeholder="rohan@example.com">
                </div>
                <div class="row g-2 mb-3">
                  <div class="col-6">
                    <label class="form-label small fw-semibold">Phone</label>
                    <input class="form-control" [(ngModel)]="form.phone" placeholder="+91 98765 43210">
                  </div>
                  <div class="col-6">
                    <label class="form-label small fw-semibold">Status</label>
                    <select class="form-select" [(ngModel)]="form.status">
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                    </select>
                  </div>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Address</label>
                  <input class="form-control" [(ngModel)]="form.address" placeholder="City, State">
                </div>
              </div>
              <div class="modal-footer border-0 pt-0">
                <button class="btn btn-light rounded-3" (click)="showModal.set(false)">Cancel</button>
                <button class="btn text-white rounded-3 px-4" style="background:#6d28d9;" (click)="save()">Save</button>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- View Modal -->
      @if (viewing()) {
        <div class="modal d-block" style="background:rgba(15,23,42,0.55);z-index:1050;">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 shadow-lg p-3">
              <div class="modal-header border-0">
                <h5 class="modal-title fw-bold">Customer Details</h5>
                <button type="button" class="btn-close" (click)="viewing.set(null)"></button>
              </div>
              <div class="modal-body pt-0">
                <div class="mb-2"><strong>Name:</strong> {{ viewing()?.fullName }}</div>
                <div class="mb-2"><strong>Email:</strong> {{ viewing()?.email }}</div>
                <div class="mb-2"><strong>Phone:</strong> {{ viewing()?.phone }}</div>
                <div class="mb-2"><strong>Total Orders:</strong> {{ viewing()?.totalOrders ?? 0 }}</div>
                <div class="mb-2"><strong>Total Spent:</strong> {{ formatINR(viewing()?.totalSpent ?? 0) }}</div>
                <div class="mb-0"><strong>Status:</strong> {{ viewing()?.status || 'ACTIVE' }}</div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CustomersComponent implements OnInit {
  private api = inject(ApiService);
  Math = Math;

  customers = signal<Customer[]>([]);
  search = signal('');
  statusFilter = signal('ALL');
  orderFilter = signal('ALL');
  page = signal(1);
  pageSize = 5;

  showModal = signal(false);
  editingId = signal<number | null>(null);
  viewing = signal<Customer | null>(null);
  form: any = { fullName: '', email: '', phone: '', address: '', status: 'ACTIVE' };

  activeCount = computed(() => this.customers().filter(c => (c.status || 'ACTIVE').toUpperCase() === 'ACTIVE').length);
  inactiveCount = computed(() => this.customers().filter(c => (c.status || 'ACTIVE').toUpperCase() !== 'ACTIVE').length);
  withOrdersCount = computed(() => this.customers().filter(c => (c.totalOrders ?? 0) > 0).length);

  filtered = computed(() => {
    const q = this.search().toLowerCase().trim();
    const st = this.statusFilter();
    const ord = this.orderFilter();
    return this.customers().filter(c => {
      const code = `cust-${1000 + (c.customerId || 0)}`;
      const matchQ = !q || (c.fullName || '').toLowerCase().includes(q) || (c.email || '').toLowerCase().includes(q) || (c.phone || '').toLowerCase().includes(q) || code.includes(q);
      const isAct = (c.status || 'ACTIVE').toUpperCase() === 'ACTIVE';
      const matchSt = st === 'ALL' || (st === 'ACTIVE' && isAct) || (st === 'INACTIVE' && !isAct);
      const hasOrd = (c.totalOrders ?? 0) > 0;
      const matchOrd = ord === 'ALL' || (ord === 'WITH_ORDERS' && hasOrd) || (ord === 'NO_ORDERS' && !hasOrd);
      return matchQ && matchSt && matchOrd;
    });
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));
  pagedCustomers = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  ngOnInit() { this.load(); }

  load() {
    this.api.getCustomers().subscribe({
      next: (data: any) => this.customers.set(data.content || data),
      error: () => {}
    });
  }

  openAdd() {
    this.editingId.set(null);
    this.form = { fullName: '', email: '', phone: '', address: '', status: 'ACTIVE' };
    this.showModal.set(true);
  }

  editCustomer(c: Customer) {
    this.editingId.set(c.customerId || null);
    this.form = { ...c, status: c.status || 'ACTIVE' };
    this.showModal.set(true);
  }

  viewCustomer(c: Customer) { this.viewing.set(c); }

  save() {
    const id = this.editingId();
    const req = id ? this.api.updateCustomer(id, this.form) : this.api.createCustomer(this.form);
    req.subscribe(() => { this.showModal.set(false); this.load(); });
  }

  removeCustomer(id: number) {
    if (confirm('Delete this customer?')) {
      this.api.deleteCustomer(id).subscribe(() => this.load());
    }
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