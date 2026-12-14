import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { HeroScrollDirective } from './hero-scroll.directive';

@Component({
  selector: 'heco-volunteer',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PhotoComponent, RevealDirective, HeroScrollDirective],
  template: `
  <section class="hero hero--page" appHeroScroll>
    <div class="container hero__grid">
      <div class="hero__copy"><p class="eyebrow hero__eyebrow anim anim-1">Get Involved</p>
      <h1 class="anim anim-2">Share your time and skills.</h1>
      <p class="hero__lead anim anim-3" style="max-width:56ch">Volunteers are essential to HECO's work with households, schools and communities in Mityana District.</p>
      </div>
      <div class="hero__media"><heco-photo src="assets/images/pages/volunteer/hero/volunteer-hero.jpg" label="VOLUNTEER-HERO"></heco-photo></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="split">
        <div appReveal>
          <p class="eyebrow">Why Volunteer</p>
          <h2>Your skills can strengthen a household.</h2>
          <p class="lead">
            From mentoring parents to supporting school activities, training community members
            or helping with administration, volunteers bring energy, expertise and local
            knowledge that multiplies HECO's impact.
          </p>
          <div class="heco-photo heco-photo--tall" style="margin-top:32px"><heco-photo src="assets/images/pages/volunteer/opportunities/volunteer-field-work.jpg" label="VOLUNTEER-IMAGE"></heco-photo></div>
          <p class="photo-caption">Community life in a home setting.</p>
        </div>

        <div appReveal data-delay="1">
          <form class="single-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="form-grid">
              <div class="field">
                <label for="v-name">Full name *</label>
                <input id="v-name" type="text" formControlName="fullName" autocomplete="name">
                @if (form.controls.fullName.touched && form.controls.fullName.invalid) { <span class="error">Please enter your full name.</span> }
              </div>
              <div class="field">
                <label for="v-email">Email *</label>
                <input id="v-email" type="email" formControlName="email" autocomplete="email">
                @if (form.controls.email.touched && form.controls.email.invalid) { <span class="error">Please enter a valid email address.</span> }
              </div>
              <div class="field">
                <label for="v-phone">Phone number</label>
                <input id="v-phone" type="tel" formControlName="phone" autocomplete="tel">
              </div>
              <div class="field">
                <label for="v-area">Area of interest *</label>
                <input id="v-area" type="text" formControlName="areaOfInterest" placeholder="e.g. Education, Agriculture, Administration">
                @if (form.controls.areaOfInterest.touched && form.controls.areaOfInterest.invalid) { <span class="error">Please tell us your area of interest.</span> }
              </div>
              <div class="field full">
                <label for="v-skills">Skills and experience</label>
                <textarea id="v-skills" rows="3" formControlName="skills"></textarea>
              </div>
              <div class="field full">
                <label for="v-msg">Message</label>
                <textarea id="v-msg" rows="4" formControlName="message"></textarea>
              </div>
            </div>
            <button class="btn btn--blue" type="submit" [disabled]="loading" style="margin-top:8px">
              {{ loading ? 'Submitting…' : 'Submit Application' }}
            </button>
            @if (feedback) {
              <div class="form-status" [class.form-status--ok]="success" [class.form-status--err]="!success" aria-live="polite">{{ feedback }}</div>
            }
            <p class="form-note">We review every application personally and will be in touch about how you can contribute.</p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta__inner">
      <h2>Questions before applying?</h2>
      <p>Reach out to HECO. We will be happy to discuss how your skills and interests may help.</p>
      <div class="cta__actions">
        <a class="btn btn--blue btn--lg" routerLink="/contact">Contact HECO <span class="arrow" aria-hidden="true"></span></a>
        <a class="btn btn--outline-dark btn--lg" routerLink="/get-involved">Explore Other Ways to Help</a>
      </div>
    </div>
  </section>
  `
})
export class VolunteerComponent {
  private fb=inject(FormBuilder); private http=inject(HttpClient);
  loading=false; feedback=''; success=false;
  form=this.fb.group({
    fullName:['',Validators.required],
    email:['',[Validators.required,Validators.email]],
    phone:[''],
    areaOfInterest:['',Validators.required],
    skills:[''],
    message:['']
  });
  submit(){
    if(this.form.invalid){this.form.markAllAsTouched();return;}
    this.loading=true;this.feedback='';this.success=false;

    const values=this.form.getRawValue();
    const body=new URLSearchParams();
    body.set('form_type','Volunteer Application');
    body.set('fullName',values.fullName ?? '');
    body.set('email',values.email ?? '');
    body.set('phone',values.phone ?? '');
    body.set('areaOfInterest',values.areaOfInterest ?? '');
    body.set('skills',values.skills ?? '');
    body.set('message',values.message ?? '');

    this.http.post('https://formsubmit.app/f/8gu78fxunw',body.toString(),{
      headers:new HttpHeaders({'Content-Type':'application/x-www-form-urlencoded'}),
      observe:'response',
      responseType:'text'
    }).subscribe({
      next:(response)=>{
        if(response.status >= 200 && response.status < 300){
          this.success=true;
          this.feedback='Thank you for submitting your volunteer application. It has been received successfully, and our team will be in touch.';
          this.form.reset();
        }else{
          this.feedback='We could not submit your application. Please try again later.';
        }
        this.loading=false;
      },
      error:()=>{
        this.feedback='We could not submit your application. Please try again later.';
        this.loading=false;
      }
    });
  }
}
