/**
 * Modelos de datos de la aplicación I Want It, I Got It.
 * Define las interfaces utilizadas en toda la app.
 */

/**
 * Modelo de usuario autenticado.
 */
export interface Usuario {
  uid: string;
  nombre: string;
  correo: string;
  rol: 'admin' | 'comprador';
  fechaRegistro?: Date;
}

/**
 * Modelo de producto de maquillaje.
 */
export interface Producto {
  id?: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  marca: string;
  imageUrl: string;
  stock: number;
  activo: boolean;
  destacado?: boolean;
}

/**
 * Modelo de ítem en el carrito de compras.
 */
export interface CarritoItem {
  productoId: string;
  nombre: string;
  precio: number;
  cantidad: number;
  imageUrl: string;
  subtotal: number;
}

/**
 * Modelo del carrito completo.
 */
export interface Carrito {
  items: CarritoItem[];
  total: number;
  cantidadItems: number;
}

/**
 * Modelo de pedido realizado.
 */
export interface Pedido {
  id?: string;
  usuarioId: string;
  items: CarritoItem[];
  total: number;
  estado: 'pendiente' | 'procesando' | 'enviado' | 'entregado';
  fechaPedido: Date;
  direccionEntrega?: string;
}

/**
 * Categorías de productos de maquillaje.
 */
export const CATEGORIAS_MAQUILLAJE = [
  'Labios',
  'Ojos',
  'Rostro',
  'Bases',
  'Correctores',
  'Bronceadores',
  'Iluminadores',
  'Paletas',
  'Sets'
];
