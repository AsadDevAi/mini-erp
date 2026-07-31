import { UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { useRole } from "@/hooks/useRole";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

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
        <div className="flex items-center gap-4">
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
