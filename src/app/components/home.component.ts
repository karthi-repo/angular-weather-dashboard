import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Welcome</h2>
    <p>
      This Angular Weather Dashboard demonstrates standalone components,
      TypeScript interfaces, template-driven forms with two-way data binding,
      and client-side routing.
    </p>
    <div class="card">
      <p>Use the navigation bar or click below to search sample weather data by city.</p>
      <a routerLink="/weather"><button type="button">Go to Weather Search</button></a>
    </div>
  `
})
export class HomeComponent {}
