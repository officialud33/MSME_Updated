import knex from "../database/db";
import { sendMail } from "../utils/mail";

// Helper function to generate certificate number
const generateCertificateNumber = (): string => {
  const prefix = "UDYAM";
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `${prefix}-${timestamp}-${random}`;
};

// Helper function to validate required fields
const validateApplicantFields = (body: any): string | null => {
  if (!body.applicant_name || !body.mobile_number || !body.email_id || !body.category) {
    return "applicant_name, mobile_number, email_id, and category are required";
  }
  if (!body.additional_info || Object.keys(body.additional_info).length === 0) {
    return "additional_info is required";
  }
  return null;
};

// Helper function to send email (non-blocking)
const sendEmailNotification = async (
  email: string,
  subject: string,
  html: string
): Promise<void> => {
  try {
    await sendMail(email, subject, html);
  } catch (error) {
    // Log error but don't fail the API
    console.error(`Failed to send email to ${email}:`, error);
  }
};

// Helper function to send email to multiple recipients (non-blocking)
const sendEmailToAdmins = async (
  subject: string,
  html: string
): Promise<void> => {
  try {
    const adminEmail = "udyamcareinfo@gmail.com";
    
    sendEmailNotification(adminEmail, subject, html)
   
  } catch (error) {
    console.error("Failed to send email to admins:", error);
  }
};

