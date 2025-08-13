import { Type } from '@mikro-orm/core';
import { InboxMessageStatus } from '../enums/inbox-message-status.enum';

export class InboxMessageStatusMapper extends Type<InboxMessageStatus, number> {
  private readonly mapper = {
    [InboxMessageStatus.RECEIVED]: 0,
    [InboxMessageStatus.PROCESSED]: 1,
  };

  convertToDatabaseValue(value: InboxMessageStatus) {
    return this.mapper[value];
  }

  convertToJSValue(value: number) {
    const member = Object.keys(this.mapper).find(
      (key) => this.mapper[key] === value,
    );
    return InboxMessageStatus[member as keyof typeof InboxMessageStatus];
  }
}
