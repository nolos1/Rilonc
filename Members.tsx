import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultMembers, type Member, type MemberLists } from "@/lib/defaults";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Edit2, Users, UserCheck, Tv, Palette, Code2, Video, Ticket, Shield, Music } from "lucide-react";
import { toast } from "sonner";

const categories: { key: keyof MemberLists; label: string; icon: React.ElementType; color: string; border: string; text: string; bg: string }[] = [
  { key: "founders", label: "المؤسسين", icon: UserCheck, color: "text-yellow-400", border: "border-yellow-500/30", text: "text-yellow-300", bg: "bg-yellow-500/10" },
  { key: "admins", label: "المسؤولين", icon: Shield, color: "text-red-400", border: "border-red-500/30", text: "text-red-300", bg: "bg-red-500/10" },
  { key: "streamers", label: "الستريمرز", icon: Tv, color: "text-purple-400", border: "border-purple-500/30", text: "text-purple-300", bg: "bg-purple-500/10" },
  { key: "designers", label: "المصممين", icon: Palette, color: "text-pink-400", border: "border-pink-500/30", text: "text-pink-300", bg: "bg-pink-500/10" },
  { key: "programmers", label: "المبرمجين", icon: Code2, color: "text-blue-400", border: "border-blue-500/30", text: "text-blue-300", bg: "bg-blue-500/10" },
  { key: "editors", label: "الإديتورز", icon: Video, color: "text-orange-400", border: "border-orange-500/30", text: "text-orange-300", bg: "bg-orange-500/10" },
  { key: "ticketors", label: "التيكتورز", icon: Ticket, color: "text-cyan-400", border: "border-cyan-500/30", text: "text-cyan-300", bg: "bg-cyan-500/10" },
  { key: "moderators", label: "الموديريشن", icon: Users, color: "text-green-400", border: "border-green-500/30", text: "text-green-300", bg: "bg-green-500/10" },
  { key: "soundDesigners", label: "الصوتيات", icon: Music, color: "text-violet-400", border: "border-violet-500/30", text: "text-violet-300", bg: "bg-violet-500/10" },
];

export default function Members() {
  const [members, setMembers] = useLocalStorage<MemberLists>("server_members", defaultMembers);
  const [activeTab, setActiveTab] = useState<keyof MemberLists>("founders");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", discord: "", note: "" });

  const currentCategory = categories.find(c => c.key === activeTab)!;
  const currentMembers: Member[] = members[activeTab] ?? [];

  const handleOpenDialog = (member?: Member) => {
    if (member) {
      setFormData({ name: member.name, discord: member.discord, note: member.note ?? "" });
      setEditingId(member.id);
    } else {
      setFormData({ name: "", discord: "", note: "" });
      setEditingId(null);
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.discord) {
      toast.error("يرجى تعبئة الاسم واسم الديسكورد");
      return;
    }

    if (editingId) {
      setMembers({
        ...members,
        [activeTab]: currentMembers.map(m =>
          m.id === editingId ? { ...m, ...formData } : m
        )
      });
      toast.success("تم تحديث العضو بنجاح");
    } else {
      const newMember: Member = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        discord: formData.discord,
        note: formData.note,
      };
      setMembers({ ...members, [activeTab]: [...currentMembers, newMember] });
      toast.success("تم إضافة العضو بنجاح");
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا العضو؟")) {
      setMembers({ ...members, [activeTab]: currentMembers.filter(m => m.id !== id) });
      toast.success("تم الحذف بنجاح");
    }
  };

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold mb-1">إدارة الأعضاء</h1>
          <p className="text-white/50">إضافة وتعديل وحذف الأعضاء في كل فئة.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              data-testid="btn-add-member"
              onClick={() => handleOpenDialog()}
              className="bg-primary text-black hover:bg-primary/90 font-bold"
            >
              <Plus className="w-4 h-4 ml-2" />
              إضافة عضو
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0a0a0a] border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="text-xl">{editingId ? "تعديل عضو" : "إضافة عضو جديد"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-white/60">الاسم</Label>
                <Input
                  data-testid="input-member-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-primary"
                  placeholder="اسم العضو"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white/60">اسم الديسكورد</Label>
                <Input
                  data-testid="input-member-discord"
                  value={formData.discord}
                  onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-primary"
                  placeholder="username"
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white/60">ملاحظة (اختياري)</Label>
                <Input
                  data-testid="input-member-note"
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-primary"
                  placeholder="مثال: مشرف، مصمم جرافيك..."
                />
              </div>
              <Button
                data-testid="btn-save-member"
                onClick={handleSave}
                className="w-full bg-primary text-black font-bold"
              >
                حفظ
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const count = (members[cat.key] ?? []).length;
          const isActive = activeTab === cat.key;
          return (
            <motion.button
              key={cat.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(cat.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                isActive
                  ? `${cat.bg} ${cat.border} ${cat.color} shadow-lg`
                  : "bg-white/5 border-white/10 text-white/50 hover:text-white hover:bg-white/8"
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${isActive ? cat.bg : "bg-white/10"}`}>
                {count}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Members grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {currentMembers.length === 0 ? (
            <div className="text-center py-16 text-white/25 bg-white/3 rounded-2xl border border-white/8">
              <currentCategory.icon className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-lg">لا يوجد أعضاء في هذه الفئة حالياً</p>
              <p className="text-sm mt-1">اضغط على زر الإضافة لإضافة عضو جديد</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentMembers.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className={`p-4 rounded-xl bg-white/5 border ${currentCategory.border} group transition-all`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${currentCategory.bg} flex items-center justify-center`}>
                      <currentCategory.icon className={`w-5 h-5 ${currentCategory.color}`} />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        data-testid={`btn-edit-member-${member.id}`}
                        onClick={() => handleOpenDialog(member)}
                        className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        data-testid={`btn-delete-member-${member.id}`}
                        onClick={() => handleDelete(member.id)}
                        className="p-1.5 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-400/10 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="font-bold text-white text-base">{member.name}</p>
                  <p className="text-white/40 text-sm mt-0.5 font-mono" dir="ltr">@{member.discord}</p>
                  {member.note && (
                    <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-md ${currentCategory.bg} ${currentCategory.text}`}>
                      {member.note}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
