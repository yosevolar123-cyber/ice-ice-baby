import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { Button } from '../../shared/components/button/button.component';
import { CrackedIceDivider } from '../../shared/components/cracked-ice/cracked-ice.component';
import { PrecioPipe } from '../../shared/pipes/precio.pipe';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink, Button, CrackedIceDivider, PrecioPipe],
  template: `
    <main class="ice-container py-10">
      <p class="ice-eyebrow">Carrito</p>
      <h1 class="ice-section-title mt-1">Tus <span class="text-ice-accent">items</span></h1>

      @if (cart.items().length === 0) {
        <div class="ice-catalogo-empty">
          <p class="text-3xl mb-2" aria-hidden="true">🛒</p>
          <h2 class="ice-section-title">El carrito está vacío</h2>
          <p class="text-ice-ink-muted">Explorá el catálogo para agregar productos.</p>
          <a routerLink="/catalogo" appButton class="mt-4">Ir al catálogo</a>
        </div>
      } @else {
        <div class="carrito-wrap">
          <ul class="carrito-list">
            @for (item of cart.items(); track item.producto.id) {
              <li class="carrito-item">
                <div class="carrito-item-img">
                  @if (item.producto.imagenUrl) {
                    <img
                      [src]="item.producto.imagenUrl"
                      [alt]="item.producto.nombre"
                      loading="lazy" />
                  } @else {
                    <div class="app-producto-card-placeholder"><span aria-hidden="true">❄</span></div>
                  }
                </div>

                <div class="carrito-item-info">
                  <a
                    [routerLink]="['/producto', item.producto.id]"
                    class="carrito-item-title">{{ item.producto.nombre }}</a>
                  <p class="carrito-item-cat text-ice-ink-muted">{{ item.producto.categoria?.nombre }}</p>
                  <p class="carrito-item-price">{{ item.producto.precio | precio }}</p>
                </div>

                <div class="carrito-item-qty">
                  <button
                    type="button"
                    class="carrito-qty-btn"
                    aria-label="Restar"
                    (click)="dec(item.producto.id)">−</button>
                  <span class="carrito-qty-val">{{ item.cantidad }}</span>
                  <button
                    type="button"
                    class="carrito-qty-btn"
                    aria-label="Sumar"
                    (click)="inc(item.producto.id)">+</button>
                </div>

                <p class="carrito-item-subtotal">{{ item.cantidad * item.producto.precio | precio }}</p>
                <button
                  type="button"
                  class="carrito-item-remove"
                  aria-label="Eliminar"
                  (click)="remove(item.producto.id)">✕</button>
              </li>
            }
          </ul>

          <aside class="carrito-summary">
            <h2 class="ice-section-title">Resumen</h2>
            <app-cracked-ice class="block -mx-4 my-3"></app-cracked-ice>
            <div class="carrito-summary-row">
              <span>Cantidad de items</span><span>{{ cart.count() }}</span>
            </div>
            <div class="carrito-summary-row carrito-summary-total">
              <span>Total</span><span>{{ cart.total() | precio }}</span>
            </div>

            <a routerLink="/checkout" appButton size="lg" [block]="true" class="mt-4">
              Iniciar checkout
            </a>
            <button
              type="button"
              appButton
              variant="ghost"
              [block]="true"
              class="mt-2"
              (click)="vaciar()">
              Vaciar carrito
            </button>
          </aside>
        </div>
      }
    </main>
  `,
})
export class Carrito {
  protected readonly cart = inject(CartService);
  private toast = inject(ToastService);

  protected inc(id: number) {
    const item = this.cart.items().find((i) => i.producto.id === id);
    if (item) this.cart.setCantidad(id, item.cantidad + 1);
  }
  protected dec(id: number) {
    const item = this.cart.items().find((i) => i.producto.id === id);
    if (item) this.cart.setCantidad(id, item.cantidad - 1);
  }
  protected remove(id: number) {
    this.cart.remove(id);
    this.toast.info('Producto eliminado del carrito.');
  }
  protected vaciar() {
    this.cart.clear();
    this.toast.info('Carrito vaciado.');
  }
}
