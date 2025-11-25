import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  // Check if table exists and has old structure
  const hasTable = await knex.schema.hasTable("applicants");
  
  if (hasTable) {
    // Check if new columns exist
    const hasApplicantName = await knex.schema.hasColumn("applicants", "applicant_name");
    
    if (!hasApplicantName) {
      // Add new columns for the expected structure
      await knex.schema.alterTable("applicants", (table) => {
        table.string("applicant_name");
        table.string("mobile_number");
        table.string("email_id");
        table.jsonb("additional_info");
        table.string("form_type"); // To track which form was used
        table.string("certificate_number").unique(); // For certificate tracking
        table.string("status").defaultTo("pending"); // pending, approved, rejected, cancelled
      });
      
      // Migrate existing data if any
      // This is a basic migration - you may need to adjust based on your data
      await knex.raw(`
        UPDATE applicants 
        SET 
          applicant_name = COALESCE(name, ''),
          mobile_number = COALESCE(number, ''),
          email_id = COALESCE(email, ''),
          additional_info = jsonb_build_object(
            'address', COALESCE(address, ''),
            'pinCode', COALESCE("pinCode", ''),
            'state', COALESCE(state, ''),
            'district', COALESCE(district, ''),
            'organisation', COALESCE(organisation, ''),
            'businessName', COALESCE("businessName", ''),
            'dateOfCommencement', COALESCE("dateOfCommencement", ''),
            'activity', COALESCE(activity, ''),
            'additionalDetails', COALESCE("additionalDetails", ''),
            'male', COALESCE(male, ''),
            'female', COALESCE(female, ''),
            'other', COALESCE(other, ''),
            'account', COALESCE(account, ''),
            'ifsc', COALESCE(ifsc, ''),
            'panCard', COALESCE("panCard", '')
          )
        WHERE applicant_name IS NULL
      `);
    }
  } else {
    // Create table with new structure if it doesn't exist
    await knex.schema.createTable("applicants", (table) => {
      table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
      table.string("applicant_name").notNullable();
      table.string("mobile_number").notNullable();
      table.string("email_id").notNullable();
      table.string("category").notNullable();
      table.jsonb("additional_info").notNullable();
      table.string("form_type"); // RegistrationForm, CancelRegistrationForm, etc.
      table.string("certificate_number").unique();
      table.string("status").defaultTo("pending");
      table.timestamps(true, true);
    });
  }
}

export async function down(knex: Knex): Promise<void> {
  // Rollback migration if needed
  const hasTable = await knex.schema.hasTable("applicants");
  if (hasTable) {
    await knex.schema.alterTable("applicants", (table) => {
      table.dropColumn("applicant_name");
      table.dropColumn("mobile_number");
      table.dropColumn("email_id");
      table.dropColumn("additional_info");
      table.dropColumn("form_type");
      table.dropColumn("certificate_number");
      table.dropColumn("status");
    });
  }
}

