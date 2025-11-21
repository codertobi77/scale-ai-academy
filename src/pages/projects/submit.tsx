import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function ProjectSubmission() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [contentUrl, setContentUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Get project data
  const project = useQuery(api.projects.getProjectById, projectId ? { projectId: projectId as any } : 'skip');
  
  // Submit project mutation
  const submitProject = useMutation(api.projects.submitProject);
  
  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // In a real implementation, we would upload the file to a storage service
      // For now, we'll just show a placeholder URL
      setContentUrl(`https://storage.example.com/${file.name}`);
    }
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!projectId) {
      setError('ID du projet manquant');
      return;
    }
    
    if (!contentUrl && !selectedFile) {
      setError('Veuillez fournir une URL ou télécharger un fichier');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);
    
    try {
      // In a real implementation, we would pass the actual user ID
      await submitProject({
        projectId: projectId as any,
        userId: "mock-user-id" as any,
        contentUrl,
        fileUpload: selectedFile ? {
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileSize: selectedFile.size,
          uploadUrl: contentUrl
        } : undefined
      });
      
      setSuccess('Projet soumis avec succès !');
      
      // Redirect to project dashboard after a short delay
      setTimeout(() => {
        navigate('/projects');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Échec de la soumission du projet');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-loader-line text-4xl text-indigo-600 animate-spin"></i>
          <p className="mt-4 text-gray-600">Chargement du projet...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="flex-grow py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Soumettre un projet</h1>
              <button
                onClick={() => navigate('/projects')}
                className="text-gray-500 hover:text-gray-700"
              >
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-indigo-50 rounded-lg">
              <h2 className="font-semibold text-indigo-800">{project.title}</h2>
              <p className="text-indigo-700 text-sm mt-1">{project.description}</p>
            </div>
            
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
            
            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 text-sm">{success}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                {/* Submission Method */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Méthode de soumission</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* URL Submission */}
                    <div 
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        !selectedFile ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => {
                        if (fileInputRef.current) {
                          fileInputRef.current.value = '';
                        }
                        setSelectedFile(null);
                      }}
                    >
                      <div className="flex items-center">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                          !selectedFile ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                        }`}>
                          {!selectedFile && <i className="ri-check-line text-white text-xs"></i>}
                        </div>
                        <h4 className="font-medium text-gray-900">Soumettre une URL</h4>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        Partagez un lien vers votre projet hébergé (GitHub, Google Drive, etc.)
                      </p>
                    </div>
                    
                    {/* File Upload */}
                    <div 
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedFile ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <div className="flex items-center">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                          selectedFile ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                        }`}>
                          {selectedFile && <i className="ri-check-line text-white text-xs"></i>}
                        </div>
                        <h4 className="font-medium text-gray-900">Télécharger un fichier</h4>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        Téléchargez un fichier compressé de votre projet (.zip, .rar)
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* URL Input */}
                {!selectedFile && (
                  <div>
                    <label htmlFor="contentUrl" className="block text-sm font-medium text-gray-700 mb-1">
                      URL du projet
                    </label>
                    <input
                      type="url"
                      id="contentUrl"
                      value={contentUrl}
                      onChange={(e) => setContentUrl(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="https://github.com/votre-projet"
                      required
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Assurez-vous que le lien est accessible par votre instructeur
                    </p>
                  </div>
                )}
                
                {/* File Upload */}
                {selectedFile && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fichier du projet
                    </label>
                    <div className="flex items-center justify-between p-4 border border-gray-300 rounded-lg">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          <i className="ri-file-line text-indigo-600"></i>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{selectedFile.name}</p>
                          <p className="text-sm text-gray-500">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFile(null);
                          setContentUrl('');
                          if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                          }
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      Taille maximale : 100 MB
                    </p>
                  </div>
                )}
                
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".zip,.rar,.7z,.pdf,.doc,.docx"
                  className="hidden"
                />
                
                {/* AI Analysis Preview */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                      <i className="ri-robot-line text-yellow-600"></i>
                    </div>
                    <div>
                      <h3 className="font-medium text-yellow-800">Analyse IA de votre projet</h3>
                      <p className="text-yellow-700 text-sm mt-1">
                        Après la soumission, notre système d'IA analysera votre projet pour :
                      </p>
                      <ul className="mt-2 space-y-1 text-yellow-700 text-sm">
                        <li className="flex items-center">
                          <i className="ri-check-line mr-2"></i>
                          Détecter le plagiat
                        </li>
                        <li className="flex items-center">
                          <i className="ri-check-line mr-2"></i>
                          Évaluer la qualité du contenu
                        </li>
                        <li className="flex items-center">
                          <i className="ri-check-line mr-2"></i>
                          Vérifier l'originalité
                        </li>
                        <li className="flex items-center">
                          <i className="ri-check-line mr-2"></i>
                          Fournir un feedback automatique
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                {/* Submit Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting || (!contentUrl && !selectedFile)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-line animate-spin mr-2"></i>
                        Soumission...
                      </>
                    ) : (
                      <>
                        <i className="ri-upload-cloud-line mr-2"></i>
                        Soumettre le projet
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}