// Email template helpers
const getRegistrationEmailTemplate = (
  applicantName: string,
  category: string
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">Registration Confirmation</h2>
          <p>Dear ${applicantName},</p>
          <p>Thank you for registering with us. Your registration has been successfully submitted.</p>
          <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Category:</strong> ${category}</p>
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <p>Your application is currently under review. You will be notified once it is approved.</p>
          <p>If you have any questions, please contact our support team.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

const getReRegistrationEmailTemplate = (
  applicantName: string,
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">Re-Registration Confirmation</h2>
          <p>Dear ${applicantName},</p>
          <p>Your re-registration has been successfully submitted.</p>
          <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <p>Your application is currently under review.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

const getCancellationEmailTemplate = (
  applicantName: string,
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #d32f2f;">Registration Cancellation Confirmation</h2>
          <p>Dear ${applicantName},</p>
          <p>Your registration has been successfully cancelled.</p>
          <div style="background-color: #ffebee; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Status:</strong> Cancelled</p>
          </div>
          <p>If you have any questions or need assistance, please contact our support team.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

const getForgotRegistrationEmailTemplate = (
  applicantName: string,
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">Your Registration Details</h2>
          <p>Dear ${applicantName},</p>
          <p>As requested, here are your registration details:</p>
          <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
          </div>
          <p>Please keep this information safe for your records.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

const getUpdateCertificateEmailTemplate = (
  applicantName: string,
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">Certificate Updated</h2>
          <p>Dear ${applicantName},</p>
          <p>Your certificate information has been successfully updated.</p>
          <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
          </div>
          <p>If you did not request this change, please contact our support team immediately.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

const getUdyogCertificateEmailTemplate = (
  applicantName: string,
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50;">Udyog Certificate Registration Confirmation</h2>
          <p>Dear ${applicantName},</p>
          <p>Thank you for registering your Udyog certificate with us.</p>
          <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <p>Your application is currently under review. You will be notified once it is approved.</p>
          <p>Best regards,<br>OptiGrit Support Team</p>
        </div>
      </body>
    </html>
  `;
};

// Admin email template helpers
const getAdminRegistrationNotificationTemplate = (
  applicantName: string,
  email: string,
  mobile: string,
  category: string,
  certificateNumber: string,
  additionalInfo: any
): string => {
  const infoDetails = Object.entries(additionalInfo || {})
    .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
    .join("");
  
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1976d2;">New Registration Submission - Action Required</h2>
          <p>A new registration has been submitted and requires your review.</p>
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #1976d2;">
            <h3 style="margin-top: 0;">Applicant Details:</h3>
            <p><strong>Name:</strong> ${applicantName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${mobile}</p>
            <p><strong>Category:</strong> ${category}</p>
            <p><strong>Certificate Number:</strong> ${certificateNumber}</p>
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Additional Information:</h3>
            ${infoDetails}
          </div>
          <p style="color: #d32f2f;"><strong>Please review and approve/reject this registration.</strong></p>
        </div>
      </body>
    </html>
  `;
};

const getAdminReRegistrationNotificationTemplate = (
  applicantName: string,
  email: string,
  certificateNumber: string
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1976d2;">New Re-Registration Submission - Action Required</h2>
          <p>A re-registration has been submitted and requires your review.</p>
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #1976d2;">
            <p><strong>Applicant Name:</strong> ${applicantName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>New Certificate Number:</strong> ${certificateNumber}</p>
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <p style="color: #d32f2f;"><strong>Please review this re-registration.</strong></p>
        </div>
      </body>
    </html>
  `;
};

const getAdminCancellationNotificationTemplate = (
  applicantName: string,
  email: string,
  certificateNumber: string
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #d32f2f;">Registration Cancelled</h2>
          <p>A registration has been cancelled.</p>
          <div style="background-color: #ffebee; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #d32f2f;">
            <p><strong>Applicant Name:</strong> ${applicantName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Certificate Number:</strong> ${certificateNumber}</p>
            <p><strong>Status:</strong> Cancelled</p>
          </div>
          <p>This is for your information.</p>
        </div>
      </body>
    </html>
  `;
};

const getAdminUpdateNotificationTemplate = (
  applicantName: string,
  email: string,
  certificateNumber: string,
  updatedFields: string[]
): string => {
  const fieldsList = updatedFields.map(field => `<li>${field}</li>`).join("");
  
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1976d2;">Certificate Updated</h2>
          <p>A certificate has been updated.</p>
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #1976d2;">
            <p><strong>Applicant Name:</strong> ${applicantName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Certificate Number:</strong> ${certificateNumber}</p>
            <p><strong>Updated Fields:</strong></p>
            <ul>${fieldsList}</ul>
          </div>
        </div>
      </body>
    </html>
  `;
};

const getAdminUdyogCertificateNotificationTemplate = (
  applicantName: string,
  email: string,
  mobile: string,
  certificateNumber: string,
  udyamNumber: string
): string => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1976d2;">New Udyog Certificate Registration - Action Required</h2>
          <p>A new Udyog certificate registration has been submitted and requires your review.</p>
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #1976d2;">
            <p><strong>Applicant Name:</strong> ${applicantName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${mobile}</p>
            <p><strong>Udyam/UAM Number:</strong> ${udyamNumber}</p>
            <p><strong>Certificate Number:</strong> ${certificateNumber}</p>
            <p><strong>Status:</strong> Pending Approval</p>
          </div>
          <p style="color: #d32f2f;"><strong>Please review and approve/reject this registration.</strong></p>
        </div>
      </body>
    </html>
  `;
};

// RegistrationForm API
export const registerUser = async (ctx: any) => {
  try {
    const body = ctx.request.body;

    // Validate required fields
    const validationError = validateApplicantFields(body);
    if (validationError) {
      ctx.status = 400;
      ctx.body = { message: validationError };
      return;
    }

    // Check if user already exists with same email or mobile
    const existingApplicant = await knex("applicants")
      .where({ email_id: body.email_id })
      .orWhere({ mobile_number: body.mobile_number })
      .first();

    if (existingApplicant) {
      ctx.status = 409;
      ctx.body = { message: "Applicant already registered with this email or mobile number" };
      return;
    }

    // Insert new applicant
    const result = await knex("applicants")
      .insert({
        applicant_name: body.applicant_name,
        mobile_number: body.mobile_number,
        email_id: body.email_id,
        category: body.category,
        additional_info: JSON.stringify(body.additional_info),
      })
      .returning("*");

    const applicant = Array.isArray(result) ? result[0] : result?.[0];

    // Parse additional_info if it's a string
    if (applicant && typeof applicant.additional_info === "string") {
      applicant.additional_info = JSON.parse(applicant.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      body.email_id,
      "Registration Confirmation - OptiGrit",
      getRegistrationEmailTemplate(body.applicant_name, body.category)
    );

    // Send email notification to admins (non-blocking)
    sendEmailToAdmins(
      "New Registration Submission - Action Required",
      getAdminRegistrationNotificationTemplate(
        body.applicant_name,
        body.email_id,
        body.mobile_number,
        body.category,
        applicant.certificate_number || "",
        applicant.additional_info || {}
      )
    );

    ctx.status = 201;
    ctx.body = {
      message: "Registration successful",
      applicant,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// ReRegistrationForm API
export const re_registerUser = async (ctx: any) => {
  try {
    const body = ctx.request.body;

    // Validate required fields
    const validationError = validateApplicantFields(body);
    if (validationError) {
      ctx.status = 400;
      ctx.body = { message: validationError };
      return;
    }

    // Check if original registration exists
    const originalRegistration = await knex("applicants")
      .where({ email_id: body.email_id })
      .orWhere({ mobile_number: body.mobile_number })
      .first();

    if (!originalRegistration) {
      ctx.status = 404;
      ctx.body = { message: "Original registration not found. Please register first." };
      return;
    }

    // Generate new certificate number for re-registration
    // Insert re-registration record
    const result = await knex("applicants")
      .insert({
        applicant_name: body.applicant_name,
        mobile_number: body.mobile_number,
        email_id: body.email_id,
        category: body.category,
        additional_info: JSON.stringify(body.additional_info),
      })
      .returning("*");

    const applicant = Array.isArray(result) ? result[0] : result?.[0];

    // Parse additional_info if it's a string
    if (applicant && typeof applicant.additional_info === "string") {
      applicant.additional_info = JSON.parse(applicant.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      body.email_id,
      "Re-Registration Confirmation - OptiGrit",
      getReRegistrationEmailTemplate(body.applicant_name)
    );

    // Send email notification to admins (non-blocking)
    sendEmailToAdmins(
      "New Re-Registration Submission - Action Required",
      getAdminReRegistrationNotificationTemplate(
        body.applicant_name,
        body.email_id,
        applicant.certificate_number || ""
      )
    );

    ctx.status = 201;
    ctx.body = {
      message: "User re-registered successfully",
      applicant,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// CancelRegistrationForm API
export const cancelRegistration = async (ctx: any) => {
  try {
    const body = ctx.request.body;

    // Validate required fields
    if (!body.email_id && !body.mobile_number) {
      ctx.status = 400;
      ctx.body = {
        message: "email_id or mobile_number is required to cancel registration",
      };
      return;
    }

    // Find the registration to cancel
    let query = knex("applicants");

    if (body.email_id) {
      query = query.where({ email_id: body.email_id });
    } else if (body.mobile_number) {
      query = query.where({ mobile_number: body.mobile_number });
    }

    const existingRegistration = await query.first();

    if (!existingRegistration) {
      ctx.status = 404;
      ctx.body = { message: "Registration not found" };
      return;
    }

    await knex("applicants")
      .where({ id: existingRegistration.id })
      .update({
        updated_at: knex.fn.now(),
      });

    // Also create a cancellation record
    const cancellationRecord = await knex("applicants")
      .insert({
        applicant_name: existingRegistration.applicant_name,
        mobile_number: existingRegistration.mobile_number,
        email_id: existingRegistration.email_id,
        category: existingRegistration.category,
        additional_info: existingRegistration.additional_info
      })
      .returning("*");

    const cancellation = Array.isArray(cancellationRecord)
      ? cancellationRecord[0]
      : cancellationRecord?.[0];

    // Parse additional_info if it's a string
    if (cancellation && typeof cancellation.additional_info === "string") {
      cancellation.additional_info = JSON.parse(cancellation.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      existingRegistration.email_id,
      "Registration Cancellation - OptiGrit",
      getCancellationEmailTemplate(
        existingRegistration.applicant_name,
      )
    );

    // Send email notification to admins (non-blocking)
    sendEmailToAdmins(
      "Registration Cancelled - Notification",
      getAdminCancellationNotificationTemplate(
        existingRegistration.applicant_name,
        existingRegistration.email_id,
        existingRegistration.certificate_number
      )
    );

    ctx.status = 200;
    ctx.body = {
      message: "Registration cancelled successfully",
      applicant: cancellation,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// ForgetRegistrationForm API
export const forgotRegistration = async (ctx: any) => {
  try {
    const body = ctx.request.body;

    // Validate required fields for lookup
    if (!body.email_id && !body.mobile_number) {
      ctx.status = 400;
      ctx.body = { message: "email_id or mobile_number is required" };
      return;
    }

    // Find existing registration
    let query = knex("applicants");

    if (body.email_id) {
      query = query.where({ email_id: body.email_id });
    } else if (body.mobile_number) {
      query = query.where({ mobile_number: body.mobile_number });
    }

    const existingRegistration = await query.first();

    if (!existingRegistration) {
      ctx.status = 404;
      ctx.body = { message: "Registration not found with the provided details" };
      return;
    }

    // Parse additional_info if it's a string
    if (typeof existingRegistration.additional_info === "string") {
      existingRegistration.additional_info = JSON.parse(existingRegistration.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      existingRegistration.email_id,
      "Your Registration Details - OptiGrit",
      getForgotRegistrationEmailTemplate(
        existingRegistration.applicant_name,
      )
    );

    // Note: Admin notification not needed for forgot registration as it's just a lookup

    ctx.status = 200;
    ctx.body = {
      message: "Registration details retrieved successfully",
      applicant: {
        id: existingRegistration.id,
        applicant_name: existingRegistration.applicant_name,
        mobile_number: existingRegistration.mobile_number,
        email_id: existingRegistration.email_id,
        category: existingRegistration.category,
        additional_info: existingRegistration.additional_info,
        created_at: existingRegistration.created_at,
        updated_at: existingRegistration.updated_at,
      },
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// UpdateCertificateForm API
export const updateCertificate = async (ctx: any) => {
  try {
    const body = ctx.request.body;
    const { applicant_id } = body;

    // Validate required fields
    if (!applicant_id) {
      ctx.status = 400;
      ctx.body = { message: "applicant_id is required" };
      return;
    }

    // Find the applicant
    let query = knex("applicants");
   if (applicant_id) {
      query = query.where({ id: applicant_id });
    }

    const existingApplicant = await query.first();

    if (!existingApplicant) {
      ctx.status = 404;
      ctx.body = { message: "Applicant not found" };
      return;
    }

    // Prepare update data
    const updateData: any = {
      updated_at: knex.fn.now(),
    };

    if (body.applicant_name) updateData.applicant_name = body.applicant_name;
    if (body.mobile_number) updateData.mobile_number = body.mobile_number;
    if (body.email_id) updateData.email_id = body.email_id;
    if (body.category) updateData.category = body.category;
    if (body.additional_info) {
      updateData.additional_info = JSON.stringify(body.additional_info);
    }

    // Update the applicant
    const [updatedApplicant] = await knex("applicants")
      .where({ id: existingApplicant.id })
      .update(updateData)
      .returning("*");

    // Parse additional_info if it's a string
    if (updatedApplicant && typeof updatedApplicant.additional_info === "string") {
      updatedApplicant.additional_info = JSON.parse(updatedApplicant.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      updatedApplicant.email_id,
      "Certificate Updated - OptiGrit",
      getUpdateCertificateEmailTemplate(
        updatedApplicant.applicant_name,
      )
    );

    // Send email notification to admins (non-blocking)
    const updatedFields = Object.keys(updateData).filter(key => key !== "updated_at");
    sendEmailToAdmins(
      "Certificate Updated - Notification",
      getAdminUpdateNotificationTemplate(
        updatedApplicant.applicant_name,
        updatedApplicant.email_id,
        updatedApplicant.certificate_number,
        updatedFields
      )
    );

    ctx.status = 200;
    ctx.body = {
      message: "Certificate updated successfully",
      applicant: updatedApplicant,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// PrintCertificateForm API
export const printCertificate = async (ctx: any) => {
  try {
    const { applicant_id, email_id, mobile_number } = ctx.query;

    // Validate required fields
    if (!applicant_id && !email_id && !mobile_number) {
      ctx.status = 400;
      ctx.body = {
        message: "applicant_id, email_id, or mobile_number is required",
      };
      return;
    }

    // Find the applicant
    let query = knex("applicants");

    if (applicant_id) {
      query = query.where({ id: applicant_id });
    } else if (email_id) {
      query = query.where({ email_id });
    } else if (mobile_number) {
      query = query.where({ mobile_number });
    }

    const applicant = await query.first();

    if (!applicant) {
      ctx.status = 404;
      ctx.body = { message: "Certificate not found or not approved" };
      return;
    }

    // Parse additional_info if it's a string
    if (typeof applicant.additional_info === "string") {
      applicant.additional_info = JSON.parse(applicant.additional_info);
    }

    ctx.status = 200;
    ctx.body = {
      message: "Certificate retrieved successfully",
      certificate: {
        id: applicant.id,
        applicant_name: applicant.applicant_name,
        mobile_number: applicant.mobile_number,
        email_id: applicant.email_id,
        category: applicant.category,
        additional_info: applicant.additional_info,
        created_at: applicant.created_at,
        updated_at: applicant.updated_at,
      },
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// UdyogCertificateForm API
export const udyogCertificate = async (ctx: any) => {
  try {
    const body = ctx.request.body;

    // Validate required fields
    const validationError = validateApplicantFields(body);
    if (validationError) {
      ctx.status = 400;
      ctx.body = { message: validationError };
      return;
    }

    // Check if Udyam/Udyog number is provided
    if (!body.additional_info?.udyamNumber && !body.additional_info?.uamNumber) {
      ctx.status = 400;
      ctx.body = {
        message: "udyamNumber or uamNumber is required in additional_info",
      };
      return;
    }

    // Check if applicant already has a certificate
    const existingApplicant = await knex("applicants")
      .where({ email_id: body.email_id })
      .orWhere({ mobile_number: body.mobile_number })
      .first();

    if (existingApplicant) {
      ctx.status = 409;
      ctx.body = { message: "Udyog certificate already exists for this applicant" };
      return;
    }


    // Insert Udyog certificate record
    const result = await knex("applicants")
      .insert({
        applicant_name: body.applicant_name,
        mobile_number: body.mobile_number,
        email_id: body.email_id,
        category: body.category,
        additional_info: JSON.stringify(body.additional_info)
      })
      .returning("*");

    const applicant = Array.isArray(result) ? result[0] : result?.[0];

    // Parse additional_info if it's a string
    if (applicant && typeof applicant.additional_info === "string") {
      applicant.additional_info = JSON.parse(applicant.additional_info);
    }

    // Send email notification to applicant (non-blocking)
    sendEmailNotification(
      body.email_id,
      "Udyog Certificate Registration Confirmation - OptiGrit",
      getUdyogCertificateEmailTemplate(body.applicant_name)
    );

    // Send email notification to admins (non-blocking)
    const udyamNumber = body.additional_info?.udyamNumber || body.additional_info?.uamNumber || "N/A";
    sendEmailToAdmins(
      "New Udyog Certificate Registration - Action Required",
      getAdminUdyogCertificateNotificationTemplate(
        body.applicant_name,
        body.email_id,
        body.mobile_number,
        applicant.certificate_number || "",
        udyamNumber
      )
    );

    ctx.status = 201;
    ctx.body = {
      message: "Udyog certificate registration successful",
      applicant,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};

// Get all applicants (Admin only)
export const getApplicants = async (ctx: any) => {
  try {
    const { category } = ctx.query;

    // Build query with optional filters
    let query = knex("applicants");

   
    if (category) {
      query = query.where({ category });
    }

    const applicants = await query
      .select("*")
      .orderBy("created_at", "desc");

    // Parse additional_info for each applicant
    const parsedApplicants = applicants.map((applicant: any) => {
      if (applicant.additional_info && typeof applicant.additional_info === "string") {
        try {
          applicant.additional_info = JSON.parse(applicant.additional_info);
        } catch (e) {
          // If parsing fails, keep as is
          console.warn(`Failed to parse additional_info for applicant ${applicant.id}:`, e);
        }
      }
      return applicant;
    });

    ctx.status = 200;
    ctx.body = {
      message: "Applicants retrieved successfully",
      count: parsedApplicants.length,
      applicants: parsedApplicants,
    };
  } catch (err: any) {
    ctx.status = 500;
    ctx.body = {
      message: "Internal server error",
      error: err?.message || err,
    };
  }
};
