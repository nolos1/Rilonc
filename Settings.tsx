import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";

export default function Settings() {
  const [adminPassword, setAdminPassword] = useLocalStorage("admin_password", "admin123");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleUpdatePassword = () => {
    if (currentPassword !== adminPassword) {
      toast.error("كلمة المرور الحالية غير صحيحة");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("كلمة المرور الجديدة غير متطابقة");
      return;
    }
    setAdminPassword(newPassword);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("تم تغيير كلمة المرور بنجاح");
  };

  const PasswordInput = ({
    value,
    onChange,
    show,
    onToggle,
    testId
  }: {
    value: string;
    onChange: (v: string) => void;
    show: boolean;
    onToggle: () => void;
    testId: string;
  }) => (
    <div className="relative">
      <Input
        data-testid={testId}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-black/50 border-white/10 text-white focus-visible:ring-primary pr-4"
        dir="ltr"
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );

  return (
    <div className="space-y-8 text-white max-w-2xl">
      <div>
        <h1 className="text-3xl font-extrabold mb-1">الإعدادات</h1>
        <p className="text-white/50">إعدادات الأمان وحساب المسؤول.</p>
      </div>

      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-xl text-white">تغيير كلمة المرور</CardTitle>
          <CardDescription className="text-white/50">قم بتحديث كلمة مرور لوحة الإدارة.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label className="text-white/60">كلمة المرور الحالية</Label>
            <PasswordInput value={currentPassword} onChange={setCurrentPassword} show={showCurrent} onToggle={() => setShowCurrent(!showCurrent)} testId="input-settings-current" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/60">كلمة المرور الجديدة</Label>
            <PasswordInput value={newPassword} onChange={setNewPassword} show={showNew} onToggle={() => setShowNew(!showNew)} testId="input-settings-new" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/60">تأكيد كلمة المرور الجديدة</Label>
            <PasswordInput value={confirmPassword} onChange={setConfirmPassword} show={showConfirm} onToggle={() => setShowConfirm(!showConfirm)} testId="input-settings-confirm" />
          </div>

          <Button data-testid="btn-settings-save" onClick={handleUpdatePassword} className="bg-primary text-black hover:bg-primary/90 font-bold">
            <ShieldCheck className="w-4 h-4 ml-2" /> تحديث كلمة المرور
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
