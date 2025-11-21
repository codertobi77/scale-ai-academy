import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);
  
  // Get course data
  const course = useQuery(api.courses.getCourseById, courseId ? { courseId: courseId as any } : 'skip');
  
  // Get user enrollment status (mock implementation)
  // In a real implementation, we would get the current user ID
  const enrollment = useQuery(
    api.courses.getEnrolledCourses, 
    { userId: "mock-user-id" as any }
  );
  
  // Enrollment mutation
  const enrollInCourse = useMutation(api.courses.enrollInCourse);
  
  // Check if user is enrolled
  useEffect(() => {
    if (enrollment && courseId) {
      const enrolled = enrollment.some((c: any) => c._id === courseId);
      setIsEnrolled(enrolled);
    }
  }, [enrollment, courseId]);
  
  // Handle enrollment
  const handleEnroll = async () => {
    if (!courseId) return;
    
    try {
      // In a real implementation, we would pass the actual user ID
      await enrollInCourse({
        userId: "mock-user-id" as any,
        courseId: courseId as any
      });
      setIsEnrolled(true);
    } catch (error) {
      console.error('Enrollment failed:', error);
    }
  };
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-loader-line text-4xl text-indigo-600 animate-spin"></i>
          <p className="mt-4 text-gray-600">Chargement du cours...</p>
        </div>
      </div>
    );
  }
  
  // Get modules and lessons
  const modules = (course as any).modules || [];
  const currentModule = modules[activeModule] || {};
  const lessons = currentModule.lessons || [];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />
      
      {/* Course Header */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              <div className="flex items-center mb-4">
                <span className="px-2 py-1 bg-white bg-opacity-20 text-white text-xs font-medium rounded">
                  {course.level === 'beginner' && 'Débutant'}
                  {course.level === 'intermediate' && 'Intermédiaire'}
                  {course.level === 'advanced' && 'Avancé'}
                </span>
                <span className="ml-2 px-2 py-1 bg-white bg-opacity-20 text-white text-xs font-medium rounded">
                  {course.category}
                </span>
                {(course as any).aiGenerated && (
                  <span className="ml-2 px-2 py-1 bg-indigo-500 text-white text-xs font-medium rounded flex items-center">
                    <i className="ri-robot-line mr-1"></i>
                    Contenu IA
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                {course.title}
              </h1>
              
              <p className="text-lg text-indigo-100 mb-6">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-6 text-indigo-100">
                <div className="flex items-center">
                  <i className="ri-time-line mr-2"></i>
                  <span>{course.duration} heures</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-user-line mr-2"></i>
                  <span>1.2k étudiants</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-star-fill text-yellow-400 mr-2"></i>
                  <span>4.8 (128 avis)</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                  src={course.imageUrl || `https://readdy.ai/api/search-image?query=${encodeURIComponent(course.title)}&width=400&height=240`}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-gray-900">
                      Gratuit
                    </div>
                    <div className="flex items-center">
                      <i className="ri-star-fill text-yellow-400 text-lg mr-1"></i>
                      <span className="text-lg font-medium">4.8</span>
                    </div>
                  </div>
                  
                  {!isEnrolled ? (
                    <button
                      onClick={handleEnroll}
                      className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                    >
                      S'inscrire au cours
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate(`/courses/${courseId}/learn`)}
                      className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Continuer l'apprentissage
                    </button>
                  )}
                  
                  <div className="mt-4 text-center">
                    <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                      <i className="ri-heart-line mr-1"></i>
                      Ajouter aux favoris
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Course Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Modules Sidebar */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Contenu du cours</h2>
                
                <div className="space-y-4">
                  {modules.map((module: any, index: number) => (
                    <div 
                      key={module.id}
                      className={`border rounded-lg overflow-hidden transition-colors cursor-pointer ${
                        activeModule === index 
                          ? 'border-indigo-500 bg-indigo-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setActiveModule(index)}
                    >
                      <div className="flex items-center justify-between p-4">
                        <div>
                          <h3 className="font-medium text-gray-900">{module.title}</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {module.lessons.length} leçons • {module.lessons.reduce((acc: number, lesson: any) => acc + lesson.duration, 0)} min
                          </p>
                        </div>
                        <i className={`ri-arrow-down-s-line transition-transform ${
                          activeModule === index ? 'rotate-180' : ''
                        }`}></i>
                      </div>
                      
                      {activeModule === index && (
                        <div className="border-t border-gray-200">
                          <ul className="py-2">
                            {lessons.map((lesson: any, lessonIndex: number) => (
                              <li 
                                key={lesson.id}
                                className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer"
                              >
                                <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                  {lesson.contentType === 'video' && (
                                    <i className="ri-play-line text-indigo-600"></i>
                                  )}
                                  {lesson.contentType === 'text' && (
                                    <i className="ri-file-text-line text-indigo-600"></i>
                                  )}
                                  {lesson.contentType === 'quiz' && (
                                    <i className="ri-questionnaire-line text-indigo-600"></i>
                                  )}
                                  {lesson.contentType === 'assignment' && (
                                    <i className="ri-edit-line text-indigo-600"></i>
                                  )}
                                  {lesson.contentType === 'ai_interactive' && (
                                    <i className="ri-robot-line text-indigo-600"></i>
                                  )}
                                </div>
                                <div className="flex-grow">
                                  <h4 className="text-sm font-medium text-gray-900">{lesson.title}</h4>
                                  <p className="text-xs text-gray-500">{lesson.duration} min</p>
                                </div>
                                <div className="flex-shrink-0">
                                  <i className="ri-lock-line text-gray-400"></i>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">À propos de ce cours</h2>
                
                <div className="prose max-w-none">
                  <p className="text-gray-700 mb-6">
                    Ce cours complet vous plongera dans les concepts avancés de l'intelligence artificielle générative. 
                    Vous apprendrez à créer des modèles sophistiqués, à optimiser les performances et à déployer 
                    des solutions d'IA dans des environnements de production.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Ce que vous allez apprendre</h3>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Maîtriser les architectures de réseaux de neurones avancées</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Implémenter des techniques de prompt engineering avancées</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Créer et déployer des agents IA autonomes</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Optimiser les performances des modèles d'IA</span>
                    </li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Prérequis</h3>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Connaissances de base en programmation Python</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Compréhension des concepts fondamentaux de l'IA</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 mt-0.5 mr-2"></i>
                      <span>Expérience avec les bibliothèques de machine learning</span>
                    </li>
                  </ul>
                  
                  <div className="bg-indigo-50 rounded-lg p-5 mb-6">
                    <h3 className="text-lg font-semibold text-indigo-800 mb-2 flex items-center">
                      <i className="ri-robot-line mr-2"></i>
                      Contenu généré par IA
                    </h3>
                    <p className="text-indigo-700">
                      Ce cours inclut du contenu généré par IA, personnalisé en fonction de votre style d'apprentissage 
                      et de votre niveau de compétence. L'IA adapte les exemples et les exercices pour optimiser 
                      votre expérience d'apprentissage.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Reviews Section */}
              <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Avis des étudiants</h2>
                  <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                    Voir tous les avis
                  </button>
                </div>
                
                <div className="flex items-center mb-6">
                  <div className="text-3xl font-bold text-gray-900 mr-4">4.8</div>
                  <div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i} 
                          className={`ri-star-fill ${
                            i < 4 ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                        ></i>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Basé sur 128 avis</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                            <span className="text-indigo-800 font-medium">JD</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">Jean Dupont</h4>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <i 
                                  key={i} 
                                  className={`ri-star-fill text-sm ${
                                    i < 5 ? 'text-yellow-400' : 'text-gray-300'
                                  }`}
                                ></i>
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">Il y a 2 jours</span>
                      </div>
                      <p className="text-gray-700">
                        Ce cours est exceptionnel ! Les explications sont claires et les exemples pratiques 
                        très utiles. J'ai particulièrement apprécié la section sur les agents IA.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}