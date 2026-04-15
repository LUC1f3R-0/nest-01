import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import smtpConfig from './config/smtp.cofig';
import { envValidationSchema } from './config/env.validation';
import { getTypeOrmConfig } from './infrastructure/database/typeorm.config';
import { SmtpStatusService } from './startup/smtp-status.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, smtpConfig],
      validationSchema: envValidationSchema,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getTypeOrmConfig(configService),
    }),
  ],
  providers: [SmtpStatusService],
})
export class AppModule {}
