import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface OnboardingContextType {
  isOnboardingComplete: boolean;
  currentStep: number;
  totalSteps: number;
  startOnboarding: () => void;
  completeStep: () => void;
  skipOnboarding: () => void;
  resetOnboarding: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 4;

  useEffect(() => {
    // Initialize state from localStorage
    const onboardingComplete = localStorage.getItem('onboardingComplete') === 'true';
    setIsOnboardingComplete(onboardingComplete);
    
    // If onboarding is complete, set current step to the last step
    if (onboardingComplete) {
      setCurrentStep(totalSteps - 1);
    }
  }, [totalSteps]);

  const startOnboarding = () => {
    setIsOnboardingComplete(false);
    setCurrentStep(0);
    localStorage.removeItem('onboardingComplete');
  };

  const completeStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsOnboardingComplete(true);
      // Save completion status to localStorage
      localStorage.setItem('onboardingComplete', 'true');
    }
  };

  const skipOnboarding = () => {
    setIsOnboardingComplete(true);
    setCurrentStep(totalSteps - 1);
    localStorage.setItem('onboardingComplete', 'true');
  };

  const resetOnboarding = () => {
    setIsOnboardingComplete(false);
    setCurrentStep(0);
    localStorage.removeItem('onboardingComplete');
  };

  return (
    <OnboardingContext.Provider
      value={{
        isOnboardingComplete,
        currentStep,
        totalSteps,
        startOnboarding,
        completeStep,
        skipOnboarding,
        resetOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}