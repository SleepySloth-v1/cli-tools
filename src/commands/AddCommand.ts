import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';

export class AddCommand extends BaseCommand {
    name = 'add';
    description = 'Add two numbers';
    arguments = '<n1> <n2>';

    execute(n1: string, n2: string): void {
        const sum = parseFloat(n1) + parseFloat(n2);
        if (isNaN(sum)) {
            Logger.error('Invalid numbers provided');
            return;
        }
        Logger.info(`The sum of ${n1} and ${n2} is ${sum}`);
    }
}
