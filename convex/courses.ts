import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Get all courses
export const getAllCourses = query({
  handler: async (ctx) => {
    return await ctx.db.query("courses").collect();
  },
});

// Get course by ID
export const getCourseById = query({
  args: {
    courseId: v.id("courses"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.courseId);
  },
});

// Get courses by category
export const getCoursesByCategory = query({
  args: {
    category: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("courses")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .collect();
  },
});

// Create a new course
export const createCourse = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    category: v.string(),
    level: v.union(v.literal("beginner"), v.literal("intermediate"), v.literal("advanced")),
    duration: v.number(),
    imageUrl: v.optional(v.string()),
    instructorId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const courseId = await ctx.db.insert("courses", {
      ...args,
      createdAt: Date.now(),
    });
    
    return courseId;
  },
});

// Enroll user in a course
export const enrollInCourse = mutation({
  args: {
    userId: v.id("users"),
    courseId: v.id("courses"),
  },
  handler: async (ctx, args) => {
    // Check if enrollment already exists
    const existingEnrollment = await ctx.db
      .query("enrollments")
      .withIndex("by_user_course", (q) => 
        q.eq("userId", args.userId).eq("courseId", args.courseId)
      )
      .unique();
      
    if (existingEnrollment) {
      return existingEnrollment._id;
    }
    
    // Create new enrollment
    const enrollmentId = await ctx.db.insert("enrollments", {
      userId: args.userId,
      courseId: args.courseId,
      enrolledAt: Date.now(),
      progress: 0,
    });
    
    return enrollmentId;
  },
});

// Get enrolled courses for a user
export const getEnrolledCourses = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const enrollments = await ctx.db
      .query("enrollments")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
      
    const courseIds = enrollments.map(e => e.courseId);
    const courses = await Promise.all(
      courseIds.map(id => ctx.db.get(id))
    );
    
    // Filter out any null courses and combine with enrollment data
    return courses
      .filter(course => course !== null)
      .map((course, index) => ({
        ...course,
        enrollment: enrollments[index]
      }));
  },
});

// Get AI-powered course recommendations for a user
export const getAICourseRecommendations = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    // Get user's AI profile
    const user = await ctx.db.get(args.userId);
    if (!user || !user.aiProfile) {
      // Return random courses if no AI profile
      return await ctx.db.query("courses").take(4);
    }
    
    // Get user's interests and skill level
    const interests = user.aiProfile.interests || [];
    const skillLevel = user.aiProfile.skillLevel || "beginner";
    
    // Get all courses
    const allCourses = await ctx.db.query("courses").collect();
    
    // Score courses based on user's interests and skill level
    const scoredCourses = allCourses.map(course => {
      let score = 0;
      
      // Add points for matching interests
      if (interests.includes(course.category)) {
        score += 10;
      }
      
      // Add points for matching skill level
      if (course.level === skillLevel) {
        score += 5;
      }
      
      // Add points for AI-generated content
      if (course.aiGenerated) {
        score += 3;
      }
      
      // Add existing AI recommendation score if available
      if (course.aiRecommendationScore) {
        score += course.aiRecommendationScore;
      }
      
      return {
        ...course,
        recommendationScore: score
      };
    });
    
    // Sort by recommendation score and return top 8
    return scoredCourses
      .sort((a, b) => (b.recommendationScore || 0) - (a.recommendationScore || 0))
      .slice(0, 8);
  },
});