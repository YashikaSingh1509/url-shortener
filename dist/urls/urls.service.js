"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UrlsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const crypto_1 = require("crypto");
const short_url_entity_1 = require("./entities/short-url.entity");
const CODE_CHARS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const CODE_LENGTH = 7;
const MAX_CREATE_ATTEMPTS = 8;
let UrlsService = class UrlsService {
    shortUrlRepository;
    configService;
    constructor(shortUrlRepository, configService) {
        this.shortUrlRepository = shortUrlRepository;
        this.configService = configService;
    }
    generateCode() {
        let code = '';
        for (let i = 0; i < CODE_LENGTH; i++) {
            code += CODE_CHARS[(0, crypto_1.randomInt)(CODE_CHARS.length)];
        }
        return code;
    }
    normalizeUrl(url) {
        return new URL(url.trim()).toString();
    }
    buildShortUrl(code) {
        const base = this.configService.get('APP_BASE_URL')?.replace(/\/$/, '') ??
            '';
        return `${base}/s/${code}`;
    }
    async create(dto) {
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
            }
            catch (err) {
                if (err instanceof typeorm_2.QueryFailedError &&
                    err.driverError?.code ===
                        '23505') {
                    continue;
                }
                throw err;
            }
        }
        throw new common_1.InternalServerErrorException('Could not allocate a unique short code');
    }
    async findByCode(code) {
        return this.shortUrlRepository.findOne({ where: { code } });
    }
};
exports.UrlsService = UrlsService;
exports.UrlsService = UrlsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(short_url_entity_1.ShortUrl)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], UrlsService);
//# sourceMappingURL=urls.service.js.map