import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function CourseLearning() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  
  // Get course data
  const course = useQuery(api.courses.getCourseById, courseId ? { courseId: courseId as any } : 'skip');
  
  // Get user progress (mock implementation)
  // In a real implementation, we would get the current user ID
  const userProgress = useQuery(
    api.courses.getEnrolledCourses, 
    { userId: "mock-user-id" as any }
  );
  
  // Update progress mutation
  const updateProgress = useMutation(api.courses.updateCourseProgress);
  
  // Get modules and lessons
  const modules = (course as any).modules || [];
  const currentModule = modules[activeModule] || {};
  const lessons = currentModule.lessons || [];
  const currentLesson = lessons[activeLesson] || {};
  
  // Mark lesson as completed
  const markAsCompleted = async () => {
    if (!courseId || !currentLesson.id) return;
    
    const newCompletedLessons = [...completedLessons, currentLesson.id];
    setCompletedLessons(newCompletedLessons);
    
    // Calculate overall progress
    const totalLessons = modules.reduce((acc: number, mod: any) => acc + mod.lessons.length, 0);
    const progress = Math.round((newCompletedLessons.length / totalLessons) * 100);
    
    try {
      // In a real implementation, we would pass the actual user ID
      await updateProgress({
        userId: "mock-user-id" as any,
        courseId: courseId as any,
        progress,
        moduleProgress: modules.map((mod: any, index: number) => ({
          moduleId: mod.id,
          progress: index === activeModule ? 
            Math.round((newCompletedLessons.filter(id => 
              mod.lessons.some((lesson: any) => lesson.id === id)
            ).length / mod.lessons.length) * 100) : 0,
          lessonsCompleted: newCompletedLessons.filter(id => 
            mod.lessons.some((lesson: any) => lesson.id === id)
          )
        }))
      });
    } catch (error) {
      console.error('Failed to update progress:', error);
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
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />
      
      <div className="flex-grow flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Course Header */}
          <div className="p-4 border-b border-gray-200">
            <button 
              onClick={() => navigate(`/courses/${courseId}`)}
              className="flex items-center text-indigo-600 hover:text-indigo-800 mb-2"
            >
              <i className="ri-arrow-left-line mr-2"></i>
              Retour au cours
            </button>
            <h2 className="font-semibold text-gray-900 truncate">{course.title}</h2>
          </div>
          
          {/* Progress */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progression</span>
              <span className="text-sm font-medium text-gray-900">45%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full" 
                style={{ width: '45%' }}
              ></div>
            </div>
          </div>
          
          {/* Modules and Lessons */}
          <div className="flex-grow overflow-y-auto">
            <div className="p-4">
              {modules.map((module: any, moduleIndex: number) => (
                <div key={module.id} className="mb-4">
                  <div 
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => setActiveModule(moduleIndex)}
                  >
                    <h3 className="font-medium text-gray-900">{module.title}</h3>
                    <i className={`ri-arrow-down-s-line transition-transform ${
                      activeModule === moduleIndex ? 'rotate-180' : ''
                    }`}></i>
                  </div>
                  
                  {activeModule === moduleIndex && (
                    <ul className="mt-2 space-y-1">
                      {module.lessons.map((lesson: any, lessonIndex: number) => (
                        <li 
                          key={lesson.id}
                          className={`flex items-center p-2 rounded-lg cursor-pointer ${
                            activeLesson === lessonIndex && activeModule === moduleIndex
                              ? 'bg-indigo-50 border border-indigo-200'
                              : 'hover:bg-gray-50'
                          }`}
                          onClick={() => {
                            setActiveModule(moduleIndex);
                            setActiveLesson(lessonIndex);
                          }}
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-2">
                            {completedLessons.includes(lesson.id) ? (
                              <i className="ri-checkbox-circle-fill text-green-500"></i>
                            ) : (
                              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                            )}
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-sm text-gray-900">{lesson.title}</h4>
                          </div>
                          <div className="flex-shrink-0 text-xs text-gray-500">
                            {lesson.duration} min
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-grow flex flex-col">
          {/* Lesson Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">{currentLesson.title}</h1>
                <p className="text-sm text-gray-500">{currentModule.title}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
          </div>
          
          {/* Lesson Content */}
          <div className="flex-grow overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              {/* Video Player Placeholder */}
              {currentLesson.contentType === 'video' && (
                <div className="bg-black rounded-xl aspect-video mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <i className="ri-play-circle-line text-white text-6xl"></i>
                    <p className="text-white mt-2">Lecture de la vidéo</p>
                  </div>
                </div>
              )}
              
              {/* AI Interactive Content */}
              {currentLesson.contentType === 'ai_interactive' && (
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                      <i className="ri-robot-line text-indigo-600"></i>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">Contenu interactif IA</h2>
                  </div>
                  <p className="text-gray-700 mb-4">
                    Cette leçon utilise l'intelligence artificielle pour personnaliser votre expérience d'apprentissage. 
                    L'IA adapte le contenu en fonction de votre style d'apprentissage et de votre progression.
                  </p>
                  <div className="bg-white rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">Question personnalisée</h3>
                    <p className="text-gray-700 mb-4">
                      Basé sur votre progression, l'IA vous propose cette question pour renforcer vos connaissances :
                    </p>
                    <div className="p-4 bg-indigo-50 rounded-lg">
                      <p className="font-medium text-gray-900">
                        Comment appliqueriez-vous les concepts appris dans ce module à un projet réel dans votre domaine d'intérêt ?
                      </p>
                    </div>
                    <textarea
                      className="w-full mt-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      rows={4}
                      placeholder="Tapez votre réponse ici..."
                    ></textarea>
                    <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                      Soumettre à l'IA pour analyse
                    </button>
                  </div>
                </div>
              )}
              
              {/* Lesson Description */}
              <div className="prose max-w-none bg-white rounded-xl p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Description de la leçon</h2>
                <p className="text-gray-700 mb-4">
                  {currentLesson.description || "Cette leçon couvre les concepts essentiels pour comprendre le sujet. Le contenu a été généré par IA pour s'adapter à votre style d'apprentissage."}
                </p>
                
                {/* AI Analysis */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                  <div className="flex items-start">
                    <i className="ri-robot-line text-yellow-600 text-xl mr-3"></i>
                    <div>
                      <h3 className="font-medium text-yellow-800">Analyse IA de votre progression</h3>
                      <p className="text-yellow-700 text-sm mt-1">
                        L'IA a détecté que vous maîtrisez bien les concepts de base. Nous vous recommandons de passer 
                        plus de temps sur les exemples pratiques pour renforcer votre compréhension.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Resources */}
              <div className="bg-white rounded-xl p-6 mt-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Ressources</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-sm">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                        <i className="ri-file-pdf-line text-indigo-600"></i>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Notes de cours</h3>
                        <p className="text-sm text-gray-500">PDF • 2.4 MB</p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-sm">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <i className="ri-links-line text-green-600"></i>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Ressources supplémentaires</h3>
                        <p className="text-sm text-gray-500">Liens utiles</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Lesson Actions */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                <i className="ri-arrow-left-line mr-2"></i>
                Leçon précédente
              </button>
              
              <button
                onClick={markAsCompleted}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium flex items-center"
              >
                <i className="ri-checkbox-circle-line mr-2"></i>
                Marquer comme terminé
              </button>
              
              <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                Leçon suivante
                <i className="ri-arrow-right-line ml-2"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}