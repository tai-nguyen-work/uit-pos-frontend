// Legacy module kept for compatibility; the customer page is now standalone
// and loaded via `loadComponent` in `app.routes.ts`, so it MUST NOT be declared here.
import { NgModule } from '@angular/core';

@NgModule({})
export class SaleModule {}
