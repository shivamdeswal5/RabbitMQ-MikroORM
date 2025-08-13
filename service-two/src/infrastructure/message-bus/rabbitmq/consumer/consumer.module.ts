import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Student } from '../../../../domain/student/student.entity';
import { ConsumeStudentService } from '../../../../features/student/consume-student/consume-student.service';
import { RabbitMQService } from '../rabbitmq.service';
import { ConsumerService } from './consumer.service';
import { HandleMessagesCommand } from '../../../cli-commands/handle-message';
import { InboxMessage } from 'src/domain/inbox-message/inbox-message.entity';
import { InboxMessageRepository } from 'src/infrastructure/repository/inbox-message/inbox-message.repository';
import { MikroOrmDatabaseModule } from 'src/infrastructure/database/mikro-orm';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { StudentRepository } from 'src/infrastructure/repository/student/student.repository';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MikroOrmDatabaseModule,
    MikroOrmModule.forFeature([Student,InboxMessage]),
  ],
  providers: [
    RabbitMQService,
    ConsumeStudentService,
    ConsumerService,
    HandleMessagesCommand,
    InboxMessageRepository,
    StudentRepository
  ],
  exports: [ConsumerService],
})
export class ConsumerModule {}
