import { Injectable } from '@nestjs/common';
import { OutboxMessageStatus } from '../../../domain/outbox-message/enums/outbox-message-status.enum';
import { OutboxMessageRepository } from 'src/infrastructure/repository/outbox-message/outbox-message.repository';
import { OutboxMessage } from '../../../domain/outbox-message/outbox-message.entity';
import { SaveStudentCommand } from './save-student.command';

@Injectable()
export class SaveStudentHandler {
  constructor(
    private readonly outboxRepository: OutboxMessageRepository,
  ) {}

  async handle(payload: SaveStudentCommand) {
    const outbox = new OutboxMessage();
    outbox.event_type = process.env.RABBITMQ_ROUTINGKEY!;
    outbox.payload = payload;
    outbox.status = OutboxMessageStatus.PENDING;

    await this.outboxRepository.saveMessage(outbox);

  }
}
