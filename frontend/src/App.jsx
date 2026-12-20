
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

// CSS imports
import "./style.css";
import "./professional-theme.css";
import "./premium-overrides.css";
import "./resources.css";

// Authentication pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";

// Dashboard pages
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Learning pages
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import MyLearning from "./pages/MyLearning";
import Bookmarks from "./pages/Bookmarks";
import Resources from "./pages/Resources";
import UploadResource from "./pages/UploadResource";

// Quiz pages
import Quizzes from "./pages/Quizzes";
import QuizAttempt from "./pages/QuizAttempt";
import QuizResults from "./pages/QuizResults";
import QuizManagement from "./pages/QuizManagement";

// Communication pages
import Doubts from "./pages/Doubts";
import DoubtDetails from "./pages/DoubtDetails";
import Messages from "./pages/Messages";
import Chatbot from "./pages/Chatbot";

// Other pages
import Certificates from "./pages/Certificates";
import Notifications from "./pages/Notifications";
import Feedback from "./pages/Feedback";
import QRTools from "./pages/QRTools";
import Profile from "./pages/Profile";
import CourseManagement from "./pages/CourseManagement";

function DashboardHome() {
  const { user } = useAuth();

  if (user?.role === "admin") {
    return <AdminDashboard />;
  }

  if (user?.role === "teacher") {
    return <TeacherDashboard />;
  }

  return <StudentDashboard />;
}

function NotFound() {
  return (
    <div className="dashboard-page" style={{ padding: "40px" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Return to Dashboard</a>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected application */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>

          {/* Main dashboard */}
          <Route index element={<DashboardHome />} />

          {/* Student dashboard */}
          <Route
            path="student"
            element={<ProtectedRoute allowedRoles={["student"]} />}
          >
            <Route index element={<StudentDashboard />} />
          </Route>

          {/* Teacher dashboard */}
          <Route
            path="teacher"
            element={<ProtectedRoute allowedRoles={["teacher"]} />}
          >
            <Route index element={<TeacherDashboard />} />
          </Route>

          {/* Courses and learning */}
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route
  element={
    <ProtectedRoute allowedRoles={["student", "teacher"]} />
  }
>
  <Route
    path="my-learning"
    element={<MyLearning />}
  />
</Route>
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="resources" element={<Resources />} />

          {/* Quizzes */}
          <Route path="quizzes" element={<Quizzes />} />
          <Route path="quizzes/:id" element={<QuizAttempt />} />
          <Route path="quiz-results" element={<QuizResults />} />

          {/* Discussions and communication */}
          <Route path="doubts" element={<Doubts />} />
          <Route path="doubts/:id" element={<DoubtDetails />} />
          <Route path="messages" element={<Messages />} />
          <Route path="chatbot" element={<Chatbot />} />

          {/* User features */}
          <Route path="certificates" element={<Certificates />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="qr-tools" element={<QRTools />} />
          <Route path="profile" element={<Profile />} />

          {/* Teacher and admin features */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["teacher", "admin"]} />
            }
          >
            <Route
              path="manage-courses"
              element={<CourseManagement />}
            />
            <Route
              path="upload-resource"
              element={<UploadResource />}
            />
            <Route
              path="manage-quizzes"
              element={<QuizManagement />}
            />
          </Route>

          {/* Admin dashboard */}
          <Route
            element={<ProtectedRoute allowedRoles={["admin"]} />}
          >
            <Route path="admin" element={<AdminDashboard />} />
          </Route>

        </Route>
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
