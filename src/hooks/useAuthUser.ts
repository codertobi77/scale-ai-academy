import { useAuth, useUser } from '@clerk/clerk-react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useEffect } from 'react';

export function useAuthUser() {
  const { isLoaded, userId, sessionId, getToken } = useAuth();
  const { user } = useUser();
  const currentUser = useQuery(api.users.getCurrentUser, userId ? { clerkId: userId } : 'skip');
  const createUser = useMutation(api.users.createUser);
  
  useEffect(() => {
    if (userId && !currentUser && isLoaded) {
      // Create user in Convex if they don't exist
      const createNewUser = async () => {
        try {
          await createUser({
            clerkId: userId,
            email: user?.emailAddresses[0]?.emailAddress || "user@example.com",
            name: user?.fullName || user?.firstName || "User",
            imageUrl: user?.imageUrl || undefined,
          });
        } catch (error) {
          console.error("Failed to create user:", error);
        }
      };
      
      createNewUser();
    }
  }, [userId, currentUser, isLoaded, user, createUser]);
  
  return {
    isLoaded,
    userId,
    sessionId,
    currentUser,
    getToken,
    user,
  };
}