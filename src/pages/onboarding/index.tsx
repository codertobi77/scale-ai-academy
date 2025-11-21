import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../../contexts/OnboardingContext';
import WelcomeStep from './Welcome';
import ProfileSetupStep from './ProfileSetup';
import FeaturesStep from './Features';
import CompletionStep from './Completion';

export default function OnboardingPage() {
  const { currentStep, isOnboardingComplete, skipOnboarding } = useOnboarding();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard if onboarding is already complete
    if (isOnboardingComplete) {
      navigate('/dashboard');
    }
  }, [isOnboardingComplete, navigate]);

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep />;
      case 1:
        return <ProfileSetupStep />;
      case 2:
        return <FeaturesStep />;
      case 3:
        return <CompletionStep />;
      default:
        return <WelcomeStep />;
    }
  };

  const handleSkipOnboarding = () => {
    skipOnboarding();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col">
      {/* Header */}
      <header className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600" style={{ fontFamily: '"Pacifico", serif' }}>
            Scale AI Academy
          </div>
          <button
            onClick={handleSkipOnboarding}
            className="text-gray-500 hover:text-gray-700 font-medium"
          >
            Skip Onboarding
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(((currentStep + 1) / 4) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
          {renderStep()}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Scale AI Academy. All rights reserved.
      </footer>
    </div>
  );
}