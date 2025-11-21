import { useState } from 'react';
import Bytez from 'bytez.js';

// Enhanced Bytez client with better error handling and logging
const useBytezClient = () => {
  const apiKey = import.meta.env.VITE_BYTEZ_API_KEY || process.env.BYTEZ_API_KEY;
    
  if (!apiKey) {
    console.warn('BYTEZ_API_KEY not found in environment variables');
    return null;
  }
    
  try {
    const client = new Bytez(apiKey, false);
    console.log('Bytez client initialized successfully');
    return client;
  } catch (error) {
    console.error('Failed to initialize Bytez client:', error);
    // Log detailed error information
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
};

export function useBytezAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modelHistory, setModelHistory] = useState<Array<{modelId: string, timestamp: number, success: boolean}>>([]);
  
  // Initialize Bytez client
  const bytezClient = useBytezClient();
  
  // Enhanced logging function with detailed information
  const logModelUsage = (modelId: string, success: boolean, input?: any, params?: any, error?: any) => {
    setModelHistory(prev => [...prev, { modelId, timestamp: Date.now(), success }]);
    console.log(`Bytez model ${modelId} ${success ? 'succeeded' : 'failed'}`);
    
    // Log additional information for debugging
    if (input) {
      console.debug(`Input for model ${modelId}:`, JSON.stringify(input, null, 2));
    }
    if (params) {
      console.debug(`Params for model ${modelId}:`, JSON.stringify(params, null, 2));
    }
    if (error) {
      console.error(`Error details for model ${modelId}:`, error);
    }
  };
  
  // Generic function to run any model with enhanced error handling
  const runModel = async (modelId: string, input: any, params?: any) => {
    if (!bytezClient) {
      const errorMsg = 'Bytez client not initialized. Please check your API key.';
      console.error(errorMsg);
      throw new Error(errorMsg);
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      console.log(`Running Bytez model: ${modelId}`, { input, params });
      const model = bytezClient.model(modelId);
      const result = await model.run(input, params);
      
      setIsLoading(false);
      
      // Check if result has error property (Response object) or is a stream
      if (result && typeof result === 'object' && 'error' in result && result.error) {
        setError(result.error);
        logModelUsage(modelId, false, input, params, result.error);
        console.error(`Bytez model ${modelId} returned error:`, result.error);
        
        // Categorize error types
        if (result.error.includes('API key')) {
          console.error('Authentication error with Bytez API');
        } else if (result.error.includes('rate limit')) {
          console.error('Rate limit exceeded for Bytez API');
        } else if (result.error.includes('model')) {
          console.error('Model-specific error with Bytez');
        }
        
        throw new Error(result.error);
      }
      
      logModelUsage(modelId, true, input, params);
      console.log(`Bytez model ${modelId} completed successfully:`, result);
      return result;
    } catch (err) {
      setIsLoading(false);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      logModelUsage(modelId, false, input, params, err);
      console.error(`Bytez model ${modelId} failed:`, err);
      
      // Additional error categorization
      if (err instanceof Error) {
        if (err.message.includes('network')) {
          console.error('Network error when calling Bytez API');
        } else if (err.message.includes('timeout')) {
          console.error('Timeout error when calling Bytez API');
        } else if (err.message.includes('quota')) {
          console.error('Quota exceeded for Bytez API');
        }
      }
      
      throw err;
    }
  };
  
  // Generate course content using a more advanced text generation model
  const generateCourseContent = async (prompt: string, params?: any) => {
    // Using a more advanced text generation model
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    return await runModel(modelId, prompt, params);
  };
  
  // Analyze content difficulty with a more advanced model
  const analyzeContentDifficulty = async (content: string) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Analyze the difficulty level of the following educational content and categorize it as Beginner, Intermediate, or Advanced:

${content}

Difficulty Level:`;
    return await runModel(modelId, prompt, { max_new_tokens: 50 });
  };
  
  // Summarize content with a more advanced model
  const summarizeContent = async (content: string, maxLength: number = 150) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Summarize the following educational content in ${maxLength} words or less:

${content}

Summary:`;
    return await runModel(modelId, prompt, { max_new_tokens: maxLength });
  };
  
  // Generate personalized learning path with a more advanced model
  const generateLearningPath = async (userProfile: any, courseObjectives: string[]) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Create a personalized learning path for a student with the following profile:

User Profile: ${JSON.stringify(userProfile)}

Course Objectives: ${courseObjectives.join(', ')}

