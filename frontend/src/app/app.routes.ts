import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { AboutComponent } from './about.component';
import { VisionComponent } from './vision.component';
import { ApproachComponent } from './approach.component';
import { WorkComponent } from './work.component';
import { ProgrammeComponent } from './programme.component';
import { StoriesComponent } from './stories.component';
import { InvolvedComponent } from './involved.component';
import { DonateComponent } from './donate.component';
import { ContactComponent } from './contact.component';
import { VolunteerComponent } from './volunteer.component';
import { AdminComponent } from './admin.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, data: { title: 'Strengthening Households', description: 'HECO strengthens households and empowers communities through locally led development in Mityana District, Uganda.' } },
  { path: 'who-we-are', component: AboutComponent, data: { title: 'Who We Are', description: 'Learn about HECO, its community-based mission and household-centred approach in Mityana District.' } },
  { path: 'vision-mission', component: VisionComponent, data: { title: 'Vision & Mission', description: 'Explore HECO’s vision, mission and values for stronger households and thriving children.' } },
  { path: 'our-approach', component: ApproachComponent, data: { title: 'Our Approach', description: 'Discover HECO’s school-centred community hub model for household empowerment.' } },
  { path: 'our-work', component: WorkComponent, data: { title: 'Our Work', description: 'Explore HECO’s connected programmes for households, children and communities.' } },
  { path: 'our-work/:slug', component: ProgrammeComponent, data: { title: 'Programme', description: 'Explore HECO programme information and its role in strengthening households.' } },
  { path: 'news-stories', component: StoriesComponent, data: { title: 'Stories & News', description: 'Read community stories and updates from HECO’s work in Mityana District.' } },
  { path: 'get-involved', component: InvolvedComponent, data: { title: 'Get Involved', description: 'Partner with, volunteer for or support HECO’s household-centred community work.' } },
  { path: 'donate', component: DonateComponent, data: { title: 'Support Our Work', description: 'Learn about verified ways to support HECO and strengthen households in Mityana District.' } },
  { path: 'contact', component: ContactComponent, data: { title: 'Contact', description: 'Contact HECO about partnerships, volunteering, donations or general enquiries.' } },
  { path: 'volunteer', component: VolunteerComponent, data: { title: 'Volunteer', description: 'Explore volunteering opportunities with HECO in Mityana District.' } },
  { path: 'HECO-TR-Admin', component: AdminComponent, data: { title: 'Admin' } },
  { path: '**', redirectTo: '' }
];
