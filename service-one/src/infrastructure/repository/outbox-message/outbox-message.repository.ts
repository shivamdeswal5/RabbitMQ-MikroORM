import { EntityManager, EntityRepository, QueryOrder } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable } from '@nestjs/common';
import { OutboxMessage } from '../../../domain/outbox-message/outbox-message.entity';
import { OutboxMessageStatus } from '../../../domain/outbox-message/enums/outbox-message-status.enum';

@Injectable()
export class OutboxMessageRepository {
  constructor(
    @InjectRepository(OutboxMessage)
    private readonly repository: EntityRepository<OutboxMessage>,
    private readonly em: EntityManager,
  ) {}

  async getPendingMessages(limit: number): Promise<OutboxMessage[]> {
    return this.repository.find(
      { status: OutboxMessageStatus.PENDING },
      {
        orderBy: { created_at: QueryOrder.ASC },
        limit,
      },
    );
  }

  async markAsSent(id: string): Promise<void> {
    await this.repository.nativeUpdate(
      { id },
      {
        status: OutboxMessageStatus.SENT,
        processed_at: new Date(),
      },
    );
  }

  async saveMessage(message: OutboxMessage): Promise<void> {
    const em = this.em.fork();
    this.em.persist(message);
    await this.em.flush();
  }
}
