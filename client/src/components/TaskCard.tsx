import { Task } from "@shared/schema";
import { useUpdateTask, useDeleteTask } from "@/hooks/use-tasks";
import { format } from "date-fns";
import { Check, Trash2, Edit2, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreateTaskForm } from "./CreateTaskForm";
import { useState } from "react";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const toggleComplete = () => {
    updateTask({ id: task.id, isCompleted: !task.isCompleted });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative p-6 rounded-2xl border transition-all duration-300",
        task.isCompleted
          ? "bg-muted/30 border-transparent opacity-75"
          : "bg-white border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20"
      )}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox Button */}
        <button
          onClick={toggleComplete}
          disabled={isUpdating}
          className={cn(
            "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            task.isCompleted
              ? "border-primary bg-primary text-primary-foreground"
              : "border-muted-foreground/30 hover:border-primary/50 bg-transparent"
          )}
        >
          {task.isCompleted && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "font-semibold text-lg leading-tight transition-colors",
                task.isCompleted ? "text-muted-foreground line-through" : "text-foreground"
              )}
            >
              {task.title}
            </h3>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Task</DialogTitle>
                  </DialogHeader>
                  <CreateTaskForm 
                    initialData={task} 
                    onSuccess={() => setIsEditDialogOpen(false)} 
                  />
                </DialogContent>
              </Dialog>

              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {task.description && (
            <p className={cn(
              "mt-2 text-sm leading-relaxed",
              task.isCompleted ? "text-muted-foreground/70" : "text-muted-foreground"
            )}>
              {task.description}
            </p>
          )}

          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground font-medium">
            <Clock className="h-3.5 w-3.5" />
            <span>{task.createdAt ? format(new Date(task.createdAt), "MMM d, yyyy") : "No date"}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
