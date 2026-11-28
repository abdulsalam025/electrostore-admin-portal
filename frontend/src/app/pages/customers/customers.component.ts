import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models/electrostore.models';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0 fw-bold">Customers</h3>
      <div class="d-flex gap-2">
        <input class="form-control form-control-sm" style="width: 240px" placeholder="Search name, email, city..."
               [(ngModel)]="search" (keyup.enter)="load(0)">
        <button class="btn btn-sm btn-primary" (click)="load(0)">Search</button>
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
          <div class="card-header bg-white fw-semibold">{{ editingId() ? 'Edit Customer' : 'Add Customer' }}</div>
          <div class="card-body">
            <form [formGroup]="form" (ngSubmit)="save()">
              <div class="mb-2">
                <label class="form-label">Full Name *</label>
                <input class="form-control form-control-sm" formControlName="fullName">
              </div>
              <div class="mb-2">
                <label class="form-label">Email *</label>
                <input type="email" class="form-control form-control-sm" formControlName="email">
              </div>
              <div class="mb-2">
                <label class="form-label">Phone *</label>
                <input class="form-control form-control-sm" formControlName="phone">
              </div>
              <div class="mb-2">
                <label class="form-label">City *</label>
                <input class="form-control form-control-sm" formControlName="city">
              </div>
              <div class="mb-3">
                <label class="form-label">Address</label>
                <textarea class="form-control form-control-sm" rows="2" formControlName="address"></textarea>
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
                  <th>Code</th>
                  <th>Name</th>
                  <th>Email / Phone</th>
                  <th>City</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (c of customers(); track c.customerId) {
                  <tr>
                    <td><code>{{ c.customerCode }}</code></td>
                    <td class="fw-semibold">{{ c.fullName }}</td>
                    <td>
                      <div>{{ c.email }}</div>
                      <small class="text-muted">{{ c.phone }}</small>
                    </td>
                    <td>{{ c.city }}</td>
                    <td class="text-end">
                      <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(c)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" (click)="remove(c.customerId!)">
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
export class CustomersComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  customers = signal<Customer[]>([]);
  page = signal(0);
  totalPages = signal(1);
  editingId = signal<number | null>(null);
  alertMsg = signal('');
  alertType = signal<'success' | 'danger'>('success');
  search = '';

  form = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    city: ['', Validators.required],
    address: ['']
  });

  ngOnInit(): void {
    this.load(0);
  }

  load(p: number): void {
    this.page.set(p);
    this.api.getCustomers(p, 10, this.search).subscribe({
      next: (res) => {
        this.customers.set(res.content);
        this.totalPages.set(res.totalPages);
      },
      error: (err) => this.showAlert(err?.error?.message || 'Failed to load customers', 'danger')
    });
  }

  save(): void {
    if (this.form.invalid) return;
    const payload: Customer = this.form.getRawValue();
    const id = this.editingId();
    const req$ = id ? this.api.updateCustomer(id, payload) : this.api.createCustomer(payload);
    req$.subscribe({
      next: () => {
        this.showAlert(id ? 'Customer updated' : 'Customer created', 'success');
        this.resetForm();
        this.load(this.page());
      },
      error: (err) => this.showAlert(err?.error?.message || 'Operation failed', 'danger')
    });
  }

  edit(c: Customer): void {
    this.editingId.set(c.customerId || null);
    this.form.patchValue({
      fullName: c.fullName,
      email: c.email,
      phone: c.phone,
      city: c.city,
      address: c.address || ''
    });
  }

  remove(id: number): void {
    if (!confirm('Delete this customer?')) return;
    this.api.deleteCustomer(id).subscribe({
      next: () => {
        this.showAlert('Customer deleted', 'success');
        this.load(this.page());
      },
      error: (err) => this.showAlert(err?.error?.message || 'Cannot delete customer (409 Conflict)', 'danger')
    });
  }

  resetForm(): void {
    this.editingId.set(null);
    this.form.reset({ fullName: '', email: '', phone: '', city: '', address: '' });
  }

  private showAlert(msg: string, type: 'success' | 'danger'): void {
    this.alertMsg.set(msg);
    this.alertType.set(type);
  }
}