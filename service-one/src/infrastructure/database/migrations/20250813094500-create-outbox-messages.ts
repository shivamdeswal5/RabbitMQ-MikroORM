import { Migration } from '@mikro-orm/migrations';
import * as dotenv from 'dotenv';

dotenv.config();
const schema = process.env.DB_APPLICATIONS_FOR_STAY_SCHEMA || 'public';

export class CreateOutboxMessagesMigration20250813094500 extends Migration {
  async up(): Promise<void> {
    this.addSql(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    this.addSql(`
        CREATE TABLE "${schema}"."outbox_messages" (
          "id"           UUID       PRIMARY KEY DEFAULT uuid_generate_v4(),
          "event_type"   VARCHAR    NOT NULL,
          "payload"      JSONB      NOT NULL,
          "status"       SMALLINT   NOT NULL DEFAULT 0,
          "created_at"   TIMESTAMP  NOT NULL DEFAULT now(),
          "processed_at" TIMESTAMP  NULL
        );
      `);
      
    this.addSql(`
      CREATE INDEX "outbox_messages_status_index"
      ON "${schema}"."outbox_messages" ("status");
    `);

    this.addSql(`
      CREATE INDEX "outbox_messages_processed_at_index"
      ON "${schema}"."outbox_messages" ("processed_at");
    `);
  }

  async down(): Promise<void> {
    this.addSql(`DROP TABLE IF EXISTS "${schema}"."outbox_messages" CASCADE;`);
    this.addSql(`DROP EXTENSION IF EXISTS "uuid-ossp";`);
  }
}
