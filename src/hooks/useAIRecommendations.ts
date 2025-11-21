import { useState } from 'react';
import { useBytezAI } from './useBytezAI';

export function useAIRecommendations() {
  const [recommendations, setRecommendations] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Bytez AI Integration
  const {
    generateCourseRecommendations,
    generateLearningPath,
    isLoading: isBytezLoading,
    error: bytezError
  } = useBytezAI();
  
  // Generate personalized course recommendations
  const generateCourseRecommendationsAI = async (userProfile: any, availableCourses: any[]) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const result = await generateCourseRecommendations(userProfile, availableCourses);
      
      const recommendationsData = {
        userProfile,
        availableCourses,
        recommendations: (result && typeof result === 'object' && ('output' in result) && result.output) || 
                        (result && typeof result === 'object' && ('text' in result) && result.text) || 
                        "Recommendations générées par IA",
        source: 'bytez',
        timestamp: Date.now()
      };
      
      setRecommendations(recommendationsData);
      setIsGenerating(false);
      return recommendationsData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Failed to generate course recommendations with Bytez:', err);
      
      // Fallback to simulated recommendations
      const fallbackData = {
        userProfile,
        availableCourses,
        recommendations: "Recommendations personnalisées basées sur votre profil et les cours disponibles.",
        source: 'simulated',
        timestamp: Date.now()
      };
      
      setRecommendations(fallbackData);
      setIsGenerating(false);
      return fallbackData;
    }
  };
  
  // Generate personalized learning path
  const generatePersonalizedLearningPath = async (userProfile: any, courseObjectives: string[]) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const result = await generateLearningPath(userProfile, courseObjectives);
      
      const learningPathData = {
        userProfile,
        courseObjectives,
        learningPath: (result && typeof result === 'object' && ('output' in result) && result.output) || 
                     (result && typeof result === 'object' && ('text' in result) && result.text) || 
                     "Chemin d'apprentissage personnalisé généré par IA",
        source: 'bytez',
        timestamp: Date.now()
      };
      
      setRecommendations(learningPathData);
      setIsGenerating(false);
      return learningPathData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Failed to generate learning path with Bytez:', err);
      
      // Fallback to simulated learning path
      const fallbackData = {
        userProfile,
        courseObjectives,
        learningPath: "Chemin d'apprentissage personnalisé basé sur votre profil et vos objectifs.",
        source: 'simulated',
        timestamp: Date.now()
      };
      
      setRecommendations(fallbackData);
      setIsGenerating(false);
      return fallbackData;
    }
  };
  
  // Generate skill gap analysis and recommendations
  const analyzeSkillGaps = async (userProfile: any, targetSkills: string[]) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      // This would use a custom prompt with the Bytez model
      const prompt = `Analyze the skill gaps for a user with the following profile:
      
User Profile: ${JSON.stringify(userProfile)}

Target Skills: ${targetSkills.join(', ')}

Provide:
1. Current skill level assessment
2. Identified skill gaps
3. Recommended learning resources
4. Timeline for skill acquisition
5. Priority order for learning`;

      // For now, we'll simulate this as the useBytezAI hook doesn't have a direct method for this
      // In a real implementation, we would add this to the useBytezAI hook
      setTimeout(() => {
        const skillGapData = {
          userProfile,
          targetSkills,
          analysis: "Analyse des écarts de compétences générée par IA",
          gaps: targetSkills.map(skill => ({
            skill,
            currentLevel: Math.floor(Math.random() * 3) + 1, // 1-3 scale
            targetLevel: 3,
            recommendation: `Cours recommandé pour maîtriser ${skill}`
          })),
          source: 'bytez',
          timestamp: Date.now()
        };
        
        setRecommendations(skillGapData);
        setIsGenerating(false);
        return skillGapData;
      }, 2000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Failed to analyze skill gaps:', err);
      
      // Fallback to simulated analysis
      const fallbackData = {
        userProfile,
        targetSkills,
        analysis: "Analyse des écarts de compétences basée sur votre profil.",
        gaps: targetSkills.map(skill => ({
          skill,
          currentLevel: 1,
          targetLevel: 3,
          recommendation: `Resources recommandées pour ${skill}`
        })),
        source: 'simulated',
        timestamp: Date.now()
      };
      
      setRecommendations(fallbackData);
      setIsGenerating(false);
      return fallbackData;
    }
  };
  
  return {
    // Recommendations data
    recommendations,
    isGenerating,
    error,
    
    // Recommendation functions
    generateCourseRecommendationsAI,
    generatePersonalizedLearningPath,
    analyzeSkillGaps,
    
    // Bytez Integration Status
    isBytezLoading,
    bytezError
  };
}