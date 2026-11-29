import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Category } from '../../models/electrostore.models';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  styles: [`
    .cat-hero {
      background: linear-gradient(95deg, #2d1b69 0%, #5b21b6 55%, #7c3aed 100%);
      border-radius: 1rem;
    }
    .kpi-cat {
      border-radius: 1rem;
      border: 1px solid rgba(255,255,255,0.6);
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
    .overview-card {
      border-radius: 0.9rem;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      cursor: pointer;
    }
    .overview-grid:has(.overview-card:hover) .overview-card:not(:hover) { filter: blur(2.5px); opacity: 0.55; transform: scale(0.96); }
    .overview-card:hover { z-index: 10; position: relative;
      transform: translateY(-10px) scale(1.22);
      box-shadow: 0 18px 32px rgba(15, 23, 42, 0.16);
    }
    .action-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
    }
  `],
  template: `
    <!-- Hero Banner -->
    <div class="card border-0 text-white mb-4 shadow-sm cat-hero overflow-hidden">
      <div class="card-body px-4 py-3 d-flex justify-content-between align-items-center">
        <div>
          <h4 class="fw-bold mb-1">Manage Product <span class="text-warning">Categories</span></h4>
          <p class="mb-0 text-white-50 small">Create, update and organize product categories for your store.</p>
        </div>
        <div class="d-none d-md-flex align-items-center gap-3 fs-1 text-white opacity-75">
          <i class="bi bi-bag-fill text-warning"></i>
          <i class="bi bi-cart4"></i>
        </div>
      </div>
    </div>

    @if (alertMsg()) {
      <div class="alert alert-dismissible fade show"
           [class.alert-danger]="alertType() === 'danger'"
           [class.alert-success]="alertType() === 'success'">
        {{ alertMsg() }}
        <button type="button" class="btn-close" (click)="alertMsg.set('')"></button>
      </div>
    }

    <!-- 4 KPI Cards -->
    <div class="row g-3 mb-4">
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-cat h-100" style="background:#F3F0FF;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-primary shadow-sm"><i class="bi bi-layers fs-5"></i></div>
            <div>
              <div class="small text-muted fw-medium">Total Categories</div>
              <div class="fs-3 fw-bold tabular-nums">{{ categories().length }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-cat h-100" style="background:#ECFDF5;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-success shadow-sm"><i class="bi bi-check2-circle fs-5"></i></div>
            <div>
              <div class="small text-muted fw-medium">Active Categories</div>
              <div class="fs-3 fw-bold tabular-nums">{{ activeCount() }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-cat h-100" style="background:#FEF2F2;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-danger shadow-sm"><i class="bi bi-eye-slash fs-5"></i></div>
            <div>
              <div class="small text-muted fw-medium">Inactive Categories</div>
              <div class="fs-3 fw-bold tabular-nums">{{ inactiveCount() }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-cat h-100" style="background:#EFF6FF;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-info shadow-sm"><i class="bi bi-box-seam fs-5"></i></div>
            <div>
              <div class="small text-muted fw-medium">Total Products</div>
              <div class="fs-3 fw-bold tabular-nums">{{ totalProducts() }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Category Overview Strip -->
    <div class="card shadow-sm mb-4">
      <div class="card-body p-4">
        <h6 class="fw-bold mb-3">Category Overview</h6>
        <div class="row g-3 overview-grid">
          @for (c of categories(); track c.categoryId) {
            <div class="col-6 col-md-4 col-lg-2">
              <div class="p-3 text-center overview-card border h-100"
                   [style.background]="getPastelBg($index)"
                   (click)="edit(c)">
                <img [src]="getCategoryImage(c.categoryName)" [alt]="c.categoryName"
                     class="rounded-3 mb-2 shadow-sm" style="width: 72px; height: 72px; object-fit: contain; image-rendering: -webkit-optimize-contrast;">
                <div class="fw-semibold small text-truncate">{{ c.categoryName }}</div>
                <span class="badge bg-white text-muted border mt-1" style="font-size:0.7rem;">
                  {{ c.active ? 'Active' : 'Inactive' }}
                </span>
              </div>
            </div>
          }
        </div>
      </div>
    </div>

    <!-- All Categories Table + Modal Form -->
    <div class="card shadow-sm">
      <div class="card-body p-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h6 class="fw-bold mb-0">All Categories ({{ filteredCategories().length }})</h6>
          <div class="d-flex gap-2">
            <div class="input-group input-group-sm" style="width: 240px;">
              <span class="input-group-text bg-light border-end-0"><i class="bi bi-search text-muted"></i></span>
              <input type="text" class="form-control bg-light border-start-0" [(ngModel)]="searchTerm" placeholder="Search by category name...">
            </div>
            <button class="btn btn-primary btn-sm px-3 fw-semibold" (click)="openForm()">
              <i class="bi bi-plus-lg me-1"></i> Add Category
            </button>
          </div>
        </div>

        @if (showForm()) {
          <div class="card bg-light border mb-3">
            <div class="card-body">
              <h6 class="fw-bold mb-3">{{ editingId() ? 'Edit Category' : 'Add New Category' }}</h6>
              <form [formGroup]="form" (ngSubmit)="save()" class="row g-3 align-items-end">
                <div class="col-md-4">
                  <label class="form-label small fw-semibold">Category Name *</label>
                  <input class="form-control form-control-sm" formControlName="categoryName" placeholder="e.g. Laptops">
                </div>
                <div class="col-md-5">
                  <label class="form-label small fw-semibold">Description</label>
                  <input class="form-control form-control-sm" formControlName="description" placeholder="Short description">
                </div>
                <div class="col-md-1">
                  <div class="form-check mb-1">
                    <input class="form-check-input" type="checkbox" formControlName="active" id="catActive">
                    <label class="form-check-label small" for="catActive">Active</label>
                  </div>
                </div>
                <div class="col-md-2 d-flex gap-2">
                  <button class="btn btn-primary btn-sm flex-grow-1" type="submit" [disabled]="form.invalid">
                    {{ editingId() ? 'Update' : 'Save' }}
                  </button>
                  <button class="btn btn-outline-secondary btn-sm" type="button" (click)="resetForm()">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        }

        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th>#</th>
                <th>Category Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created On</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (c of filteredCategories(); track c.categoryId; let idx = $index) {
                <tr>
                  <td class="text-muted tabular-nums">{{ idx + 1 }}</td>
                  <td class="fw-semibold">
                    <i class="bi bi-layers text-primary me-2"></i>{{ c.categoryName }}
                  </td>
                  <td class="text-muted small">{{ c.description || 'â€”' }}</td>
                  <td>
                    <span class="badge rounded-pill"
                          [class.bg-success-subtle]="c.active" [class.text-success]="c.active"
                          [class.bg-danger-subtle]="!c.active" [class.text-danger]="!c.active">
                      &#9679; {{ c.active ? 'Active' : 'Inactive' }}
                    </span>
                  </td>
                  <td class="text-muted small tabular-nums">{{ c.createdAt | date:'dd MMM yyyy' }}</td>
                  <td class="text-end text-nowrap">
                    <button class="action-btn bg-primary-subtle text-primary me-1" (click)="edit(c)" title="Edit">
                      <i class="bi bi-pencil small"></i>
                    </button>
                    <button class="action-btn bg-danger-subtle text-danger" (click)="remove(c.categoryId!)" title="Delete">
                      <i class="bi bi-trash small"></i>
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class CategoriesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  categories = signal<Category[]>([]);
  totalProducts = signal(0);
  editingId = signal<number | null>(null);
  showForm = signal(false);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');
  searchTerm = '';

  activeCount = computed(() => this.categories().filter((c) => c.active).length);
  inactiveCount = computed(() => this.categories().filter((c) => !c.active).length);
  filteredCategories = computed(() => {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.categories();
    return this.categories().filter((c) => c.categoryName.toLowerCase().includes(q));
  });

  form = this.fb.nonNullable.group({
    categoryName: ['', [Validators.required, Validators.maxLength(100)]],
    description: [''],
    active: [true]
  });

  private pastels = ['#F3F0FF', '#EFF6FF', '#FFF7ED', '#ECFDF5', '#FEF2F2', '#F0FDFA'];

  getPastelBg(i: number): string { return this.pastels[i % this.pastels.length]; }

  getCategoryImage(name: string): string {
    const n = (name || '').toLowerCase();
    if (n.includes('audio') || n.includes('headphone')) return 'images/banner-headphones.png';
    if (n.includes('accessories')) return 'images/cat-accessories.png';
    if (n.includes('networking') || n.includes('storage') || n.includes('monitor')) return 'images/cat-monitor.png';
    if (n.includes('watch') || n.includes('wearable') || n.includes('smart home')) return 'images/banner-watch.png';
    if (n.includes('smartphone') || n.includes('tablet') || n.includes('mobile')) return 'images/banner-phone.png';
    return 'images/banner-laptop.png';
  }

  ngOnInit(): void {
    this.load();
    this.api.getDashboardSummary().subscribe((s) => this.totalProducts.set(s.totalProducts || 0));
  }

  load(): void {
    this.api.getCategories().subscribe({
      next: (data) => this.categories.set(data),
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load categories', 'danger')
    });
  }

  openForm(): void {
    this.resetForm();
    this.showForm.set(true);
  }

  save(): void {
    if (this.form.invalid) return;
    const payload: Category = this.form.getRawValue();
    const id = this.editingId();
    const req$ = id ? this.api.updateCategory(id, payload) : this.api.createCategory(payload);
    req$.subscribe({
      next: () => {
        this.showAlert(id ? 'Category updated' : 'Category created', 'success');
        this.resetForm();
        this.load();
      },
      error: (err) => this.showAlert(err?.error?.message || 'Operation failed', 'danger')
    });
  }

  edit(c: Category): void {
    this.editingId.set(c.categoryId || null);
    this.form.patchValue({
      categoryName: c.categoryName,
      description: c.description || '',
      active: c.active
    });
    this.showForm.set(true);
  }

  remove(id: number): void {
    if (!confirm('Delete this category?')) return;
    this.api.deleteCategory(id).subscribe({
      next: () => {
        this.showAlert('Category deleted', 'success');
        this.load();
      },
      error: (err) => this.showAlert(err?.error?.message || 'Cannot delete category (409 Conflict)', 'danger')
    });
  }

  resetForm(): void {
    this.editingId.set(null);
    this.showForm.set(false);
    this.form.reset({ categoryName: '', description: '', active: true });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void {
    this.alertMsg.set(msg);
    this.alertType.set(type);
  }
}