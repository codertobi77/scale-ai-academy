import { useOnboarding } from '../../contexts/OnboardingContext';

export default function WelcomeStep() {
  const { completeStep } = useOnboarding();

  return (
    <div className="flex flex-col items-center text-center py-8">
      <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
        <i className="ri-rocket-line text-4xl text-indigo-600"></i>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Scale AI Academy!</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        Let's get you set up with your personalized learning experience. This quick onboarding will help you get the most out of our platform.
      </p>
      
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8 w-full max-w-md">
        <h3 className="font-semibold text-gray-900 mb-4">What you'll learn:</h3>
        <ul className="space-y-3 text-left">
          <li className="flex items-start">
            <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
            <span className="text-gray-700">Master generative AI and prompt engineering</span>
          </li>
          <li className="flex items-start">
            <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
            <span className="text-gray-700">Build your own AI agents and applications</span>
          </li>
          <li className="flex items-start">
            <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
            <span className="text-gray-700">Join a community of AI enthusiasts and experts</span>
          </li>
        </ul>
      </div>
      
      <button
        onClick={completeStep}
        className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
      >
        Get Started
      </button>
    </div>
  );
}