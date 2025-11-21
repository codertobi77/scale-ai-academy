import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Get current user by Clerk ID
export const getCurrentUser = query({
  args: {
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .unique();
    return user;
  },
});

// Create a new user with AI profile
export const createUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .unique();
      
    if (existingUser) {
      return existingUser._id;
    }
    
    const userId = await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      name: args.name,
      imageUrl: args.imageUrl,
      createdAt: Date.now(),
      role: "student",
      // Initialize AI profile
      aiProfile: {
        learningStyle: "adaptive",
        skillLevel: "beginner",
        interests: [],
        goals: [],
      },
    });
    
    // Send welcome email to new user
    await ctx.runMutation(api.email.sendWelcomeEmail, {
      email: args.email,
      name: args.name,
    });
    
    return userId;
  },
});

// Update user profile with AI features
export const updateUserProfile = mutation({
  args: {
    userId: v.id("users"),
    name: v.string(),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.userId, {
      name: args.name,
      imageUrl: args.imageUrl,
    });
    
    return args.userId;
  },
});

// Get user by ID
export const getUserById = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  },
});

// Get all users (for admin purposes)
export const getAllUsers = query({
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});

// Update user's AI profile
export const updateUserAIProfile = mutation({
  args: {
    userId: v.id("users"),
    learningStyle: v.optional(v.string()),
    skillLevel: v.optional(v.string()),
    interests: v.optional(v.array(v.string())),
    goals: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    await ctx.db.patch(args.userId, {
      aiProfile: {
        learningStyle: args.learningStyle || user.aiProfile?.learningStyle || "adaptive",
        skillLevel: args.skillLevel || user.aiProfile?.skillLevel || "beginner",
        interests: args.interests || user.aiProfile?.interests || [],
        goals: args.goals || user.aiProfile?.goals || [],
      },
    });
    
    return args.userId;
  },
});

// Get user's AI profile
export const getUserAIProfile = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    return user?.aiProfile || null;
  },
});