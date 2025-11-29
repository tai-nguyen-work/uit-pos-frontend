import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer, CustomerManagementService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-management',
  standalone: true,
  templateUrl: './customer-management.component.html',
  imports: [CommonModule, FormsModule],
})
export class CustomerManagementComponent implements OnInit {
  readonly customers = signal<Customer[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly editingId = signal<number | null>(null);
  readonly showForm = signal<boolean>(false);

  form: Partial<Customer> = {
    customerName: '',
    phoneNumber: '',
    pointBalance: 0,
  };

  readonly isEditing = computed(() => this.showForm());
  
  constructor(private readonly customersApi: CustomerManagementService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

    loadCustomers(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.customersApi.getCustomers().subscribe({
      next: list => {
        this.customers.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Không tải được danh sách sản phẩm.');
        this.loading.set(false);
      },
    });
  }

  startCreate(): void {
    this.editingId.set(null);
    this.showForm.set(true);
    this.form = { customerName: '', phoneNumber: '', pointBalance: 0 };
  }

  startEdit(customer: Customer): void {
    this.editingId.set(customer.customerId);
    this.showForm.set(true);
    this.form = { ...customer };
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.showForm.set(false);
    this.form = { customerName: '', phoneNumber: '', pointBalance: 0 };
  }

  saveCustomer(): void {
    if (!this.form.customerName || !this.form.phoneNumber) return;
    this.loading.set(true);
    this.errorMessage.set(null);
    const id = this.editingId();
    if (id === null) {
      // Add new customer
      const newId = Math.max(...this.customers().map((c: Customer) => c.customerId), 0) + 1;
      this.customers.set([
        ...this.customers(),
        {
          customerId: newId,
          customerName: this.form.customerName!,
          phoneNumber: this.form.phoneNumber!,
          pointBalance: this.form.pointBalance ?? 0,
        }
      ]);
    } else {
      // Update customer
      this.customers.set(
        this.customers().map((c: Customer) =>
          c.customerId === id
            ? {
                customerId: id,
                customerName: this.form.customerName!,
                phoneNumber: this.form.phoneNumber!,
                pointBalance: this.form.pointBalance ?? 0,
              }
            : c
        )
      );
    }
    this.loading.set(false);
    this.cancelEdit();
  }
}
