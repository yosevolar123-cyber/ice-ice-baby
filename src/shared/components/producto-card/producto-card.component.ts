import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Producto } from '../../../core/models';
import { Badge } from '../badge/badge.component';
import { PrecioPipe } from '../../pipes/precio.pipe';

/**
 * Tarjeta de producto compacta. Muestra imagen (con fallback de crack-ice),
 * nombre + subtítulo (categoría), badges nuevo/oferta, precio y CTA ver detalle.
 */
@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [RouterLink, Badge, PrecioPipe],
  template: `
    <a
      class="app-producto-card"
      [routerLink]="['/producto', producto().id]"
      [attr.aria-label]="'Ver ' + producto().nombre"
    >
      <div class="app-producto-card-img">
        @if (producto().imagenUrl) {
          <img
            [src]="producto().imagenUrl"
            [alt]="producto().nombre"
            loading="lazy"
            decoding="async"
            class="app-producto-card-pic" />
        } @else {
          <div class="app-producto-card-placeholder">
            <span aria-hidden="true">❄</span>
          </div>
        }
        <div class="app-producto-card-badges">
          @if (producto().nuevo) { <app-badge variant="new">Nuevo</app-badge> }
          @if (producto().oferta) { <app-badge variant="offer">Oferta</app-badge> }
        </div>
      </div>

      <div class="app-producto-card-body">
        <h3 class="app-producto-card-title">{{ producto().nombre }}</h3>
        @if (producto().categoria?.nombre) {
          <p class="app-producto-card-sub">{{ producto().categoria.nombre }}</p>
        }
        @if (producto().descripcion) {
          <p class="app-producto-card-desc">{{ producto().descripcion }}</p>
        }
        <p class="app-producto-card-price">{{ producto().precio | precio }}</p>
      </div>
    </a>
  `,
})
export class ProductoCard {
  readonly producto = input.required<Producto>();
  /** Subtítulo opcional. Por defecto usa categorìa.nombre. */
  readonly subtitulo = input<string | null>(null);
}
