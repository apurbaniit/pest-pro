import { Routes } from '@angular/router';
import { SITE } from './site';
import { HomePage } from './home';
import { AboutPage } from './about';
import { ContactPage } from './contact';
import { EnquiryPage } from './enquiry';

export const routes: Routes = [
  { path: '', component: HomePage, title: `Pest Control in ${SITE.city} | Pest Pro`, data: { description: `Termite, cockroach, rodent, bed bug and mosquito control for homes and businesses in ${SITE.city}.` } },
  { path: 'about', component: AboutPage, title: `About Us | Pest Pro ${SITE.city}`, data: { description: `Learn how Pest Pro inspects, treats and prevents pest problems in ${SITE.city}.` } },
  { path: 'contact', component: ContactPage, title: `Contact Pest Pro | ${SITE.city}`, data: { description: `Call, email or WhatsApp Pest Pro for pest control in ${SITE.city}.` } },
  { path: 'enquiry', component: EnquiryPage, title: `Pest Control Enquiry | Pest Pro ${SITE.city}`, data: { description: `Send your pest control enquiry to Pest Pro on WhatsApp.` } },
  { path: '**', redirectTo: '' },
];
