import { useState } from 'react';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useAuthUser } from '../../hooks/useAuthUser';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function ProfileSetupStep() {
  const { completeStep } = useOnboarding();
  const { currentUser } = useAuthUser();
  const updateUserAIProfile = useMutation(api.users.updateUserAIProfile);
  
  const [formData, setFormData] = useState({
    learningStyle: 'adaptive',
    skillLevel: 'beginner',
    interests: '',
    goals: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentUser?._id) {
      try {
        await updateUserAIProfile({
          userId: currentUser._id,
          learningStyle: formData.learningStyle,
          skillLevel: formData.skillLevel,
          interests: formData.interests.split(',').map(item => item.trim()).filter(item => item),
          goals: formData.goals.split(',').map(item => item.trim()).filter(item => item)
        });
        completeStep();
      } catch (error) {
        console.error('Failed to update profile:', error);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Set Up Your Profile</h2>
        <p className="text-gray-600">Help us personalize your learning experience</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="space-y-6">
          {/* Learning Style */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Learning Style
            </label>
            <select
              name="learningStyle"
              value={formData.learningStyle}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="visual">Visual (diagrams, videos)</option>
              <option value="auditory">Auditory (lectures, discussions)</option>
              <option value="kinesthetic">Kinesthetic (hands-on practice)</option>
              <option value="reading">Reading/Writing</option>
              <option value="adaptive">Adaptive (mixed approaches)</option>
            </select>
          </div>

          {/* Skill Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current AI Skill Level
            </label>
            <select
              name="skillLevel"
              value={formData.skillLevel}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="beginner">Beginner (new to AI)</option>
              <option value="intermediate">Intermediate (some experience)</option>
              <option value="advanced">Advanced (experienced practitioner)</option>
            </select>
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              AI Interests (comma separated)
            </label>
            <textarea
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="e.g., machine learning, computer vision, natural language processing"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              rows={3}
            />
          </div>

          {/* Goals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Learning Goals (comma separated)
            </label>
            <textarea
              name="goals"
              value={formData.goals}
              onChange={handleChange}
              placeholder="e.g., build AI agents, master prompt engineering, create chatbots"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              rows={3}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}