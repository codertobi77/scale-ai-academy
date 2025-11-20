
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavigationProps {
  showAuthButtons?: boolean;
}

export default function Navigation({ showAuthButtons = true }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigationItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Cours', path: '/courses' },
    { name: 'Projets', path: '/projects' },
    { name: 'Communauté', path: '/community' },
    { name: 'Tarifs', path: '/pricing' }
  ];

  const handleLogin = () => {
    // Simulation de connexion
    setIsLoggedIn(true);
    alert('Connexion réussie !');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert('Déconnexion réussie !');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="text-xl sm:text-2xl font-bold text-indigo-600 cursor-pointer"
              style={{fontFamily: '"Pacifico", serif'}}
            >
              IA Academy
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`font-medium cursor-pointer transition-colors text-sm xl:text-base ${
                  location.pathname === item.path
                    ? 'text-indigo-600'
                    : 'text-gray-700 hover:text-indigo-600'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {showAuthButtons && (
              <div className="flex items-center space-x-3 xl:space-x-4">
                {isLoggedIn ? (
                  <div className="flex items-center space-x-3 xl:space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                        <i className="ri-user-fill text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700 font-medium text-sm xl:text-base hidden xl:block">Mon Profil</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer text-sm xl:text-base"
                    >
                      Déconnexion
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 xl:space-x-4">
                    <button
                      onClick={handleLogin}
                      className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer text-sm xl:text-base"
                    >
                      Connexion
                    </button>
                    <button
                      onClick={handleLogin}
                      className="bg-indigo-600 text-white px-3 xl:px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm xl:text-base"
                    >
                      Commencer
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 cursor-pointer p-2"
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              {navigationItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left font-medium cursor-pointer transition-colors py-2 px-2 rounded-lg ${
                    location.pathname === item.path
                      ? 'text-indigo-600 bg-indigo-50'
                      : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              
              {showAuthButtons && (
                <div className="pt-4 border-t border-gray-200 space-y-4">
                  {isLoggedIn ? (
                    <>
                      <div className="flex items-center space-x-3 px-2 py-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                          <i className="ri-user-fill text-white text-sm"></i>
                        </div>
                        <span className="text-gray-700 font-medium">Mon Profil</span>
                      </div>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="block w-full text-left text-gray-700 hover:text-indigo-600 font-medium cursor-pointer py-2 px-2 rounded-lg hover:bg-gray-50"
                      >
                        Déconnexion
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          handleLogin();
                          setIsMenuOpen(false);
                        }}
                        className="block w-full text-left text-gray-700 hover:text-indigo-600 font-medium cursor-pointer py-2 px-2 rounded-lg hover:bg-gray-50"
                      >
                        Connexion
                      </button>
                      <button
                        onClick={() => {
                          handleLogin();
                          setIsMenuOpen(false);
                        }}
                        className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer font-medium"
                      >
                        Commencer
                      </button>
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
