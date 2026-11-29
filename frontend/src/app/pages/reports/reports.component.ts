import { Component, OnInit, inject, signal, computed, PLATFORM_ID, ViewChild, ElementRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container-fluid px-0">
      <!-- Hero Banner -->
      <div class="rounded-4 p-4 mb-3 text-white position-relative overflow-hidden shadow-sm"
           style="background: linear-gradient(125deg, #3b28cc 0%, #5b21b6 55%, #7c3aed 100%);">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 position-relative" style="z-index:2;">
          <div>
            <h3 class="fw-bold mb-1">Sales &amp; Operations <span style="color:#fbbf24;">Reports</span></h3>
            <p class="mb-0 text-white-50 small">Analyse sales, orders, products and customers with detailed reports.</p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <img src="images/banner-laptop.png" alt="Analytics" style="height:68px;object-fit:contain;filter:drop-shadow(0 8px 18px rgba(0,0,0,0.35));">
            <div class="rounded-4 px-3 py-2 d-flex align-items-center gap-2"
                 style="background:rgba(255,255,255,0.14); backdrop-filter: blur(8px);">
              <i class="bi bi-pie-chart-fill fs-4 text-warning"></i>
              <div class="small fw-semibold">Real-Time Insights</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Compact Date Filter Bar -->
      <div class="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div class="d-flex flex-wrap align-items-center gap-2">
            <span class="small fw-semibold text-muted me-1"><i class="bi bi-funnel me-1"></i>Period:</span>
            @for (opt of ['ALL','THIS_MONTH','LAST_MONTH','THIS_YEAR','CUSTOM']; track opt) {
              <button class="btn btn-sm rounded-pill px-3"
                      [ngClass]="dateRange() === opt ? 'text-white' : 'btn-light border'"
                      [style.background]="dateRange() === opt ? '#6d28d9' : ''"
                      (click)="setRange(opt)">
                {{ opt === 'ALL' ? 'All Time' : opt === 'THIS_MONTH' ? 'This Month' : opt === 'LAST_MONTH' ? 'Last Month' : opt === 'THIS_YEAR' ? 'This Year' : 'Custom' }}
              </button>
            }
            @if (dateRange() === 'CUSTOM') {
              <input type="date" class="form-control form-control-sm" style="width:auto;" [ngModel]="customStart()" (ngModelChange)="customStart.set($event); renderCharts()">
              <span class="small text-muted">to</span>
              <input type="date" class="form-control form-control-sm" style="width:auto;" [ngModel]="customEnd()" (ngModelChange)="customEnd.set($event); renderCharts()">
            }
          </div>
          <div class="d-flex align-items-center gap-2">
            @if (toast()) {
              <span class="badge bg-success-subtle text-success-emphasis px-3 py-2 rounded-pill">{{ toast() }}</span>
            }
            <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" (click)="clearFilters()">Clear Filters</button>
          </div>
        </div>
      </div>

      <!-- 4 KPI Cards (No hardcoded growth) -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:46px;height:46px;background:#f3e8ff;color:#7c3aed;">
                <i class="bi bi-cart3 fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Total Orders</div>
                <div class="fs-4 fw-bold text-dark">{{ filteredOrders().length }}</div>
                <div class="text-muted" style="font-size:0.7rem;">All statuses</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#f0fdf4;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:46px;height:46px;background:#dcfce7;color:#16a34a;">
                <i class="bi bi-cash-stack fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Total Sales</div>
                <div class="fs-5 fw-bold text-dark">{{ formatINR(totalSales()) }}</div>
                <div class="text-muted" style="font-size:0.7rem;">Excl. cancelled</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100" style="background:#faf5ff;">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:46px;height:46px;background:#ede9fe;color:#6d28d9;">
                <i class="bi bi-box-seam fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Total Products</div>
                <div class="fs-4 fw-bold text-dark">{{ products().length }}</div>
                <div class="text-muted" style="font-size:0.7rem;">Active catalogue</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:46px;height:46px;background:#eff6ff;color:#2563eb;">
                <i class="bi bi-people fs-5"></i>
              </div>
              <div class="flex-grow-1">
                <div class="text-muted small">Total Customers</div>
                <div class="fs-4 fw-bold text-dark">{{ customers().length }}</div>
                <div class="text-muted" style="font-size:0.7rem;">Registered accounts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Middle Row -->
      <div class="row g-3 mb-4">
        <div class="col-12 col-xl-5">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <h6 class="fw-bold mb-3">Monthly Sales &amp; Orders Trend</h6>
            <div style="height:220px;position:relative;"><canvas #trendCanvas></canvas></div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <h6 class="fw-bold mb-3">Orders by Status</h6>
            <div style="height:170px;position:relative;"><canvas #statusCanvas></canvas></div>
            <div class="mt-2 small">
              <div class="d-flex justify-content-between mb-1"><span><i class="bi bi-circle-fill text-success me-1"></i> CONFIRMED</span><strong>{{ confirmedCount() }}</strong></div>
              <div class="d-flex justify-content-between mb-1"><span><i class="bi bi-circle-fill text-primary me-1"></i> SHIPPED</span><strong>{{ shippedCount() }}</strong></div>
              <div class="d-flex justify-content-between mb-1"><span><i class="bi bi-circle-fill text-info me-1"></i> DELIVERED</span><strong>{{ deliveredCount() }}</strong></div>
              <div class="d-flex justify-content-between mb-1"><span><i class="bi bi-circle-fill text-warning me-1"></i> PENDING</span><strong>{{ pendingCount() }}</strong></div>
              <div class="d-flex justify-content-between"><span><i class="bi bi-circle-fill text-danger me-1"></i> CANCELLED</span><strong>{{ cancelledCount() }}</strong></div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-xl-4">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <h6 class="fw-bold mb-3">Top Selling Products</h6>
            @for (p of topProducts(); track p.productId) {
              <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
                <div class="d-flex align-items-center gap-2 min-w-0">
                  <div class="rounded-3 bg-light p-1 flex-shrink-0" style="width:40px;height:40px;">
                    <img [src]="productImg(p.name)" class="w-100 h-100" style="object-fit:contain;">
                  </div>
                  <div class="min-w-0">
                    <div class="fw-semibold small text-truncate">{{ p.name }}</div>
                    <div class="text-muted" style="font-size:0.72rem;">{{ p.units }} units sold</div>
                  </div>
                </div>
                <div class="text-end ms-2">
                  <div class="fw-bold small text-dark">{{ formatINR(p.revenue) }}</div>
                  <div class="text-muted" style="font-size:0.65rem;">Total Revenue</div>
                </div>
              </div>
            } @empty {
              <div class="text-muted small py-4 text-center">No product sales in selected period.</div>
            }
          </div>
        </div>
      </div>

      <!-- Bottom Row -->
      <div class="row g-3">
        <div class="col-12 col-xl-4">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <h6 class="fw-bold mb-3">Sales by Category</h6>
            @for (c of categoryStats(); track c.name) {
              <div class="mb-3">
                <div class="d-flex justify-content-between small mb-1">
                  <span class="fw-semibold text-dark">{{ c.name }} <span class="text-muted fw-normal">({{ formatINR(c.revenue) }})</span></span>
                  <span class="fw-bold text-primary">{{ c.pct }}%</span>
                </div>
                <div class="progress rounded-pill" style="height:8px;background:#f3e8ff;">
                  <div class="progress-bar rounded-pill" [style.width.%]="c.pct" style="background:linear-gradient(90deg,#6d28d9,#8b5cf6);"></div>
                </div>
              </div>
            } @empty {
              <div class="text-muted small py-4 text-center">No category sales in selected period.</div>
            }
          </div>
        </div>

        <div class="col-12 col-xl-5">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h6 class="fw-bold mb-0">Recent Orders</h6>
              <a routerLink="/orders" class="small text-decoration-none fw-semibold" style="color:#6d28d9;">View All &rarr;</a>
            </div>
            <div class="table-responsive">
              <table class="table table-sm align-middle mb-0">
                <thead class="text-muted small">
                  <tr><th>Order No.</th><th>Customer</th><th>Amount</th><th>Status</th></tr>
                </thead>
                <tbody>
                  @for (o of recentOrders(); track o.orderId) {
                    <tr>
                      <td class="fw-semibold small">ORD-{{ 10090 + (o.orderId || 0) }}</td>
                      <td class="small">{{ o.customerName || 'Customer' }}</td>
                      <td class="fw-bold small">{{ formatINR(o.grandTotal ?? o.totalAmount ?? 0) }}</td>
                      <td>
                        <span class="badge rounded-pill" style="font-size:0.68rem;" [ngClass]="statusClass(o.orderStatus ?? o.status)">
                          {{ o.orderStatus ?? o.status ?? 'PENDING' }}
                        </span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-12 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
            <h6 class="fw-bold mb-3">Generate Reports</h6>
            <div class="row g-2">
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('sales')"><i class="bi bi-calendar-check d-block fs-5 text-primary mb-1"></i>Sales Report</button></div>
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('products')"><i class="bi bi-box-seam d-block fs-5 text-primary mb-1"></i>Product Report</button></div>
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('customers')"><i class="bi bi-people d-block fs-5 text-primary mb-1"></i>Customer Report</button></div>
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('orders')"><i class="bi bi-cart3 d-block fs-5 text-primary mb-1"></i>Order Report</button></div>
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('categories')"><i class="bi bi-bar-chart d-block fs-5 text-primary mb-1"></i>Category Report</button></div>
              <div class="col-6"><button class="btn btn-light border w-100 rounded-3 py-2 small fw-semibold" (click)="exportCSV('sales')"><i class="bi bi-download d-block fs-5 text-primary mb-1"></i>Export CSV</button></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReportsComponent implements OnInit {
  private api = inject(ApiService);
  private platformId = inject(PLATFORM_ID);
  private trendChart?: Chart;
  private statusChart?: Chart;

  @ViewChild('trendCanvas') trendCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('statusCanvas') statusCanvas?: ElementRef<HTMLCanvasElement>;

  orders = signal<any[]>([]);
  products = signal<any[]>([]);
  customers = signal<any[]>([]);
  categories = signal<any[]>([]);
  dateRange = signal<string>('ALL');
  customStart = signal<string>('');
  customEnd = signal<string>('');
  toast = signal<string>('');

  filteredOrders = computed(() => {
    const r = this.dateRange();
    if (r === 'ALL') return this.orders();
    const now = new Date();
    return this.orders().filter(o => {
      const d = new Date(o.orderDate || o.createdAt || now);
      if (r === 'THIS_MONTH') return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      if (r === 'LAST_MONTH') {
        const lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        return d.getMonth() === lm.getMonth() && d.getFullYear() === lm.getFullYear();
      }
      if (r === 'THIS_YEAR') return d.getFullYear() === now.getFullYear();
      if (r === 'CUSTOM') {
        const s = this.customStart() ? new Date(this.customStart()) : null;
        const e = this.customEnd() ? new Date(this.customEnd()) : null;
        if (s && d < s) return false;
        if (e && d > new Date(e.getTime() + 86400000)) return false;
      }
      return true;
    });
  });

  totalSales = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? '').toUpperCase() !== 'CANCELLED').reduce((s, o) => s + Number(o.grandTotal ?? o.totalAmount ?? 0), 0));
  confirmedCount = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? '').toUpperCase() === 'CONFIRMED').length);
  shippedCount = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? '').toUpperCase() === 'SHIPPED').length);
  deliveredCount = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? '').toUpperCase() === 'DELIVERED').length);
  pendingCount = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? 'PENDING').toUpperCase() === 'PENDING').length);
  cancelledCount = computed(() => this.filteredOrders().filter(o => (o.orderStatus ?? o.status ?? '').toUpperCase() === 'CANCELLED').length);

  recentOrders = computed(() => [...this.filteredOrders()].sort((a, b) => new Date(b.orderDate || b.createdAt || 0).getTime() - new Date(a.orderDate || a.createdAt || 0).getTime()).slice(0, 5));

  topProducts = computed(() => {
    const map = new Map<string, any>();
    for (const o of this.filteredOrders()) {
      if ((o.orderStatus ?? o.status ?? '').toUpperCase() === 'CANCELLED') continue;
      for (const it of (o.items || [])) {
        const name = it.productName || it.name || 'Product';
        const cur = map.get(name) || { productId: it.productId || name, name, revenue: 0, units: 0 };
        cur.revenue += Number(it.lineTotal ?? (it.unitPrice || 0) * (it.quantity || 1));
        cur.units += Number(it.quantity || 1);
        map.set(name, cur);
      }
    }
    return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 4);
  });

  categoryStats = computed(() => {
    const prodCat = new Map<string, string>();
    for (const p of this.products()) {
      const cat = p.categoryName || p.category?.name || 'Uncategorized';
      if (p.productId) prodCat.set(String(p.productId), cat);
      if (p.name) prodCat.set(p.name.toLowerCase(), cat);
    }
    const totals = new Map<string, number>();
    let grand = 0;
    for (const o of this.filteredOrders()) {
      if ((o.orderStatus ?? o.status ?? '').toUpperCase() === 'CANCELLED') continue;
      const oGrand = Number(o.grandTotal ?? o.totalAmount ?? 0);
      const items = o.items || [];
      const itemsSum = items.reduce((s: number, it: any) => s + Number(it.lineTotal ?? (it.unitPrice || 0) * (it.quantity || 1)), 0);
      const factor = itemsSum > 0 ? (oGrand / itemsSum) : 1;
      for (const it of items) {
        const cat = it.categoryName || prodCat.get(String(it.productId)) || prodCat.get((it.productName || it.name || '').toLowerCase()) || 'Uncategorized';
        const rev = Number(it.lineTotal ?? (it.unitPrice || 0) * (it.quantity || 1)) * factor;
        totals.set(cat, (totals.get(cat) || 0) + rev);
        grand += rev;
      }
    }
    const rows = Array.from(totals.entries()).map(([name, revenue]) => ({
      name,
      revenue: Math.round(revenue * 100) / 100,
      exactPct: grand > 0 ? (revenue / grand) * 100 : 0,
      pct: 0
    })).sort((a, b) => b.revenue - a.revenue);

    // Largest-remainder rounding so percentages always total 100%
    if (rows.length && grand > 0) {
      let sumFloor = 0;
      rows.forEach(r => { r.pct = Math.floor(r.exactPct); sumFloor += r.pct; });
      const rem = 100 - sumFloor;
      [...rows].sort((a, b) => (b.exactPct - b.pct) - (a.exactPct - a.pct)).slice(0, rem).forEach(r => r.pct += 1);
    }
    return rows;
  });

  ngOnInit() {
    this.api.getOrders().subscribe({ next: (d: any) => { this.orders.set(d.content || d || []); this.renderCharts(); }, error: () => {} });
    this.api.getProducts(0, 100).subscribe({ next: (d: any) => this.products.set(d.content || d || []), error: () => {} });
    this.api.getCustomers().subscribe({ next: (d: any) => this.customers.set(d.content || d || []), error: () => {} });
    this.api.getCategories().subscribe({ next: (d: any) => this.categories.set(d.content || d || []), error: () => {} });
  }

  setRange(r: string) { this.dateRange.set(r); this.renderCharts(); }
  clearFilters() { this.dateRange.set('ALL'); this.customStart.set(''); this.customEnd.set(''); this.renderCharts(); }

  renderCharts() {
    if (!isPlatformBrowser(this.platformId)) return;
    setTimeout(() => {
      if (this.trendCanvas) {
        this.trendChart?.destroy();
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        const salesByMonth = new Array(12).fill(0);
        const ordersByMonth = new Array(12).fill(0);
        for (const o of this.filteredOrders()) {
          const d = new Date(o.orderDate || o.createdAt || Date.now());
          const m = isNaN(d.getTime()) ? new Date().getMonth() : d.getMonth();
          ordersByMonth[m] += 1;
          if ((o.orderStatus ?? o.status ?? '').toUpperCase() !== 'CANCELLED') {
            salesByMonth[m] += Number(o.grandTotal ?? o.totalAmount ?? 0);
          }
        }
        this.trendChart = new Chart(this.trendCanvas.nativeElement, {
          type: 'bar',
          data: {
            labels: months,
            datasets: [
              { label: 'Sales Revenue (\u20B9)', data: salesByMonth, backgroundColor: '#7c3aed', borderRadius: 6, yAxisID: 'y' },
              { label: 'Number of Orders', data: ordersByMonth, type: 'line', borderColor: '#2563eb', backgroundColor: '#2563eb', borderWidth: 2.5, pointRadius: 4, tension: 0.35, yAxisID: 'y1' }
            ]
          },
          options: {
            responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
            scales: {
              y: { beginAtZero: true, title: { display: true, text: 'Sales Revenue (\u20B9)' }, ticks: { callback: (v: any) => '\u20B9' + Number(v).toLocaleString('en-IN') } },
              y1: { position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, title: { display: true, text: 'Number of Orders' }, ticks: { precision: 0 } }
            }
          }
        });
      }
      if (this.statusCanvas) {
        this.statusChart?.destroy();
        this.statusChart = new Chart(this.statusCanvas.nativeElement, {
          type: 'doughnut',
          data: {
            labels: ['CONFIRMED', 'SHIPPED', 'DELIVERED', 'PENDING', 'CANCELLED'],
            datasets: [{ data: [this.confirmedCount(), this.shippedCount(), this.deliveredCount(), this.pendingCount(), this.cancelledCount()], backgroundColor: ['#16a34a', '#2563eb', '#06b6d4', '#f59e0b', '#dc2626'] }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { display: false } } }
        });
      }
    }, 80);
  }

  exportCSV(type: string) {
    let headers: string[] = [];
    let rows: any[][] = [];
    if (type === 'products') {
      headers = ['Product', 'SKU', 'Category', 'Price', 'Stock'];
      rows = this.products().map(p => [p.name, p.sku, p.categoryName, p.price, p.stockQuantity]);
    } else if (type === 'customers') {
      headers = ['Name', 'Email', 'Phone', 'Status'];
      rows = this.customers().map(c => [c.fullName, c.email, c.phone, c.status || 'ACTIVE']);
    } else if (type === 'categories') {
      headers = ['Category', 'Revenue', 'Share %'];
      rows = this.categoryStats().map(c => [c.name, c.revenue, c.pct + '%']);
    } else {
      headers = ['Order No', 'Customer', 'Date', 'Status', 'Grand Total'];
      rows = this.filteredOrders().map(o => [`ORD-${10090 + (o.orderId || 0)}`, o.customerName, o.orderDate || o.createdAt, o.orderStatus ?? o.status, o.grandTotal ?? o.totalAmount]);
    }
    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `electrostore-${type}-report.csv`; a.click();
    URL.revokeObjectURL(url);
    this.toast.set(`Exported ${type} CSV`);
    setTimeout(() => this.toast.set(''), 3000);
  }

  productImg(name: string): string {
    const n = (name || '').toLowerCase();
    if (n.includes('soundbar')) return 'images/prod-soundbar.png';
    if (n.includes('workstation')) return 'images/workstation-tower.png';
    if (n.includes('studentbook')) return 'images/studentbook-14.png';
    if (n.includes('aeroslim')) return 'images/aeroslim-14.png';
    if (n.includes('phone') || n.includes('pixel') || n.includes('galaxy')) return 'images/banner-phone.png';
    if (n.includes('headphone')) return 'images/banner-headphones.png';
    if (n.includes('watch')) return 'images/banner-watch.png';
    return 'images/banner-laptop.png';
  }

  statusClass(s: string): string {
    const u = (s || 'PENDING').toUpperCase();
    if (u === 'CONFIRMED' || u === 'DELIVERED') return 'bg-success-subtle text-success-emphasis';
    if (u === 'SHIPPED') return 'bg-primary-subtle text-primary';
    if (u === 'CANCELLED') return 'bg-danger-subtle text-danger';
    return 'bg-warning-subtle text-warning-emphasis';
  }

  formatINR(val: number): string { return '\u20B9' + Number(val || 0).toLocaleString('en-IN'); }
}