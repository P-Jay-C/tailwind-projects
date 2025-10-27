import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lander } from "./landing-pages/lander/lander";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Lander],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tailwind-projects');
}
