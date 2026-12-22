import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h2>About</h2>
    <p>
      Experiment No. 3 — Full Stack Development Laboratory (SBL21CE01).
    </p>
    <p>
      This app uses local sample data in <code>src/app/data/weather-data.ts</code>
      so it runs completely offline without any external API key.
    </p>
  `
})
export class AboutComponent {}
