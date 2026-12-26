import { MigrationInterface, QueryRunner } from "typeorm";

export class AutoMigration1786671950092 implements MigrationInterface {
    name = 'AutoMigration1786671950092'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "NotificationActionTemplates" ("templateId" uuid NOT NULL DEFAULT uuid_generate_v4(), "language" character varying NOT NULL, "subject" character varying NOT NULL, "body" character varying NOT NULL, "createdOn" TIMESTAMP NOT NULL DEFAULT now(), "updatedOn" TIMESTAMP NOT NULL DEFAULT now(), "status" character varying NOT NULL, "createdBy" uuid NOT NULL, "image" character varying NOT NULL, "link" character varying NOT NULL, "updatedBy" uuid, "actionId" integer NOT NULL, "type" character varying NOT NULL, CONSTRAINT "PK_25938b16273085cfcd1724ef126" PRIMARY KEY ("templateId"))`);
        await queryRunner.query(`CREATE TABLE "NotificationActions" ("actionId" SERIAL NOT NULL, "title" character varying NOT NULL, "createdOn" TIMESTAMP NOT NULL DEFAULT now(), "updatedOn" TIMESTAMP NOT NULL DEFAULT now(), "key" character varying NOT NULL, "status" character varying NOT NULL, "createdBy" uuid NOT NULL, "updatedBy" uuid, "context" character varying NOT NULL, "replacementTags" jsonb, CONSTRAINT "PK_b50410c6c1971bba8edf756d59f" PRIMARY KEY ("actionId"))`);
        await queryRunner.query(`CREATE TABLE "NotificationQueue" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "channel" character varying NOT NULL, "context" character varying, "context_id" integer, "subject" character varying, "body" character varying, "recipient" character varying, "createdOn" TIMESTAMP NOT NULL DEFAULT now(), "expiry" TIMESTAMP, "retries" integer NOT NULL DEFAULT '0', "last_attempted" TIMESTAMP NOT NULL DEFAULT now(), "status" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_90bb8789ac764ad70d9d90dbf0e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "notificationInApp" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_id" uuid NOT NULL, "tenant_code" character varying(255), "org_code" character varying(255), "context" character varying(255), "action_key" character varying(255), "title" character varying(255) NOT NULL, "message" text, "link" character varying(500), "metadata" jsonb, "is_read" boolean NOT NULL DEFAULT false, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "read_at" TIMESTAMP WITH TIME ZONE, "expires_at" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_2dad7435e8878e2fd9993c49794" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_inapp_expires_at" ON "notificationInApp" ("expires_at") `);
        await queryRunner.query(`CREATE INDEX "idx_inapp_user_isread_created" ON "notificationInApp" ("user_id", "is_read", "created_at") `);
        await queryRunner.query(`CREATE INDEX "idx_inapp_user_created" ON "notificationInApp" ("user_id", "created_at") `);
        await queryRunner.query(`CREATE TABLE "notificationLogs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "context" character varying(255), "action" character varying(255), "subject" character varying(255), "body" character varying(255), "type" character varying(255), "recipient" character varying(255), "status" boolean NOT NULL DEFAULT false, "error" character varying(255), "createdOn" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_9462b7f0bd324b1cc28c82b2cdb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "NotificationActionTemplates" ADD CONSTRAINT "FK_2a136a2e28f5c91ba623cdc7fff" FOREIGN KEY ("actionId") REFERENCES "NotificationActions"("actionId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "NotificationActionTemplates" DROP CONSTRAINT "FK_2a136a2e28f5c91ba623cdc7fff"`);
        await queryRunner.query(`DROP TABLE "notificationLogs"`);
        await queryRunner.query(`DROP INDEX "public"."idx_inapp_user_created"`);
        await queryRunner.query(`DROP INDEX "public"."idx_inapp_user_isread_created"`);
        await queryRunner.query(`DROP INDEX "public"."idx_inapp_expires_at"`);
        await queryRunner.query(`DROP TABLE "notificationInApp"`);
        await queryRunner.query(`DROP TABLE "NotificationQueue"`);
        await queryRunner.query(`DROP TABLE "NotificationActions"`);
        await queryRunner.query(`DROP TABLE "NotificationActionTemplates"`);
    }

}
