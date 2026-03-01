import { BaseCommand } from '../core/BaseCommand';
import { WeatherService } from '../services/WeatherService';
import { Logger } from '../utils/Logger';

export class WeatherCommand extends BaseCommand {
    name = 'weather';
    description = 'Get current weather for a city';
    arguments = '<city>';
    alias = 'w';

    private weatherService: WeatherService;

    constructor() {
        super();
        this.weatherService = new WeatherService();
    }

    async execute(city: string): Promise<void> {
        try {
            Logger.info(`Fetching weather for ${city}...`);
            const weather = await this.weatherService.getWeather(city);
            Logger.success(weather.trim());
        } catch (error) {
            Logger.error('Failed to fetch weather', error);
        }
    }
}
