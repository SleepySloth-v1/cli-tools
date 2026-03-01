import { BaseCommand } from '../core/BaseCommand';
import { QuoteService } from '../services/QuoteService';
import { Logger } from '../utils/Logger';

export class JokeCommand extends BaseCommand {
    name = 'joke';
    description = 'Get a random joke';

    private quoteService: QuoteService;

    constructor() {
        super();
        this.quoteService = new QuoteService();
    }

    async execute(): Promise<void> {
        try {
            const joke = await this.quoteService.getRandomJoke();
            Logger.info(joke.setup);
            setTimeout(() => {
                Logger.success(`... ${joke.punchline}`);
            }, 1000);
        } catch (error) {
            Logger.error('Failed to fetch joke', error);
        }
    }
}
