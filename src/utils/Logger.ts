import chalk from 'chalk';

export class Logger {
    static info(message: string): void {
        console.log(chalk.blue(message));
    }

    static success(message: string): void {
        console.log(chalk.green(message));
    }

    static warn(message: string): void {
        console.log(chalk.yellow(message));
    }

    static error(message: string, error?: any): void {
        console.error(chalk.red(message));
        if (error) {
            console.error(chalk.red(error.stack || error));
        }
    }

    static log(message: string): void {
        console.log(message);
    }
}
