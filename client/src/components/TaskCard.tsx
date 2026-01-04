import {
  Trash2,
  CheckCircle,
  Circle,
  Hourglass,
  Pencil,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Task } from "@shared/schema";
import { useTasks } from "@/hooks/use-tasks";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { CreateTaskForm } from "./CreateTaskForm";

interface TaskCardProps {
  task: Task;
}

const priorityStyles: Record<string, string> = {
  low: "bg-green-500 text-white",
  medium: "bg-yellow-500 text-black",
  high: "bg-red-500 text-white",
};

export function TaskCard({ task }: TaskCardProps) {
  const { updateTask, deleteTask } = useTasks();

  const isOverdue =
    task.due_date &&
    !task.isCompleted &&
    new Date(task.due_date) < new Date();

  const handleToggleComplete = () => {
    if (task.isCompleted) {
      // UNDO complete
      updateTask.mutate({
        id: task.id,
        updates: {
          isCompleted: false,
          completed_at: null,
        },
      });
    } else {
      // COMPLETE task
      updateTask.mutate({
        id: task.id,
        updates: {
          isCompleted: true,
          completed_at: new Date().toISOString(),
        },
      });
    }
  };

  return (
    <Card
      className={cn(
        "rounded-2xl p-8 min-h-[260px] transition flex flex-col",
        task.isCompleted && "opacity-60",
        isOverdue && "border border-red-600"
      )}
    >
      <div className="flex gap-4">
        <div className="pt-2 shrink-0">
          <span
            className={cn(
              "block h-3 w-3 rounded-full",
              task.isCompleted
                ? "bg-green-500"
                : isOverdue
                ? "bg-red-500"
                : "bg-blue-500"
            )}
          />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex justify-between">
            <h3
              className={cn(
                "text-lg font-semibold",
                task.isCompleted && "line-through"
              )}
            >
              {task.title}
            </h3>

            <Badge className={priorityStyles[task.priority]}>
              {task.priority}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground min-h-[40px]">
            {task.description}
          </p>

          {task.due_date && (
            <div
              className={cn(
                "flex items-center gap-2 text-sm font-semibold",
                isOverdue
                  ? "text-red-600 dark:text-red-500"
                  : "text-red-500 dark:text-red-400"
              )}
            >
              <Hourglass className="h-4 w-4" />
              {format(new Date(task.due_date), "PPP")}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-auto flex justify-end gap-3 pt-8">
        <Button
          variant="outline"
          size="sm"
          onClick={handleToggleComplete}
        >
          {task.isCompleted ? (
            <>
              <CheckCircle className="mr-1 h-4 w-4 text-green-500" />
              Undo
            </>
          ) : (
            <>
              <Circle className="mr-1 h-4 w-4" />
              Complete
            </>
          )}
        </Button>

        {/* ✏️ EDIT MODAL */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon">
              <Pencil className="h-4 w-4" />
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
            </DialogHeader>

            <CreateTaskForm
              initialData={task}
              onSuccess={() => document.body.click()}
            />
          </DialogContent>
        </Dialog>

        <Button
          variant="ghost"
          size="icon"
          className="text-destructive"
          onClick={() => deleteTask.mutate(task.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
