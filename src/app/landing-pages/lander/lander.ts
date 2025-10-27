import { Component } from '@angular/core';
import { FooterComponent } from "./footer/footer.component";
import { HeaderComponent } from "./header/header.component";
import { HeroComponent } from "./hero/hero.component";
import { StatsComponent } from "./stats/stats.component";
import { TestimonialsComponent } from "./testimonials/testimonials.component";
import { CtaComponent } from "./cta/cta.component";

@Component({
  selector: 'app-lander',
  standalone: true,
  imports: [FooterComponent, HeaderComponent, HeroComponent, StatsComponent, TestimonialsComponent, CtaComponent],
  templateUrl: './lander.html',
  styleUrl: './lander.css',
})
export class Lander {

}
