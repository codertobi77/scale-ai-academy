import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { Resend } from "resend";

// Initialize Resend client with better error handling
let resend: Resend | null = null;
let isResendConfigured = false;

// Check if RESEND_API_KEY is available and initialize Resend
if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
  isResendConfigured = true;
} else {
  console.warn("RESEND_API_KEY not set. Email functionality will be disabled.");
}

// Helper function to send emails with proper error handling
async function sendEmailWithRetry(options: any, maxRetries = 3) {
  if (!isResendConfigured || !resend) {
    console.warn("Resend not configured. Skipping email sending.");
    return { success: false, error: "Resend not configured" };
  }

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await resend.emails.send(options);
      return { success: true, result };
    } catch (error) {
      console.error(`Email sending attempt ${attempt} failed:`, error);
      if (attempt === maxRetries) {
        return { success: false, error };
      }
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
}

// Send welcome email to new users
export const sendWelcomeEmail = mutation({
  args: {
    email: v.string(),
    name: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <welcome@scaleaiacademy.com>",
        to: args.email,
        subject: "Welcome to Scale AI Academy!",
        html: `
          <h1>Welcome to Scale AI Academy, ${args.name}!</h1>
          <p>We're excited to have you join our community of AI learners.</p>
          <p>Start exploring our courses and projects to advance your AI skills.</p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send welcome email:", result.error);
      }
    } catch (error) {
      console.error("Failed to send welcome email:", error);
    }
  },
});

// Send course enrollment confirmation email
export const sendCourseEnrollmentEmail = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    courseTitle: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <courses@scaleaiacademy.com>",
        to: args.email,
        subject: `You've Been Enrolled in ${args.courseTitle}`,
        html: `
          <h1>Congratulations, ${args.name}!</h1>
          <p>You've been successfully enrolled in <strong>${args.courseTitle}</strong>.</p>
          <p>Start learning today and advance your AI skills!</p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send course enrollment email:", result.error);
      }
    } catch (error) {
      console.error("Failed to send course enrollment email:", error);
    }
  },
});

// Send project submission confirmation email
export const sendProjectSubmissionEmail = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    projectTitle: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <projects@scaleaiacademy.com>",
        to: args.email,
        subject: `Project Submission: ${args.projectTitle}`,
        html: `
          <h1>Hello, ${args.name}!</h1>
          <p>Your project <strong>${args.projectTitle}</strong> has been successfully submitted.</p>
          <p>Our instructors will review your submission and provide feedback soon.</p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send project submission email:", result.error);
      }
    } catch (error) {
      console.error("Failed to send project submission email:", error);
    }
  },
});

// Send course completion certificate email
export const sendCourseCompletionEmail = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    courseTitle: v.string(),
    certificateUrl: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <certificates@scaleaiacademy.com>",
        to: args.email,
        subject: `Congratulations! You've Completed ${args.courseTitle}`,
        html: `
          <h1>Congratulations, ${args.name}!</h1>
          <p>You've successfully completed <strong>${args.courseTitle}</strong>!</p>
          <p>Your certificate of completion is ready. You can download it here:</p>
          <p><a href="${args.certificateUrl}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Download Certificate</a></p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send course completion email:", result.error);
      }
    } catch (error) {
      console.error("Failed to send course completion email:", error);
    }
  },
});

// Send instructor notification when a student submits a project
export const sendInstructorProjectNotification = mutation({
  args: {
    instructorEmail: v.string(),
    instructorName: v.string(),
    studentName: v.string(),
    projectTitle: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <notifications@scaleaiacademy.com>",
        to: args.instructorEmail,
        subject: `New Project Submission: ${args.projectTitle}`,
        html: `
          <h1>Hello, ${args.instructorName}!</h1>
          <p>${args.studentName} has submitted a project titled <strong>${args.projectTitle}</strong> for your review.</p>
          <p>Please log in to the Scale AI Academy platform to grade this submission.</p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send instructor project notification:", result.error);
      }
    } catch (error) {
      console.error("Failed to send instructor project notification:", error);
    }
  },
});

// Send grade notification when an instructor grades a project
export const sendGradeNotification = mutation({
  args: {
    studentEmail: v.string(),
    studentName: v.string(),
    projectTitle: v.string(),
    grade: v.number(),
    feedback: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <grades@scaleaiacademy.com>",
        to: args.studentEmail,
        subject: `Your Project "${args.projectTitle}" Has Been Graded`,
        html: `
          <h1>Hello, ${args.studentName}!</h1>
          <p>Your project <strong>${args.projectTitle}</strong> has been graded.</p>
          <p><strong>Grade:</strong> ${args.grade}/100</p>
          <p><strong>Instructor Feedback:</strong></p>
          <blockquote style="border-left: 3px solid #3b82f6; padding-left: 15px; margin: 15px 0;">
            ${args.feedback}
          </blockquote>
          <p>Please log in to the Scale AI Academy platform to view more details.</p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send grade notification:", result.error);
      }
    } catch (error) {
      console.error("Failed to send grade notification:", error);
    }
  },
});

// Send certificate issuance notification
export const sendCertificateIssuanceNotification = mutation({
  args: {
    userEmail: v.string(),
    userName: v.string(),
    courseTitle: v.string(),
    certificateUrl: v.string(),
  },
  handler: async (_ctx, args) => {
    if (!isResendConfigured) {
      console.warn("RESEND_API_KEY not set, skipping email sending");
      return;
    }
    
    try {
      const result = await sendEmailWithRetry({
        from: "Scale AI Academy <certificates@scaleaiacademy.com>",
        to: args.userEmail,
        subject: `Certificate Issued: ${args.courseTitle}`,
        html: `
          <h1>Congratulations, ${args.userName}!</h1>
          <p>A certificate for completing <strong>${args.courseTitle}</strong> has been issued to you.</p>
          <p>You can download your certificate using the link below:</p>
          <p><a href="${args.certificateUrl}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Download Certificate</a></p>
          <p>Best regards,<br/>The Scale AI Academy Team</p>
        `,
      });
      
      if (result && !result.success) {
        console.error("Failed to send certificate issuance notification:", result.error);
      }
    } catch (error) {
      console.error("Failed to send certificate issuance notification:", error);
    }
  },
});