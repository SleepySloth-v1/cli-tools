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
        
        super(process.env.WEATHER_API_URL || 'https://wttr.in');
    }

    async getWeather(city: string): Promise<string> {
        
        return this.get<string>(`/${city}?format=3`);
    }
}
