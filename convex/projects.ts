import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Get all projects
export const getAllProjects = query({
  handler: async (ctx) => {
    return await ctx.db.query("projects").collect();
  },
});

// Get project by ID
export const getProjectById = query({
  args: {
    projectId: v.id("projects"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.projectId);
  },
});

// Get projects by course
export const getProjectsByCourse = query({
  args: {
    courseId: v.id("courses"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("projects")
      .filter((q) => q.eq(q.field("courseId"), args.courseId))
      .collect();
  },
});

// Get user's project submissions
export const getUserProjects = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("submissions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

// Create a new project with AI features
export const createProject = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    courseId: v.id("courses"),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    // AI-driven project enhancements
    aiEvaluationCriteria: v.optional(v.array(v.object({
      id: v.string(),
      name: v.string(),
      weight: v.number(),
      aiCheck: v.optional(v.boolean()),
    }))),
    aiPlagiarismCheck: v.optional(v.boolean()),
    aiPeerReviewEnabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const projectId = await ctx.db.insert("projects", {
      ...args,
      createdAt: Date.now(),
    });
    
    return projectId;
  },
});

// Update a project with AI features
export const updateProject = mutation({
  args: {
    projectId: v.id("projects"),
    title: v.string(),
    description: v.string(),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    // AI-driven project enhancements
    aiEvaluationCriteria: v.optional(v.array(v.object({
      id: v.string(),
      name: v.string(),
      weight: v.number(),
      aiCheck: v.optional(v.boolean()),
    }))),
    aiPlagiarismCheck: v.optional(v.boolean()),
    aiPeerReviewEnabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.projectId, {
      title: args.title,
      description: args.description,
      difficulty: args.difficulty,
      aiEvaluationCriteria: args.aiEvaluationCriteria,
      aiPlagiarismCheck: args.aiPlagiarismCheck,
      aiPeerReviewEnabled: args.aiPeerReviewEnabled,
    });
    
    return args.projectId;
  },
});

// Delete a project
export const deleteProject = mutation({
  args: {
    projectId: v.id("projects"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.projectId);
    return args.projectId;
  },
});

// Submit a project with AI features
export const submitProject = mutation({
  args: {
    projectId: v.id("projects"),
    userId: v.id("users"),
    contentUrl: v.string(),
    // AI-driven submission enhancements
    fileUpload: v.optional(v.object({
      fileName: v.string(),
      fileType: v.string(),
      fileSize: v.number(),
      uploadUrl: v.string(),
    })),
  },
  handler: async (ctx, args) => {
    const submissionId = await ctx.db.insert("submissions", {
      projectId: args.projectId,
      userId: args.userId,
      contentUrl: args.contentUrl,
      submittedAt: Date.now(),
      fileUpload: args.fileUpload,
      // Initialize AI analysis
      aiAnalysis: {
        plagiarismScore: 0,
        contentQuality: 0,
        originality: 0,
        feedback: "",
      },
      aiGrade: 0,
      peerReviews: [],
    });
    
    // Get project details for email notification
    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }
    
    // Get course details to find instructor
    const course = await ctx.db.get(project.courseId);
    if (!course) {
      throw new Error("Course not found");
    }
    
    // Get user details
    const user = await ctx.db.get(args.userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    // Get instructor details
    const instructor = await ctx.db.get(course.instructorId);
    if (!instructor) {
      throw new Error("Instructor not found");
    }
    
    // Send email notification to instructor
    if (instructor.email) {
      await ctx.runMutation(api.email.sendInstructorProjectNotification, {
        instructorEmail: instructor.email,
        instructorName: instructor.name,
        studentName: user.name,
        projectTitle: project.title,
      });
    }
    
    // Send confirmation email to student
    await ctx.runMutation(api.email.sendProjectSubmissionEmail, {
      email: user.email,
      name: user.name,
      projectTitle: project.title,
    });
    
    // Trigger AI analysis
    await ctx.runMutation(api.projects.analyzeSubmissionWithAI, {
      submissionId: submissionId,
    });
    
    return submissionId;
  },
});

