import { useState } from "react";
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
import { Plus } from "lucide-react";

interface Props {
  groupId: string;
  topics: any[];
  onCreated: () => void;
}

export default function CreateHomeworkDialog({ groupId, topics, onCreated }: Props) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [topicId, setTopicId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    setLoading(true);
    try {
      await api.post(`/groups/${groupId}/homeworks`, {
        title,
        description,
        deadline: new Date(deadline).toISOString(),
        topicId: topicId || null,
      });
      toast.success("Uy ishi muvaffaqiyatli berildi");
      setOpen(false);
      setTitle("");
      setDescription("");
      setDeadline("");
      setTopicId("");
      onCreated();
    } catch {
      toast.error("Uy ishi berishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Uy ishi berish
        </Button>
      } />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Yangi uy ishi</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <Label htmlFor="hw-title">Sarlavha</Label>
            <Input
              id="hw-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Uy ishi sarlavhasi"
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="hw-desc">Topshiriq matni</Label>
            <Textarea
              id="hw-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Topshiriq haqida to'liq ma'lumot"
              rows={4}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="hw-deadline">Muddat</Label>
            <Input
              id="hw-deadline"
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>
          {topics.length > 0 && (
            <div className="space-y-1">
              <Label htmlFor="hw-topic">Mavzu (ixtiyoriy)</Label>
              <select
                id="hw-topic"
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Mavzusiz</option>
                {topics.map((t: any) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Bekor qilish
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saqlanmoqda..." : "Berish"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
