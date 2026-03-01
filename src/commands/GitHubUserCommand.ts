import { BaseCommand } from '../core/BaseCommand';
import { GitHubService } from '../services/GitHubService';
import { Logger } from '../utils/Logger';

export class GitHubUserCommand extends BaseCommand {
    name = 'github-user';
    description = 'Fetch information about a GitHub user';
    arguments = '<username>';
    alias = 'gh';

    private githubService: GitHubService;

    constructor() {
        super();
        this.githubService = new GitHubService();
    }

    async execute(username: string): Promise<void> {
        try {
            Logger.info(`Fetching GitHub info for ${username}...`);
            const user = await this.githubService.getUser(username);

            Logger.log('------------------------------');
            Logger.success(`User: ${user.name || user.login}`);
            Logger.log(`Bio: ${user.bio || 'No bio available'}`);
            Logger.log(`Public Repos: ${user.public_repos}`);
            Logger.log(`Followers: ${user.followers}`);
            Logger.log('------------------------------');
        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                Logger.error(`User ${username} not found`);
            } else {
                Logger.error('Failed to fetch GitHub user info', error);
            }
        }
    }
}
