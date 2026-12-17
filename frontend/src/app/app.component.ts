import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { SiteHeaderComponent } from './site-header.component';
import { SiteFooterComponent } from './site-footer.component';
import { PROGRAMMES, WORK_AREAS } from './site-content';
import { PageMotionDirective } from './page-motion.directive';

@Component({
  selector: 'heco-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent, PageMotionDirective],
  template: `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    @if (!isAdmin) { <heco-header /> }
    <main class="route-shell" id="main-content" appPageMotion>
      <router-outlet />
    </main>
    @if (!isAdmin) { <heco-footer /> }
  `
})
export class AppComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  isAdmin = false;
  private sub?: Subscription;

  ngOnInit() {
    this.update(this.router.url);
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(e => this.update((e as NavigationEnd).urlAfterRedirects));
  }
  ngOnDestroy() { this.sub?.unsubscribe(); }
  private update(url: string) {
    this.isAdmin = url.startsWith('/HECO-TR-Admin');
    if (this.isAdmin) return;

    let route: ActivatedRoute | null = this.router.routerState.root;
    let data: Record<string, unknown> = {};
    let programmeSlug: string | null = null;
    while (route) {
      data = { ...data, ...route.snapshot.data };
      programmeSlug = route.snapshot.paramMap.get('slug') ?? programmeSlug;
      route = route.firstChild;
    }
    const programme = programmeSlug
      ? WORK_AREAS.find(item => item.slug === programmeSlug) ??
        PROGRAMMES.find(item => item.slug === programmeSlug)
      : undefined;
    const pageTitle = programme?.title ?? (typeof data['title'] === 'string' ? data['title'] : 'HECO');
    this.title.setTitle(`${pageTitle} | HECO`);
    const description = programme?.intro ?? data['description'];
    if (typeof description === 'string') {
      this.meta.updateTag({ name: 'description', content: description });
    }
  }
}
