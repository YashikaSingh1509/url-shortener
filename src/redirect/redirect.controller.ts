import { Controller, Get, NotFoundException, Param, Res } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import type { Response } from 'express';
import { UrlsService } from '../urls/urls.service';

@ApiExcludeController()
@Controller('s')
export class RedirectController {
  constructor(private readonly urlsService: UrlsService) {}

  @Get(':code')
  async redirect(
    @Param('code') code: string,
    @Res() res: Response,
  ): Promise<void> {
    const row = await this.urlsService.findByCode(code);
    if (!row) {
      throw new NotFoundException('Short link not found');
    }
    res.redirect(302, row.originalUrl);
  }
}