Provide a step-by-step learning path with specific topics to study in order. Format the response as a numbered list with clear steps:`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 500 });
  };
  
  // Generate course recommendations with a more advanced model
  const generateCourseRecommendations = async (userProfile: any, availableCourses: any[]) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Based on the following user profile and available courses, recommend the top 5 courses that would be most suitable:

User Profile: ${JSON.stringify(userProfile)}

Available Courses: ${availableCourses.map(course => `${course.title} (${course.category})`).join(', ')}

Recommended Courses (format as a numbered list with brief explanations):`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 400 });
  };
  
  // AI assessment of project submissions with a more advanced model
  const assessProjectSubmission = async (submissionContent: string, criteria: string[]) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `As an expert educator, assess the following project submission based on these criteria: ${criteria.join(', ')}

Project Submission:
${submissionContent}

Provide a detailed assessment with:
1. Scores (1-10) for each criterion
2. Overall feedback
3. Specific strengths
4. Areas for improvement
5. Actionable suggestions`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 600 });
  };
  
  // AI plagiarism detection with a more advanced model
  const checkPlagiarism = async (content: string) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `As an expert in academic integrity, analyze the following content for originality. Identify any potential plagiarism and provide:
1. An originality score between 0-1 (1 being completely original)
2. Any suspicious sections with possible sources
3. Recommendations to improve originality

Content to analyze:
${content}`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 300 });
  };
  
  // AI peer review generation with a more advanced model
  const generatePeerReview = async (projectContent: string, projectName: string) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `As an expert reviewer, provide a constructive peer review for the following project titled "${projectName}":

${projectContent}

Provide your review in the following format:
1. Overall assessment (1-5 stars)
2. Key strengths
3. Areas for improvement
4. Specific suggestions
5. Final recommendation`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 500 });
  };
  
  // AI certificate content generation with a more advanced model
  const generateCertificateContent = async (userName: string, courseName: string, completionDate: string, skillsGained: string[]) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Generate personalized certificate content for ${userName} who completed the course "${courseName}" on ${completionDate}.

Skills gained during the course:
${skillsGained.join('\n')}

Create an inspiring congratulatory message that highlights the skills gained and encourages continued learning. Format the response as professional certificate text.`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 300 });
  };
  
  // AI sentiment analysis for reviews with a more advanced model
  const analyzeSentiment = async (text: string) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Analyze the sentiment of the following text and provide:
1. A sentiment score between -1 (very negative) and 1 (very positive)
2. The dominant emotion expressed
3. Confidence level in your analysis (0-100%)

Text to analyze:
${text}`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 150 });
  };
  
  // New AI feature: Generate visual content description for courses
  const generateVisualContentDescription = async (courseTopic: string, learningObjectives: string[]) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Create a detailed visual content description for a course on "${courseTopic}" with the following learning objectives:

${learningObjectives.join('\n')}

Include:
1. Key visual elements that should be included
2. Color scheme suggestions
3. Diagram types that would be helpful
4. Interactive elements that could enhance learning`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 400 });
  };
  
  // New AI feature: Generate practice questions
  const generatePracticeQuestions = async (topic: string, difficulty: 'beginner' | 'intermediate' | 'advanced', count: number = 5) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Generate ${count} ${difficulty}-level practice questions on the topic of "${topic}".

For each question, provide:
1. The question
2. The correct answer
3. A brief explanation
4. The cognitive level (knowledge, comprehension, application, analysis, synthesis, evaluation)`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 800 });
  };
  
  // New AI feature: Content translation
  const translateContent = async (content: string, targetLanguage: string) => {
    const modelId = 'meta-llama/llama-3.1-8b-instruct';
    const prompt = `Translate the following educational content to ${targetLanguage} while maintaining technical accuracy and educational value:

${content}`;
    
    return await runModel(modelId, prompt, { max_new_tokens: 1000 });
  };
  
  // Get detailed error information
  const getErrorDetails = () => {
    return {
      error,
      modelHistory,
      lastErrorTimestamp: modelHistory.length > 0 ? modelHistory[modelHistory.length - 1].timestamp : null,
      successRate: modelHistory.length > 0 ? 
        modelHistory.filter(h => h.success).length / modelHistory.length : 0
    };
  };
  
  // Get model usage statistics
  const getModelUsageStats = () => {
    const modelStats: Record<string, { count: number, successRate: number }> = {};
    
    modelHistory.forEach(entry => {
      if (!modelStats[entry.modelId]) {
        modelStats[entry.modelId] = { count: 0, successRate: 0 };
      }
      
      modelStats[entry.modelId].count += 1;
      const currentCount = modelStats[entry.modelId].count;
      const currentSuccessRate = modelStats[entry.modelId].successRate;
      modelStats[entry.modelId].successRate = 
        ((currentSuccessRate * (currentCount - 1)) + (entry.success ? 1 : 0)) / currentCount;
    });
    
    return modelStats;
  };
  
  return {
    // Core functions
    runModel,
    isLoading,
    error,
    modelHistory,
    getErrorDetails,
    getModelUsageStats,
    
    // Course-related AI functions
    generateCourseContent,
    analyzeContentDifficulty,
    summarizeContent,
    generateLearningPath,
    generateCourseRecommendations,
    generateVisualContentDescription,
    generatePracticeQuestions,
    translateContent,
    
    // Project-related AI functions
    assessProjectSubmission,
    checkPlagiarism,
    generatePeerReview,
    
    // Certificate-related AI functions
    generateCertificateContent,
    
    // Review-related AI functions
    analyzeSentiment
  };
}
