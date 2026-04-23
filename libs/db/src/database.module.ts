import { DynamicModule, Logger } from '@nestjs/common';

import { DATABASE_CONNECTION_STRING, DatabaseService } from './database.service';

export class DatabaseModule {
  static forRoot({ global }: { global: true }): DynamicModule {
    return {
      global,
      module: DatabaseModule,
      providers: [
        DatabaseService,
        {
          provide: DATABASE_CONNECTION_STRING,
          useValue: process.env['DB_CONNECTION_STRING'] ?? '',  
        },
        {
          provide: Logger,
          useValue: new Logger('DatabaseModule'),
        },
      ],
      exports: [DatabaseService],
    };
  }
}
