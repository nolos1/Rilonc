import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Hexagon, Eye, EyeOff } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { toast } from "sonner";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("admin@rilonc.com");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [adminPassword] = useLocalStorage("admin_password", "admin123");
  const [, setIsLoggedIn] = useLocalStorage("admin_logged_in", false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@rilonc.com" && password === adminPassword) {
      setIsLoggedIn(true);
      toast.success("تم تسجيل الدخول بنجاح");
      setLocation("/admin");
    } else {
      toast.error("بيانات الدخول غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(212,175,55,0.07),transparent)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/30 mx-auto shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                <Shield className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
            <h1 className="text-2xl font-extrabold text-white mb-1">لوحة الإدارة</h1>
            <p className="text-white/40 text-sm">قم بتسجيل الدخول للوصول إلى لوحة تحكم ريلونك</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-white/60 text-sm">البريد الإلكتروني</Label>
              <Input
                data-testid="input-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-white/10 text-white focus-visible:ring-primary h-12"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/60 text-sm">كلمة المرور</Label>
              <div className="relative">
                <Input
                  data-testid="input-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/5 border-white/10 text-white focus-visible:ring-primary h-12 pr-10"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-white/25 text-xs mt-1">الافتراضي: admin123</p>
            </div>

            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                data-testid="button-submit"
                type="submit"
                className="w-full h-12 bg-primary text-black font-bold text-base hover:bg-primary/90 shadow-[0_0_25px_rgba(212,175,55,0.35)] border border-primary/40 mt-2"
              >
                دخول
              </Button>
            </motion.div>
          </form>

          <div className="mt-6 pt-5 border-t border-white/8 flex items-center justify-center gap-2 text-white/25 text-sm">
            <Hexagon className="w-3 h-3 text-primary/50" />
            <span>Rilonc Admin Panel</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
