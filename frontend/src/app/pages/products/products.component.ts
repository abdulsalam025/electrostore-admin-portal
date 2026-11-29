import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Category, Product } from '../../models/electrostore.models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  styles: [`
    .product-card { transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease; } .product-card:hover { transform: translateY(-6px) scale(1.015); box-shadow: 0 14px 28px rgba(109, 40, 217, 0.14), 0 4px 10px rgba(0,0,0,0.06) !important; border-color: rgba(139, 92, 246, 0.45) !important; } .product-card img { transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1); } .product-card:hover img { transform: scale(1.07); }
    .kpi-prod { border-radius: 1rem; border: 1px solid rgba(255,255,255,0.6); }
    .kpi-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .prod-card { border-radius: 1rem; transition: transform 0.15s ease, box-shadow 0.15s ease; }
    .prod-card:hover { transform: translateY(-3px); box-shadow: 0 10px 22px rgba(15, 23, 42, 0.08) !important; }
    .action-btn { width: 32px; height: 32px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; border: none; }
  `],
  template: `
    @if (alertMsg()) {
      <div class="alert alert-dismissible fade show" [class.alert-danger]="alertType() === 'danger'" [class.alert-success]="alertType() === 'success'">
        {{ alertMsg() }}
        <button type="button" class="btn-close" (click)="alertMsg.set('')"></button>
      </div>
    }

    <!-- 4 KPI Cards -->
    <div class="row g-3 mb-4">
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-prod h-100" style="background:#F3F0FF;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-primary shadow-sm"><i class="bi bi-box-seam fs-5"></i></div>
            <div><div class="small text-muted fw-medium">Total Products</div><div class="fs-3 fw-bold tabular-nums">{{ totalElements() }}</div></div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-prod h-100" style="background:#ECFDF5;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-success shadow-sm"><i class="bi bi-layers fs-5"></i></div>
            <div><div class="small text-muted fw-medium">Active Products</div><div class="fs-3 fw-bold tabular-nums">{{ activeCount() }}</div></div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-prod h-100" style="background:#FEF2F2;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-danger shadow-sm"><i class="bi bi-exclamation-octagon fs-5"></i></div>
            <div><div class="small text-muted fw-medium">Low Stock</div><div class="fs-3 fw-bold tabular-nums">{{ lowStockCount() }}</div></div>
          </div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="card shadow-sm kpi-prod h-100" style="background:#EFF6FF;">
          <div class="card-body d-flex align-items-center gap-3">
            <div class="kpi-icon bg-white text-info shadow-sm"><i class="bi bi-tags fs-5"></i></div>
            <div><div class="small text-muted fw-medium">Categories</div><div class="fs-3 fw-bold tabular-nums">{{ categories().length }}</div></div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      <!-- Left Filters Sidebar -->
      <div class="col-lg-3">
        <div class="card shadow-sm">
          <div class="card-body p-3">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="fw-bold"><i class="bi bi-funnel me-1"></i> Filters</span>
              <button class="btn btn-link btn-sm p-0 text-decoration-none" (click)="clearFilters()">Clear All</button>
            </div>

            <div class="mb-3">
              <div class="small fw-bold mb-2">Category</div>
              <div class="form-check small mb-1">
                <input class="form-check-input" type="radio" name="catFilter" [value]="undefined" [(ngModel)]="selectedCategoryId" (change)="load(0)" id="catAll">
                <label class="form-check-label" for="catAll">All Categories</label>
              </div>
              @for (c of categories(); track c.categoryId) {
                <div class="form-check small mb-1">
                  <input class="form-check-input" type="radio" name="catFilter" [value]="c.categoryId" [(ngModel)]="selectedCategoryId" (change)="load(0)" [id]="'cat_' + c.categoryId">
                  <label class="form-check-label" [for]="'cat_' + c.categoryId">{{ c.categoryName }}</label>
                </div>
              }
            </div>

            <div class="mb-3">
              <div class="small fw-bold mb-2">Stock Status</div>
              <div class="form-check small mb-1">
                <input class="form-check-input" type="checkbox" [(ngModel)]="onlyLowStock" id="lowStockChk">
                <label class="form-check-label" for="lowStockChk">Low Stock Only</label>
              </div>
            </div>

            <div class="mb-3">
              <div class="small fw-bold mb-2">Search</div>
              <input class="form-control form-control-sm" [(ngModel)]="search" (keyup.enter)="load(0)" placeholder="Name, SKU, brand...">
            </div>

            <button class="btn btn-primary btn-sm w-100 fw-semibold" (click)="load(0)">
              <i class="bi bi-funnel me-1"></i> Apply Filters
            </button>
          </div>
        </div>
      </div>

      <!-- Right Product Grid -->
      <div class="col-lg-9">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div class="d-flex align-items-center gap-3">
            <h5 class="fw-bold mb-0">Products ({{ filteredProducts().length }})</h5>
            <div class="btn-group btn-group-sm">
              <button class="btn" [class.btn-primary]="viewMode() === 'grid'" [class.btn-light]="viewMode() !== 'grid'" (click)="viewMode.set('grid')"><i class="bi bi-grid"></i></button>
              <button class="btn" [class.btn-primary]="viewMode() === 'list'" [class.btn-light]="viewMode() !== 'list'" (click)="viewMode.set('list')"><i class="bi bi-list-ul"></i></button>
            </div>
          </div>
          <button class="btn btn-primary btn-sm px-3 fw-semibold" (click)="openForm()">
            <i class="bi bi-plus-lg me-1"></i> Add Product
          </button>
        </div>

        @if (showForm()) {
          <div class="card bg-white border mb-3 shadow-sm">
            <div class="card-body">
              <h6 class="fw-bold mb-3">{{ editingId() ? 'Edit Product' : 'Add New Product' }}</h6>
              <form [formGroup]="form" (ngSubmit)="save()" class="row g-2 align-items-end">
                <div class="col-md-2"><label class="form-label small">SKU *</label><input class="form-control form-control-sm" formControlName="sku"></div>
                <div class="col-md-3"><label class="form-label small">Name *</label><input class="form-control form-control-sm" formControlName="productName"></div>
                <div class="col-md-2"><label class="form-label small">Brand *</label><input class="form-control form-control-sm" formControlName="brand"></div>
                <div class="col-md-2">
                  <label class="form-label small">Category *</label>
                  <select class="form-select form-select-sm" formControlName="categoryId">
                    @for (c of categories(); track c.categoryId) { <option [ngValue]="c.categoryId">{{ c.categoryName }}</option> }
                  </select>
                </div>
                <div class="col-md-1"><label class="form-label small">Price *</label><input type="number" class="form-control form-control-sm" formControlName="unitPrice"></div>
                <div class="col-md-1"><label class="form-label small">Stock *</label><input type="number" class="form-control form-control-sm" formControlName="stockQuantity"></div>
                <div class="col-md-1 d-flex gap-1">
                  <button class="btn btn-primary btn-sm" type="submit" [disabled]="form.invalid">Save</button>
                  <button class="btn btn-outline-secondary btn-sm" type="button" (click)="resetForm()">X</button>
                </div>
              </form>
            </div>
          </div>
        }

        @if (viewMode() === 'grid') {
          <div class="row g-3">
            @for (p of filteredProducts(); track p.productId) {
              <div class="col-sm-6 col-xl-3">
                <div class="card shadow-sm h-100 prod-card">
                  <div class="card-body p-3 d-flex flex-column">
                    <div class="text-center bg-white rounded-3 p-2 mb-2">
                      <img [src]="getProductImg(p.productName, p.categoryName || '')" [alt]="p.productName" style="height: 96px; object-fit: contain;">
                    </div>
                    <div class="fw-semibold small text-truncate" [title]="p.productName">{{ p.productName }}</div>
                    <div class="text-muted" style="font-size:0.72rem;">SKU: {{ p.sku }}</div>
                    <div class="d-flex justify-content-between align-items-center mt-2 mb-3">
                      <span class="fw-bold tabular-nums">{{ p.unitPrice | currency:'INR':'symbol':'1.0-0':'en-IN' }}</span>
                      <span class="badge rounded-pill"
                            [class.bg-success-subtle]="p.stockQuantity > p.reorderLevel" [class.text-success]="p.stockQuantity > p.reorderLevel"
                            [class.bg-danger-subtle]="p.stockQuantity <= p.reorderLevel" [class.text-danger]="p.stockQuantity <= p.reorderLevel">
                        {{ p.stockQuantity <= p.reorderLevel ? 'Low Stock' : 'In Stock' }} ({{ p.stockQuantity }})
                      </span>
                    </div>
                    <div class="mb-2"><span class="badge rounded-pill" [ngClass]="p.stockQuantity === 0 ? 'bg-danger-subtle text-danger' : (p.stockQuantity <= 10 ? 'bg-warning-subtle text-warning-emphasis' : 'bg-success-subtle text-success-emphasis')" style="font-size: 0.7rem;">{{ p.stockQuantity === 0 ? 'Out of Stock' : (p.stockQuantity <= 10 ? 'Low Stock (' + p.stockQuantity + ')' : 'In Stock (' + p.stockQuantity + ')') }}</span></div>
                    <div class="mt-auto d-flex align-items-center gap-2 pt-2 border-top">
                      <button class="btn btn-sm flex-fill d-flex align-items-center justify-content-center gap-1 rounded-3 border-0 bg-primary-subtle text-primary fw-semibold py-1" (click)="edit(p)" title="Edit" style="font-size:0.75rem;"><i class="bi bi-pencil"></i> Edit</button><button class="btn btn-sm d-flex align-items-center justify-content-center rounded-3 border bg-white text-secondary py-1 px-2" (click)="edit(p)" title="Quick View" style="font-size:0.75rem;"><i class="bi bi-eye"></i></button>
                      <button class="action-btn bg-danger-subtle text-danger" (click)="remove(p.productId!)" title="Delete"><i class="bi bi-trash small"></i></button>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="card shadow-sm">
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light"><tr><th>SKU</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th class="text-end">Actions</th></tr></thead>
                <tbody>
                  @for (p of filteredProducts(); track p.productId) {
                    <tr>
                      <td><code>{{ p.sku }}</code></td>
                      <td class="fw-semibold">{{ p.productName }}</td>
                      <td>{{ p.categoryName }}</td>
                      <td class="tabular-nums">{{ p.unitPrice | currency:'INR':'symbol':'1.0-0':'en-IN' }}</td>
                      <td>{{ p.stockQuantity }}</td>
                      <td class="text-end">
                        <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(p)"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger" (click)="remove(p.productId!)"><i class="bi bi-trash"></i></button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

        <div class="d-flex justify-content-between align-items-center mt-3">
          <small class="text-muted">Page {{ page() + 1 }} of {{ totalPages() || 1 }}</small>
          <div class="btn-group btn-group-sm">
            <button class="btn btn-outline-secondary" [disabled]="page() === 0" (click)="load(page() - 1)">Prev</button>
            <button class="btn btn-outline-secondary" [disabled]="page() + 1 >= totalPages()" (click)="load(page() + 1)">Next</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  page = signal(0);
  totalPages = signal(1);
  totalElements = signal(0);
  viewMode = signal<'grid' | 'list'>('grid');
  showForm = signal(false);
  editingId = signal<number | null>(null);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');

  search = '';
  selectedCategoryId?: number;
  onlyLowStock = false;

  activeCount = computed(() => this.products().filter((p) => p.active).length);
  lowStockCount = computed(() => this.products().filter((p) => p.stockQuantity <= p.reorderLevel).length);
  filteredProducts = computed(() => this.onlyLowStock ? this.products().filter((p) => p.stockQuantity <= p.reorderLevel) : this.products());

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

  getProductImg(name: string, cat = ''): string {
    const n = (name + ' ' + cat).toLowerCase();
    if (n.includes('studiomic') || n.includes('condenser') || n.includes('mic')) return 'images/prod-mic.png';
    if (n.includes('mechkey') || n.includes('keyboard')) return 'images/prod-keyboard.png';
    if (n.includes('ergomouse') || n.includes('mouse')) return 'images/prod-mouse.png';
    if (n.includes('hub')) return 'images/prod-hub.png';
    if (n.includes('webcam') || n.includes('clearcam')) return 'images/prod-webcam.png';
    if (n.includes('earbud') || n.includes('buds') || n.includes('airpod')) return 'images/prod-earbuds.png';
    if (n.includes('soundbar')) return 'images/prod-soundbar.png';
    if (n.includes('speaker') || n.includes('bassboom')) return 'images/prod-speaker.png';
    if (n.includes('headphone') || n.includes('soundmax')) return 'images/banner-headphones.png';
    if (n.includes('galaxylite')) return 'images/galaxylite-5g.png';
    if (n.includes('pixelmax')) return 'images/pixelmax-5g.png';
    if (n.includes('novaphone') || n.includes('iphone')) return 'images/banner-phone.png';
    if (n.includes('aeroslim')) return 'images/aeroslim-14.png';
    if (n.includes('minitab')) return 'images/minitab-8.png';
    if (n.includes('tabpro') || n.includes('tablet')) return 'images/prod-tablet.png';
    if (n.includes('studentbook')) return 'images/studentbook-14.png';
    if (n.includes('workstation') || n.includes('tower')) return 'images/workstation-tower.png';
    if (n.includes('oled') || n.includes('creatorpro') || n.includes('monitor')) return 'images/cat-monitor.png';
    if (n.includes('alustand') || n.includes('riser')) return 'images/alustand-riser.png';
    if (n.includes('watch')) return 'images/banner-watch.png';
    return 'images/banner-laptop.png';
  }
  ngOnInit(): void {
    this.route.queryParams.subscribe((qp) => {
      if (qp['search']) this.search = qp['search'];
      this.load(0);
    });
    this.api.getCategories().subscribe((cats) => {
      this.categories.set(cats);
      if (cats.length && !this.editingId()) this.form.patchValue({ categoryId: cats[0].categoryId });
    });
  }

  load(p: number): void {
    this.page.set(p);
    this.api.getProducts(p, 20, this.search, this.selectedCategoryId).subscribe({
      next: (res) => {
        this.products.set(res.content);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      },
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load products', 'danger')
    });
  }

  clearFilters(): void {
    this.search = '';
    this.selectedCategoryId = undefined;
    this.onlyLowStock = false;
    this.load(0);
  }

  openForm(): void { this.resetForm(); this.showForm.set(true); }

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
      sku: p.sku, productName: p.productName, brand: p.brand,
      categoryId: p.categoryId, unitPrice: p.unitPrice,
      stockQuantity: p.stockQuantity, reorderLevel: p.reorderLevel, active: p.active
    });
    this.showForm.set(true);
  }

  remove(id: number): void {
    if (!confirm('Delete this product?')) return;
    this.api.deleteProduct(id).subscribe({
      next: () => { this.showAlert('Product deleted', 'success'); this.load(this.page()); },
      error: (err) => this.showAlert(err?.error?.message || 'Cannot delete product (409 Conflict)', 'danger')
    });
  }

  resetForm(): void {
    this.editingId.set(null);
    this.showForm.set(false);
    this.form.reset({ sku: '', productName: '', brand: '', categoryId: this.categories()[0]?.categoryId || 1, unitPrice: 0, stockQuantity: 0, reorderLevel: 5, active: true });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void { this.alertMsg.set(msg); this.alertType.set(type); }
}