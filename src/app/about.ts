import { Component } from '@angular/core';
import { SITE, SERVICES } from './site';

@Component({
  imports: [],
  template: `<h1>About Pest Pro</h1>
<p>Pest Pro serves homes and businesses in {{ s.city }}.</p>
<h2>How we work</h2>
<ol><li>We inspect the property and find the source.</li><li>We explain the treatment and price.</li><li>We treat, then advise you on prevention.</li></ol>`,
})
export class AboutPage {
  s = SITE;
  services = SERVICES;
}
