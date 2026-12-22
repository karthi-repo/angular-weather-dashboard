export interface WeatherInfo {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windKmh: number;
}

export const SAMPLE_WEATHER: WeatherInfo[] = [
  { city: 'Mumbai', temperature: 30, condition: 'Humid & Partly Cloudy', humidity: 78, windKmh: 16 },
  { city: 'Delhi', temperature: 28, condition: 'Sunny', humidity: 42, windKmh: 10 },
  { city: 'Bengaluru', temperature: 24, condition: 'Pleasant & Breezy', humidity: 60, windKmh: 14 },
  { city: 'Chennai', temperature: 32, condition: 'Clear & Warm', humidity: 72, windKmh: 18 },
  { city: 'Pune', temperature: 26, condition: 'Clear', humidity: 50, windKmh: 11 },
  { city: 'London', temperature: 14, condition: 'Light Rain', humidity: 82, windKmh: 19 }
];
