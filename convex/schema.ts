import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
    role: v.optional(v.union(v.literal("student"), v.literal("instructor"), v.literal("admin"))),
    // AI-driven user profile enhancements
    aiProfile: v.optional(v.object({
      learningStyle: v.optional(v.string()),
      skillLevel: v.optional(v.string()),
      interests: v.optional(v.array(v.string())),
      goals: v.optional(v.array(v.string())),
    })),
  }).index("by_clerkId", ["clerkId"]).index("by_email", ["email"]),
  
  courses: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(),
    level: v.union(v.literal("beginner"), v.literal("intermediate"), v.literal("advanced")),
    duration: v.number(), // in hours
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
    instructorId: v.id("users"),
    // AI-driven course enhancements
    aiGenerated: v.optional(v.boolean()),
    aiTags: v.optional(v.array(v.string())),
    prerequisites: v.optional(v.array(v.string())),
    modules: v.optional(v.array(v.object({
      id: v.string(),
      title: v.string(),
      description: v.string(),
      order: v.number(),
      lessons: v.array(v.object({
        id: v.string(),
        title: v.string(),
        description: v.string(),
        contentType: v.union(
          v.literal("video"), 
          v.literal("text"), 
          v.literal("quiz"), 
          v.literal("assignment"),
          v.literal("ai_interactive")
        ),
        contentUrl: v.optional(v.string()),
        duration: v.number(), // in minutes
        order: v.number(),
        aiGenerated: v.optional(v.boolean()),
        aiAnalysis: v.optional(v.object({
          difficulty: v.number(),
          engagement: v.number(),
          knowledgeGain: v.number(),
        })),
      })),
    }))),
    aiRecommendationScore: v.optional(v.number()), // For AI-powered recommendations
  }).index("by_category", ["category"]).index("by_instructor", ["instructorId"]),
  
  enrollments: defineTable({
    userId: v.id("users"),
    courseId: v.id("courses"),
    enrolledAt: v.number(),
    progress: v.number(), // percentage
    completedAt: v.optional(v.number()),
    // AI-driven progress tracking
    moduleProgress: v.optional(v.array(v.object({
      moduleId: v.string(),
      progress: v.number(),
      lessonsCompleted: v.array(v.string()), // lesson IDs
    }))),
    aiLearningPath: v.optional(v.array(v.string())), // AI-generated personalized learning path
    aiRecommendations: v.optional(v.array(v.string())), // AI-recommended next courses
  }).index("by_user", ["userId"]).index("by_course", ["courseId"]).index("by_user_course", ["userId", "courseId"]),
  
  projects: defineTable({
    title: v.string(),
    description: v.string(),
    courseId: v.id("courses"),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    createdAt: v.number(),
    // AI-driven project enhancements
    aiEvaluationCriteria: v.optional(v.array(v.object({
      id: v.string(),
      name: v.string(),
      weight: v.number(),
      aiCheck: v.optional(v.boolean()),
    }))),
    aiPlagiarismCheck: v.optional(v.boolean()),
    aiPeerReviewEnabled: v.optional(v.boolean()),
  }),
  
  submissions: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
    contentUrl: v.string(), // URL to the submitted project
    submittedAt: v.number(),
    feedback: v.optional(v.string()),
    grade: v.optional(v.number()), // 0-100
    // AI-driven submission enhancements
    aiAnalysis: v.optional(v.object({
      plagiarismScore: v.optional(v.number()),
      contentQuality: v.optional(v.number()),
      originality: v.optional(v.number()),
      feedback: v.optional(v.string()),
    })),
    aiGrade: v.optional(v.number()), // AI-generated grade
    fileUpload: v.optional(v.object({
      fileName: v.string(),
      fileType: v.string(),
      fileSize: v.number(),
      uploadUrl: v.string(),
    })),
    peerReviews: v.optional(v.array(v.object({
      reviewerId: v.id("users"),
      rating: v.number(),
      comment: v.string(),
      submittedAt: v.number(),
      aiModerated: v.optional(v.boolean()),
    }))),
  }).index("by_project", ["projectId"]).index("by_user", ["userId"]),
  
  certificates: defineTable({
    userId: v.id("users"),
    courseId: v.id("courses"),
    issuedAt: v.number(),
    certificateUrl: v.string(),
    // AI-driven certificate enhancements
    aiVerificationHash: v.optional(v.string()),
    digitalSignature: v.optional(v.string()),
    certificateData: v.optional(v.object({
      userName: v.string(),
      courseName: v.string(),
      completionDate: v.number(),
      instructorName: v.string(),
      aiGenerated: v.optional(v.boolean()),
    })),
  }).index("by_user", ["userId"]).index("by_course", ["courseId"]),
  
  reviews: defineTable({
    courseId: v.id("courses"),
    userId: v.id("users"),
    rating: v.number(), // 1-5
    comment: v.string(),
    createdAt: v.number(),
    // AI-driven review enhancements
    aiSentiment: v.optional(v.number()), // -1 to 1 sentiment score
    aiVerified: v.optional(v.boolean()), // AI verification of review authenticity
  }).index("by_course", ["courseId"]).index("by_user", ["userId"]),
});