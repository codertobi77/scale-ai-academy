import { useState } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import LoginForm from '../../components/auth/LoginForm';
import SignUpForm from '../../components/auth/SignUpForm';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function AuthPage() {
  const { isSignedIn } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // If user is already signed in, redirect to dashboard
  if (isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left side - Branding */}
            <div className="hidden lg:block bg-gradient-to-br from-indigo-600 to-purple-600 p-12 text-white">
              <div className="h-full flex flex-col justify-center">
                <h1 className="text-4xl font-bold mb-6">Scale AI Academy</h1>
                <p className="text-xl mb-8 opacity-90">
                  Master generative AI and transform your career with our interactive learning platform.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <i className="ri-check-line text-xl mr-3"></i>
                    <span>Interactive AI prompt simulator</span>
                  </div>
                  <div className="flex items-center">
                    <i className="ri-check-line text-xl mr-3"></i>
                    <span>Hands-on project-based learning</span>
                  </div>
                  <div className="flex items-center">
                    <i className="ri-check-line text-xl mr-3"></i>
                    <span>Expert-led courses and mentorship</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Auth Forms */}
            <div className="p-8 lg:p-12">
              <div className="flex flex-col items-center">
                <div className="mb-8 text-center lg:hidden">
                  <h1 className="text-3xl font-bold text-gray-900">Scale AI Academy</h1>
                  <p className="text-gray-600 mt-2">
                    Master generative AI and transform your career
                  </p>
                </div>

                {authMode === 'login' ? (
                  <LoginForm onSwitchToSignUp={() => setAuthMode('signup')} />
                ) : (
                  <SignUpForm onSwitchToSignIn={() => setAuthMode('login')} />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}