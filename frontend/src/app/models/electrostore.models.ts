export interface Category {
  categoryId?: number;
  categoryName: string;
  description?: string;
  active: boolean;
  productCount?: number;
  createdAt?: string;
}

export interface Product {
  productId?: number;
  sku: string;
  productName: string;
  brand: string;
  categoryId: number;
  categoryName?: string;
  unitPrice: number;
  stockQuantity: number;
  reorderLevel: number;
  active: boolean;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface Customer {
  totalOrders?: number;
  totalSpent?: number;
  totalSpending?: number;
  status?: string;
  customerId?: number;
  customerCode?: string;
  fullName: string;
  email: string;
  phone: string;
  city?: string;
  active?: boolean;
  billingAddress?: string;
  shippingAddress?: string;
  address?: string;
  createdAt?: string;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  orderItemId?: number;
  orderId?: number;
  productId: number;
  sku?: string;
  productName?: string;
  quantity: number;
  unitPrice?: number;
  lineTotal?: number;
}

export interface SalesOrder {
  orderId?: number;
  orderNumber?: string;
  customerId: number;
  customerCode?: string;
  customerName?: string;
  orderDate?: string;
  orderStatus?: OrderStatus;
  subtotal?: number;
  taxAmount?: number;
  grandTotal?: number;
  confirmedAt?: string | null;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  cancelledAt?: string | null;
  items: OrderItem[];
}

export interface DashboardSummary {
  totalProducts: number;
  totalCustomers: number;
  totalOrders: number;
  totalSales: number;
  statusCounts: Record<string, number>;
  monthlySales: Record<string, number>;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}