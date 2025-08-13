import { Injectable } from '@nestjs/common';
import { OutboxMessageRepository } from '../../repository/outbox-message/outbox-message.repository';
import { ProducerService } from './producer/producer.service';
import { OutboxMessageStatus } from '../../../domain/outbox-message/enums/outbox-message-status.enum';

@Injectable()
export class OutboxMessageRelayService {
  constructor(
    private readonly producerService: ProducerService,
    private readonly outboxRepository: OutboxMessageRepository,
  ) {}

  async dispatchMessages(limit: number): Promise<void> {
    const messages = await this.outboxRepository.getPendingMessages(limit);

    if (!messages.length) {
      console.log('No messages to dispatch');
      return;
    }

    for (const message of messages) {
      try {
        await this.producerService.sendStudentCreated(
          message.payload.student.name,
          message.payload.student.email,
        );

        message.status = OutboxMessageStatus.SENT;
        message.processed_at = new Date();
        await this.outboxRepository.saveMessage(message);
      } catch (err) {
        console.error(`Failed to send message ID ${message.id}`, err);
      }
    }

    console.log(`Dispatched ${messages.length} message(s) from Outbox`);
  }
}
