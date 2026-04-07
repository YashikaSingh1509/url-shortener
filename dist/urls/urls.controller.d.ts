import { UrlsService } from './urls.service';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { ShortUrlResponseDto } from './dto/short-url-response.dto';
export declare class UrlsController {
    private readonly urlsService;
    constructor(urlsService: UrlsService);
    create(dto: CreateShortUrlDto): Promise<ShortUrlResponseDto>;
}
