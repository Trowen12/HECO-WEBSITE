import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { PROGRAMMES } from './site-content';

@Component({
  selector: 'heco-work',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Our Work</p>
      <h1 class="anim anim-2">Working with households and communities to strengthen opportunities for children and families.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">Nine connected programme areas with one shared purpose: helping children thrive.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/our-work/hero/programme-hero.jpg" label="OUR-WORK-HERO"></heco-photo></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="editorial-section-heading" appReveal>
        <p class="eyebrow">Our Programmes</p>
        <h2>Nine connected areas of work.</h2>
        <p class="lead">
          HECO translates its mission into nine areas of work. Each strengthens the household
          in a different way; together they form a complete approach to community development.
          Programme details and results are published only when verified.
        </p>
      </div>

      <div class="editorial-card-grid">
        @for (area of programmeGroups; track area.title; let i = $index) {
          <article class="editorial-card" appReveal [attr.data-delay]="i">
            <a class="editorial-card__media"
               [routerLink]="['/our-work', area.programmes[0].slug]"
               [attr.aria-label]="'Explore ' + area.title">
              <heco-photo [src]="area.image" [alt]="area.alt"></heco-photo>
              <span class="editorial-card__shade"></span>
              <span class="editorial-card__popup">Explore this area <span class="arrow" aria-hidden="true"></span></span>
            </a>
            <div class="editorial-card__body">
              <p class="editorial-card__eyebrow">{{ area.eyebrow }}</p>
              <h3>{{ area.title }}</h3>
              <p>{{ area.body }}</p>
              <div class="editorial-card__links">
                @for (programme of area.programmes; track programme.slug) {
                  <a class="editorial-card__link" [routerLink]="['/our-work', programme.slug]">
                    {{ programme.title }} <span class="arrow" aria-hidden="true"></span>
                  </a>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  </section>

  <!-- HOW THEY CONNECT -->
  <section class="section section--soft">
    <div class="container" style="max-width:820px;text-align:center" appReveal>
      <p class="eyebrow" style="justify-content:center">How The Areas Connect</p>
      <h2>One system, not nine projects.</h2>
      <p class="lead" style="margin:0 auto 34px">
        Household empowerment is the core. Livelihoods, agriculture and financial literacy
        strengthen the household's economic base. Education support and child development keep
        children learning. Community leadership and capacity building ensure the whole system
        is owned and sustained locally.
      </p>
      <a class="btn btn--blue" routerLink="/our-approach">See the School-Centred Hub Model <span class="arrow" aria-hidden="true"></span></a>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Partner with HECO or support our work.</h2>
      <p>Every programme area welcomes collaboration, from funding and technical partnerships to volunteering and community engagement.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/get-involved">Partner With HECO <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/our-work">Explore Our Work</a>
      </div>
    </div>
  </section>
  `
})
export class WorkComponent {
  programmeGroups = [
    {
      eyebrow: 'A strong foundation',
      title: 'Resilient households',
      body: 'Families build practical plans for income, savings and the stability children need to thrive.',
      image: 'assets/images/pages/our-work/programme-cards/household-resilience.jpg',
      alt: 'Two boys sitting together outside their home.',
      programmes: PROGRAMMES.filter(p => ['household-empowerment', 'sustainable-livelihoods', 'financial-literacy'].includes(p.slug))
    },
    {
      eyebrow: 'Children first',
      title: 'Learning and wellbeing',
      body: 'Connected support helps children stay in school, develop their potential and access care.',
      image: 'assets/images/pages/our-work/programme-cards/children-learning.jpg',
      alt: 'A child standing outside a family home.',
      programmes: PROGRAMMES.filter(p => ['education-support', 'child-development', 'health-wellbeing'].includes(p.slug))
    },
    {
      eyebrow: 'Opportunity that lasts',
      title: 'Locally led progress',
      body: 'Agriculture, community leadership and practical training strengthen local opportunity.',
      image: 'assets/images/pages/our-work/programme-cards/local-opportunity.jpg',
      alt: 'A local market vendor serving her community.',
      programmes: PROGRAMMES.filter(p => ['agriculture', 'capacity-building', 'community-leadership'].includes(p.slug))
    }
  ];
}
