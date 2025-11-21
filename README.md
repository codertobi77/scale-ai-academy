# Scale AI Academy Platform

This is the implementation of the core features for the Scale AI Academy platform using the following technology stack:

## Technology Stack

- **Frontend**: React with TypeScript
- **Backend**: Convex (serverless backend and database)
- **Authentication**: Clerk
- **Email Service**: Resend

## Core Features Implemented

### 1. Authentication
- User registration and login using Clerk
- Session management
- User profile integration

### 2. Database Schema
- Users table with Clerk integration
- Courses table for learning content
- Projects table for hands-on assignments
- Enrollments table for course tracking
- UserProjects table for project submissions

### 3. Backend Functions
- User management (create, update, get)
- Course management (create, list, enroll)
- Project management (create, submit)
- Email notifications (welcome, enrollment, submission)

### 4. Email System
- Welcome emails for new users
- Course enrollment confirmation emails
- Project submission confirmation emails

### 5. React Hooks
- Custom hooks for integrating with Convex backend
- Authentication hooks using Clerk
- Data fetching hooks for courses and projects

## Environment Variables

The application requires the following environment variables:

```
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_CLERK_SECRET_KEY=your_clerk_secret_key

# Convex Database
VITE_CONVEX_URL=your_convex_url

# Resend Email
RESEND_API_KEY=your_resend_api_key
```

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Set up environment variables in a `.env` file

3. Configure Convex environment variables for deployment:
   ```
   npx convex env set RESEND_API_KEY your_actual_resend_api_key
   ```

4. Initialize Convex:
   ```
   npx convex dev
   ```

5. Start the development server:
   ```
   npm run dev
   ```

## Deployment Instructions

To deploy the application to Convex production:

1. Make sure all environment variables are set:
   ```
   npx convex env list
   ```

2. If the RESEND_API_KEY is not listed, set it:
   ```
   npx convex env set RESEND_API_KEY your_actual_resend_api_key
   ```

3. Deploy to production:
   ```
   npx convex deploy
   ```

## Key Components

### Authentication Integration
- Clerk is integrated for user authentication
- Custom `useAuthUser` hook manages user state and Convex integration

### Data Management
- Convex is used for backend functions and database operations
- Custom hooks (`useCourses`, `useProjects`, `useEmail`) provide easy access to backend functionality

### Email Notifications
- Resend is integrated for sending transactional emails
- Automated emails for key user actions (registration, enrollment, submission)
- Proper error handling when API keys are missing
- Retry mechanism for failed email deliveries

This implementation provides a solid foundation for the Scale AI Academy platform with all core functionality in place.