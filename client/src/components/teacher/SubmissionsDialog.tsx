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
        <Button
          size="sm"
          variant="outline"
          style={{
            borderColor: "rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.06)",
            color: "#cbd5e1",
            borderRadius: "8px",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <ClipboardList size={14} />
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
              <div
                key={i}
                style={{
                  height: "80px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.05)",
                }}
              />
            ))
          ) : submissions.length === 0 ? (
            <p style={{ textAlign: "center", color: "#64748b", padding: "2rem 0" }}>Hali hech kim topshirmagan</p>
          ) : (
            submissions.map((sub: any) => (
              <div
                key={sub._id}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  padding: "1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontWeight: 600, color: "#e2e8f0", fontSize: "0.95rem" }}>{sub.studentId?.fullName}</p>
                    <p style={{ fontSize: "0.75rem", color: "#64748b" }}>{sub.studentId?.email}</p>
                    <p style={{ fontSize: "0.75rem", color: "#64748b" }}>
                      {new Date(sub.submittedAt).toLocaleString("uz-UZ")}
                    </p>
                  </div>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: "6px",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      background: sub.status === "graded" ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.08)",
                      border: sub.status === "graded" ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.12)",
                      color: sub.status === "graded" ? "#34d399" : "#94a3b8",
                    }}
                  >
                    {sub.status === "graded" ? `${sub.score}/100` : "Tekshirilmagan"}
                  </span>
                </div>
                {sub.textAnswer && (
                  <p
                    style={{
                      fontSize: "0.87rem",
                      background: "rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      padding: "0.6rem 0.8rem",
                      color: "#cbd5e1",
                      lineHeight: 1.6,
                    }}
                  >
                    {sub.textAnswer}
                  </p>
                )}
                {sub.fileUrl && (
                  <a
                    href={sub.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#60a5fa", fontSize: "0.85rem" }}
                  >
                    <ExternalLink size={13} />
                    Fayl ko'rish
                  </a>
                )}
                {sub.feedback && (
                  <p style={{ fontSize: "0.83rem", color: "#94a3b8", fontStyle: "italic" }}>Izoh: {sub.feedback}</p>
                )}
                {gradingId === sub._id ? (
                  <div
                    style={{
                      paddingTop: "0.75rem",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        placeholder="Ball (0-100)"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        style={{ width: "130px", flexShrink: 0 }}
                      />
                      <Textarea
                        placeholder="Izoh (ixtiyoriy)"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={2}
                        style={{ flex: 1 }}
                      />
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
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
