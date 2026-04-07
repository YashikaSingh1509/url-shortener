import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { ShortUrl } from './entities/short-url.entity';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { ShortUrlResponseDto } from './dto/short-url-response.dto';
export declare class UrlsService {
    private readonly shortUrlRepository;
    private readonly configService;
    constructor(shortUrlRepository: Repository<ShortUrl>, configService: ConfigService);
    private generateCode;
    private normalizeUrl;
    private buildShortUrl;
    create(dto: CreateShortUrlDto): Promise<ShortUrlResponseDto>;
    findByCode(code: string): Promise<ShortUrl | null>;
}
