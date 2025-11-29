import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface Customer {
  customerId: number;
  customerName: string;
  phoneNumber: string;
  pointBalance: number;
}

export type CustomerPayload = Omit<Customer, 'customerId'>;

@Injectable({ providedIn: 'root' })
export class CustomerManagementService {
  private readonly baseUrl = '/api/v1/admin/customers';

  constructor(private readonly http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}`);
  }

  create(payload: CustomerPayload): Observable<Customer> {
    return this.http.post<Customer>(this.baseUrl, payload);
  }

  update(id: number, payload: CustomerPayload): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/${id}`, payload);
  }
}