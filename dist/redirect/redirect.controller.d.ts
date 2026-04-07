import type { Response } from 'express';
import { UrlsService } from '../urls/urls.service';
export declare class RedirectController {
    private readonly urlsService;
    constructor(urlsService: UrlsService);
    redirect(code: string, res: Response): Promise<void>;
}
