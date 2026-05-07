import { useState } from "react";
import { useLocation, Switch, Route, Link, Redirect } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { LayoutDashboard, Megaphone, Settings, Info, LogOut, Hexagon, Menu, X, Users } from "lucide-react";
import Overview from "./admin/Overview";
import Announcements from "./admin/Announcements";
import ServerInfo from "./admin/ServerInfo";
import AdminSettings from "./admin/Settings";
import Members from "./admin/Members";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "نظرة عامة" },
  { href: "/admin/announcements", icon: Megaphone, label: "الإعلانات" },
  { href: "/admin/members", icon: Users, label: "إدارة الأعضاء" },
  { href: "/admin/info", icon: Info, label: "معلومات السيرفر" },
  { href: "/admin/settings", icon: Settings, label: "الإعدادات" },
];

export default function AdminDashboard() {
  const [location, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage("admin_logged_in", false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isLoggedIn) {
    return <Redirect to="/admin/login" />;
  }

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLocation("/admin/login");
  };

  const currentLabel = navItems.find(n => {
    if (n.href === "/admin") return location === "/admin";
    return location.startsWith(n.href);
  })?.label ?? "لوحة الإدارة";

  const SidebarContent = () => (
    <>
      <div className="h-20 flex items-center px-6 border-b border-white/8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setLocation("/")}
        >
          <Hexagon className="text-primary w-6 h-6" />
          <span className="text-lg font-extrabold text-white tracking-wider">RILONC Admin</span>
        </motion.div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.href === "/admin" ? location === "/admin" : location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/25 shadow-[0_0_12px_rgba(212,175,55,0.15)]"
                    : "text-white/55 hover:text-white border border-transparent hover:bg-white/5"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="mr-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/8">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Button
            data-testid="btn-logout"
            variant="ghost"
            className="w-full flex items-center justify-start gap-3 text-red-400/80 hover:text-red-300 hover:bg-red-400/10 rounded-xl"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </Button>
        </motion.div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      <aside className="w-64 border-l border-white/8 bg-black/70 flex-col hidden md:flex shrink-0">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-40 md:hidden backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-64 bg-[#080808] border-l border-white/10 z-50 flex flex-col md:hidden"
            >
              <div className="absolute top-4 left-4">
                <button onClick={() => setMobileOpen(false)} className="text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col min-h-screen overflow-hidden min-w-0">
        <header className="h-16 border-b border-white/8 bg-black/50 backdrop-blur-md flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-white/60 hover:text-white"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </motion.button>
            <h1 className="text-white font-bold text-lg">{currentLabel}</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/35 text-sm hidden sm:block">admin@rilonc.com</span>
            <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
              <Hexagon className="w-4 h-4 text-primary" />
            </div>
          </div>
        </header>

        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="flex-1 overflow-y-auto p-6 lg:p-10"
        >
          <Switch>
            <Route path="/admin" component={Overview} />
            <Route path="/admin/announcements" component={Announcements} />
            <Route path="/admin/members" component={Members} />
            <Route path="/admin/info" component={ServerInfo} />
            <Route path="/admin/settings" component={AdminSettings} />
          </Switch>
        </motion.div>
      </main>
    </div>
  );
}
