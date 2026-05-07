import { motion } from "framer-motion";
import { Link } from "wouter";
import { Hexagon, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-6"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-8"
        >
          <Hexagon className="w-16 h-16 text-primary mx-auto" />
        </motion.div>
        <h1 className="text-8xl font-extrabold text-primary mb-4">404</h1>
        <p className="text-2xl font-bold text-white mb-3">الصفحة غير موجودة</p>
        <p className="text-white/50 mb-10 max-w-sm mx-auto">الصفحة التي تبحث عنها غير موجودة أو تم حذفها.</p>
        <Link href="/">
          <Button className="bg-primary text-black font-bold px-8 h-12 hover:bg-primary/90 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <Home className="w-4 h-4 ml-2" />
            العودة للرئيسية
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
