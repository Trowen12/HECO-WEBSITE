import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from './site-content';

@Component({
  selector: 'heco-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
  <footer class="footer">
    <div class="container">
      <div class="footer__bottom">
        <span>© {{ year }} {{ contact.org }}. All rights reserved.</span>
        <nav aria-label="Footer links">
          <a class="footer__donate-link" routerLink="/donate">Donate</a>
          <a routerLink="/contact">Contact</a>
        </nav>
      </div>
    </div>
  </footer>
  `
})
export class SiteFooterComponent {
  contact = CONTACT;
  year = new Date().getFullYear();
}
