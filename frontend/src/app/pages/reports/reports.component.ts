import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/electrostore.models';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Reports & Analytics</h3>
    </div>

    <div class="row g-4">
      <div class="col-lg-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-header bg-white fw-semibold">Sales by Category</div>
          <div class="table-responsive">
            <table class="table table-sm table-hover mb-0">
              <thead class="table-light">
                <tr>
                  <th>Category</th>
                  <th class="text-end">Revenue (INR)</th>
                </tr>
              </thead>
              <tbody>
                @for (row of salesByCategory(); track $index) {
                  <tr>
                    <td>{{ row.categoryName || row[0] }}</td>
                    <td class="text-end fw-semibold">₹{{ (row.totalSales ?? row[1]) | number:'1.2-2' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-header bg-white fw-semibold text-danger">Low Stock Alert Products</div>
          <div class="table-responsive">
            <table class="table table-sm table-hover mb-0">
              <thead class="table-light">
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th class="text-end">Stock / Reorder</th>
                </tr>
              </thead>
              <tbody>
                @for (p of lowStock(); track p.productId) {
                  <tr>
                    <td><code>{{ p.sku }}</code></td>
                    <td>{{ p.productName }}</td>
                    <td class="text-end">
                      <span class="badge bg-danger">{{ p.stockQuantity }} / {{ p.reorderLevel }}</span>
                    </td>
                  </tr>
                }
                @if (lowStock().length === 0) {
                  <tr><td colspan="3" class="text-center text-muted py-3">All products are sufficiently stocked.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReportsComponent implements OnInit {
  private api = inject(ApiService);
  salesByCategory = signal<any[]>([]);
  lowStock = signal<Product[]>([]);

  ngOnInit(): void {
    this.api.getSalesByCategory().subscribe((data) => this.salesByCategory.set(data));
    this.api.getLowStockProducts().subscribe((data) => this.lowStock.set(data));
  }
}