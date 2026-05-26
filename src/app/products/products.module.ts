import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ProductDetailPage } from './product-detail/product-detail.page';

const routes: Routes = [
  { path: ':id', component: ProductDetailPage }
];

@NgModule({
  declarations: [ProductDetailPage],
  imports: [CommonModule, IonicModule, RouterModule.forChild(routes)]
})
export class ProductsModule { }
