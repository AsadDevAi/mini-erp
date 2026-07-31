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
import { LogIn } from "lucide-react";

interface Props {
  onJoined: () => void;
}

export default function JoinGroupDialog({ onJoined }: Props) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      toast.error("Kod 6 ta belgidan iborat bo'lishi kerak");
      return;
    }
    setLoading(true);
    try {
      await api.post("/groups/join", { inviteCode: code.toUpperCase() });
      toast.success("Guruhga muvaffaqiyatli qo'shildingiz!");
      setOpen(false);
      setCode("");
      onJoined();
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
          style={{
            background: "linear-gradient(135deg, #10b981, #059669)",
            color: "white",
            border: "none",
            padding: "0.5rem 1.2rem",
            borderRadius: "10px",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(16,185,129,0.3)",
            fontSize: "0.9rem",
          }}
        >
          <LogIn size={16} />
          Guruhga qo'shilish
        </Button>
      } />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Guruhga qo'shilish</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <Label htmlFor="invite-code">Taklif kodi</Label>
            <Input
              id="invite-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Masalan: A9X2K7"
              maxLength={6}
              className="font-mono text-lg tracking-widest text-center uppercase"
              required
            />
            <p className="text-xs text-muted-foreground">O'qituvchidan 6 ta belgili kodni oling</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Bekor qilish
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Qo'shilmoqda..." : "Qo'shilish"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
