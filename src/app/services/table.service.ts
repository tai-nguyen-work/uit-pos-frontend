import { Injectable, computed, signal } from '@angular/core';

export interface TableInfo {
  name: string;
  status: 'busy' | 'free';
}

@Injectable({ providedIn: 'root' })
export class TableService {
  private readonly _selectedTable = signal<TableInfo | null>(null);

  readonly selectedTable = this._selectedTable.asReadonly();
  readonly hasSelectedTable = computed(() => this._selectedTable() !== null);

  selectTable(table: TableInfo): void {
    this._selectedTable.set(table);
  }

  clearSelection(): void {
    this._selectedTable.set(null);
  }
}

