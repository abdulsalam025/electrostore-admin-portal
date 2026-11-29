import { Component, OnInit, inject, signal, HostListener, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';
import { ApiService } from './services/api.service';
import { Product } from './models/electrostore.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private router = inject(Router);
  private api = inject(ApiService);

  @ViewChild('globalSearchInput') searchInput?: ElementRef<HTMLInputElement>;

  globalSearch = '';
  sidebarCollapsed = signal(false);
  mobileMenuOpen = signal(false);
  showNotifications = signal(false);
  lowStockAlerts = signal<Product[]>([]);

  pageTitle = signal('Dashboard');
  pageSubtitle = signal('Overview of products, orders, customers and sales');

  private routeMeta: Record<string, { title: string; subtitle: string }> = {
    '/dashboard': { title: 'Dashboard', subtitle: 'Overview of products, orders, customers and sales' },
    '/categories': { title: 'Categories', subtitle: 'Organize your electronics product catalogue' },
    '/products': { title: 'Products', subtitle: 'Manage inventory, pricing, SKUs and stock levels' },
    '/customers': { title: 'Customers', subtitle: 'Directory of registered ElectroStore buyers' },
    '/orders': { title: 'Orders', subtitle: 'Process customer orders, GST billing and status transitions' },
    '/reports': { title: 'Reports & Analytics', subtitle: 'Category revenue breakdown and low-stock monitoring' }
  };

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchInput?.nativeElement.focus();
    }
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const path = e.urlAfterRedirects.split('?')[0];
        const meta = this.routeMeta[path] || this.routeMeta['/dashboard'];
        this.pageTitle.set(meta.title);
        this.pageSubtitle.set(meta.subtitle);
        this.mobileMenuOpen.set(false);
      });

    this.api.getProducts(0, 50).subscribe({
      next: (res) => {
        const low = (res.content || []).filter((p) => p.stockQuantity <= p.reorderLevel);
        this.lowStockAlerts.set(low);
      },
      error: () => this.lowStockAlerts.set([])
    });
  }

  toggleSidebar(): void {
    if (window.innerWidth < 992) {
      this.mobileMenuOpen.update((v) => !v);
    } else {
      this.sidebarCollapsed.update((v) => !v);
    }
  }

  onGlobalSearch(): void {
    const q = this.globalSearch.trim();
    if (!q) return;
    this.router.navigate(['/products'], { queryParams: { search: q } });
  }
}