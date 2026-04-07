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
exports.UrlsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const urls_service_1 = require("./urls.service");
const create_short_url_dto_1 = require("./dto/create-short-url.dto");
const short_url_response_dto_1 = require("./dto/short-url-response.dto");
let UrlsController = class UrlsController {
    urlsService;
    constructor(urlsService) {
        this.urlsService = urlsService;
    }
    create(dto) {
        return this.urlsService.create(dto);
    }
};
exports.UrlsController = UrlsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a short URL' }),
    (0, swagger_1.ApiCreatedResponse)({ type: short_url_response_dto_1.ShortUrlResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_short_url_dto_1.CreateShortUrlDto]),
    __metadata("design:returntype", Promise)
], UrlsController.prototype, "create", null);
exports.UrlsController = UrlsController = __decorate([
    (0, swagger_1.ApiTags)('urls'),
    (0, common_1.Controller)('urls'),
    __metadata("design:paramtypes", [urls_service_1.UrlsService])
], UrlsController);
//# sourceMappingURL=urls.controller.js.map