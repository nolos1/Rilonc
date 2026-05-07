import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultAnnouncements } from "@/lib/defaults";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Edit2, Megaphone } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Announcements() {
  const [announcements, setAnnouncements] = useLocalStorage("server_announcements", defaultAnnouncements);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "" });

  const handleOpenDialog = (id?: string) => {
    if (id) {
      const item = announcements.find(a => a.id === id);
      if (item) {
        setFormData({ title: item.title, content: item.content });
        setEditingId(id);
      }
    } else {
      setFormData({ title: "", content: "" });
      setEditingId(null);
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.content) {
      toast.error("يرجى تعبئة جميع الحقول");
      return;
    }

    if (editingId) {
      setAnnouncements(announcements.map(a =>
        a.id === editingId ? { ...a, title: formData.title, content: formData.content } : a
      ));
      toast.success("تم تحديث الإعلان بنجاح");
    } else {
      const newAnnouncement = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        content: formData.content,
        date: new Date().toISOString()
      };
      setAnnouncements([newAnnouncement, ...announcements]);
      toast.success("تم إضافة الإعلان بنجاح");
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا الإعلان؟")) {
      setAnnouncements(announcements.filter(a => a.id !== id));
      toast.success("تم الحذف بنجاح");
    }
  };

  return (
    <div className="space-y-8 text-white">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold mb-1">الإعلانات</h1>
          <p className="text-white/50">إدارة الإعلانات والأخبار الخاصة بالسيرفر.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="btn-add-announcement" onClick={() => handleOpenDialog()} className="bg-primary text-black hover:bg-primary/90 font-bold">
              <Plus className="w-4 h-4 ml-2" /> إعلان جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0a0a0a] border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="text-xl">{editingId ? "تعديل إعلان" : "إضافة إعلان جديد"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm text-white/60">العنوان</label>
                <Input
                  data-testid="input-announcement-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/60">المحتوى</label>
                <Textarea
                  data-testid="input-announcement-content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="bg-white/5 border-white/10 text-white min-h-[150px] focus-visible:ring-primary"
                />
              </div>
              <Button data-testid="btn-save-announcement" onClick={handleSave} className="w-full bg-primary text-black font-bold">حفظ</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {announcements.length === 0 ? (
          <div className="text-center py-14 text-white/30 bg-white/3 rounded-2xl border border-white/8">
            <Megaphone className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">لا توجد إعلانات حالياً</p>
          </div>
        ) : (
          announcements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="bg-white/5 border-white/10 hover:border-primary/20 transition-all">
                <CardHeader className="pb-3 flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-xl text-white mb-2">{item.title}</CardTitle>
                    <CardDescription className="text-white/40">
                      {new Date(item.date).toLocaleDateString("ar-SA")}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button data-testid={`btn-edit-${item.id}`} variant="ghost" size="icon" onClick={() => handleOpenDialog(item.id)} className="text-white/50 hover:text-white">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button data-testid={`btn-delete-${item.id}`} variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-red-400/70 hover:text-red-400 hover:bg-red-400/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70 leading-relaxed whitespace-pre-wrap">{item.content}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
