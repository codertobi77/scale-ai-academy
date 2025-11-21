
export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-900 text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-xl lg:text-2xl font-bold mb-4 flex items-center" style={{fontFamily: '"Pacifico", serif'}}>
              <i className="ri-robot-line mr-2 text-indigo-400"></i>
              Scale AI Academy
            </h3>
            <p className="text-gray-300 mb-4 text-sm lg:text-base">
              La plateforme de référence pour apprendre l'IA générative et créer des agents intelligents.
            </p>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-gray-300 hover:text-white cursor-pointer bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <i className="ri-twitter-fill text-lg"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-white cursor-pointer bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <i className="ri-linkedin-fill text-lg"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-white cursor-pointer bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <i className="ri-youtube-fill text-lg"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-white cursor-pointer bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <i className="ri-discord-fill text-lg"></i>
              </a>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <i className="ri-shield-check-line mr-2"></i>
              <span>Plateforme sécurisée et certifiée</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base flex items-center">
              <i className="ri-star-line mr-2 text-indigo-400"></i>
              Fonctionnalités
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-terminal-box-line mr-2 text-sm"></i>
                Simulateur Prompt
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-trophy-line mr-2 text-sm"></i>
                Système de Badges
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-store-line mr-2 text-sm"></i>
                Templates IA
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-bar-chart-line mr-2 text-sm"></i>
                Évaluation Auto
              </a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base flex items-center">
              <i className="ri-book-line mr-2 text-indigo-400"></i>
              Ressources
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-file-text-line mr-2 text-sm"></i>
                Documentation
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-video-line mr-2 text-sm"></i>
                Tutoriels
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-article-line mr-2 text-sm"></i>
                Blog
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-group-line mr-2 text-sm"></i>
                Communauté
              </a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base flex items-center">
              <i className="ri-customer-service-line mr-2 text-indigo-400"></i>
              Support
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-question-line mr-2 text-sm"></i>
                Centre d'aide
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-mail-line mr-2 text-sm"></i>
                Contact
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-chat-quote-line mr-2 text-sm"></i>
                FAQ
              </a></li>
              <li><a href="#" className="hover:text-white cursor-pointer flex items-center">
                <i className="ri-dashboard-line mr-2 text-sm"></i>
                Statut
              </a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 lg:mt-12 pt-6 lg:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm lg:text-base text-center md:text-left">
            © 2024 Scale AI Academy. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            <a href="#" className="text-gray-400 hover:text-white cursor-pointer text-sm lg:text-base">Confidentialité</a>
            <a href="#" className="text-gray-400 hover:text-white cursor-pointer text-sm lg:text-base">Conditions</a>
            <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-white cursor-pointer text-sm lg:text-base">Powered by Readdy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
