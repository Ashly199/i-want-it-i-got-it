import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

/**
 * Página de inicio de sesión.
 * Permite al usuario autenticarse con correo y contraseña mediante Firebase Auth.
 * Muestra indicadores de carga y mensajes de error mediante componentes Ionic.
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {

  /** Formulario reactivo con validaciones de correo y contraseña */
  loginForm: FormGroup;

  /** Controla la visibilidad de la contraseña */
  mostrarPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    // Inicializa el formulario con validadores
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  /**
   * Procesa el inicio de sesión al enviar el formulario.
   * Muestra un loader durante la autenticación y maneja errores.
   */
  async login(): Promise<void> {
    if (this.loginForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Iniciando sesión...' });
    await loading.present();

    try {
      const { correo, password } = this.loginForm.value;
      await this.authService.login(correo, password);
      await loading.dismiss();
      this.router.navigate(['/home'], { replaceUrl: true });
    } catch (error: any) {
      await loading.dismiss();
      await this.mostrarError(this.traducirError(error.code));
    }
  }

  /**
   * Alterna la visibilidad del campo de contraseña.
   */
  togglePassword(): void {
    this.mostrarPassword = !this.mostrarPassword;
  }

  /**
   * Traduce los códigos de error de Firebase a mensajes en español.
   * @param codigo Código de error de Firebase
   */
  private traducirError(codigo: string): string {
    const errores: Record<string, string> = {
      'auth/user-not-found': 'No existe una cuenta con este correo.',
      'auth/wrong-password': 'Contraseña incorrecta.',
      'auth/invalid-email': 'El correo no tiene un formato válido.',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
      'auth/network-request-failed': 'Error de conexión. Verifica tu internet.'
    };
    return errores[codigo] || 'Ocurrió un error. Intenta nuevamente.';
  }

  /**
   * Muestra un toast con el mensaje de error.
   * @param mensaje Texto del error a mostrar
   */
  private async mostrarError(mensaje: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 3000,
      color: 'danger',
      position: 'bottom'
    });
    await toast.present();
  }
}
