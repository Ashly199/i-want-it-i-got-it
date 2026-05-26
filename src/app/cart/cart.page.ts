import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { CarritoService } from '../services/carrito.service';
import { Carrito } from '../models';

/**
 * Página del carrito de compras.
 * Muestra los productos seleccionados, permite modificar cantidades
 * y procesar el pedido. El estado del carrito se persiste localmente
 * mediante Capacitor Preferences.
 */
@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss']
})
export class CartPage implements OnInit {

  /** Estado actual del carrito */
  carrito!: Carrito;

  constructor(
    private carritoService: CarritoService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    // Suscribe al observable del carrito para reflejar cambios en tiempo real
    this.carritoService.carrito$.subscribe(carrito => {
      this.carrito = carrito;
    });
  }

  /**
   * Incrementa la cantidad de un ítem en el carrito.
   * @param productoId ID del producto
   * @param cantidadActual Cantidad actual del producto
   */
  async incrementar(productoId: string, cantidadActual: number): Promise<void> {
    await this.carritoService.actualizarCantidad(productoId, cantidadActual + 1);
  }

  /**
   * Decrementa la cantidad de un ítem en el carrito.
   * Si llega a 0, elimina el producto del carrito.
   * @param productoId ID del producto
   * @param cantidadActual Cantidad actual del producto
   */
  async decrementar(productoId: string, cantidadActual: number): Promise<void> {
    await this.carritoService.actualizarCantidad(productoId, cantidadActual - 1);
  }

  /**
   * Solicita confirmación antes de eliminar un ítem del carrito.
   * @param productoId ID del producto a eliminar
   */
  async confirmarEliminacion(productoId: string): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar producto',
      message: '¿Deseas eliminar este producto del carrito?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.carritoService.eliminarDelCarrito(productoId)
        }
      ]
    });
    await alert.present();
  }

  /**
   * Procesa el pedido: muestra confirmación y limpia el carrito.
   * En un escenario real, aquí se integraría la pasarela de pagos.
   */
  async procesarPedido(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: '¡Confirmar pedido!',
      message: `Total: ${this.formatearPrecio(this.carrito.total)}\n¿Deseas confirmar tu pedido?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Confirmar',
          handler: async () => {
            await this.carritoService.limpiarCarrito();
            const toast = await this.toastCtrl.create({
              message: '✅ ¡Pedido realizado exitosamente!',
              duration: 3000,
              color: 'success',
              position: 'bottom'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
  }

  /**
   * Formatea el precio en pesos colombianos.
   * @param precio Precio a formatear
   */
  formatearPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(precio);
  }
}
