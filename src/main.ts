import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { getCorsOptions } from './infrastructure/cors/cors.config';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  try {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    app.enableCors(getCorsOptions(configService));
    app.setGlobalPrefix('api');

    const port = configService.get<number>('app.port') ?? 3000;

    await app.listen(port, '0.0.0.0');

    logger.log('server: true');
    logger.log(`port: ${port}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown startup error';

    logger.error('server: false');
    logger.error(message);

    process.exit(1);
  }
}

bootstrap();
