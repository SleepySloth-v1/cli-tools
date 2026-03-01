import { BaseCommand } from '../core/BaseCommand';
import { QuoteService } from '../services/QuoteService';
import { Logger } from '../utils/Logger';

export class QuoteCommand extends BaseCommand {
    name = 'quote';
    description = 'Get a random inspirational quote';

    private quoteService: QuoteService;

    constructor() {
        super();
        this.quoteService = new QuoteService();
    }

    async execute(): Promise<void> {
        try {
            const quote = await this.quoteService.getRandomQuote();
            Logger.info(`"${quote.q}"`);
            Logger.log(`- ${quote.a}`);
        } catch (error) {
            Logger.error('Failed to fetch quote', error);
        }
    }
}
