import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';
import { useAuthUser } from '../../hooks/useAuthUser';

export default function Courses() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');
  
  // Get courses from Convex
  const courses = useQuery(api.courses.getAllCourses) || [];
  
  // Get AI recommendations for the user (if logged in)
  const { currentUser } = useAuthUser();
  const aiRecommendations = currentUser?._id 
    ? useQuery(api.courses.getAICourseRecommendations, { userId: currentUser._id }) || []
    : [];

  // Mock categories data
  const categories = [
    { id: 'all', name: 'Toutes les catégories' },
    { id: 'beginner', name: 'Débutant' },
    { id: 'intermediate', name: 'Intermédiaire' },
    { id: 'advanced', name: 'Avancé' },
    { id: 'prompt-engineering', name: 'Prompt Engineering' },
    { id: 'ai-agents', name: 'Agents IA' },
    { id: 'machine-learning', name: 'Machine Learning' },
    { id: 'natural-language', name: 'Traitement du Langage' }
  ];

  // Filter and sort courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort courses based on selected option
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        // In a real implementation, we would sort by enrollment count
        return 0;
      case 'rating':
        // In a real implementation, we would sort by average rating
        return 0;
      case 'newest':
        return b.createdAt - a.createdAt;
      case 'recommended':
      default:
        // Sort by AI recommendation score
        const scoreA = (a as any).aiRecommendationScore || 0;
        const scoreB = (b as any).aiRecommendationScore || 0;
        return scoreB - scoreA;
    }
  });

  // Get featured courses (AI-generated content)
  const featuredCourses = courses.filter(course => (course as any).aiGenerated);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Catalogue de Cours IA
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 max-w-3xl mx-auto">
              Explorez notre sélection de cours pour maîtriser l'IA générative et transformer votre carrière
            </p>
          </div>
        </div>
      </section>

      {/* AI-Powered Recommendations Section */}
      {aiRecommendations.length > 0 && (
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recommandés pour vous</h2>
              <button 
                className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
                onClick={() => setSortBy('recommended')}
              >
                Voir plus
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {aiRecommendations.slice(0, 4).map((course: any) => (
                <div 
                  key={course._id} 
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-100 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => navigate(`/courses/${course._id}`)}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <i className="ri-robot-line text-indigo-600"></i>
                    </div>
                    <div className="ml-3">
                      <h3 className="font-medium text-gray-900 text-sm">{course.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{course.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter Section */}
      <section className="py-6 lg:py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des cours d'IA..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="ri-search-line absolute left-3 top-2.5 text-gray-400"></i>
              </div>
            </div>
            <div className="w-full md:w-48">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
            <div className="w-full md:w-32">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Recommandés</option>
                <option value="popular">Populaires</option>
                <option value="rating">Meilleurs notes</option>
                <option value="newest">Plus récents</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured AI Courses */}
      {featuredCourses.length > 0 && (
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Contenu généré par IA</h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                Nouveau
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.slice(0, 3).map((course: any) => (
                <div 
                  key={course._id} 
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => navigate(`/courses/${course._id}`)}
                >
                  <div className="relative">
                    <img
                      src={course.imageUrl || `https://readdy.ai/api/search-image?query=${encodeURIComponent(course.title)}&width=400&height=240`}
                      alt={course.title}
                      className="w-full h-48 object-cover object-top"
                    />
                    <div className="absolute top-3 right-3 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <i className="ri-robot-line mr-1"></i>
                      IA
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded">
                        {course.level}
                      </span>
                      <div className="flex items-center">
                        <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                        <span className="text-sm font-medium">4.8</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-gray-900">
                        Gratuit
                      </div>
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                        Explorer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Courses Grid */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {selectedCategory === 'all' ? 'Tous les cours' : categories.find(c => c.id === selectedCategory)?.name}
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sortedCourses.map((course: any) => (
              <div 
                key={course._id} 
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/courses/${course._id}`)}
              >
                <div className="relative">
                  <img
                    src={course.imageUrl || `https://readdy.ai/api/search-image?query=${encodeURIComponent(course.title)}&width=400&height=240`}
                    alt={course.title}
                    className="w-full h-48 object-cover object-top"
                  />
                  {course.aiGenerated && (
                    <div className="absolute top-3 right-3 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <i className="ri-robot-line mr-1"></i>
                      IA
                    </div>
                  )}
                </div>
                <div className="p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded">
                      {course.level === 'beginner' && 'Débutant'}
                      {course.level === 'intermediate' && 'Intermédiaire'}
                      {course.level === 'advanced' && 'Avancé'}
                    </span>
                    <div className="flex items-center">
                      <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                      <span className="text-sm font-medium">
                        {/* In a real implementation, we would calculate average rating */}
                        4.8
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <i className="ri-time-line mr-1"></i>
                    <span className="mr-3">{course.duration} heures</span>
                    <i className="ri-user-line mr-1"></i>
                    <span>1.2k étudiants</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-gray-900">
                      Gratuit
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                      Voir le cours
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {sortedCourses.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-book-line text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun cours trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}