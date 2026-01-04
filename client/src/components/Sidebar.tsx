import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Plus,
  Sun,
  Moon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { CreateTaskForm } from "./CreateTaskForm";
import { useTheme } from "@/hooks/use-theme"; // 🌗 EKLENDİ

export function Sidebar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme(); // 🌗 EKLENDİ
  const [location] = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      title: "Profile",
      icon: User,
      path: "/profile",
    },
  ];

  return (
    <motion.div
      animate={{ width: isCollapsed ? 80 : 288 }}
      className={cn(
        "hidden lg:flex flex-col fixed inset-y-0 left-0 border-r border-border/50 z-20 transition-all duration-300 shadow-[4px_0_24px_rgba(0,0,0,0.02)]",
        "bg-background",
        isCollapsed ? "w-20" : "w-72"
      )}
    >
      {/* Brand */}
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-gradient-to-tr from-primary to-accent rounded-xl flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-primary/20">
              T
            </div>
            <span className="font-display text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Taskify
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 text-muted-foreground hover:text-primary rounded-lg"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Quick Action */}
      <div className="px-4 mb-8">
        {!isCollapsed ? (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full h-12 rounded-xl font-bold gap-2 shadow-lg shadow-primary/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
                <Plus className="h-5 w-5" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display font-bold">
                  Create New Task
                </DialogTitle>
              </DialogHeader>
              <CreateTaskForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        ) : (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button
                size="icon"
                className="h-12 w-12 rounded-xl mx-auto shadow-lg shadow-primary/10"
              >
                <Plus className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display font-bold">
                  Create New Task
                </DialogTitle>
              </DialogHeader>
              <CreateTaskForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group relative",
                location === item.path
                  ? "bg-primary/5 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 transition-transform group-hover:scale-110",
                  location === item.path
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              />
              {!isCollapsed && <span>{item.title}</span>}
              {location === item.path && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                />
              )}
            </div>
          </Link>
        ))}
      </nav>

      {/* Footer Area */}
      <div className="p-4 mt-auto border-t border-border/50 bg-muted/10 space-y-3">
        {/* 🌗 THEME TOGGLE */}
        <Button
          variant="ghost"
          size={isCollapsed ? "icon" : "sm"}
          onClick={toggleTheme}
          className={cn(
            "w-full justify-center gap-2 rounded-xl text-muted-foreground hover:text-foreground"
          )}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
          {!isCollapsed && (
            <span className="text-sm">
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </span>
          )}
        </Button>

        {/* User Area */}
        <div
          className={cn(
            "flex items-center gap-3 p-3 rounded-2xl border border-border/30 shadow-sm bg-background",
            isCollapsed ? "justify-center" : ""
          )}
        >
          <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
            <CheckSquare className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">
                {user?.email?.split("@")[0]}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                Member
              </p>
            </div>
          )}
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => logout()}
              className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-lg"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
