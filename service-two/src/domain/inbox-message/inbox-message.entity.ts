import { Entity, PrimaryKey, Property, Index } from '@mikro-orm/core';
import { InboxMessageStatus } from './enums/inbox-message-status.enum';
import { InboxMessageStatusMapper } from './enums-mapper/inbox-message-status.mapper';

@Entity({ tableName: 'inbox_messages' })
export class InboxMessage {

  @PrimaryKey({ type: 'uuid', defaultRaw: 'uuid_generate_v4()' })
  id: string;

  @Property()
  event_type: string;

  @Property({ type: 'jsonb' })
  payload: any;

  @Index()
  @Property({ type: InboxMessageStatusMapper })
  status: InboxMessageStatus = InboxMessageStatus.RECEIVED;

  @Property({ onCreate: () => new Date() })
  received_at: Date = new Date();

  @Index()
  @Property({ nullable: true })
  processed_at?: Date;
}
