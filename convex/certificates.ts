import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Generate certificate with AI features
export const generateCertificate = mutation({
  args: {
    userId: v.id("users"),
    courseId: v.id("courses"),
    certificateData: v.object({
      userName: v.string(),
      courseName: v.string(),
      completionDate: v.number(),
      instructorName: v.string(),
      aiGenerated: v.optional(v.boolean()),
    }),
    // AI-driven certificate enhancements
    aiVerificationHash: v.optional(v.string()),
    digitalSignature: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // In a real implementation, we would generate an actual certificate file
    // For now, we'll create a placeholder URL
    const certificateUrl = `https://scaleaiacademy.com/certificates/${args.userId}-${args.courseId}-${Date.now()}`;
    
    const certificateId = await ctx.db.insert("certificates", {
      userId: args.userId,
      courseId: args.courseId,
      issuedAt: Date.now(),
      certificateUrl: certificateUrl,
      certificateData: args.certificateData,
      aiVerificationHash: args.aiVerificationHash,
      digitalSignature: args.digitalSignature,
    });
    
    // Get user and course details for email notification
    const user = await ctx.db.get(args.userId);
    const course = await ctx.db.get(args.courseId);
    
    if (user && course) {
      // Send certificate issuance notification
      await ctx.runMutation(api.email.sendCertificateIssuanceNotification, {
        userEmail: user.email,
        userName: user.name,
        courseTitle: course.title,
        certificateUrl: certificateUrl,
      });
    }
    
    return certificateId;
  },
});

// Verify certificate authenticity
export const verifyCertificate = query({
  args: {
    certificateId: v.id("certificates"),
  },
  handler: async (ctx, args) => {
    const certificate = await ctx.db.get(args.certificateId);
    if (!certificate) {
      return { valid: false, message: "Certificate not found" };
    }
    
    // In a real implementation, we would verify the AI verification hash and digital signature
    // For now, we'll just check if the certificate exists
    const isValid = !!certificate.aiVerificationHash && !!certificate.digitalSignature;
    
    return {
      valid: isValid,
      message: isValid ? "Certificate is valid" : "Certificate authenticity could not be verified",
      certificateData: certificate.certificateData,
      issuedAt: certificate.issuedAt,
    };
  },
});

// Get user's certificates
export const getUserCertificates = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("certificates")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

// Get certificate by ID
export const getCertificateById = query({
  args: {
    certificateId: v.id("certificates"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.certificateId);
  },
});