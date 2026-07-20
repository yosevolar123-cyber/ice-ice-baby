import { computed, Injectable, signal } from '@angular/core';

import { CarritoItem, Producto } from '../models';

const STORAGE_KEY = 'iibc.cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CarritoItem[]>(this.restore());
  readonly items = this._items.asReadonly();

  readonly count = computed(() =>
    this._items().reduce((acc, it) => acc + it.cantidad, 0),
  );
  readonly total = computed(() =>
    this._items().reduce((acc, it) => acc + it.cantidad * it.producto.precio, 0),
  );

  add(producto: Producto, cantidad = 1): void {
    this._items.update((list) => {
      const idx = list.findIndex((i) => i.producto.id === producto.id);
      if (idx >= 0) {
        const next = [...list];
        next[idx] = { ...next[idx], cantidad: next[idx].cantidad + cantidad };
        return next;
      }
      return [...list, { producto, cantidad }];
    });
    this.persist();
  }

  setCantidad(productoId: number, cantidad: number): void {
    if (cantidad <= 0) return this.remove(productoId);
    this._items.update((list) =>
      list.map((i) =>
        i.producto.id === productoId ? { ...i, cantidad } : i,
      ),
    );
    this.persist();
  }

  remove(productoId: number): void {
    this._items.update((list) =>
      list.filter((i) => i.producto.id !== productoId),
    );
    this.persist();
  }

  clear(): void {
    this._items.set([]);
    this.persist();
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
    } catch {
      /* ignore */
    }
  }

  private restore(): CarritoItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CarritoItem[]) : [];
    } catch {
      return [];
    }
  }
}
