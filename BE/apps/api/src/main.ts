import multipart from '@fastify/multipart';
import fastifyHelmet from '@fastify/helmet';
import { ValidationPipe, VERSION_NEUTRAL, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ApiResponseInterceptor } from '../../../src/shared/presentation/responses/api-response.interceptor';
import { HttpExceptionFilter } from '../../../src/shared/presentation/responses/http-exception.filter';
import { AppApiModule } from './app-api.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppApiModule, new FastifyAdapter());
  const config = app.get(ConfigService);

  await app.register(fastifyHelmet);
  await app.register(multipart, {
    limits: {
      fileSize: Number(config.get('MAX_UPLOAD_SIZE') ?? 5 * 1024 * 1024)
    }
  });

  app.enableCors({
    origin: true,
    credentials: true
  });
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: ['1', VERSION_NEUTRAL]
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: false
    })
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ApiResponseInterceptor());

  const showSwagger = String(config.get('SHOW_SWAGGER') ?? '').toLowerCase() === 'true';
  if (showSwagger) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('WargaSatSet API')
      .setDescription('Backend API for WargaSatSet')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api/docs', app, document);
  }

  const port = Number(config.get('PORT') ?? 3000);
  await app.listen(port, '0.0.0.0');
  console.info(`WargaSatSet API running on http://localhost:${port}/api`);
}

bootstrap();

