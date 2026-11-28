import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Category } from '../../models/electrostore.models';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Categories</h3>
    </div>

    @if (alertMsg()) {
      <div class="alert" [class.alert-danger]="alertType() === 'danger'" [class.alert-success]="alertType() === 'success'">
        {{ alertMsg() }}
      </div>
    }

    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm">
          <div class="card-header bg-white fw-semibold">
            {{ editingId() ? 'Edit Category' : 'Add Category' }}
          </div>
          <div class="card-body">
            <form [formGroup]="form" (ngSubmit)="save()">
              <div class="mb-3">
                <label class="form-label">Category Name *</label>
                <input class="form-control" formControlName="categoryName" placeholder="e.g. Laptops">
              </div>
              <div class="mb-3">
                <label class="form-label">Description</label>
                <textarea class="form-control" rows="3" formControlName="description"></textarea>
              </div>
              <div class="form-check mb-3">
                <input class="form-check-input" type="checkbox" formControlName="active" id="catActive">
                <label class="form-check-label" for="catActive">Active</label>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-primary" type="submit" [disabled]="form.invalid">
                  {{ editingId() ? 'Update' : 'Create' }}
                </button>
                @if (editingId()) {
                  <button class="btn btn-outline-secondary" type="button" (click)="resetForm()">Cancel</button>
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
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (c of categories(); track c.categoryId) {
                  <tr>
                    <td>{{ c.categoryId }}</td>
                    <td class="fw-semibold">{{ c.categoryName }}</td>
                    <td class="text-muted small">{{ c.description }}</td>
                    <td>
                      <span class="badge" [class.bg-success]="c.active" [class.bg-secondary]="!c.active">
                        {{ c.active ? 'Active' : 'Inactive' }}
                      </span>
                    </td>
                    <td class="text-end">
                      <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(c)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" (click)="remove(c.categoryId!)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CategoriesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  categories = signal<Category[]>([]);
  editingId = signal<number | null>(null);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');

  form = this.fb.nonNullable.group({
    categoryName: ['', [Validators.required, Validators.maxLength(100)]],
    description: [''],
    active: [true]
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getCategories().subscribe({
      next: (data) => this.categories.set(data),
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load categories', 'danger')
    });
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
    this.form.reset({ categoryName: '', description: '', active: true });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void {
    this.alertMsg.set(msg);
    this.alertType.set(type);
  }
}