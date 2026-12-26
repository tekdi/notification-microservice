import { MigrationInterface, QueryRunner } from "typeorm";

/** User ids come from the user service and are integers in some deployments, so they cannot be typed as uuid. */
export class InAppUserIdAsString1797400000000 implements MigrationInterface {
  name = "InAppUserIdAsString1797400000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "notificationInApp" ALTER COLUMN "user_id" TYPE varchar(255)`);
  }

  // Fails, leaving the table as it was, once any non-uuid id has been stored
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "notificationInApp" ALTER COLUMN "user_id" TYPE uuid USING "user_id"::uuid`);
  }
}
