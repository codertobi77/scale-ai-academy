import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, useUser } from '@clerk/clerk-react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { SignInButton, SignOutButton } from '@clerk/clerk-react';

interface NavigationProps {
  showAuthButtons?: boolean;
}

export default function Navigation({ showAuthButtons = true }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoaded, userId } = useAuth();
  const { user } = useUser();
  const currentUser = useQuery(api.users.getCurrentUser, userId ? { clerkId: userId } : 'skip');

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Cours', path: '/courses' },
    { name: 'Projets', path: '/projects' },
    { name: 'Communauté', path: '/community' },
    { name: 'Tarifs', path: '/pricing' }
  ];

  // No need for handleLogin and handleLogout as Clerk handles this

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-sm py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="text-2xl font-bold text-indigo-600 cursor-pointer flex items-center"
              style={{fontFamily: '"Pacifico", serif'}}
            >
              <i className="ri-robot-line mr-2 text-indigo-500"></i>
              Scale AI Academy
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-3 py-2 rounded-lg font-medium cursor-pointer transition-all text-sm xl:text-base ${
                  location.pathname === item.path
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {showAuthButtons && isLoaded && (
              <div className="flex items-center space-x-3 xl:space-x-4">
                {userId ? (
                  <div className="flex items-center space-x-3 xl:space-x-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                          {user?.imageUrl ? (
                            <img src={user.imageUrl} alt={user.fullName || "User"} className="w-9 h-9 rounded-full" />
                          ) : (
                            <span>{user?.firstName?.charAt(0) || user?.fullName?.charAt(0) || 'U'}</span>
                          )}
                        </div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div className="hidden xl:block">
                        <div className="text-gray-900 font-medium text-sm xl:text-base">
                          {user?.fullName || user?.firstName || "User"}
                        </div>
                        <div className="text-gray-500 text-xs">
                          {currentUser?.role === 'admin' ? 'Administrateur' : currentUser?.role === 'instructor' ? 'Instructeur' : 'Étudiant'}
                        </div>
                      </div>
                    </div>
                    <SignOutButton>
                      <button className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer text-sm xl:text-base flex items-center">
                        <i className="ri-logout-box-line mr-2"></i>
                        Déconnexion
                      </button>
                    </SignOutButton>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 xl:space-x-4">
                    <SignInButton mode="modal">
                      <button className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer text-sm xl:text-base">
                        Connexion
                      </button>
                    </SignInButton>
                    <SignInButton mode="modal">
                      <button className="bg-indigo-600 text-white px-3 xl:px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm xl:text-base">
                        Commencer
                      </button>
                    </SignInButton>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 cursor-pointer p-2 rounded-lg hover:bg-gray-100"
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 absolute top-full left-0 right-0 bg-white shadow-lg">
            <div className="space-y-2 px-4">
              {navigationItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left font-medium cursor-pointer transition-colors py-3 px-4 rounded-lg ${
                    location.pathname === item.path
                      ? 'text-indigo-600 bg-indigo-50'
                      : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              
              {showAuthButtons && isLoaded && (
                <div className="pt-4 border-t border-gray-200 space-y-4">
                  {userId ? (
                    <>
                      <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-lg">
                        <div className="relative">
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                            {user?.imageUrl ? (
                              <img src={user.imageUrl} alt={user.fullName || "User"} className="w-10 h-10 rounded-full" />
                            ) : (
                              <span>{user?.firstName?.charAt(0) || user?.fullName?.charAt(0) || 'U'}</span>
                            )}
                          </div>
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <div>
                          <div className="text-gray-900 font-medium">
                            {user?.fullName || user?.firstName || "User"}
                          </div>
                          <div className="text-gray-500 text-xs">
                            {currentUser?.role === 'admin' ? 'Administrateur' : currentUser?.role === 'instructor' ? 'Instructeur' : 'Étudiant'}
                          </div>
                        </div>
                      </div>
                      <SignOutButton>
                        <button
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center w-full text-left text-gray-700 hover:text-indigo-600 font-medium cursor-pointer py-3 px-4 rounded-lg hover:bg-gray-50"
                        >
                          <i className="ri-logout-box-line mr-2"></i>
                          Déconnexion
                        </button>
                      </SignOutButton>
                    </>
                  ) : (
                    <>
                      <SignInButton mode="modal">
                        <button
                          onClick={() => setIsMenuOpen(false)}
                          className="block w-full text-left text-gray-700 hover:text-indigo-600 font-medium cursor-pointer py-2 px-2 rounded-lg hover:bg-gray-50"
                        >
                          Connexion
                        </button>
                      </SignInButton>
                      <SignInButton mode="modal">
                        <button
                          onClick={() => setIsMenuOpen(false)}
                          className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer font-medium"
                        >
                          Commencer
                        </button>
                      </SignInButton>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}