import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UrlsService } from './urls.service';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { ShortUrlResponseDto } from './dto/short-url-response.dto';

@ApiTags('urls')
@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a short URL' })
  @ApiCreatedResponse({ type: ShortUrlResponseDto })
  create(@Body() dto: CreateShortUrlDto): Promise<ShortUrlResponseDto> {
    return this.urlsService.create(dto);
  }
}
