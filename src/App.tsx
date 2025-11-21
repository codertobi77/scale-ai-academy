import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router'
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useAuth } from '@clerk/clerk-react';
import { OnboardingProvider } from './contexts/OnboardingContext';

// Initialize Convex client
const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

function App() {
  return (
    <ConvexProvider client={convex}>
      <OnboardingProvider>
        <BrowserRouter basename={__BASE_PATH__}>
          <AppRoutes />
        </BrowserRouter>
      </OnboardingProvider>
    </ConvexProvider>
  )
}

export default App