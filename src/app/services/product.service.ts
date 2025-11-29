import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  productId: number;
  productName: string;
  unit: string;
  productDescription: string;
  productPrice: number;
  stockQuantity: number;
  imageUrl: string;
  active: boolean;
  categoryId: number;
  categoryName: string;
}

export interface ActiveProduct {
  productId: number;
  productName: string;
  unit: string;
  productDescription: string;
  productPrice: number;
  stockQuantity: number;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
}

export type ProductPayload = Omit<Product, 'productId' | 'active' | 'categoryName'>;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly baseUrl = '/api/v1/admin/products';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl);
  }

  create(payload: ProductPayload, imageFile?: File): Observable<Product> {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, value as any);
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    return this.http.post<Product>(this.baseUrl, formData);
  }

  update(id: number, payload: ProductPayload, imageFile?: File): Observable<Product> {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, value as any);
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    return this.http.put<Product>(`${this.baseUrl}/${id}`, formData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}