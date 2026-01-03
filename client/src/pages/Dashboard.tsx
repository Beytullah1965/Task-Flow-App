import { useTasks } from "@/hooks/use-tasks";
import { Sidebar } from "@/components/Sidebar";
import { TaskCard } from "@/components/TaskCard";
import { CreateTaskForm } from "@/components/CreateTaskForm";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { Plus, Loader2, Sparkles, Inbox } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Dashboard() {
  const { data: tasks, isLoading, error } = useTasks();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-destructive font-medium">
        Error loading tasks: {error.message}
      </div>
    );
  }

  const pendingTasks = tasks?.filter(t => !t.isCompleted) || [];
  const completedTasks = tasks?.filter(t => t.isCompleted) || [];

  return (
    <div className="flex min-h-screen bg-muted/20">
      <Sidebar />
      
      <main className="flex-1 lg:pl-72">
        <div className="max-w-5xl mx-auto p-4 md:p-8 lg:p-12 space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">My Tasks</h1>
              <p className="text-muted-foreground mt-1">
                You have {pendingTasks.length} pending tasks today
              </p>
            </div>

            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="rounded-full px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  <Plus className="mr-2 h-5 w-5" />
                  New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-display">Create New Task</DialogTitle>
                  <DialogDescription>
                    Add a new item to your list. Break big goals into small steps.
                  </DialogDescription>
                </DialogHeader>
                <CreateTaskForm onSuccess={() => setIsCreateOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>

          {/* Empty State */}
          {tasks?.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-border rounded-3xl bg-white/50"
            >
              <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Inbox className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold mb-2">You're all caught up!</h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                Your task list is empty. Start by adding a new task to track your goals.
              </p>
              <Button onClick={() => setIsCreateOpen(true)} variant="outline" className="border-primary text-primary hover:bg-primary/5">
                Create your first task
              </Button>
            </motion.div>
          )}

          {/* Pending Tasks */}
          {pendingTasks.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider pl-1">In Progress</h2>
              <div className="grid gap-4">
                <AnimatePresence>
                  {pendingTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <div className="space-y-4 pt-8">
              <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider pl-1 flex items-center gap-2">
                Completed <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs">{completedTasks.length}</span>
              </h2>
              <div className="grid gap-4 opacity-80">
                {completedTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
