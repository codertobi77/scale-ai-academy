import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function useEmail() {
  const sendWelcomeEmail = useMutation(api.email.sendWelcomeEmail);
  const sendCourseEnrollmentEmail = useMutation(api.email.sendCourseEnrollmentEmail);
  const sendProjectSubmissionEmail = useMutation(api.email.sendProjectSubmissionEmail);
  
  return {
    sendWelcomeEmail,
    sendCourseEnrollmentEmail,
    sendProjectSubmissionEmail,
  };
}