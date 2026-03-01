import { BaseService } from './BaseService';

export interface WeatherData {
    name: string;
    main: {
        temp: number;
        humidity: number;
    };
    weather: Array<{ description: string }>;
}

export class WeatherService extends BaseService {
    constructor() {
        // Using wttr.in for a key-less easy weather API as a fallback or default
        super(process.env.WEATHER_API_URL || 'https://wttr.in');
    }

    async getWeather(city: string): Promise<string> {
        // wttr.in returns text/plain by default, which is nice for CLI
        return this.get<string>(`/${city}?format=3`);
    }
}
