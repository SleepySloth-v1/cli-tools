# Advanced OOP CLI

A robust, object-oriented CLI application built with TypeScript, Commander, and Axios.

## Features

- **OOP Architecture**: Modular design with `BaseCommand` and `BaseService` abstractions.
- **Service Layer**: Decoupled API logic for GitHub, Weather, and Quotes.
- **11+ Commands**: A variety of utility and API-driven commands.
- **Colored Output**: Enhanced readability using `chalk`.
- **Async Handling**: Proper error propagation and async/await usage.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Build the Project**:
   ```bash
   npm run build
   ```

3. **Run via NPM Scripts**:
   - Development (using `ts-node`): `npm run dev -- <command>`
   - Production (after build): `npm start -- <command>`

4. **Link CLI (Optional)**:
   ```bash
   npm link
   mycli --help
   ```

## List of Commands

| Command | Alias | Description | Example |
|---------|-------|-------------|---------|
| `greet` | - | Greet a user | `mycli greet Shreyas` |
| `add` | - | Add two numbers | `mycli add 5 10` |
| `sub` | - | Subtract two numbers | `mycli sub 20 5` |
| `quote` | - | Random inspirational quote | `mycli quote` |
| `joke` | - | Random joke | `mycli joke` |
| `github-user` | `gh` | Get GitHub user info | `mycli gh octocat` |
| `weather` | `w` | Get current weather | `mycli w London` |
| `cat-fact` | - | Random cat fact | `mycli cat-fact` |
| `system-info`| `sys` | System diagnostics | `mycli sys` |
| `time` | - | Current time (local/UTC) | `mycli time --utc` |
| `version` | `v` | Show version | `mycli v` |

## API Configuration

This CLI uses public APIs that don't require keys for basic usage:
- **GitHub API**: Public user info endpoint.
- **wttr.in**: Weather information.
- **ZenQuotes**: Random quotes.
- **Official Joke API**: Random jokes.

## Development

- `src/core`: Base classes and app initialization.
- `src/commands`: Individual command implementations.
- `src/services`: API service layer.
- `src/utils`: Logging and helper utilities.
