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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Upload, Send } from "lucide-react";

interface Props {
  homework: any;
  onSubmitted: () => void;
}

export default function SubmitHomeworkDialog({ homework, onSubmitted }: Props) {
  const [open, setOpen] = useState(false);
  const [textAnswer, setTextAnswer] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const isExpired = new Date(homework.deadline) < new Date();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textAnswer.trim() && !file) {
      toast.error("Matn yoki fayl biriktiring");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("textAnswer", textAnswer);
      if (file) formData.append("file", file);

      await api.post(`/submissions/homework/${homework._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Uy ishi muvaffaqiyatli topshirildi!");
      setOpen(false);
      setTextAnswer("");
      setFile(null);
      onSubmitted();
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Xatolik yuz berdi";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button
          size="sm"
          disabled={isExpired}
          style={{
            background: isExpired ? "rgba(100,116,139,0.3)" : "linear-gradient(135deg, #10b981, #059669)",
            color: isExpired ? "#64748b" : "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            cursor: isExpired ? "not-allowed" : "pointer",
          }}
        >
          <Send size={14} />
          Topshirish
        </Button>
      } />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Uy ishini topshirish</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground mb-4">{homework.title}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="answer-text">Javob matni</Label>
            <Textarea
              id="answer-text"
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              placeholder="Javobingizni yozing..."
              rows={5}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="answer-file">Fayl biriktirish (ixtiyoriy)</Label>
            <div className="flex items-center gap-2">
              <label
                htmlFor="answer-file"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  background: "rgba(30,41,59,0.8)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  fontSize: "0.87rem",
                  color: "#94a3b8",
                  transition: "all 0.2s",
                }}
              >
                <Upload size={15} />
                {file ? file.name : "Fayl tanlang"}
              </label>
              <input
                id="answer-file"
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                accept="image/*,.pdf,.doc,.docx,.txt"
              />
              {file && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setFile(null)}
                >
                  Bekor
                </Button>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Bekor qilish
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Topshirilmoqda..." : "Topshirish"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
