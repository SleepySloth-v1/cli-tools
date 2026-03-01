import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';

export class TimeCommand extends BaseCommand {
    name = 'time';
    description = 'Display current time in different formats';
    options = [
        { flags: '-u, --utc', description: 'Display time in UTC format' }
    ];

    execute(options: any): void {
        const now = new Date();
        if (options.utc) {
            Logger.success(`Current UTC Time: ${now.toUTCString()}`);
        } else {
            Logger.success(`Current Local Time: ${now.toString()}`);
            Logger.info(`ISO Format: ${now.toISOString()}`);
        }
    }
}
