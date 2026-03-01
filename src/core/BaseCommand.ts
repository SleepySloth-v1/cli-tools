import { Command } from 'commander';

export interface CommandOption {
    flags: string;
    description: string;
    defaultValue?: any;
}

export abstract class BaseCommand {
    abstract name: string;
    abstract description: string;
    alias?: string;
    options: CommandOption[] = [];
    arguments: string = '';

    abstract execute(...args: any[]): Promise<void> | void;

    register(program: Command): void {
        const cmd = program
            .command(`${this.name} ${this.arguments}`.trim())
            .description(this.description);

        if (this.alias) {
            cmd.alias(this.alias);
        }

        this.options.forEach(opt => {
            cmd.option(opt.flags, opt.description, opt.defaultValue);
        });

        cmd.action(async (...args: any[]) => {
            try {
                await this.execute(...args);
            } catch (error) {
                console.error(`Error executing command ${this.name}:`, error);
            }
        });
    }
}
