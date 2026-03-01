#!/usr/bin/env node
import * as dotenv from 'dotenv';
dotenv.config();

import { CliApp } from './core/CliApp';
import { GreetCommand } from './commands/GreetCommand';
import { AddCommand } from './commands/AddCommand';
import { SubCommand } from './commands/SubCommand';
import { QuoteCommand } from './commands/QuoteCommand';
import { JokeCommand } from './commands/JokeCommand';
import { GitHubUserCommand } from './commands/GitHubUserCommand';
import { WeatherCommand } from './commands/WeatherCommand';
import { CatFactCommand } from './commands/CatFactCommand';
import { SystemInfoCommand } from './commands/SystemInfoCommand';
import { TimeCommand } from './commands/TimeCommand';
import { VersionCommand } from './commands/VersionCommand';

async function main() {
    const app = new CliApp('1.0.0', 'Advanced CLI Refactored');

    app.registerCommands([
        new GreetCommand(),
        new AddCommand(),
        new SubCommand(),
        new QuoteCommand(),
        new JokeCommand(),
        new GitHubUserCommand(),
        new WeatherCommand(),
        new CatFactCommand(),
        new SystemInfoCommand(),
        new TimeCommand(),
        new VersionCommand()
    ]);

    app.run();
}

main().catch(err => {
    console.error('Fatal application error:', err);
    process.exit(1);
});
