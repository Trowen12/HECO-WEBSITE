import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { PROGRAMMES, TIMELINE } from './site-content';

@Component({
  selector: 'heco-home',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="home-hero" appHeroScroll>
    <div class="home-hero__copy">
      <p class="home-kicker anim anim-1">Hope Empowerment Community Organisation</p>
      <h1 class="home-hero__title" aria-label="Strengthening Households. Empowering Communities. Transforming Generations.">
        <span><span>Strengthening Households.</span></span>
        <span><span>Empowering Communities.</span></span>
        <span><span>Transforming Generations.</span></span>
      </h1>
      <p class="home-hero__lead anim anim-3">HECO works to <strong>strengthen households and empower communities</strong> through sustainable, community-centred development in Mityana District, Uganda.</p>
      <div class="home-hero__actions anim anim-4">
        <a class="btn btn--blue" routerLink="/our-approach">Discover Our Approach</a>
        <a class="btn btn--outline-dark" routerLink="/donate">Support Our Work</a>
      </div>
    </div>
    <div class="home-hero__media">
      <heco-photo src="assets/images/pages/home/hero/hero-image.jpg" label="HERO-IMAGE" [frameless]="true" focalPosition="center 34%"></heco-photo>
    </div>
  </section>

  <section class="home-band home-about" id="who-we-are">
    <div class="container home-split">
      <div class="home-frame home-frame--portrait" appReveal>
        <heco-photo src="assets/images/pages/home/about/about-image.jpg" label="ABOUT-IMAGE" focalPosition="center 22%"></heco-photo>
      </div>
      <div class="home-copy" appReveal data-delay="1">
        <p class="home-kicker">About HECO</p>
        <h2>Communities possess the strengths to create lasting change.</h2>
        <p>HECO works alongside households and schools, because <strong>lasting change begins with the family</strong> and the community around it.</p>
        <p>Our work connects households, schools, parents, teachers, local leaders and partners around one goal: <strong>children who can learn, grow and thrive.</strong></p>
        <a class="home-link" routerLink="/who-we-are">Learn more about HECO</a>
      </div>
    </div>
  </section>

  <!-- This section preserves the protected programme image arrangement. -->
  <section class="section programme-panels" aria-labelledby="programme-panels-title">
    <div class="container">
      <div class="programme-panels__heading" appReveal>
        <p class="home-kicker">Explore Our Work</p>
        <h2 id="programme-panels-title">Connected areas of work, centred on the household.</h2>
      </div>
      <div class="programme-panels__row" appReveal (mouseleave)="setActivePanel(-1)">
        @for (p of panelProgrammes; track p.slug; let i = $index) {
          <div class="programme-panel" [class.is-active]="activePanel === i" role="button" tabindex="0"
               [attr.aria-expanded]="activePanel === i" [attr.aria-label]="p.title"
               (mouseenter)="setActivePanel(i)" (focus)="setActivePanel(i)" (click)="setActivePanel(i)"
               (keydown.enter)="setActivePanel(i)" (keydown.space)="setActivePanel(i); $event.preventDefault()">
            <div class="programme-panel__media"><heco-photo [src]="panelImage(p.slug)" [label]="p.slug.toUpperCase() + '-IMAGE'"></heco-photo></div>
            <div class="programme-panel__shade"></div>
            <div class="programme-panel__title">{{ p.title }}</div>
            <div class="programme-panel__content">
              <p class="programme-panel__tag">{{ p.tag }}</p>
              <h3>{{ p.title }}</h3>
              <p>{{ p.summary }}</p>
              <a class="programme-panel__link" [routerLink]="['/our-work', p.slug]" (click)="$event.stopPropagation()">Explore More <span class="arrow" aria-hidden="true"></span></a>
            </div>
          </div>
        }
      </div>
    </div>
  </section>

  <section class="home-band home-approach">
    <div class="container home-split home-split--reverse">
      <div class="home-frame home-frame--wide" appReveal>
        <heco-photo src="assets/images/pages/home/approach/approach-image.jpg" label="OUR-APPROACH-HERO" focalPosition="center 46%"></heco-photo>
      </div>
      <div class="home-copy" appReveal data-delay="1">
        <p class="home-kicker">Our Approach</p>
        <h2>A school-centred community hub for household empowerment.</h2>
        <p>The school is a trusted meeting point that connects children, parents, households, teachers, local leaders and partners. Through this hub, HECO coordinates support so that <strong>every household can strengthen its resilience and every child can thrive.</strong></p>
        <a class="home-link" routerLink="/our-approach">Explore Our Approach</a>
      </div>
    </div>
  </section>

  <section class="home-band home-band--tight home-process-band">
    <div class="container">
      <div class="home-copy home-copy--intro" appReveal>
        <p class="home-kicker">How We Work</p>
        <h2>From listening to children thriving.</h2>
        <p>We work alongside households and communities through a practical process that builds on local strengths, creates opportunities and supports children's wellbeing.</p>
      </div>
      <ol class="home-process">
        @for (s of stages; track s.n; let i = $index) {
          <li class="home-process__step" appReveal [attr.data-delay]="i === 0 ? null : i">
            <span class="home-process__num">{{ s.n }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.body }}</p>
          </li>
        }
      </ol>
    </div>
  </section>

  <section class="home-band home-pilot" id="pilot">
    <div class="container home-split">
      <div class="home-frame home-frame--land" appReveal>
        <heco-photo src="assets/images/pages/home/pilot/pilot-image.jpg" label="PILOT-IMAGE" focalPosition="center 32%"></heco-photo>
      </div>
      <div class="home-copy" appReveal data-delay="1">
        <p class="home-kicker">The HECO Pilot</p>
        <p class="home-stat"><span>08</span> Households in the initial pilot</p>
        <h2>It began with eight households.</h2>
        <p>In March 2026, HECO launched its initial community pilot with eight households in Mityana District. The pilot is an early learning and implementation step. Its activities and outcomes will be shared as verified information becomes available.</p>
        <a class="home-link" routerLink="/our-approach" fragment="pilot">About our pilot</a>
      </div>
    </div>
  </section>

  <section class="home-band home-timeline-band" id="journey">
    <div class="container">
      <div class="home-copy home-copy--intro" appReveal>
        <p class="home-kicker">Our Journey</p>
        <h2>A journey built around stronger households and brighter futures.</h2>
      </div>
      <ol class="home-timeline">
        @for (m of timeline; track m.year; let i = $index) {
          <li class="home-timeline__item" appReveal [attr.data-delay]="i === 0 ? null : i">
            <p class="home-timeline__year">{{ m.year }}</p>
            <h3>{{ m.title }}</h3>
            <p>{{ m.body }}</p>
          </li>
        }
      </ol>
    </div>
  </section>

  <section class="home-band home-stories">
    <div class="container">
      <div class="home-stories__head" appReveal>
        <div class="home-copy">
          <p class="home-kicker">Stories &amp; News</p>
          <h2>Life in the <strong>communities</strong> we serve.</h2>
          <p>Meet the people and see the everyday work behind stronger households and thriving communities.</p>
        </div>
        <a class="home-link" routerLink="/news-stories">Explore stories <span class="arrow" aria-hidden="true"></span></a>
      </div>
      <div class="home-stories__grid" appReveal>
        <figure class="home-stories__card home-stories__card--video">
          <div class="home-stories__media home-stories__media--video">
            <heco-photo kind="video" src="assets/videos/community-video.mp4" poster="assets/images/pages/home/stories/community-video-poster.jpg" label="COMMUNITY-VIDEO"></heco-photo>
          </div>
          <figcaption class="home-stories__caption">
            <p class="home-stories__eyebrow">Watch</p>
            <h3>A glimpse of community life</h3>
            <a routerLink="/news-stories">More stories <span class="arrow" aria-hidden="true"></span></a>
          </figcaption>
        </figure>
        <figure class="home-stories__card">
          <div class="home-stories__media">
            <heco-photo src="assets/images/pages/home/stories/children-image.jpg" label="CHILDREN-IMAGE" focalPosition="center 40%"></heco-photo>
          </div>
          <figcaption class="home-stories__caption">
            <p class="home-stories__eyebrow">Learning</p>
            <h3>Every child deserves the chance to learn</h3>
            <a routerLink="/news-stories">See the photo gallery <span class="arrow" aria-hidden="true"></span></a>
          </figcaption>
        </figure>
        <figure class="home-stories__card">
          <div class="home-stories__media">
            <heco-photo src="assets/images/pages/home/stories/community-image.jpg" label="COMMUNITY-IMAGE" focalPosition="center 40%"></heco-photo>
          </div>
          <figcaption class="home-stories__caption">
            <p class="home-stories__eyebrow">Livelihoods</p>
            <h3>Growing stronger together</h3>
            <a routerLink="/news-stories">See the photo gallery <span class="arrow" aria-hidden="true"></span></a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="home-band home-involved">
    <div class="container home-split home-split--reverse">
      <div class="home-frame home-frame--portrait" appReveal>
        <heco-photo src="assets/images/pages/home/get-involved/get-involved-image.jpg" label="GET-INVOLVED-HERO" focalPosition="center 42%"></heco-photo>
      </div>
      <div class="home-copy" appReveal data-delay="1">
        <p class="home-kicker">Get Involved</p>
        <h2>Be part of building stronger households and brighter futures.</h2>
        <p>Partner with HECO, volunteer your skills, or support our work. Every contribution strengthens a household and gives a child a better chance.</p>
        <div class="home-actions">
          <a routerLink="/get-involved">Partner with HECO</a>
          <a routerLink="/volunteer">Volunteer</a>
          <a routerLink="/donate">Support our work</a>
        </div>
      </div>
    </div>
  </section>

  <section class="home-close" appReveal>
    <div class="container home-close__inner">
      <p class="home-kicker">Together For Change</p>
      <h2>Together, we can build stronger households and brighter futures.</h2>
      <p>Be part of a community-centred approach that creates opportunities for families and children in Mityana District.</p>
      <div class="home-close__actions">
        <a class="btn btn--blue" routerLink="/donate">Support Our Work</a>
        <a class="btn btn--outline-light" routerLink="/get-involved">Partner With HECO</a>
      </div>
    </div>
  </section>
  `
})
export class HomeComponent {
  private readonly panelImages: Record<string, string> = {
    'household-empowerment': 'assets/images/pages/home/programme-panels/household-empowerment.jpg',
    'sustainable-livelihoods': 'assets/images/pages/home/programme-panels/sustainable-livelihoods.jpg',
    'agriculture': 'assets/images/pages/home/programme-panels/agriculture.jpg',
    'education-support': 'assets/images/pages/home/programme-panels/education-support.jpg',
    'capacity-building': 'assets/images/pages/home/programme-panels/capacity-building.jpg',
    'financial-literacy': 'assets/images/pages/home/programme-panels/financial-literacy.jpg'
  };
  stages = [
    { n: '01', title: 'Assessment and Planning', body: 'We listen to households, identify strengths and priorities, and plan together.' },
    { n: '02', title: 'Community Engagement and Implementation', body: 'Families, schools, local leaders and partners put agreed activities into practice.' },
    { n: '03', title: 'Monitoring and Sustainability', body: 'Progress is reviewed with the community and approaches are strengthened for lasting change.' }
  ];
  panelProgrammes = PROGRAMMES.slice(0, 6);
  activePanel = -1;
  timeline = TIMELINE;
  panelImage(slug: string): string {
    const image = this.panelImages[slug];
    if (!image) throw new Error(`Missing home programme panel image for "${slug}".`);
    return image;
  }
  setActivePanel(index: number) { this.activePanel = index; }
}
