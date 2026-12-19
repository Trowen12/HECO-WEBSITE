import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { WORK_AREAS } from './site-content';

@Component({
  selector: 'heco-work',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Our Work</p>
      <h1 class="anim anim-2">Working with households and communities to strengthen opportunities for children and families.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">Five connected areas of work with one shared purpose: strengthening households and creating better opportunities for children.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/our-work/hero/programme-hero.jpg" label="OUR-WORK-HERO"></heco-photo></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="editorial-section-heading" appReveal>
        <p class="eyebrow">Our Work</p>
        <h2>Five connected areas of work.</h2>
        <p class="lead">
          HECO's work is centred on strengthening households through connected areas of support.
          We recognize that children's education and development are closely linked to the
          well-being, opportunities and resilience of the families around them.
        </p>
        <p class="lead">
          Through our School-Centered Community Hub for Household Empowerment, we bring households,
          schools and communities together to identify priorities, coordinate support and build
          practical pathways towards greater resilience and self-reliance.
        </p>
        <p class="lead">
          Our five connected areas of work reflect this integrated approach.
        </p>
      </div>

      <div class="editorial-card-grid">
        @for (area of workAreas; track area.slug; let i = $index) {
          <article class="editorial-card" appReveal [attr.data-delay]="i">
            <a class="editorial-card__media"
               [routerLink]="['/our-work', area.slug]"
               [attr.aria-label]="'Explore ' + area.title">
              <heco-photo [src]="area.image" [alt]="area.alt"></heco-photo>
              <span class="editorial-card__shade"></span>
              <span class="editorial-card__popup">Explore this area <span class="arrow" aria-hidden="true"></span></span>
            </a>
            <div class="editorial-card__body">
              <p class="editorial-card__eyebrow">{{ area.tag }}</p>
              <h3>{{ area.title }}</h3>
              <p>{{ area.summary }}</p>
              <a class="editorial-card__link" [routerLink]="['/our-work', area.slug]">
                Explore this area <span class="arrow" aria-hidden="true"></span>
              </a>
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
      <h2>One household-centred system.</h2>
      <p class="lead" style="margin:0 auto 34px">
        Household empowerment is the core connecting all five areas. Education and child
        development, health and well-being, agriculture and livelihoods, financial planning,
        and community leadership reinforce one another so that families can become more
        resilient and children can thrive.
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
  workAreas = WORK_AREAS;
}
