import { Module } from '@nestjs/common';
import { ConfigModule} from '@nestjs/config';
import { StudentModule } from './features/student/student.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CronModule } from './infrastructure/cron/cron.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    StudentModule,
    CronModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {} 
