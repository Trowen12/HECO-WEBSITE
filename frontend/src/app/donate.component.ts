import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { CONTACT, PROGRAMMES } from './site-content';

@Component({
  selector: 'heco-donate',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <!-- HERO -->
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="eyebrow hero__eyebrow anim anim-1">Support Our Work</p>
        <h1 class="anim anim-2">Your Support Can Help Strengthen Households and Communities.</h1>
        <p class="hero__lead anim anim-3" style="max-width:52ch">
          Every contribution helps HECO empower families and give children in Mityana District a better chance.
        </p>
        <div class="hero__actions anim anim-4">
          <a class="btn btn--blue btn--lg" href="#donate">Make a Donation <span class="arrow arrow--down" aria-hidden="true"></span></a>
          <a class="btn btn--outline-dark btn--lg" routerLink="/contact">Contact Us</a>
        </div>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/donate/hero/donation-hero.jpg" label="DONATE-HERO"></heco-photo></div>
    </div>
  </section>

  <!-- WHY SUPPORT HECO -->
  <section class="section">
    <div class="container">
      <div class="split">
        <div appReveal>
          <p class="eyebrow">Why Support HECO</p>
          <h2>A community-based approach that lasts.</h2>
          <p class="lead">
            HECO is registered and rooted in Mityana District. We work through local structures,
            train community members, and build systems designed to continue long after any
            single project ends. Supporting HECO means investing in locally led, sustainable
            development, not temporary aid.
          </p>
          <div class="split__foot">
            <a class="text-link" routerLink="/who-we-are">More about HECO <span class="arrow" aria-hidden="true"></span></a>
          </div>
        </div>
        <div appReveal data-delay="1">
          <div class="heco-photo heco-photo--tall"><heco-photo src="assets/images/pages/donate/why-support/supporting-households.jpg" label="DONATE-IMAGE"></heco-photo></div>
        </div>
      </div>
    </div>
  </section>

  <!-- MAKE A DONATION -->
  <section class="section section--soft section--lined" id="donate">
    <div class="container">
      <div style="max-width:680px;margin-bottom:48px" appReveal>
        <p class="eyebrow">Make a Donation</p>
        <h2>Ways to support HECO.</h2>
        <p class="lead" style="margin:0">
          HECO is preparing secure online donation processing with an authorised payment
          provider. Until it is live, contributions and donation enquiries are handled
          directly by our team.
        </p>
      </div>

      <div class="grid-2" style="gap:24px" appReveal>
        <div class="donation-option">
          <h3>Online Donation</h3>
          <p class="muted">
            Secure online giving is being configured and is not yet enabled. We will never ask
            for card details through this website.
          </p>
          <span class="btn btn--blue" style="opacity:.55;cursor:not-allowed" aria-disabled="true">Coming Soon</span>
        </div>
        <div class="donation-option">
          <h3>Other Ways to Give</h3>
          <p class="muted">
            To make a contribution or ask about verified donation channels, contact HECO
            directly. Our team will confirm authorised methods and provide verified details.
          </p>
          <a class="btn btn--blue" routerLink="/contact">Contact HECO <span class="arrow" aria-hidden="true"></span></a>
        </div>
      </div>

      <p class="form-note" style="margin-top:28px">
        <strong>Transparency:</strong> HECO is committed to accountability. We share verified
        progress publicly and welcome questions about how contributions are used.
      </p>
    </div>
  </section>

  <!-- WHERE SUPPORT CONTRIBUTES -->
  <section class="section donation-programmes">
    <div class="container">
      <div class="donation-programmes__heading" appReveal>
        <div>
          <p class="eyebrow">Where Support Contributes</p>
          <h2>Our programme areas.</h2>
        </div>
        <p class="donation-programmes__intro">
          Explore the locally led programmes supporting households, children and communities
          across Mityana District.
        </p>
      </div>
      <div class="story-grid">
        @for (p of programmes; track p.slug) {
          <a class="story-card" [routerLink]="['/our-work', p.slug]" style="text-decoration:none" appReveal [attr.data-delay]="$index % 3">
            <div class="heco-photo heco-photo--wide"><heco-photo [src]="programmeAreaImage(p.slug)" [label]="p.slug.toUpperCase() + '-IMAGE'"></heco-photo></div>
            <div class="story-card__body">
              <p class="story-card__meta">{{ p.tag }}</p>
              <h3>{{ p.title }}</h3>
              <p>{{ p.summary }}</p>
            </div>
          </a>
        }
      </div>
    </div>
  </section>

  <!-- TRUST & CONTACT -->
  <section class="section section--soft">
    <div class="container" style="max-width:820px" appReveal>
      <div class="grid-2">
        <div>
          <h3>Trust &amp; Transparency</h3>
          <p class="muted">
            HECO is a registered Community-Based Organisation working in Mityana District.
            We are committed to transparency and accountability, and we publish verified
            progress as it happens.
          </p>
        </div>
        <div>
          <h3>Contact HECO</h3>
          <p class="muted">
            {{ contact.org }}<br>
            {{ contact.location }}<br>
            <a href="mailto:{{ contact.email }}" style="color:var(--blue-dark);font-weight:600">{{ contact.email }}</a>
          </p>
          <a class="btn btn--blue" routerLink="/contact" style="margin-top:8px">Get in Touch <span class="arrow" aria-hidden="true"></span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Help strengthen households and communities.</h2>
      <p>Speak with HECO about verified support options and partnerships for local, sustainable impact.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/contact">Contact HECO <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/get-involved">Get Involved</a>
      </div>
    </div>
  </section>
  `
})
export class DonateComponent {
  programmes = PROGRAMMES;
  contact = CONTACT;
  programmeAreaImage(slug: string): string {
    return `assets/images/pages/donate/programme-areas/${slug}.jpg`;
  }
}
