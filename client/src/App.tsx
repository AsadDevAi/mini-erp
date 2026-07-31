import { Routes, Route, useNavigate } from "react-router-dom";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import GroupDetailPage from "./pages/teacher/GroupDetailPage";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentGroupDetailPage from "./pages/student/StudentGroupDetailPage";
import { GraduationCap, BookOpen, ChevronRight } from "lucide-react";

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
}: {
  children: React.ReactNode;
  allowedRole?: string;
}) {
  // VAQTINCHA: auth tekshiruvlari o'chirilgan
  return <>{children}</>;
}

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      {/* Logo & Title */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "20px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.5rem",
            boxShadow: "0 0 40px rgba(99,102,241,0.4)",
          }}
        >
          <GraduationCap size={36} color="white" />
        </div>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 800,
            color: "#f1f5f9",
            margin: 0,
            letterSpacing: "-0.5px",
          }}
        >
          EduPlatform
        </h1>
        <p
          style={{
            color: "#94a3b8",
            marginTop: "0.75rem",
            fontSize: "1.05rem",
            maxWidth: "360px",
          }}
        >
          O'qituvchi va o'quvchilar uchun zamonaviy ta'lim boshqaruv tizimi
        </p>
      </div>

      {/* Role selection cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.25rem",
          width: "100%",
          maxWidth: "520px",
        }}
      >
        {/* Teacher card */}
        <button
          onClick={() => navigate("/teacher")}
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
            border: "1px solid rgba(99,102,241,0.35)",
            borderRadius: "16px",
            padding: "2rem 1.5rem",
            cursor: "pointer",
            textAlign: "center",
            transition: "all 0.25s ease",
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.25))";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.7)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-3px)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 12px 32px rgba(99,102,241,0.25)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.35)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "rgba(99,102,241,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BookOpen size={26} color="#818cf8" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0" }}>
              O'qituvchi Paneli
            </div>
            <div style={{ fontSize: "0.8rem", color: "#94a3b8", marginTop: "0.3rem" }}>
              Guruhlar, vazifalar
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#818cf8", fontSize: "0.85rem", fontWeight: 600 }}>
            Kirish <ChevronRight size={15} />
          </div>
        </button>

        {/* Student card */}
        <button
          onClick={() => navigate("/student")}
          style={{
            background: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(5,150,105,0.08))",
            border: "1px solid rgba(16,185,129,0.3)",
            borderRadius: "16px",
            padding: "2rem 1.5rem",
            cursor: "pointer",
            textAlign: "center",
            transition: "all 0.25s ease",
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "linear-gradient(135deg, rgba(16,185,129,0.25), rgba(5,150,105,0.2))";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(16,185,129,0.6)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-3px)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 12px 32px rgba(16,185,129,0.2)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(5,150,105,0.08))";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(16,185,129,0.3)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "rgba(16,185,129,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GraduationCap size={26} color="#34d399" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0" }}>
              O'quvchi Paneli
            </div>
            <div style={{ fontSize: "0.8rem", color: "#94a3b8", marginTop: "0.3rem" }}>
              Guruhlar, topshiriqlar
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#34d399", fontSize: "0.85rem", fontWeight: 600 }}>
            Kirish <ChevronRight size={15} />
          </div>
        </button>
      </div>

      <p style={{ color: "#475569", marginTop: "2.5rem", fontSize: "0.8rem" }}>
        Demo rejim • Hech qanday login talab qilinmaydi
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/sign-in" element={<LandingPage />} />
      <Route path="/sign-up" element={<LandingPage />} />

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

