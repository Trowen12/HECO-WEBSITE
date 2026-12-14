import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
  <main class="admin-shell">
    <aside class="admin-shell__side">
      <div class="brand">
        <span class="brand__mark">H</span>
        <span class="brand__name" style="font-size:18px">HECO<small>ADMIN</small></span>
      </div>
      <p class="admin-shell__label">Administration</p>
      <nav>
        <a>Dashboard</a><a>Pages &amp; sections</a><a>News &amp; stories</a><a>Programmes</a>
        <a>Media library</a><a>Donations</a><a>Enquiries</a><a>Volunteers</a>
        <a>Users &amp; roles</a><a>Audit log</a>
        <a class="admin-shell__exit" routerLink="/"><span class="arrow arrow--left" aria-hidden="true"></span>View public website</a>
      </nav>
    </aside>
    <section class="admin-shell__main">
      <p class="eyebrow">Administration</p>
      <h1>Content management workspace</h1>
      <p class="lead">This portal shell is ready for authenticated CMS modules. Sign-in, role enforcement and editing workflows must be completed before deployment.</p>
      <div class="admin-notice">
        <h2>Secure access required</h2>
        <p>No default administrator account or production password is included. Provision the first SUPER_ADMIN securely after the authentication module is configured.</p>
      </div>
    </section>
  </main>`
})
export class AdminComponent {}
