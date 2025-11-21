
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';
import { useAuthUser } from '../../hooks/useAuthUser';
import { useCourses } from '../../hooks/useCourses';
import { useProjects } from '../../hooks/useProjects';
import { useEmail } from '../../hooks/useEmail';

export default function Home() {
  const navigate = useNavigate();
  const authUser = useAuthUser();
  const { courses } = useCourses();
  const { projects } = useProjects();
  const { sendWelcomeEmail } = useEmail();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [promptText, setPromptText] = useState('Créez un plan marketing innovant pour une startup de technologie verte qui développe des panneaux solaires intelligents...');
  const [isSimulating, setIsSimulating] = useState(false);

  const handlePromptSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setActiveTab('result');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20futuristic%20AI%20learning%20environment%20with%20holographic%20displays%2C%20neural%20networks%2C%20and%20digital%20interfaces%20in%20a%20bright%20tech%20laboratory%20setting%20with%20blue%20and%20purple%20gradients%2C%20minimalist%20design%2C%20high-tech%20atmosphere&width=1920&height=800&seq=hero-bg&orientation=landscape')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-purple-900/60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-white w-full text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-4 lg:mb-6">
                Maîtrisez l'IA 
                <span className="text-yellow-400"> Générative</span>
              </h1>
              <p className="text-lg sm:text-xl mb-6 lg:mb-8 text-gray-200">
                Apprenez le prompt engineering, l'automatisation IA et créez vos propres agents intelligents avec notre plateforme interactive alimentée par l'IA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => navigate('/courses')}
                  className="bg-yellow-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer text-sm sm:text-base"
                >
                  Commencer Gratuitement
                </button>
                <button 
                  onClick={() => navigate('/pricing')}
                  className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-colors whitespace-nowrap cursor-pointer text-sm sm:text-base"
                >
                  Voir les Tarifs
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités Innovantes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Une approche révolutionnaire pour apprendre l'IA générative avec des outils pratiques et des projets concrets.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div 
              onClick={() => {
                const demoSection = document.getElementById('demo-section');
                if (demoSection) {
                  demoSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 lg:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 lg:mb-6 shadow-md">
                <i className="ri-terminal-line text-2xl lg:text-3xl text-white"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3">Simulateur Prompt</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4">
                Testez et optimisez vos prompts en temps réel avec notre simulateur interactif avancé.
              </p>
              <div className="inline-flex items-center text-indigo-600 font-medium text-sm">
                Explorer <i className="ri-arrow-right-line ml-1 text-lg"></i>
              </div>
            </div>

            <div 
              onClick={() => navigate('/courses')}
              className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 lg:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 lg:mb-6 shadow-md">
                <i className="ri-trophy-line text-2xl lg:text-3xl text-white"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3">Système de Badges</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4">
                Gagnez des badges et débloquez des récompenses en progressant dans vos apprentissages.
              </p>
              <div className="inline-flex items-center text-purple-600 font-medium text-sm">
                Voir mes badges <i className="ri-arrow-right-line ml-1 text-lg"></i>
              </div>
            </div>

            <div 
              onClick={() => {
                const marketplaceSection = document.getElementById('marketplace');
                if (marketplaceSection) {
                  marketplaceSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 lg:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 lg:mb-6 shadow-md">
                <i className="ri-store-line text-2xl lg:text-3xl text-white"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3">Marketplace Templates</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4">
                Accédez à une bibliothèque de templates IA prêts à utiliser pour vos projets.
              </p>
              <div className="inline-flex items-center text-green-600 font-medium text-sm">
                Parcourir <i className="ri-arrow-right-line ml-1 text-lg"></i>
              </div>
            </div>

            <div 
              onClick={() => navigate('/projects')}
              className="bg-gradient-to-br from-orange-50 to-red-100 p-6 lg:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4 lg:mb-6 shadow-md">
                <i className="ri-bar-chart-line text-2xl lg:text-3xl text-white"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3">Évaluation Auto</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4">
                Évaluez automatiquement vos compétences avec nos outils d'analyse intelligents.
              </p>
              <div className="inline-flex items-center text-orange-600 font-medium text-sm">
                Commencer <i className="ri-arrow-right-line ml-1 text-lg"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Plans d'Abonnement
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Choisissez le plan qui correspond à vos besoins
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-12">
            {/* Plan Starter */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gray-50 p-6 lg:p-8">
                <div className="text-center">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">Starter</h3>
                  <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">Parfait pour débuter</p>
                  <div className="mb-4 lg:mb-6">
                    <span className="text-4xl lg:text-5xl font-bold text-gray-900">0€</span>
                    <span className="text-gray-600 ml-2 text-sm lg:text-base">/mois</span>
                  </div>
                  <button
                    onClick={() => navigate('/pricing')}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 lg:py-4 px-4 lg:px-6 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
                  >
                    Commencer Gratuitement
                  </button>
                </div>
              </div>
              <div className="bg-white p-6 lg:p-8">
                <ul className="space-y-3 lg:space-y-4">
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Accès aux cours de base</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">3 projets guidés</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Support communauté</span>
                  </li>
                  <li className="flex items-start opacity-50">
                    <i className="ri-close-line text-gray-400 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-400 text-sm lg:text-base line-through">Templates premium</span>
                  </li>
                  <li className="flex items-start opacity-50">
                    <i className="ri-close-line text-gray-400 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-400 text-sm lg:text-base line-through">Évaluation IA</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Plan Pro */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden ring-2 ring-indigo-500 transform scale-100 lg:scale-105 hover:shadow-2xl transition-all duration-300 relative z-10">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-xs lg:text-sm font-bold shadow-lg">
                  Plus Populaire
                </span>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 lg:p-8">
                <div className="text-center">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                  <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">Pour les professionnels</p>
                  <div className="mb-4 lg:mb-6">
                    <span className="text-4xl lg:text-5xl font-bold text-gray-900">29€</span>
                    <span className="text-gray-600 ml-2 text-sm lg:text-base">/mois</span>
                  </div>
                  <button
                    onClick={() => navigate('/pricing')}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 lg:py-4 px-4 lg:px-6 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer text-sm lg:text-base shadow-md hover:shadow-lg"
                  >
                    Essai Gratuit 14 Jours
                  </button>
                </div>
              </div>
              <div className="bg-white p-6 lg:p-8">
                <ul className="space-y-3 lg:space-y-4">
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Accès à tous les cours</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Projets illimités</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Support prioritaire</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">50+ templates premium</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Évaluation IA</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Plan Enterprise */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 lg:p-8">
                <div className="text-center">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
                  <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">Pour les équipes</p>
                  <div className="mb-4 lg:mb-6">
                    <span className="text-4xl lg:text-5xl font-bold text-gray-900">99€</span>
                    <span className="text-gray-600 ml-2 text-sm lg:text-base">/mois</span>
                  </div>
                  <button
                    onClick={() => navigate('/pricing')}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 lg:py-4 px-4 lg:px-6 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer text-sm lg:text-base shadow hover:shadow-md"
                  >
                    Essai Gratuit 14 Jours
                  </button>
                </div>
              </div>
              <div className="bg-white p-6 lg:p-8">
                <ul className="space-y-3 lg:space-y-4">
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Tout du plan Pro</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Formation équipe</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Support 24/7</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-500 mr-3 mt-0.5 text-lg"></i>
                    <span className="text-gray-700 text-sm lg:text-base">Analytics avancés</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={() => navigate('/pricing')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 lg:px-8 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
            >
              Voir Tous les Détails
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo-section" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simulateur de Prompt en Temps Réel
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Testez et optimisez vos prompts instantanément
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 lg:p-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 lg:mb-6">
                  Simulateur Interactif
                </h3>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setActiveTab('overview')}
                      className={`px-3 lg:px-4 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base ${
                        activeTab === 'overview' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Aperçu
                    </button>
                    <button 
                      onClick={() => setActiveTab('prompt')}
                      className={`px-3 lg:px-4 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base ${
                        activeTab === 'prompt' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Prompt
                    </button>
                    <button 
                      onClick={() => setActiveTab('result')}
                      className={`px-3 lg:px-4 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base ${
                        activeTab === 'result' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Résultat
                    </button>
                  </div>

                  {activeTab === 'overview' && (
                    <div className="bg-white p-4 lg:p-6 rounded-lg">
                      <p className="text-gray-700 mb-4 text-sm lg:text-base">
                        Notre simulateur de prompt vous permet de tester et d'optimiser vos prompts en temps réel avec des métriques de performance.
                      </p>
                      <div className="grid grid-cols-2 gap-3 lg:gap-4 text-sm">
                        <div className="bg-blue-50 p-3 rounded">
                          <div className="font-semibold text-blue-800">Précision</div>
                          <div className="text-blue-600">92%</div>
                        </div>
                        <div className="bg-green-50 p-3 rounded">
                          <div className="font-semibold text-green-800">Créativité</div>
                          <div className="text-green-600">87%</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'prompt' && (
                    <div className="bg-white p-4 lg:p-6 rounded-lg">
                      <textarea 
                        className="w-full h-24 lg:h-32 p-3 lg:p-4 border border-gray-300 rounded-lg resize-none text-sm"
                        placeholder="Écrivez votre prompt ici..."
                        value={promptText}
                        onChange={(e) => setPromptText(e.target.value)}
                      />
                      <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="text-sm text-gray-500">
                          {promptText.length} caractères
                        </div>
                        <button 
                          onClick={handlePromptSimulation}
                          disabled={isSimulating}
                          className="bg-indigo-600 text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50 text-sm lg:text-base"
                        >
                          {isSimulating ? 'Analyse...' : 'Tester le Prompt'}
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab === 'result' && (
                    <div className="bg-white p-4 lg:p-6 rounded-lg">
                      <div className="text-gray-700">
                        <h4 className="font-semibold mb-3 flex items-center text-sm lg:text-base">
                          <i className="ri-check-circle-line text-green-500 mr-2"></i>
                          Résultat optimisé
                        </h4>
                        <div className="bg-gray-50 p-3 lg:p-4 rounded-lg mb-4">
                          <p className="text-sm">
                            "Plan Marketing Stratégique - Panneaux Solaires Intelligents
                            <br />1. Positionnement : Innovation écologique + technologie IoT
                            <br />2. Cible : Propriétaires éco-conscients, entreprises durables
                            <br />3. Canaux : Réseaux sociaux, salons tech, partenariats..."
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 lg:gap-3 text-xs">
                          <div className="bg-blue-50 p-2 rounded text-center">
                            <div className="font-semibold text-blue-800">Cohérence</div>
                            <div className="text-blue-600">94%</div>
                          </div>
                          <div className="bg-green-50 p-2 rounded text-center">
                            <div className="font-semibold text-green-800">Pertinence</div>
                            <div className="text-green-600">91%</div>
                          </div>
                          <div className="bg-purple-50 p-2 rounded text-center">
                            <div className="font-semibold text-purple-800">Innovation</div>
                            <div className="text-purple-600">88%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="relative order-first lg:order-last">
                <img 
                  src="https://readdy.ai/api/search-image?query=Interactive%20AI%20prompt%20simulator%20interface%20with%20real-time%20analysis%2C%20performance%20metrics%20dashboard%2C%20code%20editor%20with%20syntax%20highlighting%20and%20neural%20network%20visualization%20in%20modern%20tech%20environment&width=600&height=400&seq=prompt-simulator&orientation=landscape"
                  alt="Simulateur de prompt IA"
                  className="rounded-lg shadow-lg object-cover w-full h-60 lg:h-80 object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section id="marketplace" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Marketplace de Templates IA
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez et utilisez des templates prêts à l'emploi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { name: 'Rédaction Marketing', price: 'Gratuit', downloads: '2.3k', rating: 4.9, category: 'Marketing' },
              { name: 'Analyse de Code', price: '9€', downloads: '1.8k', rating: 4.8, category: 'Développement' },
              { name: 'Création de Contenu', price: '15€', downloads: '3.1k', rating: 4.9, category: 'Contenu' },
              { name: 'Support Client', price: 'Gratuit', downloads: '1.2k', rating: 4.7, category: 'Service' }
            ].map((template, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium">
                    {template.category}
                  </span>
                  <div className="flex items-center">
                    <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                    <span className="text-sm font-medium">{template.rating}</span>
                  </div>
                </div>
                
                <div className="w-full h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg mb-4 flex items-center justify-center">
                  <i className="ri-file-text-line text-3xl text-indigo-600"></i>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{template.name}</h3>
                <p className="text-gray-600 text-sm mb-4">Template optimisé pour {template.category.toLowerCase()}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    <i className="ri-download-line mr-1"></i>
                    {template.downloads}
                  </div>
                  <div className="font-bold text-indigo-600">{template.price}</div>
                </div>
                
                <button 
                  onClick={() => navigate('/projects')}
                  className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Utiliser
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/projects')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              Voir Tous les Templates
            </button>
          </div>
        </div>
      </section>

      {/* Evaluation Tools Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Outils d'Évaluation Automatique
            </h2>
            <p className="text-xl text-gray-600">
              Mesurez vos progrès avec précision
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Tableau de Bord Analytics
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Compétences Prompt Engineering</h4>
                    <p className="text-sm text-gray-600">Évaluation basée sur 45 critères</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">92%</div>
                    <div className="text-xs text-gray-500">Expert</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Créativité IA</h4>
                    <p className="text-sm text-gray-600">Analyse de vos créations</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">87%</div>
                    <div className="text-xs text-gray-500">Avancé</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Automatisation</h4>
                    <p className="text-sm text-gray-600">Efficacité des workflows</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">78%</div>
                    <div className="text-xs text-gray-500">Intermédiaire</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-indigo-50 rounded-lg">
                <div className="flex items-center">
                  <i className="ri-lightbulb-line text-indigo-600 mr-3"></i>
                  <div>
                    <h5 className="font-medium text-indigo-900">Recommandation</h5>
                    <p className="text-sm text-indigo-700">Concentrez-vous sur l'automatisation pour atteindre le niveau expert</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Advanced%20AI%20evaluation%20dashboard%20with%20performance%20metrics%2C%20skill%20assessment%20charts%2C%20progress%20tracking%20graphs%20and%20automated%20analysis%20tools%20in%20modern%20interface%20design&width=600&height=400&seq=evaluation-tools&orientation=landscape"
                alt="Outils d'évaluation IA"
                className="rounded-lg shadow-lg object-cover w-full h-80 object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Votre Parcours d'Apprentissage
            </h2>
            <p className="text-xl text-gray-600">
              Un programme structuré pour vous mener de débutant à expert en IA
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-blue-500">
              <div className="flex items-center mb-4">
                <span className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                <h3 className="text-xl font-semibold text-gray-900">Fondamentaux</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Introduction à l'IA générative
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Comprendre les LLMs
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Premiers prompts efficaces
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Éthique et limites de l'IA
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-purple-500">
              <div className="flex items-center mb-4">
                <span className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                <h3 className="text-xl font-semibold text-gray-900">Intermédiaire</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Techniques avancées de prompting
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Intégrations API
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Workflows d'automatisation
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Fine-tuning de modèles
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-orange-500">
              <div className="flex items-center mb-4">
                <span className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                <h3 className="text-xl font-semibold text-gray-900">Expert</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Création d'agents IA complexes
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Architectures multi-agents
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Déploiement en production
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-500 mr-2"></i>
                  Optimisation des performances
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center">
            <div className="text-white">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">15,000+</div>
              <div className="text-indigo-200 text-sm lg:text-base">Étudiants Actifs</div>
            </div>
            <div className="text-white">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">200+</div>
              <div className="text-indigo-200 text-sm lg:text-base">Cours Interactifs</div>
            </div>
            <div className="text-white">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">1,500+</div>
              <div className="text-indigo-200 text-sm lg:text-base">Templates IA</div>
            </div>
            <div className="text-white">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">98%</div>
              <div className="text-indigo-200 text-sm lg:text-base">Taux de Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:4xl font-bold text-gray-900 mb-4">
              Ce que disent nos étudiants
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white p-6 lg:p-8 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20young%20female%20data%20scientist%20with%20confident%20smile%20in%20modern%20office%20environment%2C%20headshot%20style%2C%20professional%20lighting&width=60&height=60&seq=testimonial-1&orientation=squarish"
                  alt="Marie Dubois"
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm lg:text-base">Marie Dubois</h4>
                  <p className="text-gray-600 text-xs lg:text-sm">Data Scientist</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm lg:text-base">
                "Scale AI Academy m'a permis de maîtriser le prompt engineering en quelques semaines. Les projets pratiques sont excellents !"
              </p>
              <div className="flex text-yellow-400 mt-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20middle-aged%20male%20entrepreneur%20with%20glasses%20and%20business%20attire%20in%20modern%20tech%20office%2C%20headshot%20style%2C%20professional%20lighting&width=60&height=60&seq=testimonial-2&orientation=squarish"
                  alt="Thomas Martin"
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm lg:text-base">Thomas Martin</h4>
                  <p className="text-gray-600 text-xs lg:text-sm">Entrepreneur</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm lg:text-base">
                "J'ai créé mon premier agent IA pour mon entreprise grâce à cette plateforme. Les résultats sont impressionnants !"
              </p>
              <div className="flex text-yellow-400 mt-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20young%20male%20developer%20with%20casual%20tech%20attire%20in%20modern%20startup%20environment%2C%20headshot%20style%2C%20professional%20lighting&width=60&height=60&seq=testimonial-3&orientation=squarish"
                  alt="Lucas Petit"
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm lg:text-base">Lucas Petit</h4>
                  <p className="text-gray-600 text-xs lg:text-sm">Développeur</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm lg:text-base">
                "L'approche pratique et les outils interactifs rendent l'apprentissage de l'IA vraiment passionnant et accessible."
              </p>
              <div className="flex text-yellow-400 mt-4">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 lg:mb-6">
            Prêt à Révolutionner Votre Carrière avec l'IA ?
          </h2>
          <p className="text-lg sm:text-xl text-indigo-100 mb-6 lg:mb-8">
            Rejoignez des milliers d'apprenants qui transforment leur avenir professionnel grâce à l'IA générative.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/courses')}
              className="bg-yellow-400 text-black px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
            >
              Commencer Maintenant
            </button>
            <button 
              onClick={() => navigate('/pricing')}
              className="border-2 border-white text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
            >
              Voir les Tarifs
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
