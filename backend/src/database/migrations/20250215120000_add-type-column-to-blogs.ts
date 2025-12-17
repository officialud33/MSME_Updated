import type { Knex } from "knex";

const BLOG_TYPES = [
  "udyam-update-certificate-form",
  "udyam-udyog-certificate-form",
  "udyam-re-registration-form",
  "udyam-registration-form",
  "udyam-print-certificate-form",
  "udyam-forgot-registration-form",
  "udyam-cancel-registration-form",
] as const;

export async function up(knex: Knex): Promise<void> {
  const hasTable = await knex.schema.hasTable("blogs");
  if (!hasTable) return;

  const hasColumn = await knex.schema.hasColumn("blogs", "type");
  if (!hasColumn) {
    await knex.schema.alterTable("blogs", (table) => {
      table.string("type", 255).nullable().unique();
    });
  }
}

export async function down(knex: Knex): Promise<void> {
  const hasTable = await knex.schema.hasTable("blogs");
  if (!hasTable) return;

  const hasColumn = await knex.schema.hasColumn("blogs", "type");
  if (hasColumn) {
    await knex.schema.alterTable("blogs", (table) => {
      table.dropUnique(["type"]);
      table.dropColumn("type");
    });
  }
}


