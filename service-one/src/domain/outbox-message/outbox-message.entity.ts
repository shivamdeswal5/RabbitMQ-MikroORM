import { Entity, PrimaryKey, Property, Index } from '@mikro-orm/core';
import { OutboxMessageStatus } from './enums/outbox-message-status.enum';
import { OutboxMessageStatusMapper } from './enums-mapper/outbox-message-status.mapper';

@Entity({ tableName: 'outbox_messages' })
export class OutboxMessage {

  @PrimaryKey({ type: 'uuid', defaultRaw: 'uuid_generate_v4()' })
  id: string;

  @Property()
  event_type: string;

  @Property({ type: 'jsonb' })
  payload: any;

  @Index()
  @Property({ type: OutboxMessageStatusMapper })
  status: OutboxMessageStatus = OutboxMessageStatus.PENDING;

  @Property({ onCreate: () => new Date() })
  created_at: Date = new Date();

  @Index()
  @Property({ nullable: true })
  processed_at?: Date;
}
