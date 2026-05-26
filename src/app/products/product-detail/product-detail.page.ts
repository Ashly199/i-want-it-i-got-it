import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ProductosService } from '../../services/productos.service';
import { CarritoService } from '../../services/carrito.service';
import { Producto } from '../../models';

/**
 * Página de detalle de producto.
 * Muestra toda la información del producto seleccionado y permite
 * al usuario seleccionar la cantidad y agregar al carrito.
 */
@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss']
})
export class ProductDetailPage implements OnInit {

  /** Producto cargado desde Firestore */
  producto: Producto | null = null;

  /** Cantidad seleccionada por el usuario */
  cantidad = 1;

  constructor(
    private route: ActivatedRoute,
    private productosService: ProductosService,
    private carritoService: CarritoService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    // Obtiene el ID del producto desde los parámetros de la ruta
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productosService.obtenerProductoPorId(id).subscribe(producto => {
        this.producto = producto;
      });
    }
  }

  /** Incrementa la cantidad seleccionada (máximo: stock disponible) */
  incrementar(): void {
    if (this.producto && this.cantidad < this.producto.stock) {
      this.cantidad++;
    }
  }

  /** Decrementa la cantidad seleccionada (mínimo: 1) */
  decrementar(): void {
    if (this.cantidad > 1) this.cantidad--;
  }

  /**
   * Agrega el producto al carrito con la cantidad seleccionada.
   * Muestra un toast de confirmación.
   */
  async agregarAlCarrito(): Promise<void> {
    if (!this.producto) return;
    await this.carritoService.agregarAlCarrito(this.producto, this.cantidad);
    const toast = await this.toastCtrl.create({
      message: `✅ ${this.producto.nombre} agregado al carrito`,
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  /**
   * Formatea el precio en pesos colombianos.
   */
  formatearPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(precio);
  }
}
