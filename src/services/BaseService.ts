import axios, { AxiosInstance } from 'axios';

export abstract class BaseService {
    protected api: AxiosInstance;

    constructor(baseURL?: string) {
        this.api = axios.create({
            baseURL,
            timeout: 10000,
        });
    }

    protected async get<T>(url: string, params?: any): Promise<T> {
        const response = await this.api.get<T>(url, { params });
        return response.data;
    }
}
