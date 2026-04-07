import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('App (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('GET / returns health', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('POST /urls then GET /s/:code redirects', async () => {
    const create = await request(app.getHttpServer())
      .post('/urls')
      .send({ url: 'https://example.com/path' })
      .expect(201);

    const { code } = create.body as { code: string };
    expect(code).toHaveLength(7);

    await request(app.getHttpServer())
      .get(`/s/${code}`)
      .expect(302)
      .expect('Location', 'https://example.com/path');
  });
});
