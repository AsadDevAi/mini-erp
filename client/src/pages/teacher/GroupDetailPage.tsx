import { useParams, useNavigate } from "react-router-dom";
import { useGroupDetail } from "@/hooks/useGroupDetail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CreateTopicDialog from "@/components/teacher/CreateTopicDialog";
import CreateHomeworkDialog from "@/components/teacher/CreateHomeworkDialog";
import SubmissionsDialog from "@/components/teacher/SubmissionsDialog";
import { ArrowLeft, Users, BookOpen, FileText, Clock, UserX } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function GroupDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { group, topics, homeworks, loading, refetch } = useGroupDetail(id);

  const handleRemoveMember = async (memberId: string) => {
    try {
      await api.delete(`/groups/${id}/members/${memberId}`);
      toast.success("A'zo guruhdan chiqarildi");
      refetch();
    } catch {
      toast.error("Xatolik yuz berdi");
    }
  };

  const isExpired = (deadline: string) => new Date(deadline) < new Date();

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Button
        variant="ghost"
        className="gap-2 mb-6"
        onClick={() => navigate("/teacher")}
      >
        <ArrowLeft className="h-4 w-4" />
        Orqaga
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold">{group?.name}</h1>
          <Badge variant="outline" className="font-mono text-base px-3 py-1">
            {group?.inviteCode}
          </Badge>
        </div>
        {group?.description && (
          <p className="text-muted-foreground">{group.description}</p>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          Taklif kodi o'quvchilarga ulashing
        </p>
      </div>

      <Tabs defaultValue="topics">
        <TabsList className="mb-6">
          <TabsTrigger value="topics" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Mavzular ({topics.length})
          </TabsTrigger>
          <TabsTrigger value="homeworks" className="gap-2">
            <FileText className="h-4 w-4" />
            Uy ishlari ({homeworks.length})
          </TabsTrigger>
          <TabsTrigger value="members" className="gap-2">
            <Users className="h-4 w-4" />
            A'zolar ({group?.memberIds?.length || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="topics">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Mavzular</h2>
            <CreateTopicDialog groupId={id!} onCreated={refetch} />
          </div>
          {topics.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl">
              Hali mavzu qo'shilmagan
            </div>
          ) : (
            <div className="space-y-3">
              {topics.map((topic: any) => (
                <Card key={topic._id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{topic.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {new Date(topic.createdAt).toLocaleDateString("uz-UZ")}
                    </p>
                  </CardHeader>
                  {topic.content && (
                    <CardContent>
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {topic.content}
                        </ReactMarkdown>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="homeworks">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Uy ishlari</h2>
            <CreateHomeworkDialog groupId={id!} topics={topics} onCreated={refetch} />
          </div>
          {homeworks.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl">
              Hali uy ishi berilmagan
            </div>
          ) : (
            <div className="space-y-3">
              {homeworks.map((hw: any) => {
                const expired = isExpired(hw.deadline);
                return (
                  <Card key={hw._id} className={expired ? "border-red-200 dark:border-red-900" : ""}>
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{hw.title}</h3>
                            {expired && (
                              <Badge variant="destructive" className="text-xs">
                                Muddat o'tdi
                              </Badge>
                            )}
                            {hw.topicId && (
                              <Badge variant="secondary" className="text-xs">
                                {hw.topicId.title}
                              </Badge>
                            )}
                          </div>
                          {hw.description && (
                            <p className="text-sm text-muted-foreground mb-2">{hw.description}</p>
                          )}
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            Muddat: {new Date(hw.deadline).toLocaleString("uz-UZ")}
                          </div>
                        </div>
                        <SubmissionsDialog homeworkId={hw._id} homeworkTitle={hw.title} />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="members">
          <h2 className="text-lg font-semibold mb-4">Guruh a'zolari</h2>
          {!group?.memberIds || group.memberIds.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl">
              Hali hech kim qo'shilmagan
            </div>
          ) : (
            <div className="space-y-2">
              {group.memberIds.map((member: any) => (
                <div
                  key={member._id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div>
                    <p className="font-medium text-sm">{member.fullName}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive hover:text-destructive gap-1"
                    onClick={() => handleRemoveMember(member._id)}
                  >
                    <UserX className="h-4 w-4" />
                    Chiqarish
                  </Button>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
