import { Component, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { PROGRAMMES, Programme, WORK_AREAS, WorkArea } from './site-content';
import { Subscription } from 'rxjs';

type ProgrammeSectionPhoto = {
  src: string;
  alt: string;
};

const PROGRAMME_SECTION_PHOTOS: Record<string, Record<string, ProgrammeSectionPhoto>> = {
  'household-empowerment': {
    'why-it-matters': {
      src: 'assets/images/pages/who-we-are/community-centred-work/background.jpg',
      alt: 'A community worker meets a child and her grandparents outside their home.'
    },
    'how-we-work': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'Community members take part in a practical planning session.'
    },
    'building-capacity': {
      src: 'assets/images/pages/programmes/household-empowerment/building-capacity/section-image.jpg',
      alt: 'A household participant completes a form during a mentoring session.'
    },
    'the-outcome': {
      src: 'assets/images/pages/our-approach/programme-areas/family-outdoors.jpg',
      alt: 'A mentor stands with children outside a community building.'
    }
  },
  'sustainable-livelihoods': {
    'the-opportunity': {
      src: 'assets/images/pages/home/programme-panels/sustainable-livelihoods.jpg',
      alt: 'A market vendor displays fresh produce at her stall.'
    },
    'skills-and-mentorship': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'A community worker leads a practical learning session.'
    },
    'household-resilience': {
      src: 'assets/images/pages/who-we-are/community-centred-work/background.jpg',
      alt: 'A community worker meets a child and her grandparents outside their home.'
    }
  },
  agriculture: {
    'why-agriculture': {
      src: 'assets/images/pages/programmes/agriculture/practical-skills/section-image.jpg',
      alt: 'Two farmers work together in a cultivated field.'
    },
    'practical-skills': {
      src: 'assets/images/pages/home/programme-panels/agriculture.jpg',
      alt: 'Schoolchildren tend crops in a garden.'
    },
    'from-farm-to-table': {
      src: 'assets/images/pages/home/programme-panels/sustainable-livelihoods.jpg',
      alt: 'A market vendor displays fresh produce at her stall.'
    }
  },
  'education-support': {
    'the-goal': {
      src: 'assets/images/pages/home/programme-panels/education-support.jpg',
      alt: 'Two schoolboys stand together outside their school.'
    },
    'parent-and-community-involvement': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'Community members take part in a school-based discussion.'
    },
    'long-term-view': {
      src: 'assets/images/pages/home/programme-panels/capacity-building.jpg',
      alt: 'Children study together by lamplight.'
    }
  },
  'capacity-building': {
    'who-benefits': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'Community members gather for a practical learning session.'
    },
    'how-it-works': {
      src: 'assets/images/pages/programmes/agriculture/practical-skills/section-image.jpg',
      alt: 'Farmers practice planting techniques in a field.'
    },
    'local-ownership': {
      src: 'assets/images/pages/home/programme-panels/agriculture.jpg',
      alt: 'Schoolchildren work together in a community garden.'
    }
  },
  'financial-literacy': {
    'the-need': {
      src: 'assets/images/pages/our-approach/programme-areas/community-gathering.jpg',
      alt: 'Community members review money and records together.'
    },
    'what-we-cover': {
      src: 'assets/images/pages/programmes/household-empowerment/building-capacity/section-image.jpg',
      alt: 'A participant completes a form during a household planning session.'
    },
    'the-link': {
      src: 'assets/images/pages/home/programme-panels/financial-literacy.jpg',
      alt: 'Community members discuss household finances around a table.'
    }
  },
  'community-leadership': {
    'why-leadership': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'Community members meet to discuss local development.'
    },
    participation: {
      src: 'assets/images/pages/programmes/household-empowerment/how-we-work/section-image.jpg',
      alt: 'Community members take part in a group discussion.'
    },
    accountability: {
      src: 'assets/images/pages/our-approach/programme-areas/community-gathering.jpg',
      alt: 'Community members review shared financial records at a meeting.'
    }
  },
  'child-development': {
    'the-whole-child': {
      src: 'assets/images/pages/home/programme-panels/capacity-building.jpg',
      alt: 'Children study together by lamplight.'
    },
    'household-connection': {
      src: 'assets/images/pages/who-we-are/community-centred-work/background.jpg',
      alt: 'A community worker meets a child and her grandparents outside their home.'
    },
    'community-support': {
      src: 'assets/images/pages/our-approach/programme-areas/family-outdoors.jpg',
      alt: 'A mentor spends time with children in their community.'
    }
  },
  'health-wellbeing': {
    'awareness-first': {
      src: 'assets/images/pages/home/approach/approach-image.jpg',
      alt: 'Community members take part in an information session.'
    },
    partnership: {
      src: 'assets/images/pages/programmes/household-empowerment/how-we-work/section-image.jpg',
      alt: 'Community members and local partners meet together.'
    },
    'the-link-to-education': {
      src: 'assets/images/pages/home/programme-panels/education-support.jpg',
      alt: 'Schoolboys stand together outside their school.'
    }
  }
};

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
          @let sectionPhoto = programmeSectionPhoto(p.slug, s.eyebrow, s.sourceSlug);
          <article class="feature" [class.feature--reverse]="i % 2 === 1" [class.feature--compact]="i === p.sections.length - 1" appReveal>
            <div class="feature__media">
              <div class="heco-photo" [class.heco-photo--wide]="i !== p.sections.length - 1" [class.heco-photo--tall]="i === p.sections.length - 1">
                <heco-photo [src]="sectionPhoto.src" [alt]="sectionPhoto.alt"></heco-photo>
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
  workArea: WorkArea | undefined;
  related: Programme[] = [];

  constructor() {
    this.subscription = this.route.paramMap.subscribe(params => this.load(params.get('slug') ?? ''));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  programmeHeroImage(_slug: string): string {
    return this.workArea?.image ?? 'assets/images/pages/our-work/hero/programme-hero.jpg';
  }

  programmeSectionPhoto(slug: string, eyebrow: string, sourceSlug?: string): ProgrammeSectionPhoto {
    const section = eyebrow.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const photo = PROGRAMME_SECTION_PHOTOS[sourceSlug ?? slug]?.[section];
    if (!photo) {
      throw new Error(`Missing programme section photo for ${sourceSlug ?? slug}/${section}.`);
    }
    return photo;
  }

  relatedProgrammeImage(slug: string, relatedSlug: string): string {
    if (this.workArea) {
      return WORK_AREAS.find(area => area.slug === relatedSlug)?.image
        ?? 'assets/images/pages/our-work/hero/programme-hero.jpg';
    }
    return `assets/images/pages/programmes/${slug}/related-programmes/${relatedSlug}.jpg`;
  }

  programmeCtaBackground(slug: string): string {
    if (this.workArea) {
      return `url("/${this.workArea.image}")`;
    }
    return `url("/assets/images/pages/programmes/${slug}/cta/background.jpg")`;
  }

  private load(slug: string) {
    this.workArea = WORK_AREAS.find(area => area.slug === slug);
    this.programme = this.workArea
      ? {
          slug: this.workArea.slug,
          index: '01',
          title: this.workArea.title,
          tag: this.workArea.tag,
          intro: this.workArea.intro,
          summary: this.workArea.summary,
          sections: this.workArea.programmes.flatMap(programme =>
            programme.sections.map(section => ({ ...section, sourceSlug: programme.slug }))
          )
        }
      : PROGRAMMES.find(p => p.slug === slug);
    if (this.programme) {
      if (this.workArea) {
        this.related = WORK_AREAS.filter(area => area.slug !== slug).slice(0, 2).map(area => ({
            slug: area.slug,
            title: area.title,
            tag: area.tag,
            summary: area.summary,
            intro: area.intro,
            index: '01',
            sections: []
          }));
      } else {
        const others = PROGRAMMES.filter(p => p.slug !== slug);
        this.related = [
          others[(PROGRAMMES.indexOf(this.programme) + 1) % others.length],
          others[(PROGRAMMES.indexOf(this.programme) + 2) % others.length]
        ].slice(0, 3);
      }
    } else {
      this.related = [];
    }
  }

}
