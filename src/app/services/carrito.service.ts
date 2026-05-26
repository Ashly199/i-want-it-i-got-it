import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Preferences } from '@capacitor/preferences';
import { CarritoItem, Carrito, Producto } from '../models';

/**
 * Servicio del carrito de compras.
 * Gestiona los productos seleccionados por el usuario.
 * Persiste el carrito en el almacenamiento local del dispositivo
 * usando Capacitor Preferences para que sobreviva al cierre de la app.
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {

  /** Clave usada para almacenar el carrito en Preferences */
  private readonly STORAGE_KEY = 'carrito_iwantitgotit';

  /** Subject que emite el estado actual del carrito */
  private carritoSubject = new BehaviorSubject<Carrito>({ items: [], total: 0, cantidadItems: 0 });

  /** Observable público del carrito para suscripción en componentes */
  carrito$ = this.carritoSubject.asObservable();

  constructor() {
    // Carga el carrito guardado al inicializar el servicio
    this.cargarCarritoLocal();
  }

  /**
   * Agrega un producto al carrito.
   * Si el producto ya existe, incrementa la cantidad.
   * @param producto Producto a agregar
   * @param cantidad Cantidad a agregar (por defecto 1)
   */
  async agregarAlCarrito(producto: Producto, cantidad: number = 1): Promise<void> {
    const carrito = this.carritoSubject.value;
    const itemExistente = carrito.items.find(i => i.productoId === producto.id);

    if (itemExistente) {
      // Si ya existe, incrementa la cantidad
      itemExistente.cantidad += cantidad;
      itemExistente.subtotal = itemExistente.precio * itemExistente.cantidad;
    } else {
      // Si no existe, agrega el nuevo ítem
      const nuevoItem: CarritoItem = {
        productoId: producto.id!,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad,
        imageUrl: producto.imageUrl,
        subtotal: producto.precio * cantidad
      };
      carrito.items.push(nuevoItem);
    }

    this.recalcularTotales(carrito);
    await this.guardarCarritoLocal(carrito);
  }

  /**
   * Elimina un producto del carrito por su ID.
   * @param productoId ID del producto a eliminar
   */
  async eliminarDelCarrito(productoId: string): Promise<void> {
    const carrito = this.carritoSubject.value;
    carrito.items = carrito.items.filter(i => i.productoId !== productoId);
    this.recalcularTotales(carrito);
    await this.guardarCarritoLocal(carrito);
  }

  /**
   * Actualiza la cantidad de un producto en el carrito.
   * Si la cantidad llega a 0, elimina el producto.
   * @param productoId ID del producto
   * @param cantidad Nueva cantidad
   */
  async actualizarCantidad(productoId: string, cantidad: number): Promise<void> {
    const carrito = this.carritoSubject.value;
    const item = carrito.items.find(i => i.productoId === productoId);

    if (item) {
      if (cantidad <= 0) {
        await this.eliminarDelCarrito(productoId);
        return;
      }
      item.cantidad = cantidad;
      item.subtotal = item.precio * cantidad;
    }

    this.recalcularTotales(carrito);
    await this.guardarCarritoLocal(carrito);
  }

  /**
   * Vacía completamente el carrito.
   * Se llama después de completar un pedido.
   */
  async limpiarCarrito(): Promise<void> {
    const carritoVacio: Carrito = { items: [], total: 0, cantidadItems: 0 };
    this.carritoSubject.next(carritoVacio);
    await Preferences.remove({ key: this.STORAGE_KEY });
  }

  /**
   * Recalcula el total y la cantidad de ítems del carrito.
   * Actualiza el BehaviorSubject con el nuevo estado.
   * @param carrito Estado actual del carrito
   */
  private recalcularTotales(carrito: Carrito): void {
    carrito.total = carrito.items.reduce((acc, item) => acc + item.subtotal, 0);
    carrito.cantidadItems = carrito.items.reduce((acc, item) => acc + item.cantidad, 0);
    this.carritoSubject.next({ ...carrito });
  }

  /**
   * Guarda el estado actual del carrito en Capacitor Preferences.
   * @param carrito Estado del carrito a guardar
   */
  private async guardarCarritoLocal(carrito: Carrito): Promise<void> {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(carrito)
    });
  }

  /**
   * Carga el carrito desde Capacitor Preferences al iniciar la app.
   * Si no hay datos guardados, inicializa un carrito vacío.
   */
  private async cargarCarritoLocal(): Promise<void> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (value) {
      this.carritoSubject.next(JSON.parse(value));
    }
  }
}
