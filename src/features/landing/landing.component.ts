import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { CrackedIceDivider } from '../../shared/components/cracked-ice/cracked-ice.component';
import { IceCubeDeco } from '../../shared/components/ice-cube/ice-cube.component';
import { HERO_CATEGORIAS, HeroCategoria } from './landing-categorias';

interface Bloque extends HeroCategoria {
  safeUrl: SafeResourceUrl;
}

/**
 * Landing con hero y carrusel de categorías interactivo unificado.
 * Las 5 tarjetas se muestran apiladas/superpuestas en el centro del hero y se
 * despliegan gradualmente en abanico curvo a medida que el usuario scrollea
 * (animación scroll-linked tipo Ponder.ai) O por proximidad del cursor del mouse.
 *
 * Una vez desplegadas, rotan de forma automática e interactiva sobre un eje
 * elíptico en 3D. Admite pre-JS fallback y desactivación total por accesibilidad.
 */
@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CrackedIceDivider, IceCubeDeco],
  template: `
    <main class="landing-wrapper">
      <!-- HERO -->
      <section class="hero" #hero aria-label="Categorías en destaque">
        <div class="hero-fondo" aria-hidden="true">
          <app-cracked-ice></app-cracked-ice>
          
          <!-- Capas concretas de niebla flotante horizontal -->
          <div class="glacier-fog-layer"></div>
          <div class="glacier-fog-layer glacier-fog-layer-reverse"></div>
          
          <!-- Efectos de profundidad del sistema de fondo -->
          <div class="hero-aurora-glow"></div>
        </div>

        <div class="hero-eyebrow-row">
          <p class="ice-eyebrow">Catálogo</p>

          <div class="hero-title-row">
            <app-ice-cube></app-ice-cube>
            <div class="hero-title-text">
              <h1 class="ice-hero-title">
                Ice Ice Baby <span class="hero-accent-word">Computer</span>
              </h1>
              <p class="hero-sub">
                Componentes y periféricos para armar tu setup. Acerca tu cursor
                o arrastra para desplegar las categorías.
              </p>
            </div>
            <app-ice-cube></app-ice-cube>
          </div>
        </div>

        <!-- Mazo / Baraja Plegada de Hielo Unificada -->
        <div
          class="hero-stage"
          #stage
          [class.is-aligned]="aligned()"
          [class.reduced-motion]="reducedMotion()"
          (mousedown)="onDragStart($event)"
          (mousemove)="onDragMove($event)"
          (mouseup)="onDragEnd()"
          (mouseleave)="onDragEnd()"
          (touchstart)="onDragStart($event)"
          (touchmove)="onDragMove($event)"
          (touchend)="onDragEnd()"
        >
          @for (b of bloques(); track b.id; let idx = $index) {
            <button
              type="button"
              class="hero-block"
              [attr.data-id]="b.id"
              (click)="onBlock($event, b)"
              (mouseenter)="onCardMouseEnter(idx)"
              (mouseleave)="onCardMouseLeave()"
              [attr.aria-label]="'Ver ' + b.nombre"
            >
              <iframe
                [src]="b.safeUrl"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                class="hero-block-video"></iframe>
              <div class="hero-block-overlay"></div>
              <span class="hero-block-title">{{ b.nombre }}</span>
            </button>
          }
        </div>

        <!-- Línea divisoria y reflejo especular en el horizonte del carrusel -->
        <div class="carousel-horizon-reflection"></div>

        <div class="hero-hint" [class.hidden]="proximity() > 0.5">
          <span class="ice-eyebrow">Scrollea o acerca el mouse para desplegar</span>
        </div>
      </section>

      <!-- Sección "Qué ofrecemos" -->
      <section class="ice-container py-24 position-relative">
        <!-- Viñeta fría de la sección -->
        <div class="cold-vignette"></div>
        
        <div class="ofrecemos-grid">
          <div>
            <p class="ice-eyebrow">Qué ofrecemos</p>
            <h2 class="ice-section-title mt-2">
              Todo para armar <span class="text-ice-accent">tu PC</span>
            </h2>
            <p class="mt-4 text-ice-ink-muted leading-relaxed">
              En Ice Ice Baby Computer armamos PCs a medida y vendemos
              componentes y periféricos por separado. Trabajamos solo con
              marcas confiables y soporte postventa.
            </p>
          </div>
          <div class="ofrecemos-cards">
            <div class="ice-card p-6">
              <h3 class="font-semibold mb-1">Garantía real</h3>
              <p class="text-sm text-ice-ink-muted">
                Cambio o reemplazo dentro del período de garantía de cada marca.
              </p>
            </div>
            <div class="ice-card p-6">
              <h3 class="font-semibold mb-1">Armado a medida</h3>
              <p class="text-sm text-ice-ink-muted">
                Asesoramiento para que tu PC rinda para lo que necesitás.
              </p>
            </div>
            <div class="ice-card p-6">
              <h3 class="font-semibold mb-1">Soporte postventa</h3>
              <p class="text-sm text-ice-ink-muted">
                Atención por WhatsApp y seguimiento de cada compra.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class Landing implements AfterViewInit, OnDestroy {
  private sanitizer = inject(DomSanitizer);
  private router = inject(Router);

  @ViewChild('stage', { static: false }) stageRef!: ElementRef<HTMLElement>;

  protected readonly bloques = signal<Bloque[]>(
    HERO_CATEGORIAS.map((c) => ({
      ...c,
      safeUrl: this.ytUrl(c.youtubeId ?? ''),
    })),
  );

  protected readonly proximity = signal(0);
  protected readonly aligned = signal(false);
  protected readonly reducedMotion = signal(false);

  private mouseMoveHandler?: (e: MouseEvent) => void;
  private rafId = 0;
  private running = false;

  // Lógica de animación y progreso compartido
  private scrollProgress = signal(0);
  private targetProximity = 0;
  private smoothProximity = 0;
  private autoRotationAngle = 0;

  // Estados de interacción
  private hoveredCardIndex: number | null = null;
  private isHovered = false;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartAngle = 0;
  private resumeTimeout: any = null;
  private scrollTriggerInstance: any = null;
  private gsap: any = null;

  // Coordenadas de dispersión iniciales sobre el layout flex
  private readonly scatters = [
    { x: -140, y: -45, rot: -10, scale: 0.95 },
    { x: -50, y: 35, rot: 7, scale: 1.02 },
    { x: 0, y: -65, rot: -5, scale: 0.98 },
    { x: 50, y: 55, rot: 9, scale: 1.05 },
    { x: 140, y: -35, rot: -8, scale: 0.92 }
  ];

  private ytUrl(id: string): SafeResourceUrl {
    const embed = `https://www.youtube.com/embed/${id}?controls=0&modestbranding=1&rel=0&showinfo=0&mute=1&autoplay=1&loop=1&playlist=${id}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embed);
  }

  async ngAfterViewInit(): Promise<void> {
    if (typeof window === 'undefined') return;

    // Verificar si prefiere movimiento reducido
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.reducedMotion.set(prefersReduced);

    if (prefersReduced) {
      this.proximity.set(1);
      this.aligned.set(true);
      return;
    }

    const stageEl = this.stageRef?.nativeElement;
    if (!stageEl) return;

    // Carga de GSAP ScrollTrigger para vincular animación al scroll (scrub)
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);
    this.gsap = gsap;

    // Crear ScrollTrigger que pinnea el hero y actualiza scrollProgress
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '+=100%',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self: any) => {
          this.scrollProgress.set(self.progress);
        }
      }
    });

    this.scrollTriggerInstance = tl.scrollTrigger;

    // Listener de proximidad del cursor
    this.mouseMoveHandler = (e: MouseEvent) => {
      if (this.isDragging) return;

      const rect = stageEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

      // Despliegue gradual a menos de 450px
      if (distance < 450) {
        this.targetProximity = Math.max(0, Math.min(1, (450 - distance) / 300));
      } else {
        this.targetProximity = 0;
      }
    };

    window.addEventListener('mousemove', this.mouseMoveHandler);

    // Iniciar loop de renderizado
    this.running = true;
    this.loop();
  }

  private loop = () => {
    if (!this.running) return;

    // Rotación automática cuando no se hace hover ni arrastre
    if (!this.isHovered && !this.isDragging) {
      this.autoRotationAngle += 0.15;
    }

    // El progreso unificado es el máximo entre el progreso del scroll y la proximidad del mouse
    const unfoldProgress = Math.max(this.scrollProgress(), this.targetProximity);

    // Suavizado del despliegue
    this.smoothProximity += (unfoldProgress - this.smoothProximity) * 0.08;
    this.proximity.set(this.smoothProximity);

    // Determinar si está completamente alineado/desplegado
    this.aligned.set(this.smoothProximity >= 0.92);

    // Congelar rotación cuando el mazo está completamente cerrado
    if (this.smoothProximity < 0.03) {
      this.autoRotationAngle += (0 - this.autoRotationAngle) * 0.1;
    }

    this.updateCardTransforms();

    this.rafId = requestAnimationFrame(this.loop);
  };

  private updateCardTransforms() {
    const stageEl = this.stageRef?.nativeElement;
    if (!stageEl) return;
    const els = stageEl.querySelectorAll<HTMLElement>('.hero-block');
    if (!els.length) return;

    if (this.reducedMotion()) return;

    // Radios de la elipse 3D según la proximidad suavizada
    const rx = 350 * this.smoothProximity;
    const ry = 60 * this.smoothProximity;

    // Espaciado angular de las cartas: 5° (plegado) a 72° (desplegado)
    const spacing = 5 + (72 - 5) * this.smoothProximity;

    els.forEach((el, i) => {
      const relAngle = (i - 2) * spacing;
      const angleDegrees = relAngle + this.autoRotationAngle;
      const angleRadians = (angleDegrees * Math.PI) / 180;

      // Coordenadas elípticas
      const x = rx * Math.sin(angleRadians);
      const y = ry * Math.cos(angleRadians);

      // Profundidad z-index y escala en base al coseno de su órbita
      const cosVal = Math.cos(angleRadians);
      const depth = (cosVal + 1) / 2;

      // Modificadores por foco/hover
      const isHovered = this.hoveredCardIndex === i;
      const hoverScale = isHovered ? 1.15 : 1.0;
      const hoverTranslateY = isHovered ? -16 : 0;
      const hoverZIndex = isHovered ? 100 : 0;

      const scale = (0.75 + 0.25 * depth) * hoverScale;
      const zIndex = hoverZIndex || Math.round(2 + 8 * depth);
      const brightness = 0.65 + 0.35 * depth;

      // Rotación individual en abanico
      const selfRot = relAngle * 0.35 * (1 - this.smoothProximity * 0.4);

      el.style.transform = `translate3d(${x}px, ${y + hoverTranslateY}px, 0) rotate(${selfRot}deg) scale(${scale})`;
      el.style.zIndex = `${zIndex}`;
      el.style.filter = `brightness(${brightness})`;

      if (isHovered) {
        el.style.borderColor = '#00e5ff';
        el.style.boxShadow = '0 15px 35px rgba(0, 229, 255, 0.4), 0 0 15px rgba(0, 229, 255, 0.25)';
      } else {
        el.style.borderColor = '';
        el.style.boxShadow = '';
      }
    });
  }

  ngOnDestroy(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);

    if (this.scrollTriggerInstance) {
      this.scrollTriggerInstance.kill(true);
    }
    if (this.gsap?.ScrollTrigger) {
      this.gsap.ScrollTrigger.getAll().forEach((s: any) => s.kill());
    }

    if (this.mouseMoveHandler && typeof window !== 'undefined') {
      window.removeEventListener('mousemove', this.mouseMoveHandler);
    }
    if (this.resumeTimeout) clearTimeout(this.resumeTimeout);
  }

  protected onCardMouseEnter(index: number) {
    this.hoveredCardIndex = index;
    this.isHovered = true;
  }

  protected onCardMouseLeave() {
    this.hoveredCardIndex = null;
    this.isHovered = false;
  }

  // Interacción de arrastre/swipe manual
  protected onDragStart(e: MouseEvent | TouchEvent) {
    this.isDragging = true;
    this.dragStartX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.dragStartAngle = this.autoRotationAngle;

    // En móviles / tablets, el toque abre automáticamente la baraja
    if ('touches' in e) {
      this.targetProximity = 1;
    }

    if (this.resumeTimeout) clearTimeout(this.resumeTimeout);
  }

  protected onDragMove(e: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - this.dragStartX;
    
    // Mapeo de pixeles a grados de rotación
    this.autoRotationAngle = this.dragStartAngle + deltaX * 0.35;
  }

  protected onDragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    
    // Retoma el giro automático después de 3 segundos de inactividad
    this.resumeTimeout = setTimeout(() => {
      this.isHovered = false;
    }, 3000);
  }

  protected onStageClick() {
    if (this.proximity() < 0.5) {
      this.targetProximity = 1;
    }
  }

  protected onBlock(e: MouseEvent, b: Bloque) {
    e.stopPropagation();
    if (this.proximity() < 0.5) {
      this.targetProximity = 1;
      return;
    }
    this.goCategoria(e, b);
  }

  protected goCategoria(e: Event, b: Bloque) {
    e.preventDefault();
    const [path, query] = b.ruta.split('?');
    const params = new URLSearchParams(query);
    const queryParams: Record<string, string> = {};
    params.forEach((v, k) => (queryParams[k] = v));
    this.router.navigate([path], { queryParams });
  }
}