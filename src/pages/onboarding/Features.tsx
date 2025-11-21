import { useOnboarding } from '../../contexts/OnboardingContext';

export default function FeaturesStep() {
  const { completeStep, currentStep, totalSteps } = useOnboarding();

  const features = [
    {
      icon: 'ri-book-line',
      title: 'Interactive Courses',
      description: 'Learn through hands-on projects and real-world examples'
    },
    {
      icon: 'ri-group-line',
      title: 'Community Support',
      description: 'Connect with peers and mentors in our vibrant community'
    },
    {
      icon: 'ri-award-line',
      title: 'Certification',
      description: 'Earn certificates to showcase your new skills'
    },
    {
      icon: 'ri-lightbulb-flash-line',
      title: 'AI Playground',
      description: 'Experiment with cutting-edge AI models'
    }
  ];

  return (
    <div className="flex flex-col items-center py-8">
      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
        <i className="ri-star-line text-2xl text-indigo-600"></i>
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Platform Features</h2>
      <p className="text-gray-600 mb-8">Discover what makes Scale AI Academy special</p>
      
      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
              <i className={`${feature.icon} text-2xl text-indigo-600`}></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between w-full max-w-md">
        <button
          onClick={completeStep}
          className="text-gray-500 hover:text-gray-700 font-medium"
        >
          Skip
        </button>
        <button
          onClick={completeStep}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Continue
        </button>
      </div>
      
      <div className="mt-8 text-sm text-gray-500">
        Step {currentStep + 1} of {totalSteps}
      </div>
    </div>
  );
}