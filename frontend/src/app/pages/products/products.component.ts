import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Category, Product } from '../../models/electrostore.models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Products</h3>
      <div class="d-flex gap-2">
        <input class="form-control form-control-sm" style="width: 220px" placeholder="Search name/SKU/brand..."
               [(ngModel)]="search" (keyup.enter)="load(0)">
        <select class="form-select form-select-sm" style="width: 180px" [(ngModel)]="selectedCategoryId" (change)="load(0)">
          <option [ngValue]="undefined">All Categories</option>
          @for (c of categories(); track c.categoryId) {
            <option [ngValue]="c.categoryId">{{ c.categoryName }}</option>
          }
        </select>
        <button class="btn btn-sm btn-primary" (click)="load(0)">Filter</button>
      </div>
    </div>

    @if (alertMsg()) {
      <div class="alert" [class.alert-danger]="alertType() === 'danger'" [class.alert-success]="alertType() === 'success'">
        {{ alertMsg() }}
      </div>
    }

    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm">
          <div class="card-header bg-white fw-semibold">{{ editingId() ? 'Edit Product' : 'Add Product' }}</div>
          <div class="card-body">
            <form [formGroup]="form" (ngSubmit)="save()">
              <div class="mb-2">
                <label class="form-label">SKU *</label>
                <input class="form-control form-control-sm" formControlName="sku" placeholder="ELE-0031">
              </div>
              <div class="mb-2">
                <label class="form-label">Product Name *</label>
                <input class="form-control form-control-sm" formControlName="productName">
              </div>
              <div class="mb-2">
                <label class="form-label">Brand *</label>
                <input class="form-control form-control-sm" formControlName="brand">
              </div>
              <div class="mb-2">
                <label class="form-label">Category *</label>
                <select class="form-select form-select-sm" formControlName="categoryId">
                  @for (c of categories(); track c.categoryId) {
                    <option [ngValue]="c.categoryId">{{ c.categoryName }}</option>
                  }
                </select>
              </div>
              <div class="row g-2 mb-2">
                <div class="col">
                  <label class="form-label">Price (₹) *</label>
                  <input type="number" class="form-control form-control-sm" formControlName="unitPrice">
                </div>
                <div class="col">
                  <label class="form-label">Stock *</label>
                  <input type="number" class="form-control form-control-sm" formControlName="stockQuantity">
                </div>
                <div class="col">
                  <label class="form-label">Reorder *</label>
                  <input type="number" class="form-control form-control-sm" formControlName="reorderLevel">
                </div>
              </div>
              <div class="form-check mb-3">
                <input class="form-check-input" type="checkbox" formControlName="active" id="prodActive">
                <label class="form-check-label" for="prodActive">Active</label>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-primary btn-sm" type="submit" [disabled]="form.invalid">
                  {{ editingId() ? 'Update' : 'Create' }}
                </button>
                @if (editingId()) {
                  <button class="btn btn-outline-secondary btn-sm" type="button" (click)="resetForm()">Cancel</button>
                }
              </div>
            </form>
          </div>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card border-0 shadow-sm">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-light">
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (p of products(); track p.productId) {
                  <tr>
                    <td><code>{{ p.sku }}</code></td>
                    <td>
                      <div class="fw-semibold">{{ p.productName }}</div>
                      <small class="text-muted">{{ p.brand }}</small>
                    </td>
                    <td>{{ p.categoryName }}</td>
                    <td>₹{{ p.unitPrice | number:'1.2-2' }}</td>
                    <td>
                      <span class="badge" [class.bg-danger]="p.stockQuantity <= p.reorderLevel" [class.bg-success]="p.stockQuantity > p.reorderLevel">
                        {{ p.stockQuantity }}
                      </span>
                    </td>
                    <td class="text-end">
                      <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(p)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" (click)="remove(p.productId!)">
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
export class ProductsComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  page = signal(0);
  totalPages = signal(1);
  editingId = signal<number | null>(null);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');

  search = '';
  selectedCategoryId?: number;

  form = this.fb.nonNullable.group({
    sku: ['', Validators.required],
    productName: ['', Validators.required],
    brand: ['', Validators.required],
    categoryId: [1, Validators.required],
    unitPrice: [0, [Validators.required, Validators.min(1)]],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    reorderLevel: [5, [Validators.required, Validators.min(0)]],
    active: [true]
  });

  ngOnInit(): void {
    this.api.getCategories().subscribe((cats) => {
      this.categories.set(cats);
      if (cats.length && !this.editingId()) {
        this.form.patchValue({ categoryId: cats[0].categoryId });
      }
    });
    this.load(0);
  }

  load(p: number): void {
    this.page.set(p);
    this.api.getProducts(p, 10, this.search, this.selectedCategoryId).subscribe({
      next: (res) => {
        this.products.set(res.content);
        this.totalPages.set(res.totalPages);
      },
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load products', 'danger')
    });
  }

  save(): void {
    if (this.form.invalid) return;
    const payload = this.form.getRawValue() as Product;
    const id = this.editingId();
    const req$ = id ? this.api.updateProduct(id, payload) : this.api.createProduct(payload);
    req$.subscribe({
      next: () => {
        this.showAlert(id ? 'Product updated' : 'Product created', 'success');
        this.resetForm();
        this.load(this.page());
      },
      error: (err) => this.showAlert(err?.error?.message || 'Operation failed', 'danger')
    });
  }

  edit(p: Product): void {
    this.editingId.set(p.productId || null);
    this.form.patchValue({
      sku: p.sku,
      productName: p.productName,
      brand: p.brand,
      categoryId: p.categoryId,
      unitPrice: p.unitPrice,
      stockQuantity: p.stockQuantity,
      reorderLevel: p.reorderLevel,
      active: p.active
    });
  }

  remove(id: number): void {
    if (!confirm('Delete this product?')) return;
    this.api.deleteProduct(id).subscribe({
      next: () => {
        this.showAlert('Product deleted', 'success');
        this.load(this.page());
      },
      error: (err) => this.showAlert(err?.error?.message || 'Cannot delete product (409 Conflict)', 'danger')
    });
  }

  resetForm(): void {
    this.editingId.set(null);
    this.form.reset({
      sku: '',
      productName: '',
      brand: '',
      categoryId: this.categories()[0]?.categoryId || 1,
      unitPrice: 0,
      stockQuantity: 0,
      reorderLevel: 5,
      active: true
    });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void {
    this.alertMsg.set(msg);
    this.alertType.set(type);
  }
}