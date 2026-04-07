import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { randomInt } from 'crypto';
import { ShortUrl } from './entities/short-url.entity';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { ShortUrlResponseDto } from './dto/short-url-response.dto';

const CODE_CHARS =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const CODE_LENGTH = 7;
const MAX_CREATE_ATTEMPTS = 8;

@Injectable()
export class UrlsService {
  constructor(
    @InjectRepository(ShortUrl)
    private readonly shortUrlRepository: Repository<ShortUrl>,
    private readonly configService: ConfigService,
  ) {}

  private generateCode(): string {
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i++) {
      code += CODE_CHARS[randomInt(CODE_CHARS.length)];
    }
    return code;
  }

  private normalizeUrl(url: string): string {
    return new URL(url.trim()).toString();
  }

  private buildShortUrl(code: string): string {
    const base =
      this.configService.get<string>('APP_BASE_URL')?.replace(/\/$/, '') ??
      '';
    return `${base}/s/${code}`;
  }

  async create(dto: CreateShortUrlDto): Promise<ShortUrlResponseDto> {
    const originalUrl = this.normalizeUrl(dto.url);

    for (let attempt = 0; attempt < MAX_CREATE_ATTEMPTS; attempt++) {
      const code = this.generateCode();
      const entity = this.shortUrlRepository.create({ code, originalUrl });
      try {
        const saved = await this.shortUrlRepository.save(entity);
        return {
          code: saved.code,
          originalUrl: saved.originalUrl,
          shortUrl: this.buildShortUrl(saved.code),
          createdAt: saved.createdAt,
        };
      } catch (err) {
        if (
          err instanceof QueryFailedError &&
          (err as { driverError?: { code?: string } }).driverError?.code ===
            '23505'
        ) {
          continue;
        }
        throw err;
      }
    }

    throw new InternalServerErrorException(
      'Could not allocate a unique short code',
    );
  }

  async findByCode(code: string): Promise<ShortUrl | null> {
    return this.shortUrlRepository.findOne({ where: { code } });
  }
}
