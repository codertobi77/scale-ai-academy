import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../../contexts/OnboardingContext';

export default function CompletionStep() {
  const { resetOnboarding } = useOnboarding();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    resetOnboarding();
    navigate('/dashboard');
  };

  return (
    <div className="p-8 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="ri-check-line text-4xl text-green-600"></i>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Scale AI Academy!</h2>
        <p className="text-gray-600 text-lg mb-8">
          Your profile is all set up and you're ready to start your AI learning journey. 
          Our AI-powered platform will personalize your experience based on your interests and goals.
        </p>
        
        <div className="bg-blue-50 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">What's next?</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <i className="ri-check-line text-green-500 mt-1 mr-2"></i>
              <span>Explore our AI courses tailored to your skill level</span>
            </li>
            <li className="flex items-start">
              <i className="ri-check-line text-green-500 mt-1 mr-2"></i>
              <span>Get personalized learning recommendations</span>
            </li>
            <li className="flex items-start">
              <i className="ri-check-line text-green-500 mt-1 mr-2"></i>
              <span>Build AI projects with our interactive tools</span>
            </li>
            <li className="flex items-start">
              <i className="ri-check-line text-green-500 mt-1 mr-2"></i>
              <span>Join our community of AI enthusiasts</span>
            </li>
          </ul>
        </div>
        
        <button
          onClick={handleGetStarted}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}