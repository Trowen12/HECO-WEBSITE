import { AfterViewInit, Directive, ElementRef, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appHeroScroll]',
  standalone: true
})
export class HeroScrollDirective implements OnInit, AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private button?: HTMLButtonElement;
  private removeClickListener?: () => void;

  ngOnInit() {
    const host = this.host.nativeElement;
    const button: HTMLButtonElement = this.renderer.createElement('button');
    this.renderer.addClass(button, 'hero-scroll-cue');
    this.renderer.setAttribute(button, 'type', 'button');
    this.renderer.setAttribute(button, 'aria-label', 'Scroll to the next section');

    const icon = this.renderer.createElement('svg', 'http://www.w3.org/2000/svg');
    this.renderer.setAttribute(icon, 'viewBox', '0 0 24 24');
    this.renderer.setAttribute(icon, 'aria-hidden', 'true');
    const circle = this.renderer.createElement('circle', 'http://www.w3.org/2000/svg');
    this.renderer.setAttribute(circle, 'cx', '12');
    this.renderer.setAttribute(circle, 'cy', '12');
    this.renderer.setAttribute(circle, 'r', '9.5');
    const chevron = this.renderer.createElement('path', 'http://www.w3.org/2000/svg');
    this.renderer.setAttribute(chevron, 'd', 'm8 10 4 4 4-4');
    this.renderer.appendChild(icon, circle);
    this.renderer.appendChild(icon, chevron);
    this.renderer.appendChild(button, icon);
    this.renderer.appendChild(host, button);

    this.removeClickListener = this.renderer.listen(button, 'click', () => {
      const target = host.nextElementSibling as HTMLElement | null;
      if (!target) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
    this.button = button;
  }

  ngAfterViewInit() {
    const media = this.host.nativeElement.querySelector('.home-hero__media, .hero__media') as HTMLElement | null;
    const image = media?.querySelector('img') as HTMLImageElement | null;
    if (!media || !image) return;

    const imageUrl = image.currentSrc || image.src;
    this.renderer.setStyle(media, 'background-image', `url("${imageUrl}")`);
    this.renderer.setStyle(media, 'background-position', image.style.objectPosition || '50% 50%');
    this.renderer.setStyle(media, 'background-size', 'cover');
    this.renderer.setStyle(media, 'background-repeat', 'no-repeat');
    this.renderer.setStyle(media, 'background-attachment', 'fixed');
    this.renderer.setStyle(image, 'opacity', '0');
  }

  ngOnDestroy() {
    this.removeClickListener?.();
    if (this.button) this.renderer.removeChild(this.host.nativeElement, this.button);
  }
}
