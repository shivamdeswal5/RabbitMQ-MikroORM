import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity({ tableName: 'students' })
export class Student {

  @PrimaryKey({ type: 'uuid', defaultRaw: 'uuid_generate_v4()' })
  id: string;

  @Property()
  name: string;

  @Property({ unique: true })
  email: string;
}
