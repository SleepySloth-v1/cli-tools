import { Command } from 'commander';
import { BaseCommand } from './BaseCommand';

export class CliApp {
    private program: Command;

    constructor(version: string = '1.0.0', description: string = 'My Advanced CLI') {
        this.program = new Command();
        this.program
            .version(version)
            .description(description);
    }

    registerCommands(commands: BaseCommand[]): void {
        commands.forEach(cmd => cmd.register(this.program));
    }

    run(): void {
        this.program.parse(process.argv);
    }
}
