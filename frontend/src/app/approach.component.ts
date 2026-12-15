import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { HUB_NODES, PROCESS_STAGES, PROGRAMMES } from './site-content';

@Component({
  selector: 'heco-approach',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <!-- HERO -->
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Our Approach</p>
      <h1 class="anim anim-2" style="max-width:20ch">A School-Centred Community Hub for Household Empowerment.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">
        One trusted place where children, parents, households, teachers, local leaders and
        partners connect, so support for families is coordinated, not fragmented.
      </p>
      </div>
      <div class="hero__media"><heco-photo
        src="assets/images/pages/our-approach/hero/household-visit.jpg"
        alt="A family speaking with a community worker during a household visit."></heco-photo></div>
    </div>
  </section>

  <!-- THE IDEA -->
  <section class="section">
    <div class="container split">
      <div class="split__media" appReveal>
        <div class="heco-photo heco-photo--tall"><heco-photo
          src="assets/images/pages/our-approach/idea/community-cultivated-plot.jpg"
          alt="Community members working together in a cultivated plot."></heco-photo></div>
      </div>
      <div class="split__body" appReveal data-delay="1">
        <p class="eyebrow">The Idea Behind the Model</p>
        <h2>The school is where the community already gathers.</h2>
        <p>
          Schools are trusted institutions in every community. HECO uses the school as a
          community-centred connection point where parents already come, teachers
          already work, and community life already flows.
        </p>
        <p>
          Around this hub, HECO coordinates household empowerment, education support,
          livelihoods, financial literacy, community leadership and child development,
          so that strengthening one household strengthens the whole community around it.
        </p>
        <div class="split__foot"><a class="text-link" routerLink="/our-work">Explore Our Work <span class="arrow" aria-hidden="true"></span></a></div>
      </div>
    </div>
  </section>

  <!-- THE MODEL DIAGRAM -->
  <section class="section section--soft">
    <div class="container">
      <div style="text-align:center;max-width:620px;margin:0 auto 40px" appReveal>
        <p class="eyebrow" style="justify-content:center">The Model</p>
        <h2>One hub. Many connections.</h2>
        <p class="lead" style="margin:0 auto">The school sits at the centre, connecting every part of community life around the wellbeing of children.</p>
      </div>
      <div class="hub" appReveal>
        <div class="hub__ring"></div>
        <div class="hub__ring hub__ring--inner"></div>
        <div class="hub__center"><b>School</b><span>Community Hub</span></div>
        @for (n of nodes; track n.label) {
          <div class="hub__node" [style]="n.pos">{{ n.label }}<small>{{ n.note }}</small></div>
        }
      </div>
    </div>
  </section>

  <!-- CONNECTED PROGRAMME AREAS -->
  <section class="section">
    <div class="container">
      <div class="editorial-section-heading" appReveal>
        <p class="eyebrow">Connected Programme Areas</p>
        <h2>One hub, supporting every part of family life.</h2>
        <p class="lead">
          The model connects household resilience, children's wellbeing and local leadership
          rather than treating each need as a separate project.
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

  <!-- THE FIVE-STAGE PROCESS -->
  <section class="section section--lined">
    <div class="container">
      <div style="text-align:center;max-width:640px;margin:0 auto 20px" appReveal>
        <p class="eyebrow" style="justify-content:center">How It Works</p>
        <h2>From listening to children thriving.</h2>
      </div>
      <div class="process__track">
        @for (s of stages; track s.n) {
          <div class="process__step" appReveal [attr.data-delay]="$index % 5" [attr.data-number]="s.n">
            
            <h3>{{ s.title }}</h3>
            <p>{{ s.body }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- WHY IT MATTERS -->
  <section class="cta" id="pilot">
    <div class="container cta__inner">
      <h2>Stronger households. Brighter futures.</h2>
      <p>
        The model began with an eight-household pilot in March 2026 and is now growing through
        community partnerships. Its impact will be measured and shared as verified results emerge.
      </p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/get-involved">Partner With HECO <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/our-work">Explore Our Work</a>
      </div>
    </div>
  </section>
  `
})
export class ApproachComponent {
  nodes = HUB_NODES;
  stages = PROCESS_STAGES;
  programmeGroups = [
    {
      eyebrow: 'Household resilience',
      title: 'Stronger households',
      body: 'Families build on their strengths and plan for more resilient livelihoods, food security and financial wellbeing.',
      image: 'assets/images/pages/our-approach/programme-areas/family-outdoors.jpg',
      alt: 'Two children sitting together outdoors.',
      programmes: PROGRAMMES.filter(p => ['household-empowerment', 'sustainable-livelihoods', 'agriculture', 'financial-literacy'].includes(p.slug))
    },
    {
      eyebrow: 'Children at the centre',
      title: 'Children thriving',
      body: 'Schools, households and community services connect around children’s learning, health and development.',
      image: 'assets/images/pages/our-approach/programme-areas/children-learning.jpg',
      alt: 'A child smiling outdoors.',
      programmes: PROGRAMMES.filter(p => ['education-support', 'child-development', 'health-wellbeing'].includes(p.slug))
    },
    {
      eyebrow: 'Locally led',
      title: 'Community ownership',
      body: 'Training, leadership and shared responsibility help communities sustain progress from within.',
      image: 'assets/images/pages/our-approach/programme-areas/community-gathering.jpg',
      alt: 'Community members gathered together outside a home.',
      programmes: PROGRAMMES.filter(p => ['capacity-building', 'community-leadership'].includes(p.slug))
    }
  ];
}
