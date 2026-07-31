import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useGroups } from "@/hooks/useGroups";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import CreateGroupDialog from "@/components/teacher/CreateGroupDialog";
import NavBar from "@/components/NavBar";
import { Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeacherDashboard() {
  const { user } = useUser();
  const { groups, loading, refetch } = useGroups("teacher");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      <NavBar />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Xush kelibsiz, {user?.firstName}!</h1>
            <p className="text-muted-foreground text-sm mt-1">O'qituvchi paneli</p>
          </div>
          <CreateGroupDialog onCreated={refetch} />
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-xl" />
            ))}
          </div>
        ) : groups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Hali guruh yo'q</h2>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Birinchi guruhingizni yarating va o'quvchilarni taklif qiling
            </p>
            <CreateGroupDialog onCreated={refetch} />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group: any) => (
              <Card
                key={group._id}
                className="cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group"
                onClick={() => navigate(`/teacher/groups/${group._id}`)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base leading-tight">{group.name}</CardTitle>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors mt-0.5 flex-shrink-0" />
                  </div>
                  {group.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{group.description}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {group.memberIds?.length || 0} a'zo
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      {group.inviteCode}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
