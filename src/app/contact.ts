import { Component } from '@angular/core';
import { SITE, SERVICES } from './site';

@Component({
  imports: [],
  template: `<h1>Contact us</h1>
<address><p>{{ s.address }}, {{ s.city }}</p>
<p>Phone: <a href="tel:{{ s.phone }}">{{ s.phone }}</a></p>
<p>Email: <a href="mailto:{{ s.email }}">{{ s.email }}</a></p></address>
<a class="btn" href="https://wa.me/{{ s.whatsapp }}" target="_blank" rel="noopener">Chat on WhatsApp</a>`,
})
export class ContactPage {
  s = SITE;
  services = SERVICES;
}
