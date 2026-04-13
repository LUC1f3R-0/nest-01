import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createSmtpTransporter } from '../infrastructure/mail/mailer.config';

@Injectable()
export class SmtpStatusService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SmtpStatusService.name);

  constructor(private readonly configService: ConfigService) {}

  async onApplicationBootstrap(): Promise<void> {
    const transporter = createSmtpTransporter(this.configService);

    try {
      await transporter.verify();
      this.logger.log('smtp: true');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown SMTP error';

      this.logger.error('smtp: false');
      this.logger.error(message);
    } finally {
      const closable = transporter as unknown as { close?: () => void };
      closable.close?.();
    }
  }
}
