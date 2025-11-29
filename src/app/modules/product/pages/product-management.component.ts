import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Product,
  ProductPayload,
  ProductService,
} from '../../../services/product.service';
import { ActiveCategory, CategoryService } from '../../../services/category.service';
import { ImageUrlPipe } from '../../../shared/pipes/image-url-pipe';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.scss'],
  providers: [ImageUrlPipe],
})
export class ProductManagementComponent implements OnInit {
  readonly loading = signal(false);
  readonly products = signal<Product[]>([]);
  readonly errorMessage = signal<string | null>(null);

  readonly editingId = signal<number | null>(null);
  readonly showForm = signal<boolean>(false);

  form: ProductPayload = {
    productName: '',
    unit: '',
    productDescription: '',
    productPrice: 0,
    stockQuantity: 0,
    imageUrl: '',
    categoryId: 0,
  };

  readonly isEditing = computed(() => this.showForm());

  categories: ActiveCategory[] = [];

  imageFile: File | null = null;

  constructor(private readonly productsApi: ProductService,
    private readonly categoryService: CategoryService,
    private readonly imageUrlPipe: ImageUrlPipe
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.fetchCategories();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.productsApi.getAll().subscribe({
      next: list => {
        this.products.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Không tải được danh sách sản phẩm.');
        this.loading.set(false);
      },
    });
  }

  fetchCategories() {
    this.categoryService.getAllActiveCategories().subscribe((data: ActiveCategory[]) => {
      this.categories = data;
    });
  }

  startCreate(): void {
    this.editingId.set(null);
    this.showForm.set(true);
    this.form.productName = '';
    this.form.unit = '';
    this.form.productDescription = '';
    this.form.productPrice = 0;
    this.form.stockQuantity = 0;
    this.form.categoryId = 0;
    this.imageFile = null;
  }

  startEdit(product: Product): void {
    this.editingId.set(product.productId);
    this.showForm.set(true);
    this.form.productName = product.productName || '';
    this.form.unit = product.unit || '';
    this.form.productDescription = product.productDescription || '';
    this.form.productPrice = product.productPrice ?? 0;
    this.form.stockQuantity = product.stockQuantity ?? 0;
    this.form.categoryId = product.categoryId ?? 0;
    this.form.imageUrl = product.imageUrl || '';
    this.imageFile = null;
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.showForm.set(false);
    this.form.productName = '';
    this.form.unit = '';
    this.form.productDescription = '';
    this.form.productPrice = 0;
    this.form.stockQuantity = 0;
    this.form.categoryId = 0;
    this.form.imageUrl = '';
    this.imageFile = null;
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.imageFile = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          this.form.imageUrl = result;
        }
      };
      reader.readAsDataURL(this.imageFile);
    }
  }

  save(): void {
    if (!this.form.productName || this.form.productPrice == null) {
      return;
    }
    const payload: ProductPayload = {
      productName: this.form.productName,
      unit: this.form.unit,
      productDescription: this.form.productDescription,
      productPrice: this.form.productPrice,
      stockQuantity: this.form.stockQuantity,
      imageUrl: this.form.imageUrl,
      categoryId: this.form.categoryId,
    };
    this.loading.set(true);
    this.errorMessage.set(null);

    const id = this.editingId();
    const imageFile = this.imageFile ?? undefined;
    const request$ =
      id === null
        ? this.productsApi.create(payload, imageFile)
        : this.productsApi.update(id, payload, imageFile);

    request$.subscribe({
      next: () => {
        this.loadProducts();
        this.cancelEdit();
      },
      error: () => {
        this.errorMessage.set('Không lưu được sản phẩm.');
        this.loading.set(false);
      },
    });
  }

  delete(product: Product): void {
    if (!confirm(`Xóa sản phẩm "${product.productName}"?`)) {
      return;
    }
    this.loading.set(true);
    this.errorMessage.set(null);
    this.productsApi.delete(product.productId).subscribe({
      next: () => this.loadProducts(),
      error: () => {
        this.errorMessage.set('Không xóa được sản phẩm.');
        this.loading.set(false);
      },
    });
  }

  get showImagePreview(): boolean {
    // Show preview if:
    // - There is a selected image file (add/edit)
    // - Or editing an existing product with imageUrl
    return !!this.form.imageUrl && (this.imageFile !== null || (this.editingId() !== null && !!this.form.imageUrl));
  }

  getImagePreviewUrl(): string {
    if (!this.form.imageUrl) {
      return '';
    }
    // If it's a base64 string (from file input), return it as is
    if (this.form.imageUrl.startsWith('data:')) {
      return this.form.imageUrl;
    }
    // If it's a relative path from API, use the pipe to construct full URL
    return this.imageUrlPipe.transform(this.form.imageUrl);
  }
}


