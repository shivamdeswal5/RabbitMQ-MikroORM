import { Module, forwardRef } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Student } from '../../../domain/student/student.entity';
import { ConsumeStudentService } from './consume-student.service';
import { RabbitMQModule } from '../../../infrastructure/message-bus/rabbitmq/rabbitmq.module';
import { StudentRepository } from 'src/infrastructure/repository/student/student.repository';
import { InboxMessage } from 'src/domain/inbox-message/inbox-message.entity';

@Module({
  imports: [
    MikroOrmModule.forFeature([Student,InboxMessage]),
    forwardRef(() => RabbitMQModule),
  ],
  providers: [ConsumeStudentService,StudentRepository],
  exports: [ConsumeStudentService],
})
export class ConsumeStudentModule {}
