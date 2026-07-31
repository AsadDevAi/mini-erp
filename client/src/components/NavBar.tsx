import { Link } from "react-router-dom";
import { useRole } from "@/hooks/useRole";
import { DEMO_USER } from "@/App";
import { GraduationCap } from "lucide-react";

export default function NavBar() {
  const { role } = useRole();
  const homePath = role === "teacher" ? "/teacher" : "/student";

  return (
    <header className="border-b bg-white/50 dark:bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl">
        <Link to={homePath} className="flex items-center gap-2 text-primary font-bold text-xl">
          <GraduationCap className="h-6 w-6" />
          <span>EduPlatform</span>
        </Link>
        <div className="flex items-center gap-3">
          {/* VAQTINCHA: Clerk UserButton o'rniga demo avatar */}
          <span className="text-sm text-muted-foreground hidden sm:block">
            {DEMO_USER.primaryEmailAddress.emailAddress}
          </span>
          <div
            className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm"
            title={DEMO_USER.fullName}
          >
            {DEMO_USER.fullName.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
}

