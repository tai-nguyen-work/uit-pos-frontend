import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { TableService } from './services/table.service';
import { CartService } from './services/cart.service';
import { OrderService } from './services/order.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CurrencyPipe, NgClass],
})
export class App {
  readonly title = signal('cafe-frontend');

  readonly currentUser = signal<string | null>('Guest');
  readonly showUserMenu = signal(false);

  readonly isCheckoutOpen = signal(false);
  readonly selectedPayment = signal<'cash' | 'card'>('cash');

  readonly showToast = signal(false);
  readonly toastMessage = signal('Thanh toán thành công');

  readonly cartItems = computed(() => this.cart.entriesList());
  readonly cartCount = computed(() => this.cart.count());
  readonly cartTotal = computed(() => this.cart.total());

  readonly cartSubtotal = this.cartTotal;
  readonly cartTax = computed(() => Math.round(this.cartSubtotal() * 0.08));
  readonly cartGrandTotal = computed(
    () => this.cartSubtotal() + this.cartTax(),
  );

  readonly hasItems = computed(() => this.cartItems().length > 0);

  private readonly router = inject(Router);
  readonly currentRoute = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly isCustomerRoute = computed(() => {
    const route = this.currentRoute();
    return route === '/customer' || route.startsWith('/customer/');
  });

  private readonly tableService = inject(TableService);
  readonly selectedTable = computed(() => this.tableService.selectedTable());
  readonly showTicketPanel = computed(() => 
    this.isCustomerRoute() && this.selectedTable() !== null
  );

  constructor(
    private readonly cart: CartService,
    private readonly orders: OrderService,
  ) {}

  toggleUserMenu(): void {
    this.showUserMenu.update(v => !v);
  }

  loginMock(): void {
    this.currentUser.set('Guest');
    this.showUserMenu.set(false);
  }

  logoutMock(): void {
    this.currentUser.set(null);
    this.showUserMenu.set(false);
  }

  clearCart(): void {
    this.cart.clear();
  }

  openCheckout(): void {
    if (!this.hasItems()) return;
    this.isCheckoutOpen.set(true);
    this.selectedPayment.set('cash');
  }

  selectPayment(method: 'cash' | 'card'): void {
    this.selectedPayment.set(method);
  }

  closeCheckout(): void {
    this.isCheckoutOpen.set(false);
  }

  confirmCheckout(): void {
    const items = this.cartItems();
    if (!items.length) return;

    const orderItems = items.map(ci => ({
      id: ci.id,
      name: ci.name,
      qty: ci.qty,
      price: ci.price,
    }));

    this.orders.create({ items: orderItems });
    this.cart.clear();
    this.isCheckoutOpen.set(false);

    this.toastMessage.set('Thanh toán thành công');
    this.showToast.set(true);

    setTimeout(() => {
      this.showToast.set(false);
    }, 2500);
  }
}
