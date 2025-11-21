import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthUser } from '../../hooks/useAuthUser';
import StudentDashboard from './student';
import InstructorDashboard from './instructor';
import AdminDashboard from './admin';

export default function RoleBasedDashboard() {
  const { currentUser } = useAuthUser();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if onboarding is complete
    const onboardingComplete = localStorage.getItem('onboardingComplete') === 'true';
    if (!onboardingComplete) {
      navigate('/onboarding');
    }
  }, [navigate]);

  // Determine the user's role
  const userRole = currentUser?.role || 'student';
  
  // Render the appropriate dashboard based on role
  switch (userRole) {
    case 'instructor':
      return <InstructorDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'student':
    default:
      return <StudentDashboard />;
  }
}