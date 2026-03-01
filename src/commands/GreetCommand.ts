import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';

export class GreetCommand extends BaseCommand {
    name = 'greet';
    description = 'Greet a user by name';
    arguments = '<name>';

    execute(name: string): void {
        Logger.success(`Hello ${name}!`);
    }
}
