import { MigrationInterface, QueryRunner } from "typeorm";
import {
  EMAIL_LAYOUT_CONTEXT,
  EMAIL_LAYOUTS,
  NUDGE_NOTIFICATION_TEMPLATES,
} from "./data/nudgeNotificationTemplates";

/**
 * Seeds one NotificationActions row per nudge/notification (context + key) with an inApp and an email template.
 * Idempotent: existing (context, key) actions and (action, type, language) templates are left untouched, so
 * edits made later through the template APIs are never overwritten. Rows seeded as 'draft' (CSV status Pending)
 * are ignored by the send path until published. Also seeds the per-tenant email header and footer.
 */
const SYSTEM_USER = "00000000-0000-0000-0000-000000000000";
const UUID_SQL = "md5(random()::text || clock_timestamp()::text)::uuid";

export class SeedNudgeNotificationTemplates1797200000000 implements MigrationInterface {
  name = "SeedNudgeNotificationTemplates1797200000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const t of NUDGE_NOTIFICATION_TEMPLATES) {
      await queryRunner.query(
        `INSERT INTO "NotificationActions" ("title", "key", "status", "createdBy", "context", "replacementTags")
         SELECT $1::varchar, $2::varchar, $3::varchar, $4::uuid, $5::varchar, $6::jsonb
         WHERE NOT EXISTS (SELECT 1 FROM "NotificationActions" WHERE "context" = $5::varchar AND "key" = $2::varchar)`,
        [t.title, t.key, t.status, SYSTEM_USER, t.context, JSON.stringify(t.tags)],
      );

      const templates = [
        { type: "inApp", subject: t.inAppTitle, body: t.inAppBody },
        { type: "email", subject: t.emailSubject, body: t.emailBody },
      ];
      for (const tpl of templates) {
        await queryRunner.query(
          `INSERT INTO "NotificationActionTemplates"
             ("templateId", "actionId", "language", "subject", "body", "status", "type", "createdBy", "image", "link")
           SELECT ${UUID_SQL}, a."actionId", 'en', $3::varchar, $4::varchar, $5::varchar, $6::varchar, $7::uuid, '', $8::varchar
           FROM "NotificationActions" a
           WHERE a."context" = $1::varchar AND a."key" = $2::varchar
             AND NOT EXISTS (
               SELECT 1 FROM "NotificationActionTemplates" x
               WHERE x."actionId" = a."actionId" AND x."type" = $6::varchar AND x."language" = 'en')`,
          [t.context, t.key, tpl.subject, tpl.body, t.status, tpl.type, SYSTEM_USER, t.link],
        );
      }
    }

    for (const layout of EMAIL_LAYOUTS) {
      await queryRunner.query(
        `INSERT INTO "NotificationActions" ("title", "key", "status", "createdBy", "context", "replacementTags")
         SELECT $1::varchar, $2::varchar, 'published', $3::uuid, $4::varchar, '[]'::jsonb
         WHERE NOT EXISTS (SELECT 1 FROM "NotificationActions" WHERE "context" = $4::varchar AND "key" = $2::varchar)`,
        [layout.title, layout.key, SYSTEM_USER, EMAIL_LAYOUT_CONTEXT],
      );
      await queryRunner.query(
        `INSERT INTO "NotificationActionTemplates"
           ("templateId", "actionId", "language", "subject", "body", "status", "type", "createdBy", "image", "link")
         SELECT ${UUID_SQL}, a."actionId", 'en', $3::varchar, $4::varchar, 'published', 'email', $5::uuid, '', ''
         FROM "NotificationActions" a
         WHERE a."context" = $1::varchar AND a."key" = $2::varchar
           AND NOT EXISTS (
             SELECT 1 FROM "NotificationActionTemplates" x
             WHERE x."actionId" = a."actionId" AND x."type" = 'email' AND x."language" = 'en')`,
        [EMAIL_LAYOUT_CONTEXT, layout.key, layout.title, layout.body, SYSTEM_USER],
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Only remove what this seed created (system user) and that nobody has edited since
    await queryRunner.query(
      `DELETE FROM "NotificationActionTemplates" WHERE "createdBy" = $1 AND "updatedBy" IS NULL`,
      [SYSTEM_USER],
    );
    await queryRunner.query(
      `DELETE FROM "NotificationActions" a WHERE a."createdBy" = $1 AND a."updatedBy" IS NULL
         AND NOT EXISTS (SELECT 1 FROM "NotificationActionTemplates" t WHERE t."actionId" = a."actionId")`,
      [SYSTEM_USER],
    );
  }
}
