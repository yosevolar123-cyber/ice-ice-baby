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
 * Landing con video de YouTube como fondo full-screen con parallax al scroll.
 * El carrusel de categorías se despliega en abanico interactivo desde un mazo
 * plegado, combinando scroll (ScrollTrigger) + proximidad del cursor del mouse.
 */
@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CrackedIceDivider, IceCubeDeco],
  template: `
    <main class="landing-wrapper">

      <!-- =====================================================
           FONDO: Video de YouTube full-screen con parallax
           ===================================================== -->
      <div class="yt-bg-wrapper" aria-hidden="true">
        <iframe
          class="yt-bg-iframe"
          #ytIframe
          [src]="ytBgUrl()"
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen
          title="Fondo visual de Ice Ice Baby Computer"
        ></iframe>
        <!-- Capa de hielo encima del video para enfriar el tono -->
        <div class="yt-bg-ice-overlay"></div>
      </div>

      <!-- =====================================================
           HERO
           ===================================================== -->
      <section class="hero" #hero aria-label="Categorías en destaque">
        <div class="hero-eyebrow-row">
          <p class="ice-eyebrow">Catálogo</p>

          <div class="hero-title-row">
            <app-ice-cube></app-ice-cube>
            <div class="hero-title-text">
              <h1 class="ice-hero-title">
                Ice Ice Baby <span class="hero-accent-word">Computer</span>
              </h1>
              <p class="hero-sub">
                Componentes y periféricos para armar tu setup.
                Scrollea o acercá el mouse para desplegar las categorías.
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
              class="hero-block glass-card"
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

        <!-- Reflejo de lago congelado bajo el carrusel -->
        <div class="carousel-horizon-reflection"></div>

        <div class="hero-hint" [class.hidden]="proximity() > 0.5">
          <span class="ice-eyebrow">↓ Scrollea o acercá el mouse para desplegar</span>
        </div>
      </section>

      <!-- =====================================================
           SECCIÓN "Qué ofrecemos"
           ===================================================== -->
      <section class="ice-container py-24 landing-section">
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
            <div class="glass-card p-6">
              <h3 class="font-semibold mb-1">Garantía real</h3>
              <p class="text-sm text-ice-ink-muted">
                Cambio o reemplazo dentro del período de garantía de cada marca.
              </p>
            </div>
            <div class="glass-card p-6">
              <h3 class="font-semibold mb-1">Armado a medida</h3>
              <p class="text-sm text-ice-ink-muted">
                Asesoramiento para que tu PC rinda para lo que necesitás.
              </p>
            </div>
            <div class="glass-card p-6">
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
  @ViewChild('ytIframe', { static: false }) ytIframeRef!: ElementRef<HTMLIFrameElement>;

  protected readonly bloques = signal<Bloque[]>(
    HERO_CATEGORIAS.map((c) => ({
      ...c,
      safeUrl: this.ytUrl(c.youtubeId ?? ''),
    })),
  );

  protected readonly proximity = signal(0);
  protected readonly aligned = signal(false);
  protected readonly reducedMotion = signal(false);

  // URL segura del video de fondo de YouTube
  protected readonly ytBgUrl = signal<SafeResourceUrl>(
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/lELgS1SuW5c?autoplay=1&mute=1&loop=1&playlist=lELgS1SuW5c&controls=0&disablekb=1&iv_load_policy=3&modestbranding=1&rel=0&showinfo=0&start=0'
    )
  );

  private mouseMoveHandler?: (e: MouseEvent) => void;
  private scrollHandler?: () => void;
  private rafId = 0;
  private running = false;

  private scrollProgress = 0;
  private targetProximity = 0;
  private smoothProximity = 0;
  private autoRotationAngle = 0;
  private hoveredCardIndex: number | null = null;
  private isHovered = false;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartAngle = 0;
  private resumeTimeout: any = null;
  private scrollTriggerInstance: any = null;

  private ytUrl(id: string): SafeResourceUrl {
    const embed = `https://www.youtube.com/embed/${id}?controls=0&modestbranding=1&rel=0&showinfo=0&mute=1&autoplay=1&loop=1&playlist=${id}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embed);
  }

  async ngAfterViewInit(): Promise<void> {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.reducedMotion.set(prefersReduced);

    // Parallax del fondo con scroll
    this.scrollHandler = () => {
      const scrollY = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`);

      // Mover el iframe de fondo hacia arriba con el scroll (parallax 0.4x)
      const iframe = this.ytIframeRef?.nativeElement;
      if (iframe) {
        iframe.style.transform = `translate3d(-50%, calc(-50% + ${scrollY * 0.4}px), 0) scale(1.15)`;
      }
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.scrollHandler();

    if (prefersReduced) {
      this.proximity.set(1);
      this.aligned.set(true);
      return;
    }

    const stageEl = this.stageRef?.nativeElement;
    if (!stageEl) return;

    // GSAP ScrollTrigger para vincular carrusel al scroll
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
      trigger: '.hero',
      start: 'top top',
      end: '+=80%',
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self: any) => {
        this.scrollProgress = self.progress;
      },
    });

    // Proximidad del cursor
    this.mouseMoveHandler = (e: MouseEvent) => {
      if (this.isDragging) return;
      const rect = stageEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      this.targetProximity = distance < 450
        ? Math.max(0, Math.min(1, (450 - distance) / 300))
        : 0;
    };

    window.addEventListener('mousemove', this.mouseMoveHandler);

    this.running = true;
    this.loop();
  }

  private loop = () => {
    if (!this.running) return;

    if (!this.isHovered && !this.isDragging) {
      this.autoRotationAngle += 0.15;
    }

    const unfoldProgress = Math.max(this.scrollProgress, this.targetProximity);
    this.smoothProximity += (unfoldProgress - this.smoothProximity) * 0.08;
    this.proximity.set(this.smoothProximity);
    this.aligned.set(this.smoothProximity >= 0.92);

    if (this.smoothProximity < 0.03) {
      this.autoRotationAngle += (0 - this.autoRotationAngle) * 0.1;
    }

    this.updateCardTransforms();
    this.rafId = requestAnimationFrame(this.loop);
  };

  private updateCardTransforms() {
    const stageEl = this.stageRef?.nativeElement;
    if (!stageEl || this.reducedMotion()) return;
    const els = stageEl.querySelectorAll<HTMLElement>('.hero-block');
    if (!els.length) return;

    const rx = 350 * this.smoothProximity;
    const ry = 60 * this.smoothProximity;
    const spacing = 5 + (72 - 5) * this.smoothProximity;

    els.forEach((el, i) => {
      const relAngle = (i - 2) * spacing;
      const angleDegrees = relAngle + this.autoRotationAngle;
      const angleRadians = (angleDegrees * Math.PI) / 180;
      const x = rx * Math.sin(angleRadians);
      const y = ry * Math.cos(angleRadians);
      const cosVal = Math.cos(angleRadians);
      const depth = (cosVal + 1) / 2;
      const isHov = this.hoveredCardIndex === i;
      const hoverScale = isHov ? 1.15 : 1.0;
      const hoverTranslateY = isHov ? -16 : 0;
      const scale = (0.75 + 0.25 * depth) * hoverScale;
      const zIndex = isHov ? 100 : Math.round(2 + 8 * depth);
      const brightness = 0.65 + 0.35 * depth;
      const selfRot = relAngle * 0.35 * (1 - this.smoothProximity * 0.4);

      el.style.transform = `translate3d(${x}px, ${y + hoverTranslateY}px, 0) rotate(${selfRot}deg) scale(${scale})`;
      el.style.zIndex = `${zIndex}`;
      el.style.filter = `brightness(${brightness})`;

      if (isHov) {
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
    if (this.scrollTriggerInstance) this.scrollTriggerInstance.kill(true);
    if (typeof window !== 'undefined') {
      if (this.mouseMoveHandler) window.removeEventListener('mousemove', this.mouseMoveHandler);
      if (this.scrollHandler) window.removeEventListener('scroll', this.scrollHandler);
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

  protected onDragStart(e: MouseEvent | TouchEvent) {
    this.isDragging = true;
    this.dragStartX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.dragStartAngle = this.autoRotationAngle;
    if ('touches' in e) this.targetProximity = 1;
    if (this.resumeTimeout) clearTimeout(this.resumeTimeout);
  }

  protected onDragMove(e: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.autoRotationAngle = this.dragStartAngle + (clientX - this.dragStartX) * 0.35;
  }

  protected onDragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.resumeTimeout = setTimeout(() => { this.isHovered = false; }, 3000);
  }

  protected onBlock(e: MouseEvent, b: Bloque) {
    e.stopPropagation();
    if (this.proximity() < 0.5) { this.targetProximity = 1; return; }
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