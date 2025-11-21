import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function useProjects() {
  const projects = useQuery(api.projects.getAllProjects);
  const createProject = useMutation(api.projects.createProject);
  const submitProject = useMutation(api.projects.submitProject);
  
  return {
    projects,
    createProject,
    submitProject,
    // Use these functions directly in components with arguments
    getProjectById: api.projects.getProjectById,
    getUserProjects: api.projects.getUserProjects,
  };
}