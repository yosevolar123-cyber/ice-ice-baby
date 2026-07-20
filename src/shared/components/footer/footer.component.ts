import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { CrackedIceDivider } from '../cracked-ice/cracked-ice.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CrackedIceDivider],
  template: `
    <footer class="ice-footer">
      <app-cracked-ice></app-cracked-ice>
      <div class="ice-container ice-footer-inner">
        <div class="ice-footer-brand">
          <img src="logo.png" alt="Ice Ice Baby Computer" class="ice-logo-img" width="28" height="28" />
          <div>
            <p class="ice-footer-title">Ice Ice Baby <strong>Computer</strong></p>
            <p class="ice-footer-sub">Componentes y periféricos de PC.</p>
          </div>
        </div>

        <nav class="ice-footer-cols">
          <div>
            <p class="ice-footer-h">Tienda</p>
            <a routerLink="/catalogo">Catálogo</a>
            <a routerLink="/catalogo" [queryParams]="{ categoria: 'tarjetas-graficas' }">Tarjetas Gráficas</a>
            <a routerLink="/catalogo" [queryParams]="{ categoria: 'procesadores' }">Procesadores</a>
          </div>
          <div>
            <p class="ice-footer-h">Soporte</p>
            <a routerLink="/">Envíos</a>
            <a routerLink="/">Garantía</a>
            <a routerLink="/">Contacto</a>
          </div>
          <div>
            <p class="ice-footer-h">Cuenta</p>
            @if (auth.isLoggedIn()) {
              <a routerLink="/ventas">Mis ventas</a>
              <a routerLink="/clientes">Mis clientes</a>
            } @else {
              <a routerLink="/login">Iniciar sesión</a>
            }
          </div>
        </nav>
      </div>

      <div class="ice-footer-bottom">
        <div class="ice-container">
          <p>&copy; {{ year }} Ice Ice Baby Computer.</p>
          <p class="ice-footer-sub">Hecho con hielo, código y cariño.</p>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly auth = inject(AuthService);
  readonly year = new Date().getFullYear();
}
