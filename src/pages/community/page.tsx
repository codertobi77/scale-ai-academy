
import { useState } from 'react';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function Community() {
  const [activeTab, setActiveTab] = useState('discussions');

  const discussions = [
    {
      id: 1,
      title: "Comment optimiser les prompts pour GPT-4 ?",
      author: "Marie Dubois",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20young%20female%20data%20scientist%20with%20confident%20smile%2C%20modern%20office%20background%2C%20headshot%20style&width=40&height=40&seq=user-1&orientation=squarish",
      category: "Prompt Engineering",
      replies: 23,
      likes: 45,
      timeAgo: "2h",
      preview: "J'ai remarqué que mes prompts ne donnent pas toujours les résultats attendus avec GPT-4. Quelles sont vos meilleures techniques ?"
    },
    {
      id: 2,
      title: "Partage de mon agent IA pour la gestion d'emails",
      author: "Thomas Martin",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20middle-aged%20male%20entrepreneur%20with%20glasses%2C%20business%20attire%2C%20modern%20tech%20office%20background&width=40&height=40&seq=user-2&orientation=squarish",
      category: "Agents IA",
      replies: 18,
      likes: 67,
      timeAgo: "4h",
      preview: "Salut tout le monde ! Je viens de terminer mon agent IA qui trie et répond automatiquement aux emails. Voici le code..."
    },
    {
      id: 3,
      title: "Débat : L'avenir de l'automatisation IA",
      author: "Sophie Laurent",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20female%20AI%20researcher%20with%20modern%20lab%20background%2C%20confident%20expression%2C%20tech%20environment&width=40&height=40&seq=user-3&orientation=squarish",
      category: "Automatisation",
      replies: 34,
      likes: 89,
      timeAgo: "6h",
      preview: "Que pensez-vous de l'impact de l'automatisation IA sur le marché du travail ? Partageons nos points de vue..."
    },
    {
      id: 4,
      title: "Tutoriel : Créer un chatbot avec Dialogflow",
      author: "Lucas Petit",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20young%20male%20developer%20with%20casual%20tech%20attire%2C%20startup%20environment%20background&width=40&height=40&seq=user-4&orientation=squarish",
      category: "Tutoriels",
      replies: 12,
      likes: 56,
      timeAgo: "8h",
      preview: "Guide complet pour créer votre premier chatbot intelligent avec Dialogflow et l'intégrer à votre site web."
    }
  ];

  const events = [
    {
      id: 1,
      title: "Webinaire : Les nouveautés de ChatGPT",
      date: "15 Déc 2024",
      time: "14:00 - 15:30",
      speaker: "Dr. Sophie Laurent",
      attendees: 234,
      type: "Webinaire",
      image: "https://readdy.ai/api/search-image?query=Modern%20webinar%20setup%20with%20AI%20presentation%20slides%2C%20professional%20speaker%20and%20virtual%20audience%20interface%2C%20tech%20conference%20style&width=300&height=200&seq=event-1&orientation=landscape"
    },
    {
      id: 2,
      title: "Atelier pratique : Prompt Engineering avancé",
      date: "18 Déc 2024",
      time: "10:00 - 12:00",
      speaker: "Marc Dubois",
      attendees: 89,
      type: "Atelier",
      image: "https://readdy.ai/api/search-image?query=Interactive%20workshop%20environment%20with%20coding%20screens%2C%20AI%20development%20tools%20and%20collaborative%20learning%20setup&width=300&height=200&seq=event-2&orientation=landscape"
    },
    {
      id: 3,
      title: "Hackathon IA Générative 2024",
      date: "22-23 Déc 2024",
      time: "48h non-stop",
      speaker: "Équipe Scale AI Academy",
      attendees: 156,
      type: "Hackathon",
      image: "https://readdy.ai/api/search-image?query=Hackathon%20event%20with%20developers%20working%20on%20AI%20projects%2C%20collaborative%20coding%20environment%20with%20multiple%20screens%20and%20innovation%20atmosphere&width=300&height=200&seq=event-3&orientation=landscape"
    }
  ];

  const experts = [
    {
      id: 1,
      name: "Dr. Sophie Laurent",
      title: "Experte en IA Générative",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20female%20AI%20expert%20with%20PhD%20background%2C%20research%20laboratory%20setting%2C%20confident%20and%20knowledgeable%20expression&width=80&height=80&seq=expert-1&orientation=squarish",
      specialties: ["GPT-4", "Recherche IA", "Machine Learning"],
      followers: 2847,
      posts: 156,
      verified: true
    },
    {
      id: 2,
      name: "Marc Dubois",
      title: "Spécialiste Prompt Engineering",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20male%20prompt%20engineering%20specialist%20with%20tech%20background%2C%20modern%20office%20environment%2C%20expert%20appearance&width=80&height=80&seq=expert-2&orientation=squarish",
      specialties: ["Prompt Design", "Optimisation", "NLP"],
      followers: 1923,
      posts: 89,
      verified: true
    },
    {
      id: 3,
      name: "Emma Chen",
      title: "Architecte Solutions IA",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20female%20AI%20solutions%20architect%20with%20modern%20tech%20office%20background%2C%20innovative%20and%20professional%20appearance&width=80&height=80&seq=expert-3&orientation=squarish",
      specialties: ["Automatisation", "APIs", "Intégrations"],
      followers: 1456,
      posts: 67,
      verified: true
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Prompt Engineering': return 'bg-blue-100 text-blue-800';
      case 'Agents IA': return 'bg-purple-100 text-purple-800';
      case 'Automatisation': return 'bg-green-100 text-green-800';
      case 'Tutoriels': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-teal-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Communauté Scale AI Academy
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-3xl mx-auto">
            Connectez-vous avec des passionnés d'IA, partagez vos projets et apprenez ensemble
          </p>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-6 lg:py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center">
            <div>
              <div className="text-2xl lg:text-3xl font-bold text-indigo-600 mb-2">15,247</div>
              <div className="text-gray-600 text-sm lg:text-base">Membres Actifs</div>
            </div>
            <div>
              <div className="text-2xl lg:text-3xl font-bold text-green-600 mb-2">3,456</div>
              <div className="text-gray-600 text-sm lg:text-base">Discussions</div>
            </div>
            <div>
              <div className="text-2xl lg:text-3xl font-bold text-purple-600 mb-2">892</div>
              <div className="text-gray-600 text-sm lg:text-base">Projets Partagés</div>
            </div>
            <div>
              <div className="text-2xl lg:text-3xl font-bold text-orange-600 mb-2">156</div>
              <div className="text-gray-600 text-sm lg:text-base">Événements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {/* Tab Navigation */}
              <div className="bg-white rounded-lg shadow-sm mb-6">
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-4 lg:space-x-8 px-4 lg:px-6 overflow-x-auto">
                    <button
                      onClick={() => setActiveTab('discussions')}
                      className={`py-3 lg:py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                        activeTab === 'discussions'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <i className="ri-chat-3-line mr-1 lg:mr-2"></i>
                      <span className="hidden sm:inline">Discussions</span>
                      <span className="sm:hidden">Chat</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('events')}
                      className={`py-3 lg:py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                        activeTab === 'events'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <i className="ri-calendar-line mr-1 lg:mr-2"></i>
                      <span className="hidden sm:inline">Événements</span>
                      <span className="sm:hidden">Events</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('projects')}
                      className={`py-3 lg:py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                        activeTab === 'projects'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <i className="ri-code-box-line mr-1 lg:mr-2"></i>
                      <span>Projets</span>
                    </button>
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="p-4 lg:p-6">
                  {activeTab === 'discussions' && (
                    <div className="space-y-4 lg:space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">Discussions Récentes</h2>
                        <button className="bg-indigo-600 text-white px-3 lg:px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                          Nouvelle Discussion
                        </button>
                      </div>

                      {discussions.map((discussion) => (
                        <div key={discussion.id} className="border border-gray-200 rounded-lg p-4 lg:p-6 hover:border-indigo-200 transition-colors">
                          <div className="flex items-start space-x-3 lg:space-x-4">
                            <img
                              src={discussion.avatar}
                              alt={discussion.author}
                              className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-3 mb-2">
                                <h3 className="text-base lg:text-lg font-semibold text-gray-900 hover:text-indigo-600 cursor-pointer">
                                  {discussion.title}
                                </h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium self-start ${getCategoryColor(discussion.category)}`}>
                                  {discussion.category}
                                </span>
                              </div>
                              <p className="text-gray-600 mb-3 text-sm lg:text-base">
                                {discussion.preview}
                              </p>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center space-x-3 lg:space-x-4 text-xs lg:text-sm text-gray-500">
                                  <span>Par <strong>{discussion.author}</strong></span>
                                  <span>{discussion.timeAgo}</span>
                                </div>
                                <div className="flex items-center space-x-3 lg:space-x-4 text-xs lg:text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <i className="ri-chat-3-line mr-1"></i>
                                    <span>{discussion.replies}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <i className="ri-heart-line mr-1"></i>
                                    <span>{discussion.likes}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'events' && (
                    <div className="space-y-4 lg:space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">Événements à Venir</h2>
                        <button className="bg-indigo-600 text-white px-3 lg:px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                          Proposer un Événement
                        </button>
                      </div>

                      {events.map((event) => (
                        <div key={event.id} className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-200 transition-colors">
                          <div className="flex flex-col md:flex-row">
                            <div className="md:w-1/3">
                              <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-40 md:h-full object-cover object-top"
                              />
                            </div>
                            <div className="md:w-2/3 p-4 lg:p-6">
                              <div className="flex flex-wrap items-center gap-2 lg:gap-3 mb-3">
                                <span className="px-2 lg:px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs lg:text-sm font-medium">
                                  {event.type}
                                </span>
                                <span className="text-xs lg:text-sm text-gray-500">{event.attendees} participants</span>
                              </div>
                              <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-2">
                                {event.title}
                              </h3>
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-4 text-gray-600 mb-4 text-sm lg:text-base">
                                <div className="flex items-center">
                                  <i className="ri-calendar-line mr-1 lg:mr-2"></i>
                                  <span>{event.date}</span>
                                </div>
                                <div className="flex items-center">
                                  <i className="ri-time-line mr-1 lg:mr-2"></i>
                                  <span>{event.time}</span>
                                </div>
                                <div className="flex items-center">
                                  <i className="ri-user-line mr-1 lg:mr-2"></i>
                                  <span>{event.speaker}</span>
                                </div>
                              </div>
                              <button className="bg-green-600 text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                                S'inscrire
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div className="space-y-4 lg:space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-lg lg:text-xl font-semibold text-gray-900">Projets de la Communauté</h2>
                        <button className="bg-indigo-600 text-white px-3 lg:px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                          Partager un Projet
                        </button>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-200 transition-colors">
                            <img
                              src={`https://readdy.ai/api/search-image?query=Innovative%20AI%20project%20interface%20with%20modern%20design%2C%20creative%20features%20and%20professional%20development%20environment&width=400&height=200&seq=community-project-${item}&orientation=landscape`}
                              alt={`Projet ${item}`}
                              className="w-full h-32 lg:h-40 object-cover object-top"
                            />
                            <div className="p-3 lg:p-4">
                              <h3 className="font-semibold text-gray-900 mb-2 text-sm lg:text-base">
                                Projet IA Innovant #{item}
                              </h3>
                              <p className="text-gray-600 text-xs lg:text-sm mb-3">
                                Une application révolutionnaire qui utilise l'IA pour améliorer la productivité.
                              </p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2 lg:space-x-3 text-xs lg:text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <i className="ri-heart-line mr-1"></i>
                                    <span>{Math.floor(Math.random() * 50) + 10}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <i className="ri-eye-line mr-1"></i>
                                    <span>{Math.floor(Math.random() * 200) + 50}</span>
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
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Experts Section */}
              <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
                <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">
                  Experts de la Communauté
                </h3>
                <div className="space-y-3 lg:space-y-4">
                  {experts.map((expert) => (
                    <div key={expert.id} className="flex items-center space-x-2 lg:space-x-3">
                      <img
                        src={expert.avatar}
                        alt={expert.name}
                        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center">
                          <h4 className="font-medium text-gray-900 text-sm lg:text-base truncate">{expert.name}</h4>
                          {expert.verified && (
                            <i className="ri-verified-badge-fill text-blue-500 ml-1 flex-shrink-0"></i>
                          )}
                        </div>
                        <p className="text-xs lg:text-sm text-gray-600 truncate">{expert.title}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {expert.specialties.slice(0, 2).map((specialty, index) => (
                            <span key={index} className="px-1.5 lg:px-2 py-0.5 lg:py-1 bg-gray-100 text-gray-600 rounded text-xs">
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
                <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">
                  Actions Rapides
                </h3>
                <div className="space-y-2 lg:space-y-3">
                  <button className="w-full bg-indigo-600 text-white py-2 px-3 lg:px-4 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                    <i className="ri-add-line mr-1 lg:mr-2"></i>
                    Nouvelle Discussion
                  </button>
                  <button className="w-full bg-green-600 text-white py-2 px-3 lg:px-4 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                    <i className="ri-upload-line mr-1 lg:mr-2"></i>
                    Partager un Projet
                  </button>
                  <button className="w-full bg-purple-600 text-white py-2 px-3 lg:px-4 rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base">
                    <i className="ri-calendar-event-line mr-1 lg:mr-2"></i>
                    Proposer un Événement
                  </button>
                </div>
              </div>

              {/* Newsletter in sidebar */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 lg:p-6">
                <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-3">
                  Newsletter Communauté
                </h3>
                <p className="text-gray-600 text-xs lg:text-sm mb-4">
                  Recevez les meilleures discussions et projets chaque semaine
                </p>
                <form className="space-y-3" data-readdy-form id="community-newsletter">
                  <input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 px-3 lg:px-4 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
                    onClick={(e) => {
                      e.preventDefault();
                      const form = e.target.closest('form');
                      const formData = new FormData(form);
                      const data = Object.fromEntries(formData.entries());

                      fetch('https://readdy.ai/api/form/d3jd3bmdn2fs4irjnhdg', {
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
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
