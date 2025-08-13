import { Migration } from '@mikro-orm/migrations';
import * as dotenv from 'dotenv';

dotenv.config();
const schema = process.env.DB_APPLICATIONS_FOR_STAY_SCHEMA || 'public';

export class CreateInboxMessagesMigration20250813111500 extends Migration {
  async up(): Promise<void> {
    this.addSql(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    this.addSql(`
      CREATE TABLE "${schema}"."inbox_messages" (
        "id"           UUID       PRIMARY KEY DEFAULT uuid_generate_v4(),
        "event_type"   VARCHAR    NOT NULL,
        "payload"      JSONB      NOT NULL,
        "status"       SMALLINT   NOT NULL DEFAULT 0,
        "received_at"  TIMESTAMP  NOT NULL DEFAULT now(),
        "processed_at" TIMESTAMP  NULL
      );
    `);

    this.addSql(`
      CREATE INDEX "inbox_messages_status_index"
      ON "${schema}"."inbox_messages" ("status");
    `);

    this.addSql(`
      CREATE INDEX "inbox_messages_processed_at_index"
      ON "${schema}"."inbox_messages" ("processed_at");
    `);
  }

  async down(): Promise<void> {
    this.addSql(`DROP TABLE IF EXISTS "${schema}"."inbox_messages" CASCADE;`);
    this.addSql(`DROP EXTENSION IF EXISTS "uuid-ossp";`);
  }
}
