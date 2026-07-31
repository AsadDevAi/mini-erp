import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useGroupDetail } from "@/hooks/useGroupDetail";
import api from "@/lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
      <div className="min-h-screen bg-[#0B0F17] p-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <Skeleton className="h-8 w-48 bg-slate-800" />
          <Skeleton className="h-40 w-full bg-slate-800" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-300 font-sans selection:bg-emerald-500/30 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Section */}
        <div className="mb-10">
          <Button
            variant="ghost"
            className="gap-2 mb-6 text-slate-400 hover:text-white hover:bg-slate-800/50 px-0"
            onClick={() => navigate("/student")}
          >
            <ArrowLeft className="h-4 w-4" />
            Orqaga
          </Button>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                {group?.name}
              </h1>
              {group?.description && (
                <p className="text-slate-400 max-w-2xl text-sm sm:text-base leading-relaxed">
                  {group.description}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl shrink-0">
              <div className="flex flex-col px-3 border-r border-slate-800">
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Mavzular</span>
                <span className="text-xl font-bold text-white">{topics.length}</span>
              </div>
              <div className="flex flex-col px-3">
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Vazifalar</span>
                <span className="text-xl font-bold text-white">{homeworks.length}</span>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="topics" className="w-full">
          <TabsList className="bg-slate-900/60 border border-slate-800/60 p-1 rounded-xl mb-8 w-full sm:w-auto overflow-x-auto flex justify-start">
            <TabsTrigger 
              value="topics" 
              className="gap-2 data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-200 rounded-lg"
            >
              <BookOpen className="h-4 w-4" />
              Mavzular ({topics.length})
            </TabsTrigger>
            <TabsTrigger 
              value="homeworks" 
              className="gap-2 data-[state=active]:bg-indigo-500/20 data-[state=active]:text-indigo-200 rounded-lg"
            >
              <FileText className="h-4 w-4" />
              Uy ishlari ({homeworks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="topics" className="mt-0 outline-none">
            <h2 className="text-xl font-semibold text-white mb-6">Mavzular</h2>
            {topics.length === 0 ? (
              <div className="text-center text-slate-500 py-20 bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl">
                <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-20" />
                Hali mavzu qo'shilmagan
              </div>
            ) : (
              <div className="grid gap-4">
                {topics.map((topic: any) => (
                  <div key={topic._id} className="bg-slate-900/50 border border-slate-800/80 rounded-xl overflow-hidden hover:border-slate-700 transition-colors">
                    <div className="p-5 border-b border-slate-800/50 bg-slate-800/10 flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{topic.title}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <Clock className="h-3 w-3" />
                          {new Date(topic.createdAt).toLocaleDateString("uz-UZ", { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    {topic.content && (
                      <div className="p-5 bg-slate-900/20">
                        <div className="prose prose-sm prose-invert max-w-none text-slate-300">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {topic.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="homeworks" className="mt-0 outline-none">
            <h2 className="text-xl font-semibold text-white mb-6">Uy ishlari</h2>
            {homeworks.length === 0 ? (
              <div className="text-center text-slate-500 py-20 bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl">
                <FileText className="h-10 w-10 mx-auto mb-3 opacity-20" />
                Hali uy ishi berilmagan
              </div>
            ) : (
              <div className="grid gap-4">
                {homeworks.map((hw: any) => {
                  const sub = getSubmission(hw._id);
                  const expired = isExpired(hw.deadline);
                  return (
                    <div key={hw._id} className={`bg-slate-900/50 border ${expired && !sub ? "border-red-900/50" : "border-slate-800"} rounded-xl p-5 hover:border-slate-700 transition-colors`}>
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h3 className="text-lg font-bold text-white">{hw.title}</h3>
                            {expired && !sub && (
                              <Badge className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-xs font-medium">
                                Muddat o'tdi
                              </Badge>
                            )}
                            {hw.topicId && (
                              <Badge className="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded text-xs font-medium">
                                {hw.topicId.title}
                              </Badge>
                            )}
                            {sub && (
                              <Badge className={`px-2 py-0.5 rounded text-xs font-medium border ${sub.status === "graded" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-blue-500/20 text-blue-400 border-blue-500/30"}`}>
                                {sub.status === "graded" ? `Baholandi: ${sub.score}/100` : "Topshirildi"}
                              </Badge>
                            )}
                          </div>
                          {hw.description && (
                            <p className="text-sm text-slate-400 mb-4 leading-relaxed">{hw.description}</p>
                          )}
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-800/30 w-fit px-2.5 py-1.5 rounded-lg border border-slate-800">
                            <Clock className="h-3.5 w-3.5 text-indigo-400" />
                            {new Date(hw.deadline).toLocaleString("uz-UZ", { 
                              day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' 
                            })}
                          </div>
                          
                          {sub?.status === "graded" && (
                            <div className="mt-4 p-4 bg-slate-800/30 border border-emerald-900/30 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-300">Natija</span>
                                <span className="text-sm font-bold text-emerald-400">{sub.score} / 100</span>
                              </div>
                              <Progress value={sub.score} className="h-2 bg-slate-700 [&>div]:bg-emerald-500" />
                              {sub.feedback && (
                                <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-700/50 italic">
                                  "{sub.feedback}"
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="shrink-0 flex items-center justify-end">
                          {!sub ? (
                            <SubmitHomeworkDialog homework={hw} onSubmitted={refetch} />
                          ) : (
                            <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20">
                              <CheckCircle className="h-5 w-5" />
                              <span className="font-semibold text-sm">Topshirilgan</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
