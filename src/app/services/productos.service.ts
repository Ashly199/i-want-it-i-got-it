import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData, doc,
  docData, addDoc, updateDoc, deleteDoc, query, where, orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Producto } from '../models';

/**
 * Servicio de productos.
 * Gestiona las operaciones CRUD de productos de maquillaje
 * en Firebase Firestore. Actúa como la capa de servicios API
 * de la aplicación.
 */
@Injectable({ providedIn: 'root' })
export class ProductosService {

  private firestore = inject(Firestore);
  private coleccion = collection(this.firestore, 'productos');

  /**
   * Obtiene todos los productos activos desde Firestore.
   * Retorna un Observable que se actualiza en tiempo real.
   */
  obtenerProductos(): Observable<Producto[]> {
    const q = query(this.coleccion, where('activo', '==', true));
    return collectionData(q, { idField: 'id' }) as Observable<Producto[]>;
  }

  /**
   * Obtiene productos filtrados por categoría.
   * @param categoria Nombre de la categoría a filtrar
   */
  obtenerPorCategoria(categoria: string): Observable<Producto[]> {
    const q = query(
      this.coleccion,
      where('activo', '==', true),
      where('categoria', '==', categoria)
    );
    return collectionData(q, { idField: 'id' }) as Observable<Producto[]>;
  }

  /**
   * Obtiene los productos destacados para el banner principal.
   */
  obtenerDestacados(): Observable<Producto[]> {
    const q = query(
      this.coleccion,
      where('activo', '==', true),
      where('destacado', '==', true)
    );
    return collectionData(q, { idField: 'id' }) as Observable<Producto[]>;
  }

  /**
   * Obtiene un producto específico por su ID.
   * @param id Identificador del producto en Firestore
   */
  obtenerProductoPorId(id: string): Observable<Producto> {
    const docRef = doc(this.firestore, 'productos', id);
    return docData(docRef, { idField: 'id' }) as Observable<Producto>;
  }

  /**
   * Crea un nuevo producto en Firestore.
   * Solo accesible para administradores.
   * @param producto Datos del nuevo producto
   */
  async crearProducto(producto: Omit<Producto, 'id'>): Promise<void> {
    await addDoc(this.coleccion, producto);
  }

  /**
   * Actualiza los datos de un producto existente.
   * @param id ID del producto
   * @param datos Campos a actualizar (parcial)
   */
  async actualizarProducto(id: string, datos: Partial<Producto>): Promise<void> {
    const docRef = doc(this.firestore, 'productos', id);
   await updateDoc(docRef, datos as any);
  }

  /**
   * Elimina un producto (lo desactiva) por su ID.
   * @param id ID del producto
   */
  async eliminarProducto(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'productos', id);
    await updateDoc(docRef, { activo: false });
  }

  /**
   * Carga productos de muestra en Firestore para demo.
   * Solo debe ejecutarse una vez en la configuración inicial.
   */
  async cargarProductosDemostracion(): Promise<void> {
    const productos: Omit<Producto, 'id'>[] = [
      {
        nombre: 'Labial Matte Luxury',
        descripcion: 'Labial de larga duración con acabado mate. Hidrata y colorea en un solo paso.',
        precio: 45000,
        categoria: 'Labios',
        marca: 'Fenty Beauty',
        imageUrl: 'https://via.placeholder.com/300x300?text=Labial+Matte',
        stock: 50,
        activo: true,
        destacado: true
      },
      {
        nombre: 'Base Fluida HD',
        descripcion: 'Base de maquillaje fluida con cobertura total. Efecto segunda piel, dura 24 horas.',
        precio: 89000,
        categoria: 'Bases',
        marca: 'MAC Cosmetics',
        imageUrl: 'https://via.placeholder.com/300x300?text=Base+HD',
        stock: 30,
        activo: true,
        destacado: true
      },
      {
        nombre: 'Paleta de Sombras Nude',
        descripcion: '12 tonos neutros y ahumados para todo tipo de look. Pigmentación intensa.',
        precio: 120000,
        categoria: 'Ojos',
        marca: 'Urban Decay',
        imageUrl: 'https://via.placeholder.com/300x300?text=Paleta+Nude',
        stock: 20,
        activo: true,
        destacado: true
      },
      {
        nombre: 'Iluminador Glowy',
        descripcion: 'Iluminador en polvo con partículas de luz. Da un acabado luminoso y natural.',
        precio: 65000,
        categoria: 'Iluminadores',
        marca: 'Charlotte Tilbury',
        imageUrl: 'https://via.placeholder.com/300x300?text=Iluminador',
        stock: 40,
        activo: true,
        destacado: false
      },
      {
        nombre: 'Máscara de Pestañas Volumen',
        descripcion: 'Máscara volumizadora y alargadora. Fórmula resistente al agua.',
        precio: 55000,
        categoria: 'Ojos',
        marca: 'L\'Oréal',
        imageUrl: 'https://via.placeholder.com/300x300?text=Mascara',
        stock: 60,
        activo: true,
        destacado: false
      },
      {
        nombre: 'Corrector Cobertura Total',
        descripcion: 'Corrector líquido de alta cobertura. Neutraliza ojeras y manchas.',
        precio: 48000,
        categoria: 'Correctores',
        marca: 'NARS',
        imageUrl: 'https://via.placeholder.com/300x300?text=Corrector',
        stock: 35,
        activo: true,
        destacado: false
      },
      {
        nombre: 'Bronceador Sun Kiss',
        descripcion: 'Bronceador en polvo para un bronceado natural. Tonos cálidos y dorados.',
        precio: 72000,
        categoria: 'Bronceadores',
        marca: 'Too Faced',
        imageUrl: 'https://via.placeholder.com/300x300?text=Bronceador',
        stock: 25,
        activo: true,
        destacado: false
      },
      {
        nombre: 'Set Brochas Profesional',
        descripcion: 'Set de 12 brochas profesionales para rostro y ojos. Cerdas sintéticas suaves.',
        precio: 95000,
        categoria: 'Sets',
        marca: 'Real Techniques',
        imageUrl: 'https://via.placeholder.com/300x300?text=Brochas',
        stock: 15,
        activo: true,
        destacado: true
      }
    ];

    for (const producto of productos) {
      await addDoc(this.coleccion, producto);
    }
  }
}