// Grade a project submission with AI features
export const gradeSubmission = mutation({
  args: {
    submissionId: v.id("submissions"),
    grade: v.number(),
    feedback: v.string(),
    // AI-driven grading enhancements
    aiGrade: v.optional(v.number()),
    aiFeedback: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.submissionId, {
      grade: args.grade,
      feedback: args.feedback,
      aiGrade: args.aiGrade,
      aiFeedback: args.aiFeedback,
    });
    
    // Get submission details
    const submission = await ctx.db.get(args.submissionId);
    if (!submission) {
      throw new Error("Submission not found");
    }
    
    // Get project details
    const project = await ctx.db.get(submission.projectId);
    if (!project) {
      throw new Error("Project not found");
    }
    
    // Get user details
    const user = await ctx.db.get(submission.userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    // Send grade notification to student
    await ctx.runMutation(api.email.sendGradeNotification, {
      studentEmail: user.email,
      studentName: user.name,
      projectTitle: project.title,
      grade: args.grade,
      feedback: args.feedback,
    });
    
    return args.submissionId;
  },
});

// Add peer review with AI moderation
export const addPeerReview = mutation({
  args: {
    submissionId: v.id("submissions"),
    reviewerId: v.id("users"),
    rating: v.number(),
    comment: v.string(),
    // AI-driven moderation
    aiModerated: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const submission = await ctx.db.get(args.submissionId);
    if (!submission) {
      throw new Error("Submission not found");
    }
    
    // Add peer review to submission
    const updatedPeerReviews = [
      ...(submission.peerReviews || []),
      {
        reviewerId: args.reviewerId,
        rating: args.rating,
        comment: args.comment,
        submittedAt: Date.now(),
        aiModerated: args.aiModerated,
      }
    ];
    
    await ctx.db.patch(args.submissionId, {
      peerReviews: updatedPeerReviews,
    });
    
    return args.submissionId;
  },
});

// AI analysis of project submission
export const analyzeSubmissionWithAI = mutation({
  args: {
    submissionId: v.id("submissions"),
  },
  handler: async (ctx, args) => {
    const submission = await ctx.db.get(args.submissionId);
    if (!submission) {
      throw new Error("Submission not found");
    }
    
    // In a real implementation, we would integrate with AI services for:
    // 1. Plagiarism detection
    // 2. Content quality analysis
    // 3. Originality scoring
    // 4. Automated feedback generation
    
    // For now, we'll simulate AI analysis with placeholder values
    const aiAnalysis = {
      plagiarismScore: Math.random() * 0.2, // 0-0.2 for low plagiarism
      contentQuality: 0.7 + Math.random() * 0.3, // 0.7-1.0 for good quality
      originality: 0.6 + Math.random() * 0.4, // 0.6-1.0 for good originality
      feedback: "AI analysis complete. Content shows good understanding of the subject matter with minor areas for improvement.",
    };
    
    // Generate AI grade based on analysis
    const aiGrade = Math.round(
      (aiAnalysis.plagiarismScore * 0.2 + 
       aiAnalysis.contentQuality * 0.5 + 
       aiAnalysis.originality * 0.3) * 100
    );
    
    await ctx.db.patch(args.submissionId, {
      aiAnalysis: aiAnalysis,
      aiGrade: aiGrade,
    });
    
    return args.submissionId;
  },
});

// Get project analytics for instructor
export const getProjectAnalytics = query({
  args: {
    courseId: v.id("courses"),
  },
  handler: async (ctx, args) => {
    // Get all projects for the course
    const projects = await ctx.db
      .query("projects")
      .filter((q) => q.eq(q.field("courseId"), args.courseId))
      .collect();
    
    // Get all submissions for these projects
    const projectIds = projects.map(p => p._id);
    const submissions = await ctx.db
      .query("submissions")
      .filter((q) => q.in(q.field("projectId"), projectIds))
      .collect();
    
    // Calculate analytics
    const totalSubmissions = submissions.length;
    const averageGrade = submissions.length > 0 
      ? submissions.reduce((sum, s) => sum + (s.grade || 0), 0) / submissions.length
      : 0;
    
    const averageAIGrade = submissions.length > 0
      ? submissions.reduce((sum, s) => sum + (s.aiGrade || 0), 0) / submissions.length
      : 0;
    
    const plagiarismRate = submissions.length > 0
      ? submissions.filter(s => (s.aiAnalysis?.plagiarismScore || 0) > 0.1).length / submissions.length
      : 0;
    
    return {
      totalProjects: projects.length,
      totalSubmissions,
      averageGrade,
      averageAIGrade,
      plagiarismRate,
      projects: projects.map(project => {
        const projectSubmissions = submissions.filter(s => s.projectId === project._id);
        return {
          ...project,
          submissionCount: projectSubmissions.length,
          averageGrade: projectSubmissions.length > 0
            ? projectSubmissions.reduce((sum, s) => sum + (s.grade || 0), 0) / projectSubmissions.length
            : 0,
        };
      }),
    };
  },
});