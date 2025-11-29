import { Injectable } from '@angular/core';
import { CartService, CartItem } from './cart.service';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  table?: string;
  payment: 'cash' | 'card';
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orders: Order[] = [];

  constructor(private readonly cart: CartService) {}

  createOrder(table?: string, payment: 'cash' | 'card' = 'cash'): Order {
    const items = this.cart.entriesList();
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order: Order = {
      id: this.generateOrderId(),
      items,
      total,
      table,
      payment,
      createdAt: new Date(),
    };
    this.orders.push(order);
    this.cart.clear();
    return order;
  }

  create(order: { items: CartItem[] }): void {
    const total = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder: Order = {
      id: this.generateOrderId(),
      items: order.items,
      total,
      payment: 'cash',
      createdAt: new Date(),
    };
    this.orders.push(newOrder);
  }

  getOrders(): Order[] {
    return [...this.orders];
  }

  private generateOrderId(): string {
    return 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
}
