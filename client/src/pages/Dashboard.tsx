import { useAuth } from "@/hooks/use-auth";
import { useTasks } from "@/hooks/use-tasks";
import { TaskCard } from "@/components/TaskCard";
import { CreateTaskForm } from "@/components/CreateTaskForm";
import { 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List as ListIcon,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, isLoading } = useTasks();
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedTasks = filteredTasks.filter(task => task.isCompleted);
  const pendingTasks = filteredTasks.filter(task => !task.isCompleted);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-muted/20">
        <div className="text-center space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground animate-pulse">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-12">
      <header className="bg-white border-b border-border/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">
                Welcome back, {user?.email?.split('@')[0]}
              </h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                  {tasks.filter(t => t.isCompleted).length} Completed
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-orange-500" />
                  {tasks.filter(t => !t.isCompleted).length} Pending
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                  <Button className="rounded-full px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                    <Plus className="mr-2 h-5 w-5" />
                    New Task
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-display font-bold">Create New Task</DialogTitle>
                    <DialogDescription>
                      Add a new item to your list. Break big goals into small steps.
                    </DialogDescription>
                  </DialogHeader>
                  <CreateTaskForm onSuccess={() => setIsCreateOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-2 rounded-2xl border border-border/50 shadow-sm">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search tasks..." 
              className="pl-10 bg-transparent border-none focus-visible:ring-0 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto border-t sm:border-t-0 pt-2 sm:pt-0">
            <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl">
              <Button 
                variant={viewMode === "grid" ? "default" : "ghost"} 
                size="sm" 
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "shadow-sm" : ""}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewMode === "list" ? "default" : "ghost"} 
                size="sm" 
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "shadow-sm" : ""}
              >
                <ListIcon className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full space-y-6">
          <TabsList className="bg-white/50 border border-border/50 p-1 rounded-2xl">
            <TabsTrigger value="all" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              All Tasks
              <Badge variant="secondary" className="ml-2 bg-muted">{filteredTasks.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="pending" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Pending
              <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-700">{pendingTasks.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="completed" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Completed
              <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">{completedTasks.length}</Badge>
            </TabsTrigger>
          </TabsList>

          <AnimatePresence mode="popLayout">
            <TabsContent value="all" className="mt-0">
              {filteredTasks.length > 0 ? (
                <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                  {filteredTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              ) : (
                <EmptyState query={searchQuery} />
              )}
            </TabsContent>

            <TabsContent value="pending" className="mt-0">
              {pendingTasks.length > 0 ? (
                <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                  {pendingTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              ) : (
                <EmptyState filter="pending" />
              )}
            </TabsContent>

            <TabsContent value="completed" className="mt-0">
              {completedTasks.length > 0 ? (
                <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                  {completedTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              ) : (
                <EmptyState filter="completed" />
              )}
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </main>
    </div>
  );
}

function EmptyState({ query, filter }: { query?: string, filter?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white/50 rounded-[2rem] border-2 border-dashed border-border/50"
    >
      <div className="h-16 w-16 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground mb-4">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-bold font-display">
        {query ? `No tasks matching "${query}"` : filter ? `No ${filter} tasks found` : "Your task list is empty"}
      </h3>
      <p className="text-muted-foreground mt-2 max-w-sm">
        {query ? "Try a different search term or clear the filter." : "Start by creating your first task to stay organized."}
      </p>
    </motion.div>
  );
}
