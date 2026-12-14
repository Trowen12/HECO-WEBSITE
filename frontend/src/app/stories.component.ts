import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryComponent, GalleryItem } from './gallery.component';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';

@Component({
  selector: 'heco-stories',
  standalone: true,
  imports: [RouterLink, PhotoComponent, RevealDirective, GalleryComponent, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Stories & News</p>
      <h1 class="anim anim-2">Discover the people, activities and community experiences behind HECO's work.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">The human side of household empowerment, told through real stories, photographs and updates.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/news-stories/hero/sunset-landscape.jpg" label="STORIES-HERO"></heco-photo></div>
    </div>
  </section>

  <!-- FEATURED COMMUNITY VIDEO -->
  <section class="section">
    <div class="container">
      <div appReveal>
        <p class="eyebrow">From the field</p>
        <h2 style="margin-bottom:36px">A glimpse of community life.</h2>
      </div>
      <div class="story-feature" appReveal>
        <div class="stories-video">
          <div class="heco-photo heco-photo--wide">
            <heco-photo kind="video" src="assets/videos/community-video.mp4" poster="assets/images/pages/news-stories/featured/community-video-poster.jpg" label="COMMUNITY-VIDEO"></heco-photo>
          </div>
        </div>
        <div class="story-feature__body">
          <p class="story-card__meta">Community video</p>
          <h2>See the work in motion.</h2>
          <p>
            Watch a short video from HECO's community work, then explore photographs from
            the people and places that make this work possible.
          </p>
          <p class="muted" style="font-size:14px">
            Community stories are shared with care and respect for the people featured.
          </p>
          <a class="btn btn--blue" routerLink="/get-involved">Get involved <span class="arrow" aria-hidden="true"></span></a>
        </div>
      </div>
    </div>
  </section>

  <!-- PHOTO GALLERY -->
  <section class="section section--soft" id="photo-gallery">
    <div class="container">
      <div style="max-width:640px;margin-bottom:40px" appReveal>
        <p class="eyebrow">Photo Gallery</p>
        <h2>Moments from the field.</h2>
        <p class="lead" style="margin:0">Click any photograph to view it larger.</p>
      </div>
      <heco-gallery class="stories-gallery" [items]="galleryItems" appReveal></heco-gallery>
    </div>
  </section>

  <!-- NEWS / UPDATES -->
  <section class="section">
    <div class="container">
      <div style="max-width:640px;margin-bottom:40px" appReveal>
        <p class="eyebrow">News & Updates</p>
        <h2>Announcements and organisational updates.</h2>
      </div>
      <div class="empty-state" appReveal>
        <h3>No news published yet</h3>
        <p>Organisational news, announcements and project updates will be published here once available and verified. Check back soon, or contact us for the latest information.</p>
        <a class="btn btn--outline-dark" routerLink="/contact">Contact HECO</a>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Be part of the story.</h2>
      <p>Follow community progress and help strengthen households across Mityana District.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/get-involved">Get Involved <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/contact">Contact HECO</a>
      </div>
    </div>
  </section>
  `
})
export class StoriesComponent {
  galleryItems: GalleryItem[] = [
    { src: 'assets/images/pages/news-stories/gallery/pupil-with-schoolbag.jpg', label: 'A pupil points ahead while carrying a school bag' },
    { src: 'assets/images/pages/news-stories/gallery/two-boys-outside-home.jpg', label: 'Two boys sitting together outside their home' },
    { src: 'assets/images/pages/news-stories/gallery/child-sweeping-at-home.jpg', label: 'A child sweeping outside a home' },
    { src: 'assets/images/pages/news-stories/gallery/children-outdoor-activity.jpg', label: 'Children taking part in an outdoor activity' },
    { src: 'assets/images/pages/news-stories/gallery/school-learning-moment.jpg', label: 'A learning moment at school' },
    { src: 'assets/images/pages/news-stories/gallery/children-gathered-outdoors.jpg', label: 'Children gathered outdoors' },
    { src: 'assets/images/pages/news-stories/gallery/community-learning.jpg', label: 'Community learning and sharing' },
    { src: 'assets/images/pages/news-stories/gallery/community-gathering.jpg', label: 'A group in everyday community life' },
    { src: 'assets/images/pages/news-stories/gallery/community-cultivated-plot.jpg', label: 'Community members tending a cultivated plot' },
    { src: 'assets/images/pages/news-stories/gallery/family-outside-home.jpg', label: 'Family members seated together outside their home' }
  ];
}
