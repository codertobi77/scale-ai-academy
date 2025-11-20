
import { useState } from 'react';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(1);

  const projects = [
    {
      id: 1,
      title: "Assistant IA Personnel",
      description: "Créez votre propre assistant IA capable de gérer vos emails, calendrier et tâches quotidiennes.",
      difficulty: "Intermédiaire",
      duration: "2-3 semaines",
      technologies: ["OpenAI API", "Python", "Flask", "React"],
      image: "https://readdy.ai/api/search-image?query=Personal%20AI%20assistant%20interface%20with%20calendar%2C%20email%20management%20and%20task%20organization%20features%2C%20modern%20dashboard%20design%20with%20chat%20interface&width=600&height=400&seq=project-1&orientation=landscape",
      students: 1247,
      rating: 4.8,
      objectives: [
        "Intégrer l'API OpenAI",
        "Créer une interface conversationnelle",
        "Gérer les données utilisateur",
        "Implémenter des fonctionnalités de planification"
      ]
    },
    {
      id: 2,
      title: "Générateur de Contenu Marketing",
      description: "Développez un outil IA pour générer automatiquement du contenu marketing personnalisé.",
      difficulty: "Avancé",
      duration: "3-4 semaines",
      technologies: ["GPT-4", "Node.js", "MongoDB", "Vue.js"],
      image: "https://readdy.ai/api/search-image?query=Marketing%20content%20generation%20tool%20with%20AI%20writing%20assistant%2C%20social%20media%20post%20templates%20and%20brand%20customization%20options%2C%20professional%20interface&width=600&height=400&seq=project-2&orientation=landscape",
      students: 892,
      rating: 4.9,
      objectives: [
        "Analyser les tendances marketing",
        "Générer du contenu multi-format",
        "Personnaliser selon la marque",
        "Optimiser pour les réseaux sociaux"
      ]
    },
    {
      id: 3,
      title: "Chatbot E-commerce Intelligent",
      description: "Construisez un chatbot IA pour améliorer l'expérience client sur les sites e-commerce.",
      difficulty: "Expert",
      duration: "4-5 semaines",
      technologies: ["Dialogflow", "Firebase", "Stripe API", "Angular"],
      image: "https://readdy.ai/api/search-image?query=E-commerce%20chatbot%20interface%20with%20product%20recommendations%2C%20shopping%20cart%20integration%20and%20customer%20support%20features%2C%20modern%20retail%20design&width=600&height=400&seq=project-3&orientation=landscape",
      students: 634,
      rating: 4.7,
      objectives: [
        "Comprendre les intentions client",
        "Recommander des produits",
        "Gérer les commandes",
        "Intégrer les paiements"
      ]
    }
  ];

  const challenges = [
    {
      id: 1,
      title: "Défi Prompt Engineering",
      description: "Créez le prompt parfait pour générer des articles de blog SEO-optimisés",
      type: "Hebdomadaire",
      participants: 2341,
      prize: "500€",
      deadline: "3 jours",
      difficulty: "Intermédiaire"
    },
    {
      id: 2,
      title: "Hackathon IA Générative",
      description: "48h pour créer une application innovante utilisant l'IA générative",
      type: "Mensuel",
      participants: 1876,
      prize: "2000€",
      deadline: "12 jours",
      difficulty: "Expert"
    },
    {
      id: 3,
      title: "Concours d'Agents IA",
      description: "Développez l'agent IA le plus créatif pour résoudre un problème réel",
      type: "Trimestriel",
      participants: 945,
      prize: "5000€",
      deadline: "45 jours",
      difficulty: "Expert"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-blue-100 text-blue-800';
      case 'Avancé': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Projets Pratiques IA
          </h1>
          <p className="text-lg sm:text-xl text-purple-100 max-w-3xl mx-auto">
            Mettez en pratique vos compétences avec des projets concrets et participez à des défis stimulants
          </p>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Projets Guidés
            </h2>
            <p className="text-base lg:text-lg text-gray-600">
              Apprenez en construisant des applications IA réelles
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="space-y-4 lg:space-y-6">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`p-4 lg:p-6 rounded-xl cursor-pointer transition-all ${
                    activeProject === project.id
                      ? 'bg-indigo-50 border-2 border-indigo-200'
                      : 'bg-white border border-gray-200 hover:border-indigo-200'
                  }`}
                  onClick={() => setActiveProject(project.id)}
                >
                  <div className="flex items-start justify-between mb-3 lg:mb-4">
                    <div className="flex-1 pr-3">
                      <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-sm lg:text-base mb-3">
                        {project.description}
                      </p>
                    </div>
                    <span className={`px-2 lg:px-3 py-1 rounded-full text-xs font-medium ml-2 ${getDifficultyColor(project.difficulty)} whitespace-nowrap`}>
                      {project.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs lg:text-sm text-gray-500">
                    <div className="flex items-center space-x-3 lg:space-x-4">
                      <div className="flex items-center">
                        <i className="ri-time-line mr-1"></i>
                        <span className="hidden sm:inline">{project.duration}</span>
                        <span className="sm:hidden">{project.duration.split(' ')[0]}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-user-line mr-1"></i>
                        <span>{project.students}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-star-fill text-yellow-400 mr-1"></i>
                        <span>{project.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden sticky top-4">
              {projects.map((project) => (
                activeProject === project.id && (
                  <div key={project.id}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 lg:h-64 object-cover object-top"
                    />
                    <div className="p-6 lg:p-8">
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                        {project.description}
                      </p>

                      <div className="mb-4 lg:mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Technologies utilisées :</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 lg:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs lg:text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4 lg:mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Objectifs d'apprentissage :</h4>
                        <ul className="space-y-2">
                          {project.objectives.map((objective, index) => (
                            <li key={index} className="flex items-start text-gray-600 text-sm lg:text-base">
                              <i className="ri-check-line text-green-500 mr-2 mt-0.5 flex-shrink-0"></i>
                              <span>{objective}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button className="w-full bg-indigo-600 text-white py-2.5 lg:py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                        Commencer le projet
                      </button>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Défis et Concours
            </h2>
            <p className="text-base lg:text-lg text-gray-600">
              Testez vos compétences et gagnez des prix
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 lg:p-6 border border-indigo-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 lg:px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs lg:text-sm font-medium">
                    {challenge.type}
                  </span>
                  <span className={`px-2 lg:px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty}
                  </span>
                </div>

                <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3">
                  {challenge.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm lg:text-base">
                  {challenge.description}
                </p>

                <div className="space-y-2 lg:space-y-3 mb-4 lg:mb-6">
                  <div className="flex items-center justify-between text-xs lg:text-sm">
                    <span className="text-gray-600">Participants :</span>
                    <span className="font-medium">{challenge.participants.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs lg:text-sm">
                    <span className="text-gray-600">Prix :</span>
                    <span className="font-bold text-green-600">{challenge.prize}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs lg:text-sm">
                    <span className="text-gray-600">Temps restant :</span>
                    <span className="font-medium text-orange-600">{challenge.deadline}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 lg:py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                  Participer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Projects */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Projets de la Communauté
            </h2>
            <p className="text-base lg:text-lg text-gray-600">
              Découvrez les créations inspirantes de nos étudiants
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <img
                  src={`https://readdy.ai/api/search-image?query=Creative%20AI%20project%20showcase%20with%20innovative%20interface%20design%2C%20modern%20tech%20application%20with%20unique%20features%20and%20professional%20presentation&width=400&height=250&seq=community-${item}&orientation=landscape`}
                  alt={`Projet communauté ${item}`}
                  className="w-full h-40 lg:h-48 object-cover object-top"
                />
                <div className="p-4 lg:p-6">
                  <div className="flex items-center mb-3">
                    <img
                      src={`https://readdy.ai/api/search-image?query=Professional%20developer%20portrait%20with%20modern%20tech%20background%2C%20confident%20expression%20and%20creative%20workspace%20environment&width=40&height=40&seq=dev-${item}&orientation=squarish`}
                      alt="Développeur"
                      className="w-6 h-6 lg:w-8 lg:h-8 rounded-full object-cover mr-2 lg:mr-3"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm lg:text-base">Projet IA #{item}</h4>
                      <p className="text-xs lg:text-sm text-gray-600">Par Étudiant {item}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Une application innovante qui utilise l'IA pour résoudre des problèmes du quotidien.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 lg:space-x-4 text-xs lg:text-sm text-gray-500">
                      <div className="flex items-center">
                        <i className="ri-heart-line mr-1"></i>
                        <span>{Math.floor(Math.random() * 100) + 20}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        <span>{Math.floor(Math.random() * 500) + 100}</span>
                      </div>
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-700 font-medium text-xs lg:text-sm cursor-pointer">
                      Voir le projet
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
