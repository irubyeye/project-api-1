import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from 'libs/db/src/';
import { AppConfigModule } from '../config/config.module';

@Module({
  imports: [DatabaseModule.forRoot({ global: true }), AppConfigModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
