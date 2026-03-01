import { BaseService } from './BaseService';

export interface GitHubUser {
    login: string;
    name: string;
    bio: string;
    public_repos: number;
    followers: number;
}

export class GitHubService extends BaseService {
    constructor() {
        super(process.env.GITHUB_API_URL || 'https://api.github.com');
    }

    async getUser(username: string): Promise<GitHubUser> {
        return this.get<GitHubUser>(`/users/${username}`);
    }
}
