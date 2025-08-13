import { Module } from '@nestjs/common';
import { ConsumeStudentModule } from './consume-student/consume-student.module';
import { RabbitMQModule } from '../../infrastructure/message-bus/rabbitmq/rabbitmq.module';
import { MikroOrmDatabaseModule } from 'src/infrastructure/database/mikro-orm';

@Module({
  imports: [ConsumeStudentModule, RabbitMQModule, MikroOrmDatabaseModule],
})
export class StudentModule {}
