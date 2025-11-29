import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'customer' },
  {
    path: 'customer',
    loadComponent: () =>
      import('./modules/sale/pages/sale-page.component').then(
        m => m.SalePageComponent,
      ),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./modules/product/pages/product-management.component').then(
        m => m.ProductManagementComponent,
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./modules/dashboard/dashboard.component').then(
        m => m.DashboardComponent,
      ),
  },
  {
    path: 'suppliers',
    loadComponent: () =>
      import('./modules/supplier/supplier-management.component').then(
        m => m.SupplierManagementComponent,
      ),
  },
  {
    path: 'customers',
    loadComponent: () =>
      import('./modules/customer/customer-management.component').then(
        m => m.CustomerManagementComponent,
      ),
  },
  { path: '**', redirectTo: 'customer' },
];


