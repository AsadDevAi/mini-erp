import { useNavigate } from "react-router-dom";
import { DEMO_USER } from "@/App";
import { useGroups } from "@/hooks/useGroups";
import JoinGroupDialog from "@/components/student/JoinGroupDialog";
import NavBar from "@/components/NavBar";
import { Users, ArrowRight, GraduationCap, Plus } from "lucide-react";

export default function StudentDashboard() {
  const user = DEMO_USER;
  const { groups, loading, refetch } = useGroups("student");
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <NavBar />
      <main style={{ maxWidth: "1024px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>
              Salom, {user?.fullName}! 👋
            </h1>
            <p style={{ color: "#94a3b8", marginTop: "0.4rem", fontSize: "0.95rem" }}>
              O'quvchi paneli
            </p>
          </div>
          <JoinGroupDialog onJoined={refetch} />
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: "140px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.05)",
                  animation: "pulse 1.5s ease-in-out infinite",
                }}
              />
            ))}
          </div>
        ) : groups.length === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "5rem 2rem",
              textAlign: "center",
              background: "rgba(255,255,255,0.04)",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "20px",
                background: "rgba(16,185,129,0.15)",
                border: "1px solid rgba(16,185,129,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}
            >
              <GraduationCap size={32} color="#34d399" />
            </div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#e2e8f0", margin: "0 0 0.75rem" }}>
              Siz hali hech qaysi guruhda yo'qsiz
            </h2>
            <p style={{ color: "#64748b", marginBottom: "2rem", maxWidth: "300px", lineHeight: 1.6 }}>
              O'qituvchingizdan taklif kodini olib guruhga qo'shiling
            </p>
            <JoinGroupDialog onJoined={refetch} />
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
            {groups.map((group: any) => (
              <div
                key={group._id}
                onClick={() => navigate(`/student/groups/${group._id}`)}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(16,185,129,0.4)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "rgba(16,185,129,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <GraduationCap size={20} color="#34d399" />
                  </div>
                  <ArrowRight size={16} color="#475569" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#f1f5f9", fontSize: "1rem" }}>{group.name}</div>
                  {group.description && (
                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "0.82rem",
                        marginTop: "0.3rem",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical" as any,
                      }}
                    >
                      {group.description}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#64748b", fontSize: "0.82rem" }}>
                  <Users size={13} />
                  A'zo bo'lgansiz
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

