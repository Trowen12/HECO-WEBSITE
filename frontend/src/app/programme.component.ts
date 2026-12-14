import { Component, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { PROGRAMMES, Programme } from './site-content';
import { Subscription } from 'rxjs';

/**
 * Individual programme editorial page, /our-work/:slug
 * Driven by the PROGRAMMES content model; each page gets its own
 * hero, alternating section rhythm and assigned programme imagery.
 */
@Component({
  selector: 'heco-programme',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  @if (programme; as p) {
    <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Our Work</p>
        <h1 class="anim anim-2">{{ p.title }}</h1>
        <p class="hero__lead anim anim-3" style="max-width:58ch">{{ p.intro }}</p>
      </div>
      <div class="hero__media"><heco-photo [src]="programmeHeroImage(p.slug)" [label]="p.slug.toUpperCase() + '-IMAGE'"></heco-photo></div>
    </div>
  </section>

    <section class="section">
      <div class="container">
        @for (s of p.sections; track s.title; let i = $index) {
          <article class="feature" [class.feature--reverse]="i % 2 === 1" [class.feature--compact]="i === p.sections.length - 1" appReveal>
            <div class="feature__media">
              <div class="heco-photo" [class.heco-photo--wide]="i !== p.sections.length - 1" [class.heco-photo--tall]="i === p.sections.length - 1">
                <heco-photo [src]="programmeSectionImage(p.slug, s.eyebrow)" [label]="photoLabel(p.slug, i)"></heco-photo>
              </div>
            </div>
            <div class="feature__body">
              <p class="feature__index">{{ s.eyebrow }}</p>
              <h3>{{ s.title }}</h3>
              <p>{{ s.body }}</p>
            </div>
          </article>
        }
      </div>
    </section>

    <!-- related programmes -->
    <section class="section section--soft">
      <div class="container">
        <div style="max-width:640px;margin-bottom:36px" appReveal>
          <p class="eyebrow">Keep Exploring</p>
          <h2>Related areas of work.</h2>
        </div>
        <div class="story-grid">
          @for (r of related; track r.slug) {
            <a class="story-card" [routerLink]="['/our-work', r.slug]" style="text-decoration:none" appReveal [attr.data-delay]="$index % 3">
              <div class="heco-photo heco-photo--wide"><heco-photo [src]="relatedProgrammeImage(p.slug, r.slug)" [label]="r.slug.toUpperCase() + '-IMAGE'"></heco-photo></div>
              <div class="story-card__body">
                <p class="story-card__meta">{{ r.tag }}</p>
                <h3>{{ r.title }}</h3>
                <p>{{ r.summary }}</p>
                <span class="text-link">Learn more <span class="arrow" aria-hidden="true"></span></span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <section class="cta" [style.--heco-page-cta-image]="programmeCtaBackground(p.slug)">
      <div class="container cta__inner">
        <h2>Interested in {{ p.title.toLowerCase() }}?</h2>
        <p>Partner with HECO, volunteer your expertise, or support this work.</p>
        <div class="cta__actions">
          <a class="btn btn--blue btn--lg" routerLink="/get-involved">Get Involved <span class="arrow" aria-hidden="true"></span></a>
          <a class="btn btn--outline-dark btn--lg" routerLink="/contact">Contact Us</a>
        </div>
      </div>
    </section>
  } @else {
    <section class="section">
      <div class="container empty-state">
        <h2>Programme not found</h2>
        <p>The programme you're looking for doesn't exist or has been moved.</p>
        <a class="btn btn--blue" routerLink="/our-work">Back to Our Work</a>
      </div>
    </section>
  }
  `
})
export class ProgrammeComponent implements OnDestroy {
  private route = inject(ActivatedRoute);
  private subscription: Subscription;
  programme: Programme | undefined;
  related: Programme[] = [];

  constructor() {
    this.subscription = this.route.paramMap.subscribe(params => this.load(params.get('slug') ?? ''));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  programmeHeroImage(slug: string): string {
    return `assets/images/pages/programmes/${slug}/hero/hero-image.jpg`;
  }

  programmeSectionImage(slug: string, eyebrow: string): string {
    const section = eyebrow.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `assets/images/pages/programmes/${slug}/${section}/section-image.jpg`;
  }

  relatedProgrammeImage(slug: string, relatedSlug: string): string {
    return `assets/images/pages/programmes/${slug}/related-programmes/${relatedSlug}.jpg`;
  }

  programmeCtaBackground(slug: string): string {
    return `url("/assets/images/pages/programmes/${slug}/cta/background.jpg")`;
  }

  private load(slug: string) {
    this.programme = PROGRAMMES.find(p => p.slug === slug);
    if (this.programme) {
      const others = PROGRAMMES.filter(p => p.slug !== slug);
      this.related = [others[(PROGRAMMES.indexOf(this.programme) + 1) % others.length],
                      others[(PROGRAMMES.indexOf(this.programme) + 2) % others.length]].slice(0, 3);
    } else {
      this.related = [];
    }
  }

  photoLabel(slug: string, index: number): string {
    const labels: Record<string, string[]> = {
      'household-empowerment': ['FAMILY-IMAGE', 'COMMUNITY-IMAGE', 'FIELD-WORK-IMAGE', 'CHILDREN-IMAGE'],
      'sustainable-livelihoods': ['SKILLS-IMAGE', 'STORIES-HERO', 'SUPPORT-IMAGE'],
      'agriculture': ['COMMUNITY-IMAGE', 'FIELD-WORK-IMAGE', 'AGRICULTURE-IMAGE'],
      'education-support': ['OUR-WORK-HERO', 'CHILDREN-IMAGE', 'FAMILY-IMAGE'],
      'capacity-building': ['FEATURED-STORY', 'FIELD-WORK-IMAGE', 'COMMUNITY-IMAGE'],
      'financial-literacy': ['STORIES-HERO', 'SUPPORT-IMAGE', 'COMMUNITY-IMAGE'],
      'community-leadership': ['COMMUNITY-IMAGE', 'WHO-WE-ARE-HERO', 'MITYANA-IMAGE'],
      'child-development': ['CHILDREN-IMAGE', 'FAMILY-IMAGE', 'FEATURED-STORY'],
      'health-wellbeing': ['CHILDREN-IMAGE', 'COMMUNITY-IMAGE', 'FIELD-WORK-IMAGE']
    };
    const choices = labels[slug] ?? ['COMMUNITY-IMAGE'];
    return choices[index % choices.length].replace('STORIES-HERO', 'SKILLS-IMAGE');
  }
}
