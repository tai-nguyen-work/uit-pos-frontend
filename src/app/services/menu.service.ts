import { Injectable } from "@angular/core";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: 'coffee' | 'drink' | 'snack';
  active?: boolean;
  imageUrl?: string;
};

@Injectable({ providedIn: 'root' })
export class MenuService {
  private _items: MenuItem[] = [
    { id: '1', name: 'Espresso', price: 30000, category: 'coffee', active: true , imageUrl: 'assets/images/espresso.jpg'},
    { id: '2', name: 'Latte', price: 35000, category: 'coffee', active: true, imageUrl: 'assets/images/latte.jpg' },
    { id: '3', name: 'Trà Đào', price: 25000, category: 'drink', active: true, imageUrl: 'assets/images/tra-dao.jpg' },
    { id: '4', name: 'Bánh Mì', price: 20000, category: 'snack', active: true, imageUrl: 'assets/images/banh-mi.jpg' },
    // Add more items as needed
  ];

  items(): MenuItem[] {
    return this._items;
  }
}