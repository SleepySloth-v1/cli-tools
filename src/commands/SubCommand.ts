import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';

export class SubCommand extends BaseCommand {
    name = 'sub';
    description = 'Subtract two numbers';
    arguments = '<n1> <n2>';

    execute(n1: string, n2: string): void {
        const diff = parseFloat(n1) - parseFloat(n2);
        if (isNaN(diff)) {
            Logger.error('Invalid numbers provided');
            return;
        }
        Logger.info(`The difference between ${n1} and ${n2} is ${diff}`);
    }
}
