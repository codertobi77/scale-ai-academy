
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl lg:text-2xl font-bold mb-4" style={{fontFamily: '"Pacifico", serif'}}>
              IA Academy
            </h3>
            <p className="text-gray-400 mb-4 text-sm lg:text-base">
              La plateforme de référence pour apprendre l'IA générative et créer des agents intelligents.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-twitter-fill text-lg lg:text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-linkedin-fill text-lg lg:text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-youtube-fill text-lg lg:text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base">Fonctionnalités</h4>
            <ul className="space-y-2 text-gray-400 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer">Simulateur Prompt</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Système de Badges</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Templates IA</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Évaluation Auto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base">Ressources</h4>
            <ul className="space-y-2 text-gray-400 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer">Documentation</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Tutoriels</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Blog</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Communauté</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm lg:text-base">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm lg:text-base">
              <li><a href="#" className="hover:text-white cursor-pointer">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Contact</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">FAQ</a></li>
              <li><a href="#" className="hover:text-white cursor-pointer">Statut</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 lg:mt-12 pt-6 lg:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm lg:text-base text-center md:text-left">
            © 2024 IA Academy. Tous droits réservés.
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
