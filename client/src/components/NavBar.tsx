import { Link, useNavigate } from "react-router-dom";
import { useRole } from "@/hooks/useRole";
import { DEMO_USER } from "@/App";
import { GraduationCap, Home } from "lucide-react";

export default function NavBar() {
  const { role } = useRole();
  const navigate = useNavigate();
  const homePath = role === "teacher" ? "/teacher" : "/student";

  return (
    <header
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(15,23,42,0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1024px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          to={homePath}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: "1.15rem",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GraduationCap size={18} color="white" />
          </div>
          EduPlatform
        </Link>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {/* Back to home */}
          <button
            onClick={() => navigate("/")}
            title="Bosh sahifa"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              padding: "6px 10px",
              cursor: "pointer",
              color: "#94a3b8",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.82rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)";
              (e.currentTarget as HTMLButtonElement).style.color = "#e2e8f0";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8";
            }}
          >
            <Home size={14} />
            <span style={{ display: "none" }} className="sm-show">Bosh sahifa</span>
          </button>

          {/* Demo avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                fontSize: "0.8rem",
                color: "#64748b",
                display: "none",
              }}
              className="hidden-mobile"
            >
              {DEMO_USER.primaryEmailAddress.emailAddress}
            </span>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "default",
                boxShadow: "0 0 0 2px rgba(99,102,241,0.3)",
              }}
              title={DEMO_USER.fullName}
            >
              {DEMO_USER.fullName.charAt(0)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

