import { useState, useEffect } from 'react';
import { useAuthUser } from '../../hooks/useAuthUser';

export default function InstructorDashboard() {
  const { currentUser } = useAuthUser();
  const [courses, setCourses] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    completedProjects: 0,
    averageRating: 0
  });

  // Mock data - in a real app this would come from an API
  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setCourses([
        {
          id: '1',
          title: 'Prompt Engineering Fundamentals',
          description: 'Master the art of crafting effective prompts for generative AI models',
          progress: 85,
          thumbnail: 'https://readdy.ai/api/search-image?query=prompt%20engineering%20concept%20illustration&width=400&height=225&seq=course-1&orientation=landscape',
          difficulty: 'Intermediate',
          duration: '8 weeks',
          modules: 12
        },
        {
          id: '2',
          title: 'Building AI Agents',
          description: 'Learn to create autonomous AI agents that can perform complex tasks',
          progress: 60,
          thumbnail: 'https://readdy.ai/api/search-image?query=robotic%20agent%20artificial%20intelligence%20concept&width=400&height=225&seq=course-2&orientation=landscape',
          difficulty: 'Advanced',
          duration: '10 weeks',
          modules: 15
        }
      ]);
      
      setStats({
        totalStudents: 124,
        activeCourses: 2,
        completedProjects: 89,
        averageRating: 4.8
      });
    }, 500);
  }, []);

  // Simple stat card component
  const StatCard = ({ title, value, icon, color, suffix = '' }: { title: string; value: number; icon: string; color: string; suffix?: string }) => {
    const colorClasses = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      yellow: 'bg-yellow-100 text-yellow-600',
    }[color] || 'bg-gray-100 text-gray-600';
    
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}{suffix}</p>
          </div>
          <div className={`p-3 rounded-full ${colorClasses}`}>
            <i className={`${icon} text-xl`}></i>
          </div>
        </div>
      </div>
    );
  };

  // Simple course card component
  const CourseCard = ({ course }: { course: any }) => {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900">{course.title}</h3>
          </div>
          <p className="text-gray-600 text-sm mb-4">{course.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {course.difficulty}
            </span>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
              {course.duration}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{course.modules} modules</span>
            <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">
              View Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {currentUser?.name || 'Instructor'}!
          </h1>
          <p className="text-gray-600">
            Manage your courses and track student progress
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Students" 
            value={stats.totalStudents} 
            icon="ri-group-line" 
            color="blue" 
          />
          <StatCard 
            title="Active Courses" 
            value={stats.activeCourses} 
            icon="ri-book-line" 
            color="green" 
          />
          <StatCard 
            title="Projects Completed" 
            value={stats.completedProjects} 
            icon="ri-checkbox-circle-line" 
            color="purple" 
          />
          <StatCard 
            title="Average Rating" 
            value={stats.averageRating} 
            icon="ri-star-line" 
            color="yellow" 
            suffix="/5"
          />
        </div>

        {/* Courses Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Create New Course
            </button>
          </div>
          
          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <i className="ri-book-line text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses yet</h3>
              <p className="text-gray-600 mb-4">Create your first course to get started</p>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Create Course
              </button>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-blue-100 p-2 rounded-full mr-4">
                <i className="ri-user-add-line text-blue-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-900">New student enrolled</p>
                <p className="text-gray-600">Alex Johnson joined Prompt Engineering Fundamentals</p>
                <p className="text-sm text-gray-500">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-100 p-2 rounded-full mr-4">
                <i className="ri-checkbox-circle-line text-green-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-900">Assignment submitted</p>
                <p className="text-gray-600">Sarah Miller submitted her prompt engineering project</p>
                <p className="text-sm text-gray-500">5 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-purple-100 p-2 rounded-full mr-4">
                <i className="ri-message-line text-purple-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-900">New discussion post</p>
                <p className="text-gray-600">Michael Chen posted in Building AI Agents forum</p>
                <p className="text-sm text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}