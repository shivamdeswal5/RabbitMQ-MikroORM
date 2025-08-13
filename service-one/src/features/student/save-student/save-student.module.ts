import { Module } from '@nestjs/common';
import { SaveStudentController } from './save-student.controller';
import { SaveStudentHandler } from './save-student.handler';
import { RabbitMQModule } from '../../../infrastructure/message-bus/rabbitmq/rabbitmq.module';
import { OutboxMessageRepository } from 'src/infrastructure/repository/outbox-message/outbox-message.repository';
import { OutboxMessage } from 'src/domain/outbox-message/outbox-message.entity';
import { MikroOrmModule } from '@mikro-orm/nestjs';
@Module({
  imports: [RabbitMQModule,MikroOrmModule.forFeature([OutboxMessage])],
  controllers: [SaveStudentController],
  providers: [SaveStudentHandler, OutboxMessageRepository],
})
export class SaveStudentModule {} 