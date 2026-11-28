import { Component, OnInit, inject, signal, ViewChild, ElementRef, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { ApiService } from '../../services/api.service';
import { DashboardSummary } from '../../models/electrostore.models';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Dashboard</h3>
      <button class="btn btn-outline-primary btn-sm" (click)="loadSummary()">
        <i class="bi bi-arrow-clockwise me-1"></i> Refresh
      </button>
    </div>

    @if (error()) {
      <div class="alert alert-danger">{{ error() }}</div>
    }

    @if (summary(); as s) {
      <div class="row g-3 mb-4">
        <div class="col-md-3">
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <div class="text-muted small">Total Products</div>
              <div class="fs-3 fw-bold text-primary">{{ s.totalProducts }}</div>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <div class="text-muted small">Total Customers</div>
              <div class="fs-3 fw-bold text-success">{{ s.totalCustomers }}</div>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <div class="text-muted small">Total Orders</div>
              <div class="fs-3 fw-bold text-warning">{{ s.totalOrders }}</div>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <div class="text-muted small">Total Revenue (INR)</div>
              <div class="fs-3 fw-bold text-dark">&#8377;{{ s.totalSales | number:'1.2-2' }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white fw-semibold">Monthly Sales Trend (INR)</div>
            <div class="card-body">
              <canvas #monthlyChart height="120"></canvas>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white fw-semibold">Orders by Status</div>
            <div class="card-body">
              <canvas #statusChart height="240"></canvas>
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
  summary = signal<DashboardSummary | null>(null);
  error = signal<string>('');

  @ViewChild('monthlyChart') monthlyCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('statusChart') statusCanvas?: ElementRef<HTMLCanvasElement>;

  private monthlyChartInstance?: Chart;
  private statusChartInstance?: Chart;

  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.error.set('');
    this.api.getDashboardSummary().subscribe({
      next: (data) => {
        this.summary.set(data);
        setTimeout(() => this.renderCharts(data), 0);
      },
      error: (err) => this.error.set(err?.error?.message || 'Failed to load dashboard summary')
    });
  }

  private renderCharts(data: DashboardSummary): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.monthlyCanvas) {
      this.monthlyChartInstance?.destroy();
      const labels = Object.keys(data.monthlySales || {});
      const values = Object.values(data.monthlySales || {});
      this.monthlyChartInstance = new Chart(this.monthlyCanvas.nativeElement, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Sales (&#8377;)',
            data: values,
            backgroundColor: '#0d6efd',
            borderRadius: 6
          }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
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
            backgroundColor: ['#ffc107', '#0dcaf0', '#0d6efd', '#198754', '#dc3545']
          }]
        },
        options: { responsive: true }
      });
    }
  }
}