
import { useState } from 'react';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const courses = [
    {
      id: 1,
      title: "Introduction à l'IA Générative",
      description: "Découvrez les fondamentaux de l'intelligence artificielle générative et ses applications pratiques.",
      category: "ai-generative",
      level: "beginner",
      duration: "4 semaines",
      students: 2847,
      rating: 4.9,
      price: "Gratuit",
      image: "https://readdy.ai/api/search-image?query=Modern%20AI%20neural%20network%20visualization%20with%20glowing%20nodes%20and%20connections%20in%20blue%20and%20purple%20colors%2C%20futuristic%20digital%20brain%20concept%2C%20clean%20tech%20background&width=400&height=250&seq=course-1&orientation=landscape",
      instructor: "Dr. Sophie Laurent",
      modules: 12
    },
    {
      id: 2,
      title: "Maîtrise du Prompt Engineering",
      description: "Apprenez à créer des prompts efficaces pour maximiser les performances des modèles d'IA.",
      category: "prompt-engineering",
      level: "intermediate",
      duration: "6 semaines",
      students: 1923,
      rating: 4.8,
      price: "49€",
      image: "https://readdy.ai/api/search-image?query=Code%20editor%20interface%20with%20AI%20prompt%20examples%20and%20optimization%20tools%2C%20modern%20programming%20environment%20with%20syntax%20highlighting%20and%20neural%20network%20patterns&width=400&height=250&seq=course-2&orientation=landscape",
      instructor: "Marc Dubois",
      modules: 18
    },
    {
      id: 3,
      title: "Automatisation IA Avancée",
      description: "Créez des workflows intelligents et automatisez vos processus avec l'IA.",
      category: "automation",
      level: "advanced",
      duration: "8 semaines",
      students: 1456,
      rating: 4.9,
      price: "99€",
      image: "https://readdy.ai/api/search-image?query=Automated%20workflow%20diagram%20with%20AI%20robots%20and%20process%20automation%20elements%2C%20modern%20tech%20interface%20with%20gears%20and%20data%20flow%20visualization&width=400&height=250&seq=course-3&orientation=landscape",
      instructor: "Emma Chen",
      modules: 24
    },
    {
      id: 4,
      title: "Création d'Agents IA",
      description: "Développez des agents IA personnalisés pour résoudre des problèmes complexes.",
      category: "ai-agents",
      level: "expert",
      duration: "10 semaines",
      students: 892,
      rating: 4.9,
      price: "149€",
      image: "https://readdy.ai/api/search-image?query=Intelligent%20AI%20agent%20interface%20with%20multiple%20chat%20windows%20and%20decision%20trees%2C%20futuristic%20assistant%20dashboard%20with%20holographic%20elements&width=400&height=250&seq=course-4&orientation=landscape",
      instructor: "Thomas Martin",
      modules: 30
    },
    {
      id: 5,
      title: "ChatGPT pour les Professionnels",
      description: "Optimisez votre productivité avec ChatGPT dans un contexte professionnel.",
      category: "ai-generative",
      level: "beginner",
      duration: "3 semaines",
      students: 3421,
      rating: 4.7,
      price: "29€",
      image: "https://readdy.ai/api/search-image?query=Professional%20business%20meeting%20with%20AI%20assistant%20interface%2C%20modern%20office%20environment%20with%20ChatGPT%20conversation%20examples%20and%20productivity%20tools&width=400&height=250&seq=course-5&orientation=landscape",
      instructor: "Julie Moreau",
      modules: 9
    },
    {
      id: 6,
      title: "Fine-tuning de Modèles IA",
      description: "Personnalisez et optimisez les modèles d'IA pour vos besoins spécifiques.",
      category: "prompt-engineering",
      level: "expert",
      duration: "12 semaines",
      students: 567,
      rating: 4.8,
      price: "199€",
      image: "https://readdy.ai/api/search-image?query=Machine%20learning%20model%20training%20interface%20with%20neural%20network%20architecture%20diagrams%2C%20data%20visualization%20charts%20and%20optimization%20parameters&width=400&height=250&seq=course-6&orientation=landscape",
      instructor: "Dr. Pierre Leroy",
      modules: 36
    }
  ];

  const categories = [
    { id: 'all', name: 'Tous les cours', icon: 'ri-apps-line' },
    { id: 'ai-generative', name: 'IA Générative', icon: 'ri-brain-line' },
    { id: 'prompt-engineering', name: 'Prompt Engineering', icon: 'ri-code-line' },
    { id: 'automation', name: 'Automatisation', icon: 'ri-settings-3-line' },
    { id: 'ai-agents', name: 'Agents IA', icon: 'ri-robot-line' }
  ];

  const levels = [
    { id: 'all', name: 'Tous niveaux' },
    { id: 'beginner', name: 'Débutant' },
    { id: 'intermediate', name: 'Intermédiaire' },
    { id: 'advanced', name: 'Avancé' },
    { id: 'expert', name: 'Expert' }
  ];

  const filteredCourses = courses.filter(course => {
    const categoryMatch = selectedCategory === 'all' || course.category === selectedCategory;
    const levelMatch = selectedLevel === 'all' || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-blue-100 text-blue-800';
      case 'advanced': return 'bg-orange-100 text-orange-800';
      case 'expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Catalogue de Cours IA
          </h1>
          <p className="text-lg sm:text-xl text-indigo-100 max-w-3xl mx-auto">
            Découvrez notre collection complète de cours pour maîtriser l'intelligence artificielle générative
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 lg:py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Catégories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-3 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      selectedCategory === category.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <i className={`${category.icon} mr-1 lg:mr-2`}></i>
                    <span className="hidden sm:inline">{category.name}</span>
                    <span className="sm:hidden">{category.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Level Filter */}
            <div className="lg:w-64">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Niveau</h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {levels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`px-3 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      selectedLevel === level.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 lg:mb-8 gap-4">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
              {filteredCourses.length} cours disponibles
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 hidden sm:inline">Trier par :</span>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm pr-8">
                <option>Popularité</option>
                <option>Note</option>
                <option>Prix</option>
                <option>Durée</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-40 sm:h-48 object-cover object-top"
                  />
                  <div className="absolute top-3 lg:top-4 left-3 lg:left-4">
                    <span className={`px-2 lg:px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                      {course.level === 'beginner' ? 'Débutant' : 
                       course.level === 'intermediate' ? 'Intermédiaire' :
                       course.level === 'advanced' ? 'Avancé' : 'Expert'}
                    </span>
                  </div>
                  <div className="absolute top-3 lg:top-4 right-3 lg:right-4">
                    <span className="bg-white/90 backdrop-blur-sm px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm font-bold text-indigo-600">
                      {course.price}
                    </span>
                  </div>
                </div>

                <div className="p-4 lg:p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs lg:text-sm text-gray-600">{course.instructor}</span>
                    <div className="flex items-center">
                      <i className="ri-star-fill text-yellow-400 text-sm mr-1"></i>
                      <span className="text-xs lg:text-sm font-medium">{course.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-xs lg:text-sm text-gray-500 mb-4 gap-2">
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>
                      <span className="hidden sm:inline">{course.duration}</span>
                      <span className="sm:hidden">{course.duration.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-book-line mr-1"></i>
                      <span>{course.modules}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-user-line mr-1"></i>
                      <span className="hidden sm:inline">{course.students.toLocaleString()}</span>
                      <span className="sm:hidden">{Math.round(course.students/1000)}k</span>
                    </div>
                  </div>

                  <button className="w-full bg-indigo-600 text-white py-2.5 lg:py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                    Commencer le cours
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 lg:py-16 bg-indigo-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
            Restez informé des nouveaux cours
          </h2>
          <p className="text-base lg:text-lg text-gray-600 mb-6 lg:mb-8">
            Recevez les dernières actualités et les nouveaux cours directement dans votre boîte mail
          </p>
          <form className="flex flex-col sm:flex-row gap-3 lg:gap-4 max-w-md mx-auto" data-readdy-form id="newsletter">
            <input
              type="email"
              name="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 lg:px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
              onClick={(e) => {
                e.preventDefault();
                const form = e.target.closest('form');
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());
                
                fetch('https://readdy.ai/api/form/d3jd3bmdn2fs4irjnhd0', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                  },
                  body: new URLSearchParams(data).toString()
                }).then(() => {
                  alert('Inscription réussie !');
                  form.reset();
                }).catch(() => {
                  alert('Erreur lors de l\'inscription');
                });
              }}
            >
              S'abonner
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
