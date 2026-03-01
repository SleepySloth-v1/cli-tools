import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';
import * as os from 'os';

export class SystemInfoCommand extends BaseCommand {
    name = 'system-info';
    description = 'Display basic system information';
    alias = 'sys';

    execute(): void {
        Logger.info('System Information:');
        Logger.log('------------------------------');
        Logger.log(`OS: ${os.type()} ${os.release()} (${os.arch()})`);
        Logger.log(`Hostname: ${os.hostname()}`);
        Logger.log(`CPU: ${os.cpus()[0].model}`);
        Logger.log(`Total Memory: ${(os.totalmem() / (1024 * 1024 * 1024)).toFixed(2)} GB`);
        Logger.log(`Free Memory: ${(os.freemem() / (1024 * 1024 * 1024)).toFixed(2)} GB`);
        Logger.log(`Uptime: ${(os.uptime() / 3600).toFixed(2)} hours`);
        Logger.log('------------------------------');
    }
}
