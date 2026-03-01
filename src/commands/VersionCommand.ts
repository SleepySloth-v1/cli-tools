import { BaseCommand } from '../core/BaseCommand';
import { Logger } from '../utils/Logger';

export class VersionCommand extends BaseCommand {
    name = 'version';
    description = 'Display the CLI version';
    alias = 'v';

    execute(): void {
        const packageJson = require('../../package.json');
        Logger.success(`CLI Version: ${packageJson.version}`);
    }
}
