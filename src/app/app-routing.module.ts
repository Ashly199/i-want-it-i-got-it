import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

/**
 * Configuración de rutas principales de la aplicación.
 * Las rutas protegidas requieren que el usuario esté autenticado (authGuard).
 */
const routes: Routes = [
  {
    // Ruta raíz: redirige al home
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    // Módulo de autenticación (login y registro)
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    // Pantalla principal con catálogo de productos (protegida)
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomeModule),
    canActivate: [authGuard]
  },
  {
    // Catálogo y detalle de productos (protegida)
    path: 'products',
    loadChildren: () => import('./products/products.module').then(m => m.ProductsModule),
    canActivate: [authGuard]
  },
  {
    // Carrito de compras (protegida)
    path: 'cart',
    loadChildren: () => import('./cart/cart.module').then(m => m.CartModule),
    canActivate: [authGuard]
  },
  {
    // Perfil de usuario (protegida)
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule),
    canActivate: [authGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
