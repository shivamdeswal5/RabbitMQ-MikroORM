import { EntityManager, EntityRepository } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable } from '@nestjs/common';
import { InboxMessage } from '../../../domain/inbox-message/inbox-message.entity';
import { InboxMessageStatus } from '../../../domain/inbox-message/enums/inbox-message-status.enum';

@Injectable()
export class InboxMessageRepository {
  constructor(
    @InjectRepository(InboxMessage)
    private readonly repository: EntityRepository<InboxMessage>,
    private readonly em: EntityManager,
  ) {}

  async isProcessed(id: string): Promise<boolean> {
    const message = await this.repository.findOne({ id });
    return !!message && message.status === InboxMessageStatus.PROCESSED;
  }

  async saveIfNotExists(id: string, eventType: string, payload: any): Promise<void> {
    const existing = await this.repository.findOne({ id });
    if (existing) return;

    const inbox = this.repository.create({
      id,
      event_type: eventType,
      payload,
      status: InboxMessageStatus.RECEIVED,
      received_at: new Date(),
    });

    this.em.persist(inbox);
    await this.em.flush();
  }

  async markAsProcessed(id: string): Promise<void> {
    await this.repository.nativeUpdate(
      { id },
      { status: InboxMessageStatus.PROCESSED, processed_at: new Date() },
    );
  }
}
