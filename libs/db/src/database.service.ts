import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

export const DATABASE_CONNECTION_STRING = 'DB_CONNECTION_STRING';

const adapter =  (connectionString: string) => new PrismaPg({
  connectionString,
});

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit {
  constructor(
    @Inject(DATABASE_CONNECTION_STRING) private readonly connectionString: string,
    private readonly logger: Logger,
  ) {
    super({
      adapter: adapter(connectionString),
    });
  }

  async onModuleInit() {
    await this['$connect']().then(() => {
      this.logger.debug('Database connected successfully');
    }).catch((error) => {
      this.logger.debug('Database connection error:', error);
    });
  }
}
