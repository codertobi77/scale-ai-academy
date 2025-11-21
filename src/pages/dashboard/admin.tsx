import { useState } from 'react';
import { useAuthUser } from '../../hooks/useAuthUser';
import { useCourses } from '../../hooks/useCourses';
import { useProjects } from '../../hooks/useProjects';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';
import UserProfile from '../../components/auth/UserProfile';

export default function AdminDashboard() {
  const { currentUser, user } = useAuthUser();
  const { courses } = useCourses();
  const { projects } = useProjects();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {currentUser?.name || user?.firstName || 'Admin'}!
            </h1>
            <p className="mt-2 text-gray-600">
              Manage the Scale AI Academy platform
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
                      onClick={() => setActiveTab('users')}
                      className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                        activeTab === 'users'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Users
                    </button>
                    <button
                      onClick={() => setActiveTab('content')}
                      className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                        activeTab === 'content'
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Content
                    </button>
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-indigo-800">
                            {courses?.length || 0}
                          </div>
                          <div className="text-indigo-600">Total Courses</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-purple-800">
                            {projects?.length || 0}
                          </div>
                          <div className="text-purple-600">Total Projects</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-green-800">
                            0
                          </div>
                          <div className="text-green-600">Active Users</div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-5 rounded-lg">
                          <div className="text-2xl font-bold text-orange-800">
                            0
                          </div>
                          <div className="text-orange-600">Revenue</div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <i className="ri-user-line text-indigo-600"></i>
                              </div>
                              <div className="ml-4">
                                <h4 className="font-medium text-gray-900">New user registered</h4>
                                <p className="text-sm text-gray-500">John Doe joined the platform</p>
                              </div>
                              <div className="ml-auto text-sm text-gray-500">
                                2 hours ago
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <i className="ri-book-line text-purple-600"></i>
                              </div>
                              <div className="ml-4">
                                <h4 className="font-medium text-gray-900">New course created</h4>
                                <p className="text-sm text-gray-500">"Advanced Prompt Engineering" by Jane Smith</p>
                              </div>
                              <div className="ml-auto text-sm text-gray-500">
                                5 hours ago
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'users' && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm font-medium">
                          Add User
                        </button>
                      </div>
                      
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                User
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Role
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            <tr>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10">
                                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                      <i className="ri-user-line text-indigo-600"></i>
                                    </div>
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">John Doe</div>
                                    <div className="text-sm text-gray-500">john@example.com</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">Student</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                  Active
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                                <button className="text-red-600 hover:text-red-900">Delete</button>
                              </td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10">
                                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                      <i className="ri-user-line text-purple-600"></i>
                                    </div>
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">Jane Smith</div>
                                    <div className="text-sm text-gray-500">jane@example.com</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">Instructor</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                  Active
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                                <button className="text-red-600 hover:text-red-900">Delete</button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activeTab === 'content' && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Content Management</h3>
                        <div className="space-x-2">
                          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm font-medium">
                            Add Course
                          </button>
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm font-medium">
                            Add Project
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-md font-semibold text-gray-900 mb-3">Courses</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {courses?.slice(0, 4).map((course) => (
                              <div key={course._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex">
                                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <i className="ri-book-line text-indigo-600"></i>
                                  </div>
                                  <div className="ml-4">
                                    <h4 className="font-medium text-gray-900">{course.title}</h4>
                                    <p className="text-sm text-gray-500">{course.category}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-md font-semibold text-gray-900 mb-3">Projects</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {projects?.slice(0, 4).map((project) => (
                              <div key={project._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex">
                                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <i className="ri-code-line text-purple-600"></i>
                                  </div>
                                  <div className="ml-4">
                                    <h4 className="font-medium text-gray-900">{project.title}</h4>
                                    <p className="text-sm text-gray-500">Course: {project.courseId}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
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