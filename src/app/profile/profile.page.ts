import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Usuario } from '../models';

/**
 * Página de perfil del usuario.
 * Muestra la información del usuario autenticado recuperada
 * desde el almacenamiento local (Capacitor Preferences).
 */
@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {

  /** Datos del usuario autenticado */
  usuario: Usuario | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    // Carga el usuario desde el almacenamiento local
    this.usuario = await this.authService.obtenerSesionLocal();
  }

  /**
   * Cierra la sesión y redirige al login.
   */
  async cerrarSesion(): Promise<void> {
    await this.authService.logout();
    this.router.navigate(['/auth/login'], { replaceUrl: true });
  }
}
