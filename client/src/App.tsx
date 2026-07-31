import { Routes, Route, Navigate } from "react-router-dom";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import GroupDetailPage from "./pages/teacher/GroupDetailPage";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentGroupDetailPage from "./pages/student/StudentGroupDetailPage";

// VAQTINCHA: Clerk auth o'chirilgan — mock user ishlatiladi
export const DEMO_USER = {
  id: "demo-user-123",
  fullName: "Demo Foydalanuvchi",
  primaryEmailAddress: { emailAddress: "demo@example.com" },
  publicMetadata: { role: "student" as "teacher" | "student" },
};

// Mock useAuth — Clerk o'chirilgan paytda ishlatiladi
export const useMockAuth = () => ({
  isLoaded: true,
  isSignedIn: true,
  userId: DEMO_USER.id,
});

// Mock useUser — Clerk o'chirilgan paytda ishlatiladi
export const useMockUser = () => ({
  isLoaded: true,
  user: DEMO_USER,
});

function ProtectedRoute({
  children,
  allowedRole,
}: {
  children: React.ReactNode;
  allowedRole?: string;
}) {
  // VAQTINCHA: auth tekshiruvlari o'chirilgan
  return <>{children}</>;
}

function RootRoute() {
  // VAQTINCHA: barchasini /student ga yo'naltiradi
  return <Navigate to="/student" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRoute />} />
      {/* Sign-in/sign-up sahifalari endi /student ga yo'naltiradi */}
      <Route path="/sign-in" element={<Navigate to="/student" replace />} />
      <Route path="/sign-up" element={<Navigate to="/student" replace />} />

      {/* Teacher Routes */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRole="teacher">
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/groups/:id"
        element={
          <ProtectedRoute allowedRole="teacher">
            <GroupDetailPage />
          </ProtectedRoute>
        }
      />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/groups/:id"
        element={
          <ProtectedRoute allowedRole="student">
            <StudentGroupDetailPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

