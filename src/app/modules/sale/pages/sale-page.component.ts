import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TableInfo, TableService } from '../../../services/table.service';
import { CartService } from '../../../services/cart.service';
import { MenuItem, MenuService } from '../../../services/menu.service';

@Component({
  selector: 'app-sale-page',
  templateUrl: './sale-page.component.html',
  styleUrls: ['./sale-page.component.scss'],
  standalone: true,
  imports: [CurrencyPipe, NgClass],
})
export class SalePageComponent {

  readonly categories: Array<{ key: MenuItem['category']; label: string }> = [
    { key: 'coffee', label: 'Coffee' },
    { key: 'drink', label: 'Đồ uống' },
    { key: 'snack', label: 'Snack' },
  ];

  readonly activeCategory = signal<MenuItem['category']>('coffee');

  readonly menuItems = computed(() => this.menu.items());
  readonly cartEntries = computed(() => this.cart.entries());

  readonly tables: TableInfo[] = [
    { name: 'Bàn 1', status: 'busy' },
    { name: 'Bàn 2', status: 'busy' },
    { name: 'Bàn 3', status: 'free' },
    { name: 'Bàn 4', status: 'free' },
    { name: 'Bàn 5', status: 'free' },
    { name: 'Bàn 6', status: 'free' },
    { name: 'Bàn 7', status: 'free' },
    { name: 'Bàn 8', status: 'free' },
    { name: 'Bàn 9', status: 'busy' },
  ];

  readonly selectedTable = computed(() => this.tableService.selectedTable());

  readonly filteredItems = computed(() =>
    this.menuItems().filter(
      m => m.category === this.activeCategory() && m.active !== false,
    ),
  );

  constructor(
    private readonly menu: MenuService,
    private readonly cart: CartService,
    private readonly tableService: TableService,
  ) {}

  setCategory(cat: MenuItem['category']): void {
    this.activeCategory.set(cat);
  }

  addToCart(item: MenuItem): void {
    this.cart.add({
      id: item.id,
      name: item.name,
      price: item.price,
    });
  }

  removeFromCart(item: MenuItem): void {
    this.cart.remove(item.id, 1);
  }

  getQty(id: string): number {
    return this.cartEntries()[id]?.qty ?? 0;
  }

  selectTable(table: TableInfo): void {
    this.tableService.selectTable(table);
  }

  isTableActive(tableName: string): boolean {
    return this.selectedTable()?.name === tableName;
  }
}
