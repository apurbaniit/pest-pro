import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE, SERVICES } from './site';

@Component({
  imports: [FormsModule],
  template: `<h1>Send an enquiry</h1>
<form #f="ngForm" (ngSubmit)="send(f.valid)">
<label>Name<input name="name" [(ngModel)]="m.name" required></label>
<label>Mobile number<input name="phone" type="tel" [(ngModel)]="m.phone" required pattern="[0-9+ ]{10,15}"></label>
<label>Service<select name="service" [(ngModel)]="m.service">@for (x of services; track x[0]) {<option>{{ x[0] }}</option>}</select></label>
<label>Area or address<input name="area" [(ngModel)]="m.area" required></label>
<label>Details<textarea name="details" rows="4" [(ngModel)]="m.details"></textarea></label>
<button class="btn">Continue to WhatsApp</button>
@if (error) {<p role="alert">Enter your name, a valid mobile number and your area.</p>}
</form>`,
})
export class EnquiryPage {
  s = SITE;
  services = SERVICES;
  m = { name: '', phone: '', service: SERVICES[0][0], area: '', details: '' };
  error = false;
  send(valid: boolean | null) {
    this.error = !valid;
    if (!valid) return;
    const text = `New enquiry - ${SITE.name}\nName: ${this.m.name}\nPhone: ${this.m.phone}\nService: ${this.m.service}\nArea: ${this.m.area}\nDetails: ${this.m.details}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
}
