import { Injectable } from "@angular/core";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: { [id: string]: CartItem } = {};

  add(item: { id: string; name: string; price: number }): void {
    if (this.cart[item.id]) {
      this.cart[item.id].qty += 1;
    } else {
      this.cart[item.id] = { ...item, qty: 1 };
    }
  }

  remove(id: string, qty: number = 1): void {
    if (this.cart[id]) {
      this.cart[id].qty -= qty;
      if (this.cart[id].qty <= 0) {
        delete this.cart[id];
      }
    }
  }

  entries(): { [id: string]: CartItem } {
    return this.cart;
  }

  entriesList(): CartItem[] {
    return Object.values(this.cart);
  }

  clear(): void {
    this.cart = {};
  }

  count(): number {
    return Object.values(this.cart).reduce((sum, item) => sum + item.qty, 0);
  }

  total(): number {
    return Object.values(this.cart).reduce((sum, item) => sum + item.price * item.qty, 0);
  }
}