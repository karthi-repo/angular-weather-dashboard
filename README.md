# Experiment 3: Angular Weather Dashboard

A minimal Angular application demonstrating standalone components, TypeScript, template-driven forms (`ngModel` two-way binding), and Angular Router (`routerLink`, `router-outlet`).

## Components & Routes
- `/` — `HomeComponent`
- `/weather` — `WeatherComponent` (city search form using offline sample data)
- `/about` — `AboutComponent`

## Sample Data
Stored locally in `src/app/data/weather-data.ts` (Mumbai, Delhi, Bengaluru, Chennai, Pune, London) so no external API key is required.

## How to Run
```bash
npm install
npm start
```
Open `http://localhost:4200` in your browser.
