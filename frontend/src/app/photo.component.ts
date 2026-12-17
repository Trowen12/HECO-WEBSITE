import { Component, Input } from '@angular/core';

const PHOTO_SOURCES: Record<string, { src: string; alt: string }> = {
  'HERO-IMAGE': {
    src: 'assets/images/pages/home/hero/hero-image.jpg',
    alt: 'An adult walking with children along a village path.'
  },
  'ABOUT-IMAGE': {
    src: 'assets/images/pages/home/about/about-image.jpg',
    alt: 'Two schoolboys standing together outside a wooden building.'
  },
  'PILOT-IMAGE': {
    src: 'assets/images/pages/home/pilot/pilot-image.jpg',
    alt: 'Children with bicycles on a rural road.'
  },
  'HOUSEHOLD-EMPOWERMENT-IMAGE': {
    src: 'assets/images/pages/who-we-are/community-centred-work/background.jpg',
    alt: 'A HECO community worker standing with a child and her grandparents.'
  },
  'SUSTAINABLE-LIVELIHOODS-IMAGE': {
    src: 'assets/images/pages/news-stories/hero/stories-hero.jpg',
    alt: 'A market vendor standing at a produce stall.'
  },
  'AGRICULTURE-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/community-image.jpg',
    alt: 'Schoolchildren tending a garden.'
  },
  'EDUCATION-SUPPORT-IMAGE': {
    src: 'assets/images/pages/home/about/about-image.jpg',
    alt: 'Two schoolboys standing together outside a wooden building.'
  },
  'CAPACITY-BUILDING-IMAGE': {
    src: 'assets/images/pages/home/approach/approach-image.jpg',
    alt: 'A community worker leading a practical household learning session.'
  },
  'FINANCIAL-LITERACY-IMAGE': {
    src: 'assets/images/pages/home/programme-panels/financial-literacy.jpg',
    alt: 'Community members gathered together outside a home.'
  },
  'COMMUNITY-LEADERSHIP-IMAGE': {
    src: 'assets/images/pages/who-we-are/hero/who-we-are-hero.jpg',
    alt: 'Children and community members gathered at a water point.'
  },
  'CHILD-DEVELOPMENT-IMAGE': {
    src: 'assets/images/pages/news-stories/featured/featured-story.jpg',
    alt: 'Children studying together by lamplight.'
  },
  'HEALTH-WELLBEING-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/children-image.jpg',
    alt: 'A child standing outdoors.'
  },
  'OUR-APPROACH-HERO': {
    src: 'assets/images/pages/home/approach/approach-image.jpg',
    alt: 'Community members gathered together outside a home.'
  },
  'APPROACH-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/community-image.jpg',
    alt: 'Schoolchildren tending a garden.'
  },
  'DONATE-HERO': {
    src: 'assets/images/pages/get-involved/hero/family-outside-home.jpg',
    alt: 'A community worker standing with children outside their home.'
  },
  'DONATE-IMAGE': {
    src: 'assets/images/pages/donate/why-support/supporting-households.jpg',
    alt: 'Two schoolboys standing together outside a wooden building.'
  },
  'GET-INVOLVED-HERO': {
    src: 'assets/images/pages/news-stories/gallery/gallery-01.jpg',
    alt: 'Schoolchildren standing outside a wooden building.'
  },
  'PARTNERSHIP-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/community-image.jpg',
    alt: 'Schoolchildren tending a garden.'
  },
  'VOLUNTEER-IMAGE': {
    src: 'assets/images/pages/news-stories/gallery/community-learning.jpg',
    alt: 'Community members taking part in a learning session.'
  },
  'SKILLS-IMAGE': {
    src: 'assets/images/pages/news-stories/hero/stories-hero.jpg',
    alt: 'A market vendor standing at a produce stall.'
  },
  'PRAYER-IMAGE': {
    src: 'assets/images/pages/news-stories/featured/featured-story.jpg',
    alt: 'Children studying together by lamplight.'
  },
  'SUPPORT-IMAGE': {
    src: 'assets/images/pages/home/pilot/pilot-image.jpg',
    alt: 'Children with bicycles on a rural road.'
  },
  'OUR-WORK-HERO': {
    src: 'assets/images/pages/our-work/hero/programme-hero.jpg',
    alt: 'Schoolchildren standing outside a wooden building.'
  },
  'PROGRAMME-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/community-image.jpg',
    alt: 'Schoolchildren tending a garden.'
  },
  'CONTACT-HERO': {
    src: 'assets/images/pages/contact/hero/mityana-community.jpg',
    alt: 'A school building in a rural setting.'
  },
  'VISION-MISSION-HERO': {
    src: 'assets/images/pages/vision-mission/hero/vision-mission-hero.jpg',
    alt: 'Two schoolchildren standing together.'
  },
  'VISION-IMAGE': {
    src: 'assets/images/pages/vision-mission/vision/children-vision.jpg',
    alt: 'Two schoolboys standing together outside a wooden building.'
  },
  'MISSION-IMAGE': {
    src: 'assets/images/pages/vision-mission/mission/household-mission.jpg',
    alt: 'An adult walking with children along a village path.'
  },
  'VOLUNTEER-HERO': {
    src: 'assets/images/pages/get-involved/hero/family-outside-home.jpg',
    alt: 'A community worker standing with children outside their home.'
  },
  'WHO-WE-ARE-HERO': {
    src: 'assets/images/pages/who-we-are/hero/family-outside-home.jpg',
    alt: 'Family members seated together outside their home.'
  },
  'WHO-WE-ARE-IMAGE': {
    src: 'assets/images/pages/who-we-are/our-story/two-boys-outside-home.jpg',
    alt: 'Two boys sitting together outside their home.'
  },
  'COMMUNITY-IMAGE': {
    src: 'assets/images/pages/news-stories/gallery/community-cultivated-plot.jpg',
    alt: 'Community members working together in a cultivated plot.'
  },
  'CHILDREN-IMAGE': {
    src: 'assets/images/pages/news-stories/gallery/pupil-with-schoolbag.jpg',
    alt: 'A pupil points ahead while carrying a school bag.'
  },
  'FIELD-WORK-IMAGE': {
    src: 'assets/images/pages/news-stories/gallery/child-sweeping-at-home.jpg',
    alt: 'A child sweeps the ground outside a home.'
  },
  'FAMILY-IMAGE': {
    src: 'assets/images/pages/who-we-are/community/family-image.jpg',
    alt: 'Two children sitting together outdoors.'
  },
  'MITYANA-IMAGE': {
    src: 'assets/images/pages/who-we-are/where-we-work/mityana-image.jpg',
    alt: 'A school building in a rural setting.'
  },
  'STORIES-HERO': {
    src: 'assets/images/pages/news-stories/hero/sunset-landscape.jpg',
    alt: 'Sunset over a cultivated rural landscape.'
  },
  'FEATURED-STORY': {
    src: 'assets/images/pages/news-stories/gallery/two-boys-outside-home.jpg',
    alt: 'Two boys sitting together outside their home.'
  }
};

