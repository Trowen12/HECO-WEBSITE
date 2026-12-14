import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { CONTACT, NAV_ITEMS } from './site-content';

@Component({
  selector: 'heco-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <header class="header" [class.is-scrolled]="scrolled">
    <div class="container header__inner">
      <a class="brand" routerLink="/" aria-label="HECO home">
        <img class="brand__logo" src="assets/images/shared/brand/Logo.png" alt="Hope Empowerment Community Organisation">
      </a>

      <nav class="nav" aria-label="Primary navigation">
        <a class="nav__link" routerLink="/" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive="is-active">Home</a>
        <a class="nav__link" routerLink="/who-we-are" routerLinkActive="is-active">Who We Are</a>
        <a class="nav__link" routerLink="/our-approach" routerLinkActive="is-active">Our Approach</a>
        <a class="nav__link" routerLink="/our-work" routerLinkActive="is-active">Our Work</a>
        <a class="nav__link" routerLink="/news-stories" routerLinkActive="is-active">Stories &amp; News</a>
        <a class="nav__link" routerLink="/get-involved" routerLinkActive="is-active">Get Involved</a>
        <a class="nav__link" routerLink="/contact" routerLinkActive="is-active">Contact</a>
      </nav>

      <div class="header__actions">
        <a class="btn btn--blue nav-cta" routerLink="/donate">Donate <span class="arrow" aria-hidden="true"></span></a>
        <button class="nav-toggle" type="button" [attr.aria-expanded]="mobileOpen"
                [attr.aria-label]="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
                aria-controls="mobile-nav" (click)="toggleMobile()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile navigation -->
  <div id="mobile-nav" class="mobile-nav" [class.is-open]="mobileOpen"
       [attr.aria-hidden]="!mobileOpen" [attr.inert]="mobileOpen ? null : ''">
    <div class="mobile-nav__top">
      <a class="brand" routerLink="/" (click)="closeMobile()">
        <img class="brand__logo" src="assets/images/shared/brand/Logo.png" alt="Hope Empowerment Community Organisation">
      </a>
      <button class="mobile-nav__close" type="button" aria-label="Close menu" (click)="closeMobile()">×</button>
    </div>
    <ul class="mobile-nav__list">
      @for (item of items; track item.label) {
        <li>
          @if (item.children) {
            <button class="mobile-nav__link" type="button" [class.is-open]="mobileOpenItem === item.label"
                    [attr.aria-expanded]="mobileOpenItem === item.label" (click)="toggleMobileItem(item.label)">
              {{ item.label }} <span class="caret" aria-hidden="true"></span>
            </button>
            <ul class="mobile-nav__sub" [class.is-open]="mobileOpenItem === item.label">
              @for (child of item.children; track child.link) {
                <li><a [routerLink]="child.link" [fragment]="child.fragment" (click)="closeMobile()">{{ child.label }}</a></li>
              }
            </ul>
          } @else {
            <a class="mobile-nav__link" style="text-decoration:none" [routerLink]="item.link"
               [routerLinkActiveOptions]="{ exact: item.link === '/' }" routerLinkActive="is-open"
               (click)="closeMobile()">{{ item.label }}</a>
          }
        </li>
      }
    </ul>
    <div class="mobile-nav__foot">
      <a class="btn btn--blue" routerLink="/donate" (click)="closeMobile()">Donate</a>
      <p class="muted" style="font-size:13px;margin:14px 0 0;text-align:center">{{ contact.email }}</p>
    </div>
  </div>
  `
})
export class SiteHeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  items = NAV_ITEMS;
  contact = CONTACT;
  scrolled = false;
  mobileOpen = false;
  mobileOpenItem: string | null = null;
  private sub?: Subscription;

  ngOnInit() {
    this.onScroll();
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.closeMobile();
      window.scrollTo(0, 0);
      this.onScroll();
    });
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 24; }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.mobileOpen) this.closeMobile();
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth > 980 && this.mobileOpen) this.closeMobile();
  }

  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
    document.body.classList.toggle('nav-locked', this.mobileOpen);
  }
  closeMobile() {
    this.mobileOpen = false;
    this.mobileOpenItem = null;
    document.body.classList.remove('nav-locked');
  }
  toggleMobileItem(name: string) {
    this.mobileOpenItem = this.mobileOpenItem === name ? null : name;
  }
}
