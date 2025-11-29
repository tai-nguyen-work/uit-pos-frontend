import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ActiveCategory {
  categoryId: number;
  categoryName: string;
  categoryDescription: string;
}

export type CategoryPayload = Omit<ActiveCategory, 'categoryId'>;

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly baseUrl = '/api/v1/admin/categories';

  constructor(private readonly http: HttpClient) {}

  getAllActiveCategories(): Observable<ActiveCategory[]> {
    return this.http.get<ActiveCategory[]>(`${this.baseUrl}/active`);
  }

  create(payload: CategoryPayload): Observable<ActiveCategory> {
    return this.http.post<ActiveCategory>(this.baseUrl, payload);
  }

  update(id: number, payload: CategoryPayload): Observable<ActiveCategory> {
    return this.http.put<ActiveCategory>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}