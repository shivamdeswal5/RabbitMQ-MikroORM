import { Module, forwardRef } from '@nestjs/common';
import { RabbitMQService } from './rabbitmq.service';
import { ConsumeStudentModule } from '../../../features/student/consume-student/consume-student.module';
import { InboxMessageRepository } from 'src/infrastructure/repository/inbox-message/inbox-message.repository';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { InboxMessage } from 'src/domain/inbox-message/inbox-message.entity';

@Module({
  imports: [forwardRef(() => ConsumeStudentModule),MikroOrmModule.forFeature([InboxMessage]),],
  providers: [RabbitMQService, InboxMessageRepository],
  exports: [RabbitMQService],
})
export class RabbitMQModule {}
