import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useLocation } from "wouter";
import {
  Hexagon, Star, Users, Code2, Palette, Video, Music, Layers,
  BookOpen, Package, Image, Mic, Menu, X, ChevronDown,
  Film, Tv, Swords, Globe, Puzzle, FolderOpen, Sparkles,
  Hash, Shield, UserCheck, Camera, Ticket, Crown,
  ExternalLink, Twitter, Youtube
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/use-count-up";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { defaultStats, defaultMembers, type Member, type MemberLists } from "@/lib/defaults";

const tapEffect = {
  whileTap: { scale: 0.95 },
  whileHover: { scale: 1.03 },
  transition: { type: "spring", stiffness: 400, damping: 17 }
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } }
};

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const { count, start } = useCountUp(target, 2200);

  useEffect(() => { if (inView) start(); }, [inView]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-US")}{suffix}
    </span>
  );
}

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const navLinks = [
  { label: "الفصائل", href: "#factions" },
  { label: "الأعضاء", href: "#members" },
  { label: "المحتوى", href: "#content" },
  { label: "الإحصائيات", href: "#stats" },
  { label: "عن ريلونك", href: "#about" },
];

const factions = [
  {
    id: "respect",
    name: "Respect",
    nameAr: "ريسبكت",
    desc: "فصيل الفرسان — القوة والشرف في كل معركة",
    color: "from-purple-900/50 to-purple-800/20",
    border: "border-purple-500/40",
    text: "text-purple-300",
    glow: "shadow-purple-500/25",
    icon: Shield,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/15",
    neon: "rgba(168,85,247,0.6)",
    badge: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    count: "2,400+",
    countLabel: "لقطة"
  },
  {
    id: "red",
    name: "احمر",
    nameAr: "الأحمر",
    desc: "فصيل الدم — الجرأة والقوة الخام",
    color: "from-red-900/50 to-red-800/20",
    border: "border-red-500/40",
    text: "text-red-300",
    glow: "shadow-red-500/25",
    icon: Swords,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/15",
    neon: "rgba(239,68,68,0.6)",
    badge: "bg-red-500/20 text-red-300 border-red-500/30",
    count: "1,800+",
    countLabel: "لقطة"
  },
  {
    id: "outlaw",
    name: "Outlaw",
    nameAr: "أوتلاو",
    desc: "فصيل الأحرار — خارج القانون لا يعني خارج النظام",
    color: "from-blue-900/50 to-blue-800/20",
    border: "border-blue-500/40",
    text: "text-blue-300",
    glow: "shadow-blue-500/25",
    icon: Globe,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/15",
    neon: "rgba(59,130,246,0.6)",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    count: "2,100+",
    countLabel: "لقطة"
  },
];

