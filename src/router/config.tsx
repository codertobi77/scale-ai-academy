import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Community from "../pages/community/page";
import Pricing from "../pages/pricing/page";
import AuthPage from "../pages/auth/page";
import RoleBasedDashboard from "../pages/dashboard";
import Courses from "../pages/courses/page";
import Projects from "../pages/projects/page";
import ResetPasswordRequest from "../pages/auth/reset-password/request";
import ResetPasswordVerify from "../pages/auth/reset-password/verify";
import OnboardingPage from "../pages/onboarding";
import CourseDetail from "../pages/courses/detail";
import CourseLearning from "../pages/courses/learn";
import ProjectSubmission from "../pages/projects/submit";
import CertificateVerification from "../pages/certificates/verify";
import UserCertificates from "../pages/certificates";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/auth",
    element: <AuthPage />,
  },
  {
    path: "/auth/reset-password",
    element: <ResetPasswordRequest />,
  },
  {
    path: "/auth/reset-password/verify",
    element: <ResetPasswordVerify />,
  },
  {
    path: "/onboarding",
    element: <OnboardingPage />,
  },
  {
    path: "/dashboard",
    element: <RoleBasedDashboard />,
  },
  {
    path: "/courses",
    element: <Courses />,
  },
  {
    path: "/courses/:courseId",
    element: <CourseDetail />,
  },
  {
    path: "/courses/:courseId/learn",
    element: <CourseLearning />,
  },
  {
    path: "/projects",
    element: <Projects />,
  },
  {
    path: "/projects/submit/:projectId",
    element: <ProjectSubmission />,
  },
  {
    path: "/certificates",
    element: <UserCertificates />,
  },
  {
    path: "/certificates/verify",
    element: <CertificateVerification />,
  },
  {
    path: "/community",
    element: <Community />,
  },
  {
    path: "/pricing",
    element: <Pricing />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;