import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [NgFor],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent {

  stats = [
    { label: 'Users', value: '10K+' },
    { label: 'Downloads', value: '500K+' },
    { label: 'Reviews', value: '1K+' },
    { label: 'Countries', value: '50+' }
  ];

}