const memberCategories: { key: keyof MemberLists; label: string; icon: React.ElementType; color: string; bg: string; border: string; neon: string }[] = [
  { key: "founders", label: "المؤسسين", icon: Crown, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", neon: "rgba(234,179,8,0.5)" },
  { key: "admins", label: "المسؤولين", icon: Shield, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", neon: "rgba(239,68,68,0.5)" },
  { key: "streamers", label: "الستريمرز", icon: Tv, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30", neon: "rgba(168,85,247,0.5)" },
  { key: "designers", label: "المصممين", icon: Palette, color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30", neon: "rgba(236,72,153,0.5)" },
  { key: "programmers", label: "المبرمجين", icon: Code2, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", neon: "rgba(59,130,246,0.5)" },
  { key: "editors", label: "الإديتورز", icon: Video, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", neon: "rgba(249,115,22,0.5)" },
  { key: "ticketors", label: "التيكتورز", icon: Ticket, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", neon: "rgba(34,211,238,0.5)" },
  { key: "moderators", label: "الموديريشن", icon: Users, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30", neon: "rgba(34,197,94,0.5)" },
  { key: "soundDesigners", label: "الصوتيات", icon: Music, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/30", neon: "rgba(139,92,246,0.5)" },
];

const contentTypes = [
  { icon: Image, title: "لقطات وصور", desc: "مكتبة ضخمة من الصور والـ Overlays والخلفيات الجاهزة." },
  { icon: Music, title: "صوتيات ومؤثرات", desc: "حزم صوتية احترافية وموسيقى خلفية ومؤثرات جاهزة." },
  { icon: Layers, title: "كرومات وتيمبليتات", desc: "كرومات عالية الجودة وقوالب جاهزة لكل المجالات." },
  { icon: BookOpen, title: "شروحات لكل شيء", desc: "دروس تفصيلية من المبتدئ حتى الاحتراف في كل تخصص." },
  { icon: FolderOpen, title: "مشاريع متكاملة", desc: "مشاريع كاملة مفتوحة المصدر قابلة للتعديل." },
  { icon: Code2, title: "أكواد وسكريبتات", desc: "مكتبة من الأكواد والـ Snippets لمختلف اللغات." },
  { icon: Puzzle, title: "ملحقات وبلاغينز", desc: "ملحقات وأدوات إضافية لبرامج التصميم والتطوير." },
  { icon: Package, title: "حزم ريسورسز", desc: "حزم متكاملة تجمع كل ما تحتاجه في مجالك." },
];

const specializations = [
  { icon: Palette, label: "مصممين", color: "from-yellow-500/20 to-amber-500/10", border: "border-yellow-500/30", text: "text-yellow-400" },
  { icon: Video, label: "مونتاج & إديت", color: "from-orange-500/20 to-red-500/10", border: "border-orange-500/30", text: "text-orange-400" },
  { icon: Code2, label: "مبرمجين", color: "from-blue-500/20 to-cyan-500/10", border: "border-blue-500/30", text: "text-blue-400" },
  { icon: Users, label: "إدارة & موديريشن", color: "from-purple-500/20 to-violet-500/10", border: "border-purple-500/30", text: "text-purple-400" },
  { icon: Mic, label: "مؤثرات صوتية", color: "from-green-500/20 to-emerald-500/10", border: "border-green-500/30", text: "text-green-400" },
  { icon: Image, label: "كرومات & خلفيات", color: "from-pink-500/20 to-rose-500/10", border: "border-pink-500/30", text: "text-pink-400" },
  { icon: Film, label: "أنمي & مسلسلات", color: "from-violet-500/20 to-indigo-500/10", border: "border-violet-500/30", text: "text-violet-400" },
  { icon: Tv, label: "ستريمرز", color: "from-sky-500/20 to-blue-500/10", border: "border-sky-500/30", text: "text-sky-400" },
];

function MemberCard({ member, cat, onClick, isActive }: {
  member: Member;
  cat: typeof memberCategories[0];
  onClick: () => void;
  isActive: boolean;
}) {
  return (
    <motion.div
      layout
      animate={{
        x: isActive ? 10 : 0,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      onClick={onClick}
      className={`relative p-4 rounded-xl cursor-pointer border transition-all duration-300 ${
        isActive
          ? `${cat.border} gold-neon-active`
          : `${cat.border} bg-white/[0.03] hover:bg-white/[0.06]`
      }`}
      style={isActive ? {
        boxShadow: `0 0 12px #D4AF37, 0 0 30px #D4AF3755, 0 0 60px #D4AF3722`,
        borderColor: "#D4AF37",
        outline: "1px solid #D4AF3766"
      } : {}}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center flex-shrink-0 border ${cat.border}`}>
          <cat.icon className={`w-5 h-5 ${cat.color}`} />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-white text-sm truncate">{member.name}</p>
          <p className="text-white/40 text-xs font-mono truncate" dir="ltr">@{member.discord}</p>
          {member.note && (
            <span className={`inline-block text-xs mt-0.5 ${cat.color} opacity-70`}>{member.note}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<keyof MemberLists>("founders");
  const [activeMember, setActiveMember] = useState<string | null>(null);
  const [stats] = useLocalStorage("server_stats", defaultStats);
  const [members] = useLocalStorage<MemberLists>("server_members", defaultMembers);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMemberClick = useCallback((id: string) => {
    setActiveMember(id);
    setTimeout(() => setActiveMember(null), 800);
  }, []);

  const currentCat = memberCategories.find(c => c.key === activeTab)!;
  const currentMembers: Member[] = members[activeTab] ?? [];

  const statsData = [
    { target: stats.totalMembers, suffix: "+", label: "عضو نشط", icon: Users, color: "text-blue-400" },
    { target: stats.totalScreenshots, suffix: "+", label: "لقطة في المكتبة", icon: Camera, color: "text-yellow-400" },
    { target: stats.channelsCount, suffix: "+", label: "قناة متخصصة", icon: Hash, color: "text-purple-400" },
    { target: stats.totalResources, suffix: "+", label: "ملف ومورد", icon: Package, color: "text-green-400" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30" dir="rtl">

      {/* ───── NAV ───── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-black/90 backdrop-blur-xl shadow-lg shadow-black/50" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div
            {...tapEffect}
            onClick={() => setLocation("/admin/login")}
            className="flex items-center gap-2 cursor-pointer group"
            data-testid="logo-admin-link"
            title="لوحة الإدارة"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Hexagon className="text-primary w-8 h-8 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)] transition-all" />
            </motion.div>
            <span className="text-2xl font-extrabold tracking-widest text-white">RILONC</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/60">
            {navLinks.map((l) => (
              <motion.button
                key={l.href}
                {...tapEffect}
                onClick={() => scrollTo(l.href)}
                className="hover:text-primary transition-colors cursor-pointer relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.div {...tapEffect}>
              <Button
                data-testid="btn-nav-join"
                className="hidden md:inline-flex bg-primary text-black hover:bg-primary/90 font-bold px-6 shadow-[0_0_20px_rgba(212,175,55,0.35)] border border-primary/60"
                onClick={() => window.open("https://discord.gg/rilonc", "_blank")}
              >
                انضم الآن
              </Button>
            </motion.div>
            <motion.button
              {...tapEffect}
              data-testid="btn-hamburger"
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5"
              onClick={() => setMenuOpen(true)}
            >
              <span className="block w-5 h-0.5 bg-primary" />
              <span className="block w-5 h-0.5 bg-primary" />
              <span className="block w-5 h-0.5 bg-primary" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-72 bg-[#060606] border-l border-white/10 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
                <span className="font-extrabold text-xl text-white tracking-widest">RILONC</span>
                <motion.button {...tapEffect} onClick={() => setMenuOpen(false)}>
                  <X className="text-white/60 w-6 h-6" />
                </motion.button>
              </div>
              <nav className="flex-1 py-6 px-4 space-y-2">
                {navLinks.map((l) => (
                  <motion.button
                    key={l.href}
                    {...tapEffect}
                    onClick={() => { scrollTo(l.href); setMenuOpen(false); }}
                    className="w-full text-right px-4 py-3 rounded-xl text-white/70 hover:text-primary hover:bg-primary/5 transition-colors font-medium text-base"
                  >
                    {l.label}
                  </motion.button>
                ))}
              </nav>
              <div className="p-4 border-t border-white/10">
                <motion.div {...tapEffect}>
                  <Button
                    className="w-full bg-primary text-black font-bold"
                    onClick={() => { window.open("https://discord.gg/rilonc", "_blank"); setMenuOpen(false); }}
                  >
                    انضم إلى السيرفر
                  </Button>
                </motion.div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ───── HERO ───── */}
      <section className="relative pt-40 pb-28 lg:pt-52 lg:pb-44 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(212,175,55,0.15),transparent)] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_60%,rgba(168,85,247,0.05),transparent)] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_60%,rgba(59,130,246,0.05),transparent)] -z-10" />

        <motion.div
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-20 w-72 h-72 bg-primary/8 rounded-full blur-3xl -z-10"
        />
        <motion.div
          animate={{ y: [0, 18, 0], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10"
        />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-5xl mx-auto">

            <motion.div variants={fadeUp}>
              <motion.div
                {...tapEffect}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 bg-primary/8 text-primary mb-10 text-sm font-bold cursor-default backdrop-blur-sm"
              >
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                  <Star className="w-4 h-4" />
                </motion.div>
                المجتمع الإبداعي العربي الشامل
              </motion.div>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
              كل شيء تحتاجه{" "}
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-l from-yellow-600 via-primary to-amber-300 inline-block"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                في مكان واحد
              </motion.span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg md:text-2xl text-white/50 mb-12 max-w-3xl mx-auto leading-relaxed">
              ريلونك مجتمع عربي يجمع المصممين، المبرمجين، المحررين — مع مكتبة ضخمة من اللقطات، الكرومات، الصوتيات، الشروحات، الأكواد، والملحقات.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div {...tapEffect}>
                <Button
                  data-testid="btn-hero-join"
                  size="lg"
                  className="w-full sm:w-auto text-lg h-14 px-12 bg-primary text-black hover:bg-primary/90 shadow-[0_0_40px_rgba(212,175,55,0.5)] border border-primary/60 font-extrabold"
                  onClick={() => window.open("https://discord.gg/rilonc", "_blank")}
                >
                  انضم إلى السيرفر
                </Button>
              </motion.div>
              <motion.div {...tapEffect}>
                <Button
                  data-testid="btn-hero-explore"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto text-lg h-14 px-12 border-white/15 hover:bg-white/8 hover:border-primary/40 text-white transition-all backdrop-blur-sm"
                  onClick={() => scrollTo("#factions")}
                >
                  استكشف الفصائل
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-20 flex justify-center"
          >
            <motion.button
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              onClick={() => scrollTo("#factions")}
              className="text-white/25 hover:text-primary transition-colors"
            >
              <ChevronDown className="w-8 h-8" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ───── FACTIONS ───── */}
      <section id="factions" className="py-24 border-y border-white/5 bg-black/40">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">الفصائل</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                ثلاث فصائل <span className="text-primary">لا تُقهر</span>
              </h2>
              <p className="text-white/45 max-w-2xl mx-auto">اختر فصيلك وانضم إلى رحلة لا تُنسى — كل فصيل له هويته ولقطاته الخاصة.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {factions.map((faction) => (
                <motion.div
                  key={faction.id}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -8 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative p-8 rounded-2xl bg-gradient-to-br ${faction.color} border ${faction.border} cursor-pointer group shadow-xl ${faction.glow} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-16 h-16 rounded-2xl ${faction.iconBg} flex items-center justify-center mb-6 border ${faction.border}`}
                  >
                    <faction.icon className={`w-8 h-8 ${faction.iconColor}`} />
                  </motion.div>

                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold mb-3 ${faction.badge}`}>
                    {faction.count} {faction.countLabel}
                  </div>

                  <h3 className="text-white font-extrabold text-2xl mb-1">{faction.name}</h3>
                  <p className={`${faction.text} text-sm font-semibold mb-3`}>{faction.nameAr}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{faction.desc}</p>

                  <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${faction.text.replace("text-", "via-")} to-transparent opacity-50`} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── SPECIALIZATIONS ───── */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">التخصصات</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                مجتمع يجمع <span className="text-primary">كل المبدعين</span>
              </h2>
              <p className="text-white/45 max-w-xl mx-auto">سواء كنت مصمماً أو مطوراً أو محرراً — هذا مكانك.</p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {specializations.map((cat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${cat.color} border ${cat.border} cursor-pointer group shadow-lg`}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-black/30"
                  >
                    <cat.icon className={`w-6 h-6 ${cat.text}`} />
                  </motion.div>
                  <p className="text-white font-bold text-base">{cat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── MEMBERS ───── */}
      <section id="members" className="py-24 border-y border-white/5 bg-black/40">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">الأعضاء</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                فريق <span className="text-primary">ريلونك</span>
              </h2>
              <p className="text-white/45 max-w-xl mx-auto">الأفراد الذين يجعلون هذا المجتمع يتنفس.</p>
            </motion.div>

            {/* Category tabs */}
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
              {memberCategories.map((cat) => {
                const count = (members[cat.key] ?? []).length;
                const isActive = activeTab === cat.key;
                return (
                  <motion.button
                    key={cat.key}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setActiveTab(cat.key)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                      isActive
                        ? `${cat.bg} ${cat.border} ${cat.color} shadow-lg`
                        : "bg-white/[0.04] border-white/10 text-white/50 hover:text-white hover:bg-white/[0.07]"
                    }`}
                    style={isActive ? { boxShadow: `0 0 16px ${cat.neon}` } : {}}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                    {count > 0 && (
                      <span className={`text-xs px-1.5 py-0.5 rounded-md font-bold ${isActive ? cat.bg : "bg-white/10"}`}>
                        {count}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Members grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {currentMembers.length === 0 ? (
                  <div className="text-center py-16 text-white/25">
                    <currentCat.icon className="w-14 h-14 mx-auto mb-4 opacity-30" />
                    <p className="text-lg font-medium">لا يوجد أعضاء مضافون في هذه الفئة بعد</p>
                    <p className="text-sm mt-1">يمكن إضافة الأعضاء من لوحة التحكم</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-w-6xl mx-auto">
                    {currentMembers.map((member) => (
                      <MemberCard
                        key={member.id}
                        member={member}
                        cat={currentCat}
                        onClick={() => handleMemberClick(member.id)}
                        isActive={activeMember === member.id}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ───── CONTENT ───── */}
      <section id="content" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">المحتوى</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                مكتبة <span className="text-primary">شاملة لكل شيء</span>
              </h2>
              <p className="text-white/45 max-w-xl mx-auto">من الصورة إلى الكود — كل ما تحتاجه لمشاريعك.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {contentTypes.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 cursor-pointer group hover:border-primary/25 transition-all"
                >
                  <motion.div
                    whileHover={{ scale: 1.25, rotate: 8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5"
                  >
                    <item.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section id="stats" className="py-24 border-y border-white/5 bg-black/30">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">الإحصائيات</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                أرقام <span className="text-primary">تتحدث عن نفسها</span>
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {statsData.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale: 1.06, y: -6 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="text-center p-8 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-primary/25 cursor-pointer"
                >
                  <motion.div
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4"
                  >
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </motion.div>
                  <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-primary to-yellow-600 mb-2">
                    <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                  </div>
                  <p className="text-white/45 text-sm font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── ABOUT ───── */}
      <section id="about" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeUp}>
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">عن ريلونك</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                قصة <span className="text-primary">لم تنتهِ بعد</span>
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">
                ريلونك ليس مجرد سيرفر ديسكورد — إنه بيت لكل مبدع عربي. من المصمم الذي يبحث عن كرومات احترافية، إلى المبرمج الذي يحتاج إلى نصائح، إلى الستريمر الذي يبني جمهوره — ريلونك هو المكان الذي يجمعكم.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4 mb-12">
              {[
                { color: "from-purple-500/20 to-purple-900/20 border-purple-500/30", label: "Respect", text: "text-purple-400" },
                { color: "from-red-500/20 to-red-900/20 border-red-500/30", label: "احمر", text: "text-red-400" },
                { color: "from-blue-500/20 to-blue-900/20 border-blue-500/30", label: "Outlaw", text: "text-blue-400" },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${f.color} border transition-all cursor-default`}
                >
                  <p className={`font-extrabold text-lg ${f.text}`}>{f.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div {...tapEffect}>
                <Button
                  size="lg"
                  className="h-14 px-10 bg-primary text-black font-bold hover:bg-primary/90 shadow-[0_0_35px_rgba(212,175,55,0.45)] border border-primary/50 text-base"
                  onClick={() => window.open("https://discord.gg/rilonc", "_blank")}
                >
                  <ExternalLink className="w-5 h-5 ml-2" />
                  انضم إلى السيرفر
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="border-t border-white/8 py-12 bg-black/60">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="text-primary w-7 h-7" />
              <span className="text-xl font-extrabold tracking-widest text-white">RILONC</span>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: ExternalLink, href: "https://discord.gg/rilonc", label: "Discord", color: "hover:text-indigo-400" },
                { icon: Twitter, href: "https://twitter.com/rilonc", label: "Twitter", color: "hover:text-blue-400" },
                { icon: Youtube, href: "https://youtube.com/rilonc", label: "YouTube", color: "hover:text-red-400" },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 ${s.color} transition-all hover:border-white/20`}
                  title={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>

            <div className="flex items-center gap-6 text-white/35 text-sm">
              <motion.button
                {...tapEffect}
                onClick={() => setLocation("/admin/login")}
                className="hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                لوحة الإدارة
              </motion.button>
              <span className="text-white/15">|</span>
              <span>© 2025 Rilonc. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
