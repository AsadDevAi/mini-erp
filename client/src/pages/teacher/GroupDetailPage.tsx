import { useParams, useNavigate } from "react-router-dom";
import { useGroupDetail } from "@/hooks/useGroupDetail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import CreateTopicDialog from "@/components/teacher/CreateTopicDialog";
import CreateHomeworkDialog from "@/components/teacher/CreateHomeworkDialog";
import SubmissionsDialog from "@/components/teacher/SubmissionsDialog";
import { ArrowLeft, Users, BookOpen, FileText, Clock, UserX, Copy } from "lucide-react";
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
      <div className="min-h-screen bg-[#0B0F17] p-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <Skeleton className="h-8 w-48 bg-slate-800" />
          <Skeleton className="h-40 w-full bg-slate-800" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-300 font-sans selection:bg-indigo-500/30 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Section */}
        <div className="mb-10">
          <Button
            variant="ghost"
            className="gap-2 mb-6 text-slate-400 hover:text-white hover:bg-slate-800/50 px-0"
            onClick={() => navigate("/teacher")}
          >
            <ArrowLeft className="h-4 w-4" />
            Orqaga
          </Button>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 mb-2 flex-wrap">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {group?.name}
                </h1>
                <div 
                  className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-indigo-500/20 transition-colors group"
                  onClick={() => {
                    navigator.clipboard.writeText(group?.inviteCode || "");
                    toast.success("Kod nusxalandi!");
                  }}
                  title="Kodni nusxalash"
                >
                  <span className="font-mono text-indigo-300 font-semibold tracking-wider text-sm sm:text-base">
                    {group?.inviteCode}
                  </span>
                  <Copy className="h-3.5 w-3.5 text-indigo-400 group-hover:text-indigo-300" />
                </div>
              </div>
              {group?.description && (
                <p className="text-slate-400 max-w-2xl text-sm sm:text-base leading-relaxed">
                  {group.description}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl shrink-0">
              <div className="flex flex-col px-3 border-r border-slate-800">
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">A'zolar</span>
                <span className="text-xl font-bold text-white">{group?.memberIds?.length || 0}</span>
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
              className="gap-2 data-[state=active]:bg-indigo-500/20 data-[state=active]:text-indigo-200 rounded-lg"
            >
              <BookOpen className="h-4 w-4" />
              Mavzular ({topics.length})
            </TabsTrigger>
            <TabsTrigger 
              value="homeworks" 
              className="gap-2 data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-200 rounded-lg"
            >
              <FileText className="h-4 w-4" />
              Uy ishlari ({homeworks.length})
            </TabsTrigger>
            <TabsTrigger 
              value="members" 
              className="gap-2 data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-200 rounded-lg"
            >
              <Users className="h-4 w-4" />
              A'zolar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="topics" className="mt-0 outline-none">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Mavzular</h2>
              <CreateTopicDialog groupId={id!} onCreated={refetch} />
            </div>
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
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Uy ishlari</h2>
              <CreateHomeworkDialog groupId={id!} topics={topics} onCreated={refetch} />
            </div>
            {homeworks.length === 0 ? (
              <div className="text-center text-slate-500 py-20 bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl">
                <FileText className="h-10 w-10 mx-auto mb-3 opacity-20" />
                Hali uy ishi berilmagan
              </div>
            ) : (
              <div className="grid gap-4">
                {homeworks.map((hw: any) => {
                  const expired = isExpired(hw.deadline);
                  return (
                    <div key={hw._id} className={`bg-slate-900/50 border ${expired ? "border-red-900/50" : "border-slate-800"} rounded-xl p-5 hover:border-slate-700 transition-colors`}>
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h3 className="text-lg font-bold text-white">{hw.title}</h3>
                            {expired && (
                              <Badge className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-xs font-medium">
                                Muddat o'tdi
                              </Badge>
                            )}
                            {hw.topicId && (
                              <Badge className="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded text-xs font-medium">
                                {hw.topicId.title}
                              </Badge>
                            )}
                          </div>
                          {hw.description && (
                            <p className="text-sm text-slate-400 mb-4 leading-relaxed">{hw.description}</p>
                          )}
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-800/30 w-fit px-2.5 py-1.5 rounded-lg border border-slate-800">
                            <Clock className="h-3.5 w-3.5 text-emerald-500" />
                            {new Date(hw.deadline).toLocaleString("uz-UZ", { 
                              day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' 
                            })}
                          </div>
                        </div>
                        <div className="shrink-0 mt-4 sm:mt-0">
                          <SubmissionsDialog homeworkId={hw._id} homeworkTitle={hw.title} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="members" className="mt-0 outline-none">
            <h2 className="text-xl font-semibold text-white mb-6">Guruh a'zolari</h2>
            {!group?.memberIds || group.memberIds.length === 0 ? (
              <div className="text-center text-slate-500 py-20 bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl">
                <Users className="h-10 w-10 mx-auto mb-3 opacity-20" />
                Hali hech kim qo'shilmagan
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.memberIds.map((member: any) => (
                  <div
                    key={member._id}
                    className="flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800/80 rounded-xl hover:bg-slate-800/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-inner">
                        {member.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{member.fullName}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      className="text-slate-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                      onClick={() => handleRemoveMember(member._id)}
                      title="Guruhdan chiqarish"
                    >
                      <UserX className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

