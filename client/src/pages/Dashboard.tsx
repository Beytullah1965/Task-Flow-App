import { useAuth } from "@/hooks/use-auth";
import { useTasks } from "@/hooks/use-tasks";
import { TaskCard } from "@/components/TaskCard";
import { CreateTaskForm } from "@/components/CreateTaskForm";
import {
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  PartyPopper,
  ListTodo,
  SearchX,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";
import { motion } from "framer-motion";

type Priority = "low" | "medium" | "high" | "all";

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, isLoading, createTask } = useTasks();

  const [searchQuery, setSearchQuery] = useState("");
  const [quickTaskTitle, setQuickTaskTitle] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority>("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "there";

  /* =======================
     DATE NORMALIZATION
  ======================= */
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  /* =======================
     GLOBAL STATS
  ======================= */
  const totalTasks = tasks.length;

  const todayTasks = tasks.filter((t) => {
    if (!t.due_date) return false;
    const due = new Date(t.due_date);
    due.setHours(0, 0, 0, 0);
    return due.getTime() === today.getTime();
  }).length;

  const overdueTaskCount = tasks.filter((t) => {
    if (!t.due_date || !t.updated_at || !t.isCompleted === false) return false;
    const due = new Date(t.due_date);
    due.setHours(0, 0, 0, 0);
    return due < today && !t.isCompleted;
  }).length;

  /* =======================
     PRODUCTIVITY INSIGHT
  ======================= */
  const todayCompletedCount = tasks.filter((t) => {
    if (!t.isCompleted || !t.completed_at) return false;
    const completedAt = new Date(t.completed_at);
    completedAt.setHours(0, 0, 0, 0);
    return completedAt.getTime() === today.getTime();
  }).length;


  /* =======================
     FILTERED TASKS
  ======================= */
  const filteredTasks = tasks
    .filter(
      (task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((task) =>
      priorityFilter === "all" ? true : task.priority === priorityFilter
    );

  const completedTasks = filteredTasks.filter((t) => t.isCompleted);
  const pendingTasks = filteredTasks.filter((t) => !t.isCompleted);

  const overdueTasks = filteredTasks.filter((t) => {
    if (!t.due_date || t.isCompleted) return false;
    const due = new Date(t.due_date);
    due.setHours(0, 0, 0, 0);
    return due < today;
  });

  /* =======================
     QUICK ADD
  ======================= */
  const handleQuickAdd = async (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key !== "Enter") return;
    if (!quickTaskTitle.trim()) return;

    await createTask.mutateAsync({
      title: quickTaskTitle,
      description: "",
      isCompleted: false,
    });

    setQuickTaskTitle("");
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  /* =======================
     SMART EMPTY LOGIC
  ======================= */
  const showEmpty = filteredTasks.length === 0;

  let emptyConfig: {
    icon: React.ReactNode;
    title: string;
    description: string;
  } | null = null;

  if (tasks.length === 0) {
    emptyConfig = {
      icon: <ListTodo className="h-10 w-10 text-muted-foreground" />,
      title: "No tasks yet",
      description: "Create your first task to get started.",
    };
  } else if (searchQuery) {
    emptyConfig = {
      icon: <SearchX className="h-10 w-10 text-muted-foreground" />,
      title: "No results found",
      description: "Try a different search keyword.",
    };
  } else if (priorityFilter !== "all") {
    emptyConfig = {
      icon: <AlertCircle className="h-10 w-10 text-muted-foreground" />,
      title: `No ${priorityFilter} priority tasks`,
      description: "Looks clean here. Nice.",
    };
  } else if (overdueTasks.length === 0 && pendingTasks.length > 0) {
    emptyConfig = {
      icon: <PartyPopper className="h-10 w-10 text-green-500" />,
      title: "No overdue tasks 🎉",
      description: "You're completely on track.",
    };
  } else if (pendingTasks.length === 0 && completedTasks.length > 0) {
    emptyConfig = {
      icon: <CheckCircle2 className="h-10 w-10 text-green-500" />,
      title: "All tasks completed",
      description: "Time to relax or add new goals.",
    };
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* HEADER */}
      <header className="bg-background border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {userName}
            </h1>

            {/* PRODUCTIVITY INSIGHT */}
            <div className="mt-2 flex items-center gap-2 text-sm">
              <Flame className="h-4 w-4 text-orange-500" />
              {todayCompletedCount > 0 ? (
                <span>
                  Today you completed{" "}
                  <strong>{todayCompletedCount}</strong>{" "}
                  task{todayCompletedCount > 1 && "s"} 💪
                </span>
              ) : (
                <span className="text-muted-foreground">
                  No tasks completed today — let’s start 🚀
                </span>
              )}
            </div>

            <div className="flex gap-4 text-sm text-muted-foreground mt-1">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                {completedTasks.length} Completed
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-orange-500" />
                {pendingTasks.length} Pending
              </span>
            </div>
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>
                  Add a new task to your list.
                </DialogDescription>
              </DialogHeader>
              <CreateTaskForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="Today" value={todayTasks} color="text-blue-600" />
          <StatCard title="Overdue" value={overdueTaskCount} color="text-red-600" />
          <StatCard title="Total Tasks" value={totalTasks} color="text-green-600" />
        </div>

        {/* TOOLBAR */}
        <div className="flex flex-col sm:flex-row gap-4 bg-background p-4 rounded-2xl border border-border">
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <Input
            placeholder="Quick add task..."
            value={quickTaskTitle}
            onChange={(e) => setQuickTaskTitle(e.target.value)}
            onKeyDown={handleQuickAdd}
            className="sm:max-w-xs"
          />

          <div className="flex gap-2">
            {["all", "low", "medium", "high"].map((p) => (
              <Button
                key={p}
                size="sm"
                variant={priorityFilter === p ? "default" : "ghost"}
                onClick={() => setPriorityFilter(p as Priority)}
              >
                {p}
              </Button>
            ))}
          </div>
        </div>

        {/* TASK LIST / EMPTY */}
        {showEmpty && emptyConfig ? (
          <SmartEmptyState {...emptyConfig} />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

/* =======================
   STAT CARD
======================= */
function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-background border border-border rounded-xl p-4 flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">{title}</span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
    </div>
  );
}

/* =======================
   SMART EMPTY STATE
======================= */
function SmartEmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-24 bg-background rounded-2xl border-2 border-dashed border-border"
    >
      {icon}
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="text-muted-foreground mt-2 text-center">
        {description}
      </p>
    </motion.div>
  );
}

