import { Migration } from '@mikro-orm/migrations';
import * as dotenv from 'dotenv';

dotenv.config();
const schema = process.env.DB_APPLICATIONS_FOR_STAY_SCHEMA || 'public';

export class CreateStudentsMigration20250813162500 extends Migration {
  async up(): Promise<void> {
    this.addSql(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    this.addSql(`
      CREATE TABLE "${schema}"."students" (
        "id"    UUID       PRIMARY KEY DEFAULT uuid_generate_v4(),
        "name"  VARCHAR    NOT NULL,
        "email" VARCHAR    NOT NULL UNIQUE
      );
    `);
  }

  async down(): Promise<void> {
    this.addSql(`DROP TABLE IF EXISTS "${schema}"."students" CASCADE;`);
    this.addSql(`DROP EXTENSION IF EXISTS "uuid-ossp";`);
  }
}
