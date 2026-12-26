import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUuidDefaults1797300000000 implements MigrationInterface {
  name = 'AddUuidDefaults1797300000000';

  // The entities use @PrimaryGeneratedColumn('uuid'), so inserts rely on a
  // database default that the earlier CREATE TABLE statements did not define.
  public async up(queryRunner: QueryRunner): Promise<void> {
    // gen_random_uuid() is built in from PostgreSQL 13
    await queryRunner.query('ALTER TABLE "notificationLogs" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();');
    await queryRunner.query('ALTER TABLE "NotificationQueue" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();');
    await queryRunner.query('ALTER TABLE "notificationInApp" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();');
  }

  public async down(): Promise<void> {
    // Kept as a no-op: some databases had their own defaults before this
    // migration, and dropping them would break inserts.
  }
}
