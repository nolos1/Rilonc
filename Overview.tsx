import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultStats } from "@/lib/defaults";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, UserCheck, Hash, ShieldAlert, Camera, Package, TrendingUp, Activity } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
};

export default function Overview() {
  const [stats, setStats] = useLocalStorage("server_stats", defaultStats);

  const updateStat = (key: keyof typeof defaultStats, value: string) => {
    setStats({ ...stats, [key]: parseInt(value) || 0 });
  };

  const statCards = [
    { key: "totalMembers", label: "إجمالي الأعضاء", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { key: "onlineMembers", label: "المتصلون حالياً", icon: UserCheck, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
    { key: "totalScreenshots", label: "إجمالي اللقطات", icon: Camera, color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
    { key: "totalResources", label: "الموارد والملفات", icon: Package, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
    { key: "channelsCount", label: "عدد القنوات", icon: Hash, color: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/20" },
    { key: "rolesCount", label: "عدد الرتب", icon: ShieldAlert, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
      className="space-y-8 text-white"
    >
      <motion.div variants={fadeUp}>
        <h1 className="text-3xl font-extrabold mb-1">نظرة عامة</h1>
        <p className="text-white/50">إحصائيات سيرفر Rilonc — اضغط على أي قيمة لتعديلها.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "نمو هذا الأسبوع", value: "+124", icon: TrendingUp, color: "text-green-400" },
          { label: "النشاط اليومي", value: "87%", icon: Activity, color: "text-blue-400" },
          { label: "أعضاء جدد اليوم", value: "32", icon: Users, color: "text-purple-400" },
          { label: "لقطات مضافة", value: "+280", icon: Camera, color: "text-yellow-400" },
        ].map((q, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="p-4 rounded-xl bg-white/5 border border-white/10 cursor-default"
          >
            <div className="flex items-center gap-2 mb-2">
              <q.icon className={`w-4 h-4 ${q.color}`} />
              <span className="text-white/50 text-xs">{q.label}</span>
            </div>
            <p className={`text-2xl font-extrabold ${q.color}`}>{q.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((stat) => (
          <motion.div
            key={stat.key}
            variants={fadeUp}
            whileHover={{ scale: 1.02, y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Card className={`bg-white/5 border ${stat.border} hover:shadow-lg transition-all`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base text-white/70 font-medium">{stat.label}</CardTitle>
                  <motion.div whileHover={{ rotate: 15, scale: 1.2 }} className={`p-2 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </motion.div>
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-4xl font-extrabold ${stat.color} mb-4`}>
                  {(stats[stat.key as keyof typeof defaultStats] ?? 0).toLocaleString("en-US")}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-white/35">تعديل القيمة</Label>
                  <Input
                    data-testid={`input-stat-${stat.key}`}
                    type="number"
                    value={stats[stat.key as keyof typeof defaultStats] ?? 0}
                    onChange={(e) => updateStat(stat.key as keyof typeof defaultStats, e.target.value)}
                    className="bg-black/50 border-white/10 text-white h-9 focus-visible:ring-primary"
                    dir="ltr"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
