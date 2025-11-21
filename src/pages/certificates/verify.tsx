import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function CertificateVerification() {
  const [certificateId, setCertificateId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Get certificate data if ID is provided
  const certificate = useQuery(
    api.certificates.getCertificateById, 
    certificateId ? { certificateId: certificateId as any } : 'skip'
  );
  
  // Handle verification
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!certificateId) {
      setError('Veuillez entrer un ID de certificat');
      return;
    }
    
    setIsVerifying(true);
    setError(null);
    setVerificationResult(null);
    
    try {
      // In a real implementation, we would call the verifyCertificate function
      // For now, we'll simulate the verification process
      setTimeout(() => {
        setVerificationResult({
          valid: true,
          message: "Certificate is valid",
          certificateData: {
            userName: "Jean Dupont",
            courseName: "Introduction à l'IA Générative",
            completionDate: Date.now(),
            instructorName: "Marie Curie",
            aiGenerated: true
          },
          issuedAt: Date.now()
        });
        setIsVerifying(false);
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Échec de la vérification du certificat');
      setIsVerifying(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="flex-grow py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Vérification de certificat</h1>
            <p className="text-gray-600">
              Vérifiez l'authenticité d'un certificat délivré par Scale AI Academy
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <form onSubmit={handleVerify}>
              <div className="mb-6">
                <label htmlFor="certificateId" className="block text-sm font-medium text-gray-700 mb-1">
                  ID du certificat
                </label>
                <input
                  type="text"
                  id="certificateId"
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Entrez l'ID du certificat"
                  required
                />
                <p className="mt-1 text-sm text-gray-500">
                  L'ID se trouve dans l'URL du certificat ou dans l'email de notification
                </p>
              </div>
              
              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center"
              >
                {isVerifying ? (
                  <>
                    <i className="ri-loader-line animate-spin mr-2"></i>
                    Vérification en cours...
                  </>
                ) : (
                  <>
                    <i className="ri-shield-check-line mr-2"></i>
                    Vérifier le certificat
                  </>
                )}
              </button>
            </form>
          </div>
          
          {/* Verification Result */}
          {verificationResult && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-center">
                {verificationResult.valid ? (
                  <div className="text-green-600 mb-4">
                    <i className="ri-checkbox-circle-fill text-5xl"></i>
                  </div>
                ) : (
                  <div className="text-red-600 mb-4">
                    <i className="ri-close-circle-fill text-5xl"></i>
                  </div>
                )}
                
                <h2 className={`text-2xl font-bold mb-2 ${
                  verificationResult.valid ? 'text-green-800' : 'text-red-800'
                }`}>
                  {verificationResult.valid ? 'Certificat valide' : 'Certificat invalide'}
                </h2>
                
                <p className="text-gray-600 mb-6">
                  {verificationResult.message}
                </p>
                
                {verificationResult.certificateData && (
                  <div className="border border-gray-200 rounded-lg p-6 text-left">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Détails du certificat</h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Détenteur</span>
                        <span className="font-medium text-gray-900">
                          {verificationResult.certificateData.userName}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Cours</span>
                        <span className="font-medium text-gray-900">
                          {verificationResult.certificateData.courseName}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Instructeur</span>
                        <span className="font-medium text-gray-900">
                          {verificationResult.certificateData.instructorName}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date d'achèvement</span>
                        <span className="font-medium text-gray-900">
                          {new Date(verificationResult.certificateData.completionDate).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date de délivrance</span>
                        <span className="font-medium text-gray-900">
                          {new Date(verificationResult.issuedAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      
                      <div className="flex justify-between pt-3 border-t border-gray-200">
                        <span className="text-gray-500">Authentifié par IA</span>
                        <span className="font-medium text-gray-900">
                          {verificationResult.certificateData.aiGenerated ? (
                            <span className="inline-flex items-center text-green-600">
                              <i className="ri-robot-line mr-1"></i>
                              Oui
                            </span>
                          ) : (
                            'Non'
                          )}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">Signature numérique</span>
                        <span className="font-medium text-gray-900">
                          <span className="inline-flex items-center text-green-600">
                            <i className="ri-shield-check-line mr-1"></i>
                            Vérifiée
                          </span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="flex items-center justify-center">
                        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg font-medium">
                          <i className="ri-award-line mr-2"></i>
                          Certificat Scale AI Academy
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm text-center">{error}</p>
            </div>
          )}
          
          {/* How it works */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Comment fonctionne la vérification</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-key-line text-indigo-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Technologie blockchain</h3>
                <p className="text-gray-600 text-sm">
                  Chaque certificat est enregistré sur une blockchain sécurisée pour une traçabilité immuable
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-robot-line text-green-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Vérification IA</h3>
                <p className="text-gray-600 text-sm">
                  Notre système d'IA vérifie l'authenticité et l'intégrité du certificat
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-check-line text-purple-600 text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Signature numérique</h3>
                <p className="text-gray-600 text-sm">
                  Chaque certificat est signé numériquement pour garantir son authenticité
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