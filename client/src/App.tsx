import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useAuthSync } from "./hooks/useAuthSync";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import GroupDetailPage from "./pages/teacher/GroupDetailPage";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentGroupDetailPage from "./pages/student/StudentGroupDetailPage";

function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: string }) {
  const { isLoaded, isSignedIn } = useAuth();
  const { user, isLoaded: isUserLoaded } = useUser();
  const { isSyncing, syncError } = useAuthSync();

  if (!isLoaded || !isUserLoaded || isSyncing) {
    return <div className="min-h-screen flex items-center justify-center">Yuklanmoqda...</div>;
  }

  if (syncError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-red-600 mb-2">Xatolik</h2>
        <p className="text-muted-foreground">{syncError}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md">
          Qayta urinib ko'rish
        </button>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  const role = user?.publicMetadata?.role || "student";
  if (allowedRole && role !== allowedRole) {
    return <Navigate to={role === "teacher" ? "/teacher" : "/student"} replace />;
  }

  return <>{children}</>;
}

function RootRoute() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center">Yuklanmoqda...</div>;
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  const role = user?.publicMetadata?.role;
  if (role === "teacher") {
    return <Navigate to="/teacher" replace />;
  } else if (role === "student") {
    return <Navigate to="/student" replace />;
  } else {
    // Agar ro'yxatdan o'tgan bo'lsa-yu, hali roliga ega bo'lmasa,
    // (Masalan signupdan keyin darhol) Student deb qabul qilamiz yoki sign-up sahifasiga qaytaramiz
    return <Navigate to="/student" replace />;
  }
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRoute />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />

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
