import { useState } from 'react';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "Assistant Marketing IA",
      description: "Agent IA qui génère automatiquement des contenus marketing personnalisés.",
      category: "Marketing",
      difficulty: "Intermédiaire",
      likes: 124,
      views: 456,
      author: "Marie Dubois",
      image: "https://readdy.ai/api/search-image?query=AI%20marketing%20assistant%20interface%20with%20content%20generation%20tools%2C%20analytics%20dashboard%20and%20personalization%20features&width=400&height=240&seq=project-1&orientation=landscape"
    },
    {
      id: 2,
      title: "Analyseur de Code IA",
      description: "Outil d'analyse de code qui détecte les vulnérabilités et suggère des améliorations.",
      category: "Développement",
      difficulty: "Avancé",
      likes: 89,
      views: 342,
      author: "Thomas Martin",
      image: "https://readdy.ai/api/search-image?query=AI%20code%20analyzer%20tool%20with%20security%20scanning%20features%2C%20vulnerability%20detection%20and%20code%20optimization%20recommendations&width=400&height=240&seq=project-2&orientation=landscape"
    },
    {
      id: 3,
      title: "Générateur de Contenu IA",
      description: "Plateforme qui crée des contenus variés pour les réseaux sociaux et les blogs.",
      category: "Contenu",
      difficulty: "Débutant",
      likes: 234,
      views: 789,
      author: "Lucas Petit",
      image: "https://readdy.ai/api/search-image?query=AI%20content%20generator%20platform%20with%20social%20media%20integration%2C%20blog%20writing%20tools%20and%20multi-format%20content%20creation%20features&width=400&height=240&seq=project-3&orientation=landscape"
    },
    {
      id: 4,
      title: "Chatbot Support Client",
      description: "Chatbot intelligent pour le support client avec apprentissage automatique.",
      category: "Service",
      difficulty: "Intermédiaire",
      likes: 156,
      views: 567,
      author: "Sophie Laurent",
      image: "https://readdy.ai/api/search-image?query=AI%20customer%20support%20chatbot%20with%20natural%20language%20processing%2C%20machine%20learning%20capabilities%20and%20integrated%20knowledge%20base&width=400&height=240&seq=project-4&orientation=landscape"
    }
  ];

  const categories = [
    { id: 'all', name: 'Toutes les catégories' },
    { id: 'Marketing', name: 'Marketing' },
    { id: 'Développement', name: 'Développement' },
    { id: 'Contenu', name: 'Contenu' },
    { id: 'Service', name: 'Service' }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Marketplace de Projets
            </h1>
            <p className="text-lg sm:text-xl text-purple-100 max-w-3xl mx-auto">
              Découvrez et utilisez des projets IA créés par notre communauté d'apprenants
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-6 lg:py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des projets..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="ri-search-line absolute left-3 top-2.5 text-gray-400"></i>
              </div>
            </div>
            <div className="w-full md:w-48">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                      {project.category}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded">
                      {project.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>Par {project.author}</span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <i className="ri-heart-line mr-1"></i>
                        <span>{project.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        <span>{project.views}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    Utiliser ce projet
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-code-line text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun projet trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Partagez vos propres projets
          </h2>
          <p className="text-lg sm:text-xl text-indigo-100 mb-8">
            Contribuez à la communauté en publiant vos créations IA
          </p>
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Soumettre un projet
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}