import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

/**
 * Página de registro de nuevos usuarios.
 * Crea una cuenta en Firebase Auth y guarda el perfil en Firestore.
 * Valida que las contraseñas coincidan antes de enviar.
 */
@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {

  /** Formulario reactivo con validaciones para el registro */
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmarPassword: ['', Validators.required]
    }, { validators: this.passwordsCoinciden });
  }

  /**
   * Procesa el registro del nuevo usuario.
   * Crea la cuenta en Firebase y redirige al home al completar.
   */
  async registrar(): Promise<void> {
    if (this.registerForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Creando cuenta...' });
    await loading.present();

    try {
      const { nombre, correo, password } = this.registerForm.value;
      await this.authService.registrar(nombre, correo, password);
      await loading.dismiss();
      await this.mostrarExito('¡Cuenta creada exitosamente!');
      this.router.navigate(['/home'], { replaceUrl: true });
    } catch (error: any) {
      await loading.dismiss();
      await this.mostrarError(error.message || 'Error al crear la cuenta.');
    }
  }

  /**
   * Validador personalizado: verifica que password y confirmarPassword coincidan.
   * @param group FormGroup con los campos a comparar
   */
  private passwordsCoinciden(group: FormGroup): { [key: string]: boolean } | null {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmarPassword')?.value;
    return pass === confirm ? null : { noCoinciden: true };
  }

  private async mostrarExito(mensaje: string): Promise<void> {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success', position: 'bottom' });
    await toast.present();
  }

  private async mostrarError(mensaje: string): Promise<void> {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 3000, color: 'danger', position: 'bottom' });
    await toast.present();
  }
}
