import { useState } from 'react';
import { useAuthUser } from '../../hooks/useAuthUser';
import { useCourses } from '../../hooks/useCourses';
import { useProjects } from '../../hooks/useProjects';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';
import UserProfile from '../../components/auth/UserProfile';

export default function StudentDashboard() {
  const { currentUser, user } = useAuthUser();
  const { courses } = useCourses();
  const { projects } = useProjects();
  const [activeTab, setActiveTab] = useState('overview');

  // Get enrolled courses for the current user
  const enrolledCourses = courses?.filter(course => 
    // In a real implementation, we would filter by actual enrollment
    // For now, we'll just show all courses as examples
    course
  ) || [];

  // Get user's projects
  const userProjects = projects || [];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {currentUser?.name || user?.firstName || 'Student'}!
            </h1>
            <p className="mt-2 text-gray-600">
              Continue your learning journey with Scale AI Academy
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - User Profile */}
            <div className="lg:col-span-1">
              <UserProfile />
            </div>

            {/* Right Column - Dashboard Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm">
                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <nav className="flex -mb-px">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                        activeTab === 'overview'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab('courses')}
                      className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                        activeTab === 'courses'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      My Courses
                    </button>
                    <button
                      onClick={() => setActiveTab('projects')}
                      className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                        activeTab === 'projects'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      My Projects
                    </button>
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-indigo-800">
                            {enrolledCourses.length}
                          </div>
                          <div className="text-indigo-600">Enrolled Courses</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-purple-800">
                            {userProjects.length}
                          </div>
                          <div className="text-purple-600">Active Projects</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-green-800">0</div>
                          <div className="text-green-600">Certificates</div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Continue Learning</h3>
                        <div className="space-y-4">
                          {enrolledCourses.slice(0, 2).map((course) => (
                            <div key={course._id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                              <div className="flex-shrink-0 w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <i className="ri-book-line text-indigo-600 text-xl"></i>
                              </div>
                              <div className="ml-4 flex-grow">
                                <h4 className="font-medium text-gray-900">{course.title}</h4>
                                <p className="text-sm text-gray-500">{course.category}</p>
                              </div>
                              <div className="ml-4">
                                <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                                  Continue
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'courses' && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">My Enrolled Courses</h3>
                      {enrolledCourses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {enrolledCourses.map((course) => (
                            <div key={course._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                              <div className="flex">
                                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                  <i className="ri-book-line text-indigo-600"></i>
                                </div>
                                <div className="ml-4">
                                  <h4 className="font-medium text-gray-900">{course.title}</h4>
                                  <p className="text-sm text-gray-500">{course.category}</p>
                                  <div className="mt-2">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div 
                                        className="bg-indigo-600 h-2 rounded-full" 
                                        style={{ width: '0%' }}
                                      ></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">0% completed</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <i className="ri-book-line text-4xl text-gray-300 mb-4"></i>
                          <h4 className="text-lg font-medium text-gray-900 mb-2">No enrolled courses</h4>
                          <p className="text-gray-500 mb-4">Start learning by enrolling in a course</p>
                          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                            Browse Courses
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">My Projects</h3>
                      {userProjects.length > 0 ? (
                        <div className="space-y-4">
                          {userProjects.map((project) => (
                            <div key={project._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                  <i className="ri-code-line text-purple-600"></i>
                                </div>
                                <div className="ml-4 flex-grow">
                                  <h4 className="font-medium text-gray-900">{project.title}</h4>
                                  <p className="text-sm text-gray-500">Submitted on {new Date().toLocaleDateString()}</p>
                                </div>
                                <div className="ml-4">
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                    In Review
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <i className="ri-code-line text-4xl text-gray-300 mb-4"></i>
                          <h4 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h4>
                          <p className="text-gray-500 mb-4">Start by submitting a project for your course</p>
                          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                            View Courses
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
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