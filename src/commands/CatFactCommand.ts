import { BaseCommand } from '../core/BaseCommand';
import { QuoteService } from '../services/QuoteService';
import { Logger } from '../utils/Logger';

export class CatFactCommand extends BaseCommand {
    name = 'cat-fact';
    description = 'Get a random interesting cat fact';

    private quoteService: QuoteService;

    constructor() {
        super();
        this.quoteService = new QuoteService();
    }

    async execute(): Promise<void> {
        try {
            const fact = await this.quoteService.getCatFact();
            Logger.info('Did you know?');
            Logger.success(fact.fact);
        } catch (error) {
            Logger.error('Failed to fetch cat fact', error);
        }
    }
}
