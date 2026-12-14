import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { VALUES } from './site-content';

@Component({
  selector: 'heco-vision',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Our Purpose</p>
      <h1 class="anim anim-2">Our Vision. Our Mission. Our Commitment.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">The future HECO works towards, and the way we work to reach it.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/vision-mission/hero/vision-mission-hero.jpg" label="VISION-MISSION-HERO"></heco-photo></div>
    </div>
  </section>

  <!-- VISION -->
  <section class="section">
    <div class="container split">
      <div appReveal>
        <p class="eyebrow">Our Vision</p>
        <blockquote style="font-size:clamp(26px,3.2vw,42px);font-weight:800;line-height:1.25;letter-spacing:-1px;margin:0 0 26px">
          “Communities that meet children's educational and developmental needs, fostering a strong, skilled and self-reliant generation.”
        </blockquote>
        <p class="muted">This is the future HECO seeks to contribute towards, communities where every child has the support they need to learn, grow and become part of a skilled, self-reliant generation.</p>
      </div>
      <div appReveal data-delay="1">
        <div class="heco-photo heco-photo--tall"><heco-photo src="assets/images/pages/vision-mission/vision/children-vision.jpg" label="VISION-IMAGE"></heco-photo></div>
        <p class="photo-caption">Children and education in the community.</p>
      </div>
    </div>
  </section>

  <!-- MISSION -->
  <section class="section section--soft">
    <div class="container split split--reverse">
      <div class="split__media" appReveal>
        <div class="heco-photo heco-photo--tall"><heco-photo src="assets/images/pages/vision-mission/mission/household-mission.jpg" label="MISSION-IMAGE"></heco-photo></div>
      </div>
      <div class="split__body" appReveal data-delay="1">
        <p class="eyebrow">Our Mission</p>
        <p style="font-size:clamp(18px,2vw,24px);font-weight:600;line-height:1.5">
          “To strengthen community-based systems that enable vulnerable children and families
          to access education, healthcare and economic opportunities through locally led,
          sustainable solutions.”
        </p>
        <p class="muted" style="margin-top:22px">Our mission guides everything we do, from household empowerment to community leadership.</p>
        <div class="split__foot"><a class="text-link" routerLink="/our-approach">See our approach <span class="arrow" aria-hidden="true"></span></a></div>
      </div>
    </div>
  </section>

  <!-- VALUES -->
  <section class="section">
    <div class="container">
      <div style="max-width:640px;margin-bottom:44px" appReveal>
        <p class="eyebrow">Our Values</p>
        <h2>Five values that guide our work.</h2>
      </div>
      <div class="values" appReveal>
        @for (v of values; track v.title) {
          <div class="value"><h3>{{ v.title }}</h3><p>{{ v.body }}</p></div>
        }
      </div>
    </div>
  </section>

  <!-- LONG-TERM DIRECTION -->
  <section class="cta">
    <div class="container cta__inner">
      <p class="eyebrow">Long-Term Direction</p>
      <h2>Locally led. Sustainable. Household-centred.</h2>
      <p>
        HECO is committed to household empowerment that is led by the community and designed
        to last. We distinguish clearly between our aspirations and what has been achieved,
        sharing verified progress as it happens, and learning publicly along the way.
      </p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/get-involved">Get Involved <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/our-work">Our Work</a>
      </div>
    </div>
  </section>
  `
})
export class VisionComponent {
  values = VALUES;
}
