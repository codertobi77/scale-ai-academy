import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function UserCertificates() {
  const [downloadFormat, setDownloadFormat] = useState('pdf');
  
  // Get user certificates (mock implementation)
  // In a real implementation, we would get the current user ID
  const certificates = useQuery(
    api.certificates.getUserCertificates, 
    { userId: "mock-user-id" as any }
  ) || [];
  
  // Handle certificate download
  const handleDownload = (certificateId: string, format: string) => {
    // In a real implementation, we would generate and download the certificate
    alert(`Téléchargement du certificat en format ${format.toUpperCase()}`);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="flex-grow py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes certificats</h1>
            <p className="text-gray-600">
              Gérez et téléchargez vos certificats de formation
            </p>
          </div>
          
          {certificates.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <i className="ri-award-line text-5xl text-gray-300 mb-6"></i>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Aucun certificat</h2>
              <p className="text-gray-600 mb-6">
                Vous n'avez pas encore obtenu de certificats. Terminez des cours pour en recevoir !
              </p>
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700">
                Explorer les cours
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {certificates.map((certificate: any) => (
                <div key={certificate._id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white bg-opacity-20 rounded-lg p-2">
                        <i className="ri-award-line text-2xl"></i>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white bg-opacity-20">
                        <i className="ri-robot-line mr-1"></i>
                        Généré par IA
                      </span>
                    </div>
                    <h2 className="text-xl font-bold mb-2">
                      {certificate.certificateData?.courseName || 'Certificat de formation'}
                    </h2>
                    <p className="text-indigo-100">
                      Délivré à {certificate.certificateData?.userName || 'Utilisateur'}
                    </p>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date d'achèvement</span>
                        <span className="font-medium text-gray-900">
                          {certificate.certificateData?.completionDate 
                            ? new Date(certificate.certificateData.completionDate).toLocaleDateString('fr-FR')
                            : 'N/A'}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date de délivrance</span>
                        <span className="font-medium text-gray-900">
                          {certificate.issuedAt 
                            ? new Date(certificate.issuedAt).toLocaleDateString('fr-FR')
                            : 'N/A'}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Instructeur</span>
                        <span className="font-medium text-gray-900">
                          {certificate.certificateData?.instructorName || 'Instructeur'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => handleDownload(certificate._id, downloadFormat)}
                        className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 flex items-center justify-center"
                      >
                        <i className="ri-download-line mr-2"></i>
                        Télécharger
                      </button>
                      
                      <div className="relative">
                        <select
                          value={downloadFormat}
                          onChange={(e) => setDownloadFormat(e.target.value)}
                          className="appearance-none bg-white border border-gray-300 rounded-lg py-2 pl-3 pr-8 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                          <option value="pdf">PDF</option>
                          <option value="png">PNG</option>
                          <option value="jpg">JPG</option>
                        </select>
                        <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button className="w-full text-center text-indigo-600 hover:text-indigo-800 font-medium flex items-center justify-center">
                        <i className="ri-shield-check-line mr-2"></i>
                        Vérifier l'authenticité
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Certificate Features */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Fonctionnalités des certificats</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-shield-check-line text-indigo-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Authentification IA</h3>
                <p className="text-gray-600 text-sm">
                  Chaque certificat est généré et vérifié par notre système d'IA pour garantir l'authenticité
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-links-line text-green-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Vérification en ligne</h3>
                <p className="text-gray-600 text-sm">
                  Vérifiez l'authenticité de n'importe quel certificat via notre système en ligne
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-download-line text-purple-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Formats multiples</h3>
                <p className="text-gray-600 text-sm">
                  Téléchargez vos certificats dans plusieurs formats (PDF, PNG, JPG)
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-share-line text-yellow-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Partage facile</h3>
                <p className="text-gray-600 text-sm">
                  Partagez vos réalisations facilement sur les réseaux sociaux et plateformes professionnelles
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}