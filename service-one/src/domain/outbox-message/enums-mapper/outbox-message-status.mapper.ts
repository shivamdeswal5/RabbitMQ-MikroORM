import { Type } from '@mikro-orm/core';
import { OutboxMessageStatus } from '../enums/outbox-message-status.enum';

export class OutboxMessageStatusMapper extends Type<OutboxMessageStatus, number> {
  private readonly mapper = {
    [OutboxMessageStatus.PENDING]: 0,
    [OutboxMessageStatus.SENT]: 1,
  };

  convertToDatabaseValue(value: OutboxMessageStatus) {
    return this.mapper[value];
  }

  convertToJSValue(value: number) {
    const member = Object.keys(this.mapper).find(
      (key) => this.mapper[key] === value,
    );
    return OutboxMessageStatus[member as keyof typeof OutboxMessageStatus];
  }
}
