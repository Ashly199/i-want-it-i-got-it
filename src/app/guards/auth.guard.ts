import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';

/**
 * Guard de autenticación.
 * Protege las rutas que requieren que el usuario esté autenticado.
 * Si el usuario no ha iniciado sesión, lo redirige a /auth/login.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.currentUser$.pipe(
    take(1),
    map(user => {
      if (user) {
        // Usuario autenticado, permite acceso a la ruta
        return true;
      } else {
        // Usuario no autenticado, redirige al login
        router.navigate(['/auth/login']);
        return false;
      }
    })
  );
};
