import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { WeatherComponent } from './components/weather.component';
import { AboutComponent } from './components/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'weather', component: WeatherComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
