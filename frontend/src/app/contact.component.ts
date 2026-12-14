import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';
import { CONTACT } from './site-content';

@Component({
  selector: 'heco-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Let's Connect</p>
      <h1 class="anim anim-2">We would love to hear from you.</h1>
      <p class="hero__lead anim anim-3" style="max-width:52ch">Partnerships, volunteering, media enquiries or general questions. Our team is ready to connect.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/contact/hero/mityana-community.jpg" label="CONTACT-HERO"></heco-photo></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="split">
        <div appReveal>
          <p class="eyebrow">Contact Details</p>
          <h2>{{ contact.org }}</h2>
          <p class="lead">{{ contact.location }}</p>
          <div style="margin-top:28px">
            <p><strong>Email</strong><br><a href="mailto:{{ contact.email }}" style="color:var(--blue-dark);font-weight:600;font-size:18px">{{ contact.email }}</a></p>
            <p class="muted" style="font-size:14px;margin-top:24px">
              Phone number and social media links will be published here once verified by HECO.
            </p>
          </div>
          <div style="margin-top:32px" class="heco-photo heco-photo--wide" ><heco-photo src="assets/images/pages/contact/contact-details-and-form/mityana-image.jpg" label="MITYANA-IMAGE"></heco-photo></div>
          <p class="photo-caption">Mityana District, Uganda</p>
        </div>

        <div appReveal data-delay="1">
          <form class="contact-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="form-grid">
              <div class="field">
                <label for="c-name">Full name *</label>
                <input id="c-name" type="text" formControlName="name" autocomplete="name">
                @if (form.controls.name.touched && form.controls.name.invalid) { <span class="error">Please enter your name.</span> }
              </div>
              <div class="field">
                <label for="c-email">Email *</label>
                <input id="c-email" type="email" formControlName="email" autocomplete="email">
                @if (form.controls.email.touched && form.controls.email.invalid) { <span class="error">Please enter a valid email address.</span> }
              </div>
              <div class="field full">
                <label for="c-subject">Subject *</label>
                <input id="c-subject" type="text" formControlName="subject">
                @if (form.controls.subject.touched && form.controls.subject.invalid) { <span class="error">Please enter a subject.</span> }
              </div>
              <div class="field full">
                <label for="c-message">Message *</label>
                <textarea id="c-message" rows="6" formControlName="message"></textarea>
                @if (form.controls.message.touched && form.controls.message.invalid) { <span class="error">Please enter a message.</span> }
              </div>
            </div>
            <button class="btn btn--blue" type="submit" [disabled]="loading" style="margin-top:8px">
              {{ loading ? 'Sending…' : 'Send Message' }}
            </button>
            @if (feedback) {
              <div class="form-status" [class.form-status--ok]="success" [class.form-status--err]="!success" aria-live="polite">{{ feedback }}</div>
            }
            <p class="form-note">Your enquiry is sent securely to the HECO team. We aim to respond as soon as possible.</p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Let’s work together for stronger households.</h2>
      <p>Partner with HECO, share your skills or support community-led work in Mityana District.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/get-involved">Get Involved <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/our-work">Explore Our Work</a>
      </div>
    </div>
  </section>
  `
})
export class ContactComponent {
  private fb = inject(FormBuilder); private http = inject(HttpClient);
  contact = CONTACT;
  loading = false; feedback = ''; success = false;

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.feedback = ''; this.success = false;

    const values = this.form.getRawValue();
    const body = new URLSearchParams();
    body.set('form_type', 'Contact Enquiry');
    body.set('name', values.name ?? '');
    body.set('email', values.email ?? '');
    body.set('subject', values.subject ?? '');
    body.set('message', values.message ?? '');

    this.http.post('https://formsubmit.app/f/8gu78fxunw', body.toString(), {
      headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }),
      observe: 'response',
      responseType: 'text'
    }).subscribe({
      next: (response) => {
        if (response.status >= 200 && response.status < 300) {
          this.success = true;
          this.feedback = 'Thank you for contacting HECO. Your message has been received successfully. Our team will review your enquiry and get back to you as soon as possible.';
          this.form.reset();
        } else {
          this.feedback = 'We could not submit your enquiry. Please try again later or email us directly.';
        }
        this.loading = false;
      },
      error: () => {
        this.feedback = 'We could not submit your enquiry. Please try again later or email us directly.';
        this.loading = false;
      }
    });
  }
}
