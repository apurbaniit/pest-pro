import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from './site';

@Component({
  imports: [RouterLink],
  template: `<section class="home-carousel" aria-label="Pest control services">
  <div id="serviceCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000" data-bs-pause="false" data-bs-wrap="true">
    <div class="carousel-indicators">
      @for (slide of slides; track slide.title; let i = $index) {
        <button type="button" data-bs-target="#serviceCarousel" [attr.data-bs-slide-to]="i"
          [class.active]="i === 0" [attr.aria-current]="i === 0 ? 'true' : null"
          [attr.aria-label]="'Slide ' + (i + 1)"></button>
      }
    </div>
    <div class="carousel-inner">
      @for (slide of slides; track slide.title; let i = $index) {
        <div class="carousel-item" [class.active]="i === 0">
          <div class="carousel-photo" role="img" [attr.aria-label]="slide.imageAlt"
            [style.background-image]="'url(' + slide.image + ')'"></div>
          <div class="carousel-caption">
            <span class="eyebrow">Pest Pro · {{ s.city }}</span>
            <h1>{{ slide.title }}</h1>
            <p>{{ slide.description }}</p>
            <a class="btn btn-warning btn-lg" routerLink="/enquiry">Request a visit</a>
          </div>
        </div>
      }
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#serviceCarousel" data-bs-slide="prev" aria-label="Previous slide">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#serviceCarousel" data-bs-slide="next" aria-label="Next slide">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
    </button>
  </div>
</section>
<section class="service-intro"><h2>Our pest control services</h2>
<p>Targeted treatments and practical advice to help protect your home and business.</p></section>
<ul class="services">@for (service of services; track service.title) {
  <li><h3>{{ service.title }}</h3><p>{{ service.description }}</p></li>
}</ul>`,
})
export class HomePage {
  s = SITE;
  slides = [
    {
      title: 'Professional pest control',
      description: 'Our trained team delivers careful, targeted treatments to help keep your home and family protected.',
      image: '/images/H1.jpeg',
      imageAlt: 'Pest control professional inspecting a home',
    },
    {
      title: 'Outdoor pest treatment',
      description: 'We treat outdoor areas and potential pest hotspots to help make your surroundings more comfortable.',
      image: '/images/H2.jpg',
      imageAlt: 'Pest control technician treating an outdoor area',
    },
    {
      title: 'Protect your home from Cockroach',
      description: 'Get a tailored pest management plan and practical advice for a cleaner, more protected home.',
      image: '/images/Co.JPG',
      imageAlt: 'Cockroach control image',
    },
    {
      title: 'Protect your home from Mosquitoes',
      description: 'Protect your home and family from mosquitoes with effective, long-lasting pest control solutions.',
      image: '/images/H3.jpg',
      imageAlt: 'Pest management service in a home',
    },
    {
      title: 'Protect your home from Bed Bugs',
      description: 'Eliminate bedbugs and enjoy a clean, comfortable, and pest-free sleeping environment.',
      image: '/images/begbug.JPG',
      imageAlt: 'Bed bug control image',
    },
    {
      title: 'Protect your home from Rats',
      description: 'Eliminate rats and enjoy a clean, comfortable, and pest-free living environment.',
      image: '/images/Ra.JPG',
      imageAlt: 'Rodent control image',
    },
  ];
  services = [
    ...this.slides,
   
  ];
}
