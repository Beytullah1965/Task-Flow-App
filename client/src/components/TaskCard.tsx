import { Trash2, CheckCircle, Circle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@shared/schema";
import { useTasks } from "@/hooks/use-tasks";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { updateTask, deleteTask } = useTasks();

  const handleToggleComplete = () => {
    updateTask.mutate({
      id: task.id,
      updates: { isCompleted: !task.isCompleted },
    });
  };

  const handleDelete = () => {
    deleteTask.mutate(task.id);
  };

  return (
    <Card className={task.isCompleted ? "opacity-60" : ""}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className={task.isCompleted ? "line-through" : ""}>
            {task.title}
          </CardTitle>
          <CardDescription>
            {task.createdAt && format(new Date(task.createdAt), "PPP")}
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive"
          onClick={handleDelete}
          disabled={deleteTask.isPending}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
          {task.description || "No description provided."}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Badge variant={task.isCompleted ? "secondary" : "default"}>
          {task.isCompleted ? "Completed" : "Pending"}
        </Badge>
        <Button
          variant="outline"
          size="sm"
          onClick={handleToggleComplete}
          disabled={updateTask.isPending}
        >
          {task.isCompleted ? (
            <>
              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
              Undo
            </>
          ) : (
            <>
              <Circle className="mr-2 h-4 w-4" />
              Complete
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
