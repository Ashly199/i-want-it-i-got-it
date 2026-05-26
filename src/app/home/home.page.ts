import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ProductosService } from '../services/productos.service';
import { CarritoService } from '../services/carrito.service';
import { Producto, CATEGORIAS_MAQUILLAJE } from '../models';
import { Observable } from 'rxjs';

/**
 * Página principal (Home).
 * Muestra el catálogo de productos con filtro por categoría.
 * Permite agregar productos al carrito directamente desde la lista.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {

  /** Lista de productos desde Firestore */
  productos$!: Observable<Producto[]>;

  /** Categorías disponibles para filtrar */
  categorias = ['Todos', ...CATEGORIAS_MAQUILLAJE];

  /** Categoría seleccionada actualmente */
  categoriaSeleccionada = 'Todos';

  /** Cantidad de ítems en el carrito (para el badge) */
  cantidadCarrito = 0;

  /** Nombre del usuario autenticado */
  nombreUsuario = '';

  constructor(
    private productosService: ProductosService,
    private carritoService: CarritoService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Carga todos los productos activos
    this.productos$ = this.productosService.obtenerProductos();

    // Suscribe al carrito para mostrar el badge actualizado
    this.carritoService.carrito$.subscribe(carrito => {
      this.cantidadCarrito = carrito.cantidadItems;
    });

    // Obtiene el nombre del usuario desde la sesión local
    this.authService.obtenerSesionLocal().then(usuario => {
      if (usuario) this.nombreUsuario = usuario.nombre.split(' ')[0];
    });
  }

  /**
   * Filtra los productos por categoría seleccionada.
   * @param categoria Categoría seleccionada
   */
  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    if (categoria === 'Todos') {
      this.productos$ = this.productosService.obtenerProductos();
    } else {
      this.productos$ = this.productosService.obtenerPorCategoria(categoria);
    }
  }

  /**
   * Agrega un producto al carrito y muestra confirmación.
   * @param producto Producto a agregar
   * @param event Evento del click (para evitar navegación al detalle)
   */
  async agregarAlCarrito(producto: Producto, event: Event): Promise<void> {
    event.stopPropagation();
    await this.carritoService.agregarAlCarrito(producto);
  }

  /**
   * Navega al detalle del producto seleccionado.
   * @param productoId ID del producto
   */
  verDetalle(productoId: string): void {
    this.router.navigate(['/products', productoId]);
  }

  /**
   * Navega al carrito de compras.
   */
  irAlCarrito(): void {
    this.router.navigate(['/cart']);
  }

  /**
   * Cierra la sesión del usuario.
   */
  async cerrarSesion(): Promise<void> {
    await this.authService.logout();
    this.router.navigate(['/auth/login'], { replaceUrl: true });
  }

  /**
   * Formatea el precio en pesos colombianos.
   * @param precio Precio numérico
   */
  formatearPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(precio);
  }
}
