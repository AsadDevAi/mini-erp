import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useGroupDetail } from "@/hooks/useGroupDetail";
import api from "@/lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SubmitHomeworkDialog from "@/components/student/SubmitHomeworkDialog";
import { ArrowLeft, BookOpen, FileText, Clock, CheckCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function StudentGroupDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { group, topics, homeworks, loading, refetch } = useGroupDetail(id);
  const [mySubmissions, setMySubmissions] = useState<any[]>([]);

  useEffect(() => {
    api.get("/submissions/my")
      .then(({ data }) => setMySubmissions(data))
      .catch((err) => {
        console.error("Mening javoblarimni yuklashda xatolik:", err);
        setMySubmissions([]);
      });
  }, []);

  const getSubmission = (homeworkId: string) =>
    mySubmissions.find((s) => s.homeworkId?._id === homeworkId);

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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button
        variant="ghost"
        className="gap-2 mb-6"
        onClick={() => navigate("/student")}
      >
        <ArrowLeft className="h-4 w-4" />
        Orqaga
      </Button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold">{group?.name}</h1>
        {group?.description && (
          <p className="text-muted-foreground mt-1">{group.description}</p>
        )}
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
        </TabsList>

        <TabsContent value="topics">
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
          {homeworks.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl">
              Hali uy ishi berilmagan
            </div>
          ) : (
            <div className="space-y-3">
              {homeworks.map((hw: any) => {
                const sub = getSubmission(hw._id);
                const expired = isExpired(hw.deadline);
                return (
                  <Card
                    key={hw._id}
                    className={expired && !sub ? "border-red-200 dark:border-red-900" : ""}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-medium">{hw.title}</h3>
                            {expired && !sub && (
                              <Badge variant="destructive" className="text-xs">
                                Muddat o'tdi
                              </Badge>
                            )}
                            {sub && (
                              <Badge
                                variant={sub.status === "graded" ? "default" : "secondary"}
                                className="text-xs"
                              >
                                {sub.status === "graded"
                                  ? `Baholandi: ${sub.score}/100`
                                  : "Topshirildi"}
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
                          {sub?.status === "graded" && sub.feedback && (
                            <p className="text-xs text-muted-foreground mt-1 italic">
                              Izoh: {sub.feedback}
                            </p>
                          )}
                          {sub?.status === "graded" && (
                            <div className="mt-3 space-y-1">
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Ball</span>
                                <span>{sub.score}/100</span>
                              </div>
                              <Progress value={sub.score} className="h-2" />
                            </div>
                          )}
                        </div>
                        {!sub && (
                          <SubmitHomeworkDialog homework={hw} onSubmitted={refetch} />
                        )}
                        {sub && (
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
