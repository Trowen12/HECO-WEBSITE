import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { TIMELINE, VALUES } from './site-content';

@Component({
  selector: 'heco-about',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <!-- HERO -->
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Who We Are</p>
      <h1 class="anim anim-2">Working alongside households and communities to create opportunities for children and families.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">
        A community-based organisation rooted in Mityana District, Uganda, <strong>strengthening
        households</strong> so children can learn, grow and thrive.
      </p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/who-we-are/hero/family-outside-home.jpg" label="WHO-WE-ARE-HERO"></heco-photo></div>
    </div>
  </section>

  <!-- OUR STORY -->
  <section class="section" id="our-story">
    <div class="container split">
      <div class="split__media" appReveal>
        <div class="heco-photo heco-photo--tall"><heco-photo src="assets/images/pages/who-we-are/our-story/two-boys-outside-home.jpg" label="WHO-WE-ARE-IMAGE"></heco-photo></div>
      </div>
      <div class="split__body" appReveal data-delay="1">
        <p class="eyebrow">Our Story</p>
        <h2>Communities are best transformed when households are empowered.</h2>
        <p>
          Hope Empowerment Community Organization (HECO) was legally registered in 2025 as
          Hope Empowerment Community Based Organization (CBO).
        </p>
        <p>
          Working with vulnerable children and families revealed how the challenges children
          experience are connected to pressures within struggling households, and that
          <strong>lasting change begins at home.</strong>
        </p>
        <p>
          From this understanding, HECO developed a household-centred approach: strengthen the
          <strong>family, and the child's world strengthens with it.</strong>
        </p>
        <p class="muted"><strong>Registered:</strong> 2025<br><strong>Location:</strong> Mityana District, Uganda</p>
        <div class="split__foot"><a class="text-link" routerLink="/vision-mission">Our vision & mission <span class="arrow" aria-hidden="true"></span></a></div>
      </div>
    </div>
  </section>

  <div class="section founder-message" id="founder-message" role="region" aria-labelledby="founder-message-title">
    <div class="container split">
      <div class="split__media founder-message__media" appReveal>
        <div class="heco-photo founder-message__photo">
          <heco-photo src="assets/images/pages/who-we-are/founder/henry-tumwesigye.jpeg" label="FOUNDER-PORTRAIT" alt="Portrait of Henry Tumwesigye, founder of HECO"></heco-photo>
        </div>
      </div>
      <div class="split__body founder-message__copy" appReveal data-delay="1">
        <p class="eyebrow">A Message from Our Founder</p>
        <h2 id="founder-message-title">Recognising the potential in every person.</h2>
        <p>
          Hope Empowerment Community Organisation was established from a belief that communities
          lack access to opportunity, not ability.
        </p>
        <p>
          I believe every person has potential, gifts and abilities that can be nurtured and
          developed. Sometimes, what people need is not someone to define their future for them,
          but an opportunity, encouragement and an environment in which they can discover and use
          what they already have.
        </p>
        <p>
          Through HECO, we seek to work alongside households and communities, supporting practical
          opportunities in education, livelihoods and household development.
        </p>
        <p>
          Our journey is still growing. We are starting with households, learning from communities
          and building an approach that recognises human potential and encourages people to become
          active participants in shaping their own futures.
        </p>
        <p class="founder-message__signature">
          <strong>Henry Tumwesigye</strong><br>
          Founder, Hope Empowerment Community Organisation (HECO)
        </p>
        <p class="founder-message__verse">
          <em>“Each of you should use whatever gift you have received to serve others, as faithful
          stewards of God's grace in its various forms.”</em><br>
          <em>1 Peter 4:10 (NIV)</em>
        </p>
        <p class="founder-message__tagline"><em>Empowering for Generations</em></p>
      </div>
    </div>
  </div>

  <!-- WHY HECO EXISTS -->
  <section class="section" id="why-heco-exists">
    <div class="container">
      <div class="split">
        <div appReveal>
          <p class="eyebrow">Why HECO Exists</p>
          <h2>Children cannot thrive when their households are struggling.</h2>
          <p class="muted">
            A child's education, health and development depend heavily on the stability,
            income and decision-making of their household. When households are under pressure,
            children pay the price: missed school, poor nutrition, lost opportunity.
          </p>
          <p class="muted">
            HECO exists to strengthen the household as a system, working with families,
            schools and community structures so that support is local, lasting and led by
            the community itself.
          </p>
        </div>
        <div appReveal data-delay="1">
          <div class="media-stack">
            <div class="media-stack__main"><div class="heco-photo heco-photo--tall"><heco-photo src="assets/images/pages/who-we-are/why-heco-exists/community-image.jpg" label="COMMUNITY-IMAGE"></heco-photo></div></div>
            <div class="media-stack__sub"><div class="heco-photo heco-photo--square"><heco-photo src="assets/images/pages/who-we-are/why-heco-exists/children-image.jpg" label="CHILDREN-IMAGE"></heco-photo></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- COMMUNITY-CENTRED WORK -->
  <section class="section about-community" id="who-we-work-with">
    <div class="container about-community__container">
      <div class="about-community__intro" appReveal>
        <div class="about-community__copy">
          <p class="eyebrow">Community-Centred Work</p>
          <h2>Working with the <strong>structures communities already have</strong>.</h2>
          <p class="lead">HECO does not arrive with pre-packaged solutions. We work alongside households, parents, teachers, local leaders and existing community structures, building on local knowledge and strengthening what is already there.</p>
        </div>
        <a class="about-community__link" routerLink="/our-work">
          Explore Our Work <span class="arrow" aria-hidden="true"></span>
        </a>
      </div>
      <div class="about-community__gallery" appReveal>
        <figure class="about-community__photo about-community__photo--main">
          <div class="about-community__image"><heco-photo src="assets/images/pages/who-we-are/community-centred-work/community-image.jpg" label="COMMUNITY-IMAGE"></heco-photo></div>
          <figcaption class="about-community__caption">
            <span>Community-led action</span>
            <strong>Growing local opportunity together</strong>
          </figcaption>
        </figure>
        <figure class="about-community__photo about-community__photo--home">
          <div class="about-community__image"><heco-photo src="assets/images/pages/who-we-are/community-centred-work/field-work-image.jpg" label="FIELD-WORK-IMAGE"></heco-photo></div>
          <figcaption class="about-community__caption">
            <span>Everyday care</span>
            <strong>Care starts at home</strong>
          </figcaption>
        </figure>
        <figure class="about-community__photo about-community__photo--family">
          <div class="about-community__image"><heco-photo src="assets/images/pages/who-we-are/community-centred-work/family-image.jpg" label="FAMILY-IMAGE"></heco-photo></div>
          <figcaption class="about-community__caption">
            <span>Children and families</span>
            <strong>Children growing together</strong>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- VISION & MISSION (preview) -->
  <section class="section section--soft about-vision">
    <div class="container">
      <div appReveal style="max-width:720px;margin:0 auto;text-align:center">
        <p class="eyebrow" style="justify-content:center">Vision & Mission</p>
        <blockquote class="about-vision__quote">
          “Communities that meet children's educational and developmental needs, fostering a strong, skilled and self-reliant generation.”
        </blockquote>
        <a class="btn btn--blue" routerLink="/vision-mission">Read our full vision & mission <span class="arrow" aria-hidden="true"></span></a>
      </div>
    </div>
  </section>

  <!-- VALUES -->
  <section class="section" id="our-values">
    <div class="container">
      <div style="max-width:640px;margin-bottom:44px" appReveal>
        <p class="eyebrow">Our Values</p>
        <h2>What guides how we work.</h2>
      </div>
      <div class="values" appReveal>
        @for (v of values; track v.title) {
          <div class="value"><h3>{{ v.title }}</h3><p>{{ v.body }}</p></div>
        }
      </div>
    </div>
  </section>

  <!-- WHERE WE WORK -->
  <section class="section" id="where-we-work">
    <div class="container split">
      <div appReveal>
        <p class="eyebrow">Where We Work</p>
        <h2>Rooted in Mityana, Uganda.</h2>
        <p class="muted">
          HECO's area of operation is Mityana District in Central Uganda, a region where
          strengthening households directly supports children's education and development.
          Our office address and precise location details will be published once verified.
        </p>
        <div class="split__foot"><a class="text-link" routerLink="/contact">Get in touch <span class="arrow" aria-hidden="true"></span></a></div>
      </div>
      <div appReveal data-delay="1">
        <div class="heco-photo heco-photo--wide" style="border-radius:8px"><heco-photo src="assets/images/pages/who-we-are/where-we-work/mityana-image.jpg" label="MITYANA-IMAGE"></heco-photo></div>
      </div>
    </div>
  </section>

  <!-- JOURNEY -->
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

  <!-- CLOSING CTA -->
  <section class="cta">
    <div class="container cta__inner">
      <h2>Want to understand how we work?</h2>
      <p>Explore our approach, our programmes, or reach out. We'd love to connect.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/our-work">Explore Our Work <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/get-involved">Get Involved</a>
      </div>
    </div>
  </section>
  `
})
export class AboutComponent {
  values = VALUES;
  timeline = TIMELINE;
}
