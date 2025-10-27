import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {

  testimonials = [
    { title: 'Lorem ipsum...', text: 'Eu lobortis...', name: 'Jane Doe', role: 'Director of Research and Data', image: 'https://placehold.co/600x400/png' },
    { title: 'Lorem ipsum...', text: 'Eu lobortis...', name: 'John Doe', role: 'Director of Research and Data', image: 'https://placehold.co/600x400/png' },
    { title: 'Lorem ipsum...', text: 'Eu lobortis...', name: 'Jane Smith', role: 'Director of Research and Data', image: 'https://placehold.co/600x400/png' }
  ];

}
