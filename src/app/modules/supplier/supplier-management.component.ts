import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Supplier, SupplierPayload, SupplierService } from '../../services/supplier.service';

interface SupplierForm {
  supplierName: string;
  supplierAddress: string;
  supplierPhone: string;
  supplierEmail: string;
  contactPerson: string;
}

@Component({
  selector: 'app-supplier-management',
  standalone: true,
  templateUrl: './supplier-management.component.html',
  styleUrls: ['./supplier-management.component.scss'],
  imports: [CommonModule, FormsModule],
})
export class SupplierManagementComponent implements OnInit {
  readonly loading = signal(false);
  readonly suppliers = signal<Supplier[]>([]);
  readonly errorMessage = signal<string | null>(null);
  readonly editingId = signal<number | null>(null);
  readonly showForm = signal<boolean>(false);

  readonly isEditing = computed(() => this.showForm());

  form: SupplierForm = {
    supplierName: '',
    supplierAddress: '',
    supplierPhone: '',
    supplierEmail: '',
    contactPerson: '',
  };

  constructor(private readonly suppliersApi: SupplierService) {}

    ngOnInit(): void {
        this.loadSuppliers();
    }

    loadSuppliers(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.suppliersApi.getAll().subscribe({
      next: list => {
        this.suppliers.set(list);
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
    this.form.supplierName = '';
    this.form.supplierAddress = '';
    this.form.supplierEmail = '';
    this.form.supplierPhone = '';
    this.form.contactPerson = '';
  }

    startEdit(supplier: Supplier): void {
      this.editingId.set(supplier.supplierId);
      this.showForm.set(true);
      this.form.supplierName = supplier.supplierName || '';
      this.form.supplierAddress = supplier.supplierAddress || '';
      this.form.supplierEmail = supplier.supplierEmail || '';
      this.form.supplierPhone = supplier.supplierPhone ?? '';
      this.form.contactPerson = supplier.contactPerson ?? '';
    }
    
    cancelEdit() {
    this.editingId.set(null);
    this.showForm.set(false);
    this.form.supplierName = '';
    this.form.supplierAddress = '';
    this.form.supplierEmail = '';
    this.form.supplierPhone = '';
    this.form.contactPerson = '';
    }

  saveSupplier() {
        if (!this.form.supplierName || this.form.supplierPhone == null) {
          return;
        }
        const payload: SupplierPayload = {
            supplierName: this.form.supplierName,
            supplierAddress: this.form.supplierAddress,
            supplierPhone: this.form.supplierPhone,
            supplierEmail: this.form.supplierEmail,
            contactPerson: this.form.contactPerson,
        };
        this.loading.set(true);
        this.errorMessage.set(null);
    
        const id = this.editingId();
        const request$ =
          id === null
            ? this.suppliersApi.create(payload)
            : this.suppliersApi.update(id, payload);
    
        request$.subscribe({
          next: () => {
            this.loadSuppliers();
            this.cancelEdit();
          },
          error: () => {
            this.errorMessage.set('Không lưu được sản phẩm.');
            this.loading.set(false);
          },
        });
  }

    delete(supplier: Supplier): void {
      if (!confirm(`Xóa nhà cung cấp "${supplier.supplierName}"?`)) {
        return;
      }
      this.loading.set(true);
      this.errorMessage.set(null);
      this.suppliersApi.delete(supplier.supplierId).subscribe({
        next: () => this.loadSuppliers(),
        error: () => {
          this.errorMessage.set('Không xóa được nhà cung cấp.');
          this.loading.set(false);
        },
      });
    }
}
