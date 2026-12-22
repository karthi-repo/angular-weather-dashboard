import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SAMPLE_WEATHER, WeatherInfo } from '../data/weather-data';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Weather Search</h2>
    <form class="search-form" (ngSubmit)="showWeather()">
      <input
        type="text"
        name="city"
        [(ngModel)]="city"
        placeholder="Enter city (e.g. Mumbai, Delhi, London)"
      />
      <button type="submit">Search</button>
    </form>

    <div class="chips">
      <button
        type="button"
        class="chip"
        *ngFor="let item of availableCities"
        (click)="selectCity(item.city)"
      >
        {{ item.city }}
      </button>
    </div>

    <p class="error" *ngIf="error" style="margin-top: 12px;">{{ error }}</p>

    <div class="card" *ngIf="result">
      <h3>{{ result.city }}</h3>
      <p><strong>Temperature:</strong> {{ result.temperature }} &deg;C</p>
      <p><strong>Condition:</strong> {{ result.condition }}</p>
      <p><strong>Humidity:</strong> {{ result.humidity }}%</p>
      <p><strong>Wind Speed:</strong> {{ result.windKmh }} km/h</p>
    </div>
  `
})
export class WeatherComponent {
  city = '';
  error = '';
  result: WeatherInfo | null = null;
  availableCities = SAMPLE_WEATHER;

  showWeather(): void {
    const query = this.city.trim().toLowerCase();
    if (!query) {
      this.error = 'Please enter a city name.';
      this.result = null;
      return;
    }

    const found = SAMPLE_WEATHER.find(
      (item) => item.city.toLowerCase() === query
    );

    if (!found) {
      this.error = `No sample weather data found for "${this.city.trim()}". Try one of the listed cities.`;
      this.result = null;
      return;
    }

    this.error = '';
    this.result = found;
  }

  selectCity(name: string): void {
    this.city = name;
    this.showWeather();
  }
}
