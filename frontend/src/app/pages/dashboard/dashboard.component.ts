import { Component, OnInit, inject, signal, ViewChild, ElementRef, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { ApiService } from '../../services/api.service';
import { DashboardSummary, SalesOrder } from '../../models/electrostore.models';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styles: [`
    .hero-banner {
      background: linear-gradient(95deg, #2d1b69 0%, #5b21b6 50%, #7c3aed 100%);
      border-radius: var(--es-radius-xl);
    }
    .kpi-card {
      border-radius: var(--es-radius-lg);
      transition: transform 0.18s ease-out, box-shadow 0.18s ease-out;
      text-decoration: none;
      color: inherit;
    }
    .kpi-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--es-shadow-md) !important;
    }
    .kpi-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .qa-tile {
      border-radius: 12px;
      padding: 0.85rem 0.95rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 78px;
      text-decoration: none;
      transition: transform 0.15s ease;
    }
    .qa-tile:hover { transform: translateY(-2px); }
    .avatar-circle {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.72rem;
      font-weight: 700;
      color: #fff;
      flex-shrink: 0;
    }
    .doughnut-wrap {
      position: relative;
      width: 150px;
      height: 150px;
      flex-shrink: 0;
    }
    .doughnut-center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    .banner-product-img { transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.22s ease; cursor: pointer; }
    .banner-product-img:hover { transform: translateY(-8px) scale(1.14); filter: brightness(1.3) drop-shadow(0 14px 20px rgba(0,0,0,0.45)) !important; }
    .status-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      display: inline-block;
      flex-shrink: 0;
    }
  `],
  template: `
    <!-- Welcome Banner -->
    <div class="card border-0 text-white mb-4 shadow-sm hero-banner overflow-hidden">
      <div class="card-body p-4 d-flex justify-content-between align-items-center gap-3">
        <div>
          <h4 class="fw-bold mb-1">{{ greeting() }}, <span class="text-warning">Admin</span></h4>
          <p class="mb-2 text-white-50 small">Here's what's happening with your store today.</p>
          <div class="d-flex align-items-center gap-3 small">
            <span class="text-white-50"><i class="bi bi-calendar3 me-1"></i> {{ today | date:'dd MMM yyyy' }}</span>
            <span class="text-white"><span class="status-dot bg-success me-1"></span> Store Active</span>
          </div>
        </div>
        <div class="d-none d-md-flex align-items-center justify-content-end">
          <div class="d-flex align-items-end gap-2">
            <img class="banner-product-img" src="images/banner-laptop.png" alt="Laptop" style="height: 88px; object-fit: contain; filter: brightness(1.22) contrast(1.12) drop-shadow(0 8px 16px rgba(0,0,0,0.4));">
            <img class="banner-product-img" src="images/banner-headphones.png" alt="Headphones" style="height: 82px; object-fit: contain; filter: brightness(1.22) contrast(1.12) drop-shadow(0 8px 16px rgba(0,0,0,0.4));">
            <img class="banner-product-img" src="images/banner-watch.png" alt="Smartwatch" style="height: 76px; object-fit: contain; filter: brightness(1.22) contrast(1.12) drop-shadow(0 8px 16px rgba(0,0,0,0.4));">
            <img class="banner-product-img" src="images/banner-phone.png" alt="Smartphone" style="height: 86px; object-fit: contain; filter: brightness(1.22) contrast(1.12) drop-shadow(0 8px 16px rgba(0,0,0,0.4));">
          </div>
        </div>
      </div>
    </div>

    @if (error()) {
      <div class="alert alert-danger d-flex justify-content-between align-items-center mb-4">
        <span>{{ error() }}</span>
        <button class="btn btn-sm btn-outline-danger" (click)="loadAll()">Retry</button>
      </div>
    }

    @if (loading()) {
      <div class="row g-4 mb-4">
        @for (i of [1,2,3,4]; track i) {
          <div class="col-sm-6 col-xl-3"><div class="card p-4"><div class="skeleton" style="height:64px;"></div></div></div>
        }
      </div>
    } @else if (summary(); as s) {
      <!-- 4 Aligned KPI Cards -->
      <div class="row g-4 mb-4">
        <div class="col-sm-6 col-xl-3">
          <a routerLink="/products" class="card h-100 kpi-card" style="background:#F3F0FF;">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <div class="kpi-icon bg-white text-primary shadow-sm"><i class="bi bi-box-seam fs-5"></i></div>
              <div class="min-w-0">
                <div class="small text-muted fw-medium text-nowrap">Total Products</div>
                <div class="fs-3 fw-bold tabular-nums lh-1 mt-1">{{ s.totalProducts | number }}</div>
              </div>
            </div>
          </a>
        </div>

        <div class="col-sm-6 col-xl-3">
          <a routerLink="/customers" class="card h-100 kpi-card" style="background:#EFF6FF;">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <div class="kpi-icon bg-white text-info shadow-sm"><i class="bi bi-people fs-5"></i></div>
              <div class="min-w-0">
                <div class="small text-muted fw-medium text-nowrap">Total Customers</div>
                <div class="fs-3 fw-bold tabular-nums lh-1 mt-1">{{ s.totalCustomers | number }}</div>
              </div>
            </div>
          </a>
        </div>

        <div class="col-sm-6 col-xl-3">
          <a routerLink="/orders" class="card h-100 kpi-card" style="background:#FFF7ED;">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <div class="kpi-icon bg-white text-warning shadow-sm"><i class="bi bi-cart3 fs-5"></i></div>
              <div class="min-w-0">
                <div class="small text-muted fw-medium text-nowrap">Total Orders</div>
                <div class="fs-3 fw-bold tabular-nums lh-1 mt-1">{{ s.totalOrders | number }}</div>
              </div>
            </div>
          </a>
        </div>

        <div class="col-sm-6 col-xl-3">
          <a routerLink="/reports" class="card h-100 kpi-card" style="background:#ECFDF5;">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <div class="kpi-icon bg-white text-success shadow-sm"><i class="bi bi-wallet2 fs-5"></i></div>
              <div class="min-w-0">
                <div class="small text-muted fw-medium text-nowrap">Total Sales</div>
                <div class="fs-3 fw-bold tabular-nums lh-1 mt-1 text-nowrap">{{ s.totalSales | currency:'INR':'symbol':'1.0-0':'en-IN' }}</div>
              </div>
            </div>
          </a>
        </div>
      </div>

      <!-- Row 2: Monthly Sales Trend + Orders by Status + Quick Actions -->
      <div class="row g-4 mb-4">
        <div class="col-lg-5">
          <div class="card h-100">
            <div class="card-body p-4 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold mb-0">Monthly Sales Trend</h6>
                <div class="btn-group btn-group-sm">
                  <button class="btn" [class.btn-primary]="period() === '6M'" [class.btn-light]="period() !== '6M'" (click)="period.set('6M')">6M</button>
                  <button class="btn" [class.btn-primary]="period() === '1Y'" [class.btn-light]="period() !== '1Y'" (click)="period.set('1Y')">1Y</button>
                  <button class="btn" [class.btn-primary]="period() === 'YTD'" [class.btn-light]="period() !== 'YTD'" (click)="period.set('YTD')">YTD</button>
                </div>
              </div>
              <div style="height: 220px; position: relative;">
                <canvas #monthlyChart style="max-height: 220px;"></canvas>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card h-100">
            <div class="card-body p-4 d-flex flex-column justify-content-between">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold mb-0">Orders by Status</h6>
                <i class="bi bi-info-circle text-muted" title="Live order status distribution"></i>
              </div>
              <div class="d-flex align-items-center justify-content-between gap-3 my-auto">
                <div class="doughnut-wrap">
                  <canvas #statusChart></canvas>
                  <div class="doughnut-center">
                    <div class="fs-4 fw-bold tabular-nums lh-1">{{ s.totalOrders }}</div>
                    <small class="text-muted">Orders</small>
                  </div>
                </div>
                <div class="small flex-grow-1 min-w-0">
                  @for (entry of statusEntries(); track entry.label) {
                    <div class="d-flex justify-content-between align-items-center mb-2 gap-2">
                      <span class="d-flex align-items-center gap-2 text-truncate">
                        <span class="status-dot" [style.background-color]="entry.color"></span>
                        <span class="text-truncate">{{ entry.label }}</span>
                      </span>
                      <span class="fw-bold tabular-nums text-nowrap">{{ entry.count }} ({{ entry.pct }}%)</span>
                    </div>
                  }
                </div>
              </div>
              <div class="mt-3 pt-2 border-top d-flex justify-content-between small text-muted">
                <span>Fulfillment: <strong class="text-success">Active</strong></span>
                <span class="tabular-nums">Total: <strong class="text-dark">{{ s.totalOrders }} Orders</strong></span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-3">
          <div class="card h-100">
            <div class="card-body p-4 d-flex flex-column justify-content-between">
              <h6 class="fw-bold mb-3">Quick Actions</h6>
              <div class="row g-2 my-auto">
                <div class="col-6">
                  <a routerLink="/products" class="qa-tile" style="background:#F3F0FF;color:#5b21b6;">
                    <div class="d-flex justify-content-between"><i class="bi bi-plus-lg fs-5"></i><span>&rarr;</span></div>
                    <div class="small fw-semibold text-nowrap">Add Product</div>
                  </a>
                </div>
                <div class="col-6">
                  <a routerLink="/orders" class="qa-tile" style="background:#EFF6FF;color:#1d4ed8;">
                    <div class="d-flex justify-content-between"><i class="bi bi-cart-plus fs-5"></i><span>&rarr;</span></div>
                    <div class="small fw-semibold text-nowrap">Create Order</div>
                  </a>
                </div>
                <div class="col-6">
                  <a routerLink="/customers" class="qa-tile" style="background:#ECFDF5;color:#047857;">
                    <div class="d-flex justify-content-between"><i class="bi bi-person-plus fs-5"></i><span>&rarr;</span></div>
                    <div class="small fw-semibold text-nowrap">Add Customer</div>
                  </a>
                </div>
                <div class="col-6">
                  <a routerLink="/orders" class="qa-tile" style="background:#FFF7ED;color:#c2410c;">
                    <div class="d-flex justify-content-between"><i class="bi bi-receipt fs-5"></i><span>&rarr;</span></div>
                    <div class="small fw-semibold text-nowrap">View Orders</div>
                  </a>
                </div>
              </div>
              <div class="mt-3 pt-2 border-top small text-muted text-nowrap text-truncate">
                Tax 18% GST &middot; Currency INR (&#8377;)
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 3: Recent Orders + Top Selling Products -->
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="card h-100">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold mb-0">Recent Orders</h6>
                <a routerLink="/orders" class="small text-decoration-none fw-semibold" style="color:var(--es-indigo);">View All Orders &rarr;</a>
              </div>
              <div class="table-responsive">
                <table class="table table-sm table-hover align-middle mb-0">
                  <thead class="table-light">
                    <tr>
                      <th>Order No.</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th class="text-end">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (o of recentOrders(); track o.orderId) {
                      <tr>
                        <td class="text-nowrap">
                          <a routerLink="/orders" class="fw-medium text-decoration-none tabular-nums" style="color:var(--es-indigo);">{{ o.orderNumber }}</a>
                        </td>
                        <td class="text-nowrap">
                          <span class="avatar-circle me-2" [style.background]="getAvatarColor($index)">{{ (o.customerName || 'A').charAt(0) }}</span>
                          {{ o.customerName }}
                        </td>
                        <td class="text-muted small text-nowrap tabular-nums">{{ o.orderDate | date:'dd MMM yyyy' }}</td>
                        <td><span class="badge rounded-pill bg-primary-subtle text-primary">{{ o.orderStatus }}</span></td>
                        <td class="fw-semibold text-end text-nowrap tabular-nums">{{ o.grandTotal | currency:'INR':'symbol':'1.0-0':'en-IN' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="card h-100">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold mb-0">Top Selling Products</h6>
                <a routerLink="/products" class="small text-decoration-none fw-semibold" style="color:var(--es-indigo);">View All &rarr;</a>
              </div>
              <div class="list-group list-group-flush">
                @for (p of topProducts(); track $index) {
                  <div class="list-group-item px-0 py-2 d-flex justify-content-between align-items-center gap-2">
                    <div class="d-flex align-items-center gap-3 min-w-0">
                      <img [src]="getThumbByName(p.productName, $index)" alt="Product" class="rounded-3 border flex-shrink-0" style="width:40px;height:40px;object-fit:cover;">
                      <div class="min-w-0">
                        <div class="fw-semibold small text-truncate" [title]="p.productName">{{ p.productName }}</div>
                        <small class="text-muted">{{ p.sku }}</small>
                      </div>
                    </div>
                    <div class="fw-bold small text-nowrap tabular-nums">{{ (p.revenue ?? p.totalRevenue) | currency:'INR':'symbol':'1.0-0':'en-IN' }}</div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);
  private platformId = inject(PLATFORM_ID);

  today = new Date();
  loading = signal(true);
  period = signal<'6M' | '1Y' | 'YTD'>('6M');
  summary = signal<DashboardSummary | null>(null);
  recentOrders = signal<SalesOrder[]>([]);
  topProducts = signal<any[]>([]);
  statusEntries = signal<{ label: string; count: number; pct: number; color: string }[]>([]);
  error = signal<string>('');

  @ViewChild('monthlyChart') monthlyCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('statusChart') statusCanvas?: ElementRef<HTMLCanvasElement>;

  private monthlyChartInstance?: Chart;
  private statusChartInstance?: Chart;

  private statusColors: Record<string, string> = {
    PENDING: '#3b82f6',
    CONFIRMED: '#10b981',
    SHIPPED: '#f59e0b',
    DELIVERED: '#7c3aed',
    CANCELLED: '#ef4444'
  };

  private laptopThumbs = [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&q=80',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=100&q=80',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=100&q=80'
  ];

  private avatarColors = ['#6366f1', '#7c3aed', '#0284c7', '#4f46e5', '#16a34a'];

  greeting(): string {
    const h = this.today.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  getThumbByName(name: string, idx = 0): string {
    const n = (name || '').toLowerCase();
    if (n.includes('tower') || n.includes('workstation') || n.includes('desktop')) {
      return 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=100&q=80';
    }
    return this.laptopThumbs[idx % this.laptopThumbs.length];
  }

  getAvatarColor(i: number): string { return this.avatarColors[i % this.avatarColors.length]; }

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.getDashboardSummary().subscribe({
      next: (data) => {
        this.summary.set(data);
        const tp = (data as any).topProducts;
        if (tp && tp.length > 0) {
          this.topProducts.set(tp);
        } else {
          this.api.getProducts(0, 4).subscribe((pRes) => {
            this.topProducts.set(pRes.content.map((p) => ({
              productName: p.productName,
              sku: p.sku,
              totalRevenue: p.unitPrice
            })));
          });
        }
        const total = Object.values(data.statusCounts || {}).reduce((a, b) => a + b, 0) || 1;
        this.statusEntries.set(
          Object.entries(data.statusCounts || {}).map(([label, count]) => ({
            label,
            count,
            pct: Math.round((count / total) * 100),
            color: this.statusColors[label] || '#6b7280'
          }))
        );
        this.loading.set(false);
        setTimeout(() => this.renderCharts(data), 0);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Failed to load dashboard summary');
      }
    });

    this.api.getOrders(0, 5).subscribe((res) => this.recentOrders.set(res.content));
    // topProducts now comes directly from /api/dashboard/summary (order_items sum)
  }

  private renderCharts(data: DashboardSummary): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (this.monthlyCanvas) {
      this.monthlyChartInstance?.destroy();
      const ctx = this.monthlyCanvas.nativeElement.getContext('2d');
      const grad = ctx?.createLinearGradient(0, 0, 0, 220);
      grad?.addColorStop(0, 'rgba(124, 58, 237, 0.28)');
      grad?.addColorStop(1, 'rgba(124, 58, 237, 0.0)');

      const rawKeys = Object.keys(data.monthlySales || {});
      const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const labels = rawKeys.map((k) => {
        const parts = k.split('-');
        const mIdx = parseInt(parts[1], 10) - 1;
        return monthNames[mIdx] || k;
      });

      this.monthlyChartInstance = new Chart(this.monthlyCanvas.nativeElement, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Sales',
            data: Object.values(data.monthlySales || {}),
            borderColor: '#6d28d9',
            backgroundColor: grad || 'rgba(124, 58, 237, 0.15)',
            fill: true,
            borderWidth: 2.5,
            pointRadius: 0,
            pointHoverRadius: 5,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false } },
            y: {
              beginAtZero: true,
              ticks: {
                callback: (val: any) => {
                  const num = Number(val);
                  if (num >= 100000) return '\u20B9' + (num / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
                  if (num >= 1000) return '\u20B9' + (num / 1000).toFixed(0) + 'K';
                  return '\u20B9' + num;
                }
              }
            }
          }
        }
      });
    }

    if (this.statusCanvas) {
      this.statusChartInstance?.destroy();
      const labels = Object.keys(data.statusCounts || {});
      const values = Object.values(data.statusCounts || {});
      this.statusChartInstance = new Chart(this.statusCanvas.nativeElement, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data: values,
            backgroundColor: labels.map((l) => this.statusColors[l] || '#6b7280'),
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          cutout: '74%',
          plugins: { legend: { display: false } }
        }
      });
    }
  }
}