/**
 * Media slot. Uses `src` or an image assigned to `label`, otherwise renders
 * a neutral, monochrome placeholder with a filename-style label.
 *
 * Usage:
 *   <heco-photo label="HERO-IMAGE"></heco-photo>
 *   <heco-photo kind="video" src="assets/videos/community-video.mp4" label="COMMUNITY-VIDEO"></heco-photo>
 *   <heco-photo src="assets/images/pages/home/hero/hero-image.jpg" alt="..." label="HERO-IMAGE"></heco-photo>
 */
@Component({
  selector: 'heco-photo',
  standalone: true,
  template: `
    @if (resolvedSrc) {
      @if (kind === 'video') {
        <div class="video-player">
          <video #video [src]="resolvedSrc" [poster]="poster || null" playsinline preload="metadata"
                 [attr.aria-label]="label"
                 [style.object-position]="focalPosition"
                 (play)="isPlaying = true"
                 (ended)="isPlaying = false"
                 (error)="playbackError = 'Unable to load this video.'"
                 style="width:100%;height:100%;object-fit:cover"></video>
          @if (!isPlaying) {
            <button class="video-player__play" type="button" (click)="playVideo(video)"
                    [attr.aria-label]="'Play video: ' + label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>
            </button>
          }
          @if (playbackError) {
            <p class="video-player__error" role="alert">{{ playbackError }}</p>
          }
        </div>
      } @else {
        <img [src]="resolvedSrc" [alt]="resolvedAlt"
             [attr.loading]="isPriority ? 'eager' : 'lazy'"
             [attr.fetchpriority]="isPriority ? 'high' : 'auto'"
             decoding="async"
             [style.object-position]="focalPosition"
             style="width:100%;height:100%;object-fit:cover">
      }
    } @else {
      <div class="media-slot" [class.media-slot--video]="kind === 'video'" [class.media-slot--frameless]="frameless" role="img" [attr.aria-label]="label + ' placeholder'">
        <svg class="media-slot__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          @if (kind === 'video') {
            <rect x="3" y="5" width="18" height="14" rx="1.5"></rect>
            <path d="M10 9.5l5 2.75-5 2.75z" fill="currentColor" stroke="none"></path>
          } @else {
            <rect x="3" y="5" width="18" height="14" rx="1.5"></rect>
            <circle cx="9" cy="10" r="1.6"></circle>
            <path d="M5.5 17.5l4.5-4.5 3 3 3.5-3.5 2.5 2.5"></path>
          }
        </svg>
        <span class="media-slot__label">{{ label }}</span>
      </div>
    }
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .video-player { position: relative; width: 100%; height: 100%; }
    .video-player__play {
      position: absolute; top: 50%; left: 50%;
      display: grid; width: 76px; height: 76px;
      place-items: center;
      transform: translate(-50%, -50%);
      border: 2px solid rgba(255, 255, 255, .9);
      border-radius: 50%;
      background: rgba(16, 40, 60, .82);
      color: #fff;
      cursor: pointer;
      transition: background .2s ease, transform .2s ease;
    }
    .video-player__play:hover {
      transform: translate(-50%, -50%) scale(1.08);
      background: rgba(16, 40, 60, .96);
    }
    .video-player__play:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
    .video-player__play svg { width: 30px; height: 30px; fill: currentColor; }
    .video-player__error {
      position: absolute; right: 12px; bottom: 12px; left: 12px;
      margin: 0; padding: 8px 12px;
      background: rgba(16, 40, 60, .9); color: #fff;
      font-size: 14px; text-align: center;
    }
    .media-slot {
      width: 100%; height: 100%;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 14px;
      background: #fbfbfb;
      border: 1px solid #e4e4e4;
      color: #a8a8a8;
      text-align: center;
      padding: 24px;
    }
    .media-slot__icon { width: 44px; height: 44px; }
    .media-slot__label {
      font-size: 11px; font-weight: 600;
      letter-spacing: 2px; text-transform: uppercase;
      color: #9a9a9a;
    }
    .media-slot--frameless { border: 0; background: #f4f6f7; }
  `]
})
export class PhotoComponent {
  /** Path under src/assets, e.g. "assets/images/pages/home/hero/hero-image.jpg". */
  @Input() src = '';
  @Input() alt = '';
  get resolvedSrc(): string { return this.src || PHOTO_SOURCES[this.label]?.src || ''; }
  get resolvedAlt(): string { return this.alt || PHOTO_SOURCES[this.label]?.alt || this.label; }
  /** 'image' (default) or 'video' — selects the placeholder icon and media element. */
  @Input() kind: 'image' | 'video' = 'image';
  /** Filename-style replacement label, e.g. "HERO-IMAGE". */
  @Input() label = 'IMAGE';
  /** Remove border/background for edge-to-edge media bands. */
  @Input() frameless = false;
  /** CSS object-position value, e.g. "50% 35%". */
  @Input() focalPosition = '50% 50%';
  /** Eagerly load above-the-fold hero images. */
  @Input() priority = false;
  /** Optional video poster path shown before playback. */
  @Input() poster = '';
  isPlaying = false;
  playbackError = '';
  get isPriority(): boolean {
    return this.priority || this.label.includes('HERO');
  }

  async playVideo(video: HTMLVideoElement): Promise<void> {
    this.playbackError = '';
    try {
      await video.play();
    } catch {
      this.playbackError = 'Unable to play this video. Please try again.';
    }
  }
}
