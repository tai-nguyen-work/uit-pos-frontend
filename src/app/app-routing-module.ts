import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sale' },
  {
    path: 'sale',
    loadChildren: () => import('./modules/sale/sale-module').then(m => m.SaleModule)
  },
  { path: '**', redirectTo: 'sale' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
