import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CartPage } from './cart.page';

@NgModule({
  declarations: [CartPage],
  imports: [CommonModule, IonicModule, RouterModule.forChild([{ path: '', component: CartPage }])]
})
export class CartModule { }
