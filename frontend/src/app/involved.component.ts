import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';

@Component({
  selector: 'heco-involved',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Get Involved</p>
      <h1 class="anim anim-2">Be Part of the Change.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">
        Join HECO in strengthening households and supporting children's futures.
      </p>
      </div>
      <div class="hero__media"><heco-photo
        src="assets/images/pages/get-involved/hero/family-outside-home.jpg"
        alt="Family members seated together outside their home."></heco-photo></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="editorial-section-heading" appReveal>
        <p class="eyebrow">Take Part</p>
        <h2>Bring your time, skills or support.</h2>
        <p class="lead">
          HECO's work depends on partners, volunteers, skilled people and engaged communities.
          Whether you represent an organisation, have time to give, professional skills to share,
          or simply want to support our mission, there is a way to contribute.
        </p>
      </div>

      <div class="editorial-card-grid">
        <article class="editorial-card" id="partner" appReveal data-delay="0">
          <div class="editorial-card__media">
            <heco-photo
              src="assets/images/pages/get-involved/take-part/partnership-household-visit.jpg"
              alt="A household visit with a family in their community."></heco-photo>
            <span class="editorial-card__image-label">Partnership</span>
          </div>
          <div class="editorial-card__body">
            <p class="editorial-card__eyebrow">Work together</p>
            <h3>Partner With HECO</h3>
            <p>
              We welcome NGOs, schools, health services, faith communities and organisations
              ready to share expertise and connect households to wider opportunities.
            </p>
            <div class="editorial-card__links">
              <a class="editorial-card__link" routerLink="/contact">Start a conversation <span class="arrow" aria-hidden="true"></span></a>
            </div>
          </div>
        </article>

        <article class="editorial-card" id="skills" appReveal data-delay="1">
          <div class="editorial-card__media">
            <heco-photo
              src="assets/images/pages/get-involved/take-part/volunteer-field-work.jpg"
              alt="A child helping with a household task outdoors."></heco-photo>
            <span class="editorial-card__image-label">Time and expertise</span>
          </div>
          <div class="editorial-card__body">
            <p class="editorial-card__eyebrow">Give what you can</p>
            <h3>Volunteer or share your skills</h3>
            <p>
              Offer time for community activities, or bring practical and professional skills
              in education, health, agriculture, finance, communications or project work.
            </p>
            <div class="editorial-card__links">
              <a class="editorial-card__link" routerLink="/volunteer">Apply to volunteer <span class="arrow" aria-hidden="true"></span></a>
              <a class="editorial-card__link" routerLink="/volunteer">Share your skills <span class="arrow" aria-hidden="true"></span></a>
            </div>
          </div>
        </article>

        <article class="editorial-card" id="pray" appReveal data-delay="2">
          <div class="editorial-card__media">
            <heco-photo
              src="assets/images/pages/get-involved/take-part/support-prayer.jpg"
              alt="A family sharing a moment of prayer and encouragement together."></heco-photo>
            <span class="editorial-card__image-label">Support and prayer</span>
          </div>
          <div class="editorial-card__body">
            <p class="editorial-card__eyebrow">Stand with families</p>
            <h3>Support or pray with us</h3>
            <p>
              Contributions help fund household empowerment, education, agriculture and
              community development. Prayer partners are also welcome to stand with families.
            </p>
            <div class="editorial-card__links">
              <a class="editorial-card__link" routerLink="/our-work">Explore our work <span class="arrow" aria-hidden="true"></span></a>
              <a class="editorial-card__link" routerLink="/contact">Pray with us <span class="arrow" aria-hidden="true"></span></a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Ready to make a difference?</h2>
      <p>Reach out to HECO to discuss partnerships, volunteering, skills-sharing or supporting our work.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/contact">Contact HECO <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/volunteer">Volunteer</a>
      </div>
    </div>
  </section>
  `
})
export class InvolvedComponent {}
