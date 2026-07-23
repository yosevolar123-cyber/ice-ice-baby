import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { HttpService } from './http.service';
import { Producto } from '../models';
import { PRODUCTOS_INVENTARIO } from '../data/inventory-data.const';

export type OrdenProducto = 'precio-asc' | 'precio-desc' | 'nombre-asc' | 'nombre-desc' | 'nuevos';

export interface ProductoFiltros {
  categoria?: string;
  q?: string;
  orden?: OrdenProducto;
}

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private http = inject(HttpService);
  private localProductos = [...PRODUCTOS_INVENTARIO];

  getAll(filtros: ProductoFiltros = {}): Observable<Producto[]> {
    return this.http
      .get<Producto[]>('/productos', {
        categoria: filtros.categoria,
        q: filtros.q,
        orden: filtros.orden,
      })
      .pipe(
        map((res) => (res && res.length ? res : this.filtrarLocal(filtros))),
        catchError(() => of(this.filtrarLocal(filtros))),
      );
  }

  getById(id: number): Observable<Producto> {
    return this.http.get<Producto>(`/productos/${id}`).pipe(
      catchError(() => {
        const p = this.localProductos.find((item) => item.id === id);
        if (p) return of(p);
        throw new Error('Producto no encontrado');
      }),
    );
  }

  create(payload: Partial<Producto> & { fichaTecnica?: Record<string, unknown> }): Observable<Producto> {
    const newId = Math.max(0, ...this.localProductos.map((p) => p.id)) + 1;
    const newProd: Producto = {
      id: newId,
      nombre: payload.nombre || 'Nuevo Producto',
      precio: payload.precio || 0,
      stock: payload.stock || 1,
      descripcion: payload.descripcion || '',
      imagenUrl: payload.imagenUrl || '',
      categoria: payload.categoria || { id: 1, nombre: 'Procesador / CPU', slug: 'procesador_cpu' },
      proveedor: payload.proveedor,
      fichaTecnica: payload.fichaTecnica as any,
      nuevo: true,
    };
    this.localProductos.unshift(newProd);
    return this.http.post<Producto>('/productos', payload).pipe(
      catchError(() => of(newProd)),
    );
  }

  update(id: number, payload: Partial<Producto>): Observable<Producto> {
    const idx = this.localProductos.findIndex((p) => p.id === id);
    if (idx >= 0) {
      this.localProductos[idx] = { ...this.localProductos[idx], ...payload };
    }
    return this.http.put<Producto>(`/productos/${id}`, payload).pipe(
      catchError(() => of(this.localProductos[idx])),
    );
  }

  delete(id: number): Observable<void> {
    this.localProductos = this.localProductos.filter((p) => p.id !== id);
    return this.http.delete<void>(`/productos/${id}`).pipe(
      catchError(() => of(undefined)),
    );
  }

  private filtrarLocal(filtros: ProductoFiltros): Producto[] {
    let list = [...this.localProductos];
    if (filtros.categoria) {
      const cat = filtros.categoria;
      list = list.filter((p) => {
        const slug = p.categoria?.slug || '';
        if (cat === 'perifericos' || cat === 'periferico') {
          return slug === 'perifericos' || slug === 'monitor' || slug === 'teclado' || slug === 'mouse' || slug === 'audio';
        }
        if (cat === 'tarjetas-graficas' || cat === 'tarjeta_grafica_gpu') {
          return slug === 'tarjeta_grafica_gpu';
        }
        if (cat === 'procesadores' || cat === 'procesador_cpu') {
          return slug === 'procesador_cpu';
        }
        if (cat === 'refrigeracion-fuentes-gabinetes') {
          return slug === 'refrigeracion' || slug === 'fuente_alimentacion_psu' || slug === 'gabinete_case';
        }
        if (cat === 'placas-madre-memorias') {
          return slug === 'placa_madre' || slug === 'memoria_ram';
        }
        return slug === cat;
      });
    }
    if (filtros.q) {
      const query = filtros.q.toLowerCase();
      list = list.filter(
        (p) =>
          p.nombre.toLowerCase().includes(query) ||
          (p.descripcion && p.descripcion.toLowerCase().includes(query)),
      );
    }
    if (filtros.orden) {
      switch (filtros.orden) {
        case 'precio-asc':
          list.sort((a, b) => a.precio - b.precio);
          break;
        case 'precio-desc':
          list.sort((a, b) => b.precio - a.precio);
          break;
        case 'nombre-asc':
          list.sort((a, b) => a.nombre.localeCompare(b.nombre));
          break;
        case 'nombre-desc':
          list.sort((a, b) => b.nombre.localeCompare(a.nombre));
          break;
        case 'nuevos':
          list.sort((a, b) => (b.nuevo ? 1 : 0) - (a.nuevo ? 1 : 0));
          break;
      }
    }
    return list;
  }
}

