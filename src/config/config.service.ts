import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { Config, configSchema } from './config.schema';

/**
 * Validated configuration service
 * All environment variables are validated through Zod schema
 */
@Injectable()
export class AppConfigService {
  private readonly config: Config;

  constructor(private readonly nestConfigService: NestConfigService) {
    // Validate all environment variables
    // Support DB_CONNECTION_STRING as alternative to DATABASE_URL
    const dbUrl =
      this.nestConfigService.get<string>('DATABASE_URL') ||
      this.nestConfigService.get<string>('DB_CONNECTION_STRING');

    const rawConfig = {
      HOST: this.nestConfigService.get<string>('HOST'),
      PORT: this.nestConfigService.get<string>('NEST_PORT'),
      DATABASE_URL: dbUrl,
    };

    // Validate and parse
    this.config = configSchema.parse(rawConfig);
  }

  /**
   * Get validated configuration
   */
  getConfig(): Config {
    return this.config;
  }

  /**
   * Get specific config value
   */
  get<K extends keyof Config>(key: K): Config[K] {
    return this.config[key];
  }
}
