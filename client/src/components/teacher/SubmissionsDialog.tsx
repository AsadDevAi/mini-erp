import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ClipboardList, ExternalLink } from "lucide-react";

interface Props {
  homeworkId: string;
  homeworkTitle: string;
}

export default function SubmissionsDialog({ homeworkId, homeworkTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [gradingId, setGradingId] = useState<string | null>(null);
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/submissions/homework/${homeworkId}`);
      setSubmissions(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadSubmissions();
  }, [open]);

  const handleGrade = async (submissionId: string) => {
    if (!score) return;
    setSaving(true);
    try {
      await api.patch(`/submissions/${submissionId}/grade`, {
        score: Number(score),
        feedback,
      });
      toast.success("Baho muvaffaqiyatli qo'yildi");
      setGradingId(null);
      setScore("");
      setFeedback("");
      loadSubmissions();
    } catch {
      toast.error("Baho qo'yishda xatolik");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button size="sm" variant="outline" className="gap-2">
          <ClipboardList className="h-4 w-4" />
          Javoblar
        </Button>
      } />
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Javoblar — {homeworkTitle}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))
          ) : submissions.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">Hali hech kim topshirmagan</p>
          ) : (
            submissions.map((sub: any) => (
              <div
                key={sub._id}
                className="border rounded-lg p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{sub.studentId?.fullName}</p>
                    <p className="text-xs text-muted-foreground">{sub.studentId?.email}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(sub.submittedAt).toLocaleString("uz-UZ")}
                    </p>
                  </div>
                  <Badge variant={sub.status === "graded" ? "default" : "secondary"}>
                    {sub.status === "graded" ? `${sub.score}/100` : "Tekshirilmagan"}
                  </Badge>
                </div>
                {sub.textAnswer && (
                  <p className="text-sm bg-muted rounded p-2">{sub.textAnswer}</p>
                )}
                {sub.fileUrl && (
                  <a
                    href={sub.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-blue-500 hover:underline"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Fayl ko'rish
                  </a>
                )}
                {sub.feedback && (
                  <p className="text-sm text-muted-foreground italic">Izoh: {sub.feedback}</p>
                )}
                {gradingId === sub._id ? (
                  <div className="space-y-2 pt-2 border-t">
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        placeholder="Ball (0-100)"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        className="w-32"
                      />
                      <Textarea
                        placeholder="Izoh (ixtiyoriy)"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={2}
                        className="flex-1"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleGrade(sub._id)}
                        disabled={saving}
                      >
                        {saving ? "Saqlanmoqda..." : "Saqlash"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setGradingId(null)}
                      >
                        Bekor
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setGradingId(sub._id);
                      setScore(sub.score?.toString() || "");
                      setFeedback(sub.feedback || "");
                    }}
                  >
                    {sub.status === "graded" ? "Bahoni o'zgartirish" : "Baholash"}
                  </Button>
                )}
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
