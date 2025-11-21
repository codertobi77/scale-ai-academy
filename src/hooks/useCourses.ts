import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function useCourses() {
  const courses = useQuery(api.courses.getAllCourses);
  const createCourse = useMutation(api.courses.createCourse);
  const enrollInCourse = useMutation(api.courses.enrollInCourse);
  
  return {
    courses,
    createCourse,
    enrollInCourse,
    // Use these functions directly in components with arguments
    getCoursesByCategory: api.courses.getCoursesByCategory,
    getCourseById: api.courses.getCourseById,
    getEnrolledCourses: api.courses.getEnrolledCourses,
  };
}