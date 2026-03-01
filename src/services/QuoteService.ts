import { BaseService } from './BaseService';

export interface Quote {
    q: string;
    a: string;
}

export interface Joke {
    setup: string;
    punchline: string;
}

export class QuoteService extends BaseService {
    async getRandomQuote(): Promise<Quote> {
        const quotes = await this.get<Quote[]>(`${process.env.QUOTE_API_URL || 'https://zenquotes.io/api'}/random`);
        return quotes[0];
    }

    async getRandomJoke(): Promise<Joke> {
        return this.get<Joke>(process.env.JOKE_API_URL || 'https://official-joke-api.appspot.com/random_joke');
    }

    async getCatFact(): Promise<{ fact: string }> {
        return this.get<{ fact: string }>(process.env.CAT_FACT_API_URL || 'https://catfact.ninja/fact');
    }
}
