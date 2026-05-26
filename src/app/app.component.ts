import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

/**
 * Componente raíz de la aplicación.
 * Verifica la sesión activa al iniciar y redirige según corresponda.
 */
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    // Verifica si hay una sesión guardada localmente
    const sesionLocal = await this.authService.obtenerSesionLocal();
    if (!sesionLocal) {
      this.router.navigate(['/auth/login']);
    }
  }
}
