import { Component, inject, DOCUMENT } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { SITE } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
<header class="site-header"><a class="logo" routerLink="/">Pest Pro</a>
<nav><a routerLink="/">Home</a><a routerLink="/about">About us</a><a routerLink="/contact">Contact us</a><a routerLink="/enquiry">Enquiry</a></nav>
<a class="header-brand-image" routerLink="/" aria-label="Pest Pro Solutions home"><img src="/images/logo.jpeg" alt="Pest Pro Solutions pest control logo"></a>
</header>
<main><router-outlet /></main>
<footer>{{ s.name }}, {{ s.address }}, {{ s.city }}. {{ s.phone }}</footer>`,
})
export class App {
  s = SITE;
  constructor() {
    const router = inject(Router), route = inject(ActivatedRoute), meta = inject(Meta), doc = inject(DOCUMENT);
    let link = doc.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if (!link) {
      link = doc.createElement('link');
      link.rel = 'canonical';
      doc.head.appendChild(link);
    }
    const schema = doc.getElementById('schema') ?? doc.head.appendChild(doc.createElement('script'));
    schema.id = 'schema';
    schema.setAttribute('type', 'application/ld+json');
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'LocalBusiness', name: SITE.name,
      telephone: SITE.phone, url: SITE.url,
      address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressLocality: SITE.city },
    });
    router.events.subscribe(e => {
      if (!(e instanceof NavigationEnd)) return;
      const description = route.snapshot.firstChild?.data['description'] ?? '';
      meta.updateTag({ name: 'description', content: description });
      link!.href = SITE.url + e.urlAfterRedirects.split(/[?#]/)[0];
    });
  }
}
