import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTaskSchema, type InsertTask, type Task } from "@shared/schema";
import { useTasks } from "@/hooks/use-tasks";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreateTaskFormProps {
  onSuccess?: () => void;
  initialData?: Task;
}

const priorities = [
  { value: "low", label: "Low", color: "bg-green-500" },
  { value: "medium", label: "Medium", color: "bg-yellow-500" },
  { value: "high", label: "High", color: "bg-red-500" },
] as const;

export function CreateTaskForm({ onSuccess, initialData }: CreateTaskFormProps) {
  const { createTask, updateTask } = useTasks();
  const isEditing = Boolean(initialData);
  const isPending = createTask.isPending || updateTask.isPending;

  const today = new Date().toISOString().split("T")[0];

  const form = useForm<InsertTask>({
    resolver: zodResolver(insertTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      isCompleted: false,
      priority: "medium",
      due_date: null,
      user_id: "",
    },
  });

  // 👉 EDIT MODE PREFILL
  useEffect(() => {
    if (initialData) {
      form.reset({
        title: initialData.title,
        description: initialData.description ?? "",
        isCompleted: initialData.isCompleted,
        priority: initialData.priority,
        due_date: initialData.due_date
          ? new Date(initialData.due_date).toISOString().split("T")[0]
          : null,
        user_id: initialData.user_id,
      });
    }
  }, [initialData, form]);

  function onSubmit(data: InsertTask) {
    if (isEditing && initialData) {
      updateTask.mutate(
        { id: initialData.id, updates: data },
        { onSuccess }
      );
    } else {
      createTask.mutate(data, {
        onSuccess: () => {
          form.reset();
          onSuccess?.();
        },
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Task Title</FormLabel>
              <FormControl>
                <Input placeholder="What needs to be done?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description (optional)</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value || ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="priority"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Priority</FormLabel>
              <FormControl>
                <div className="flex gap-2">
                  {priorities.map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => field.onChange(p.value)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-semibold border",
                        field.value === p.value
                          ? `${p.color} text-white border-transparent`
                          : "bg-muted text-muted-foreground border-border"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="due_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Due Date</FormLabel>
              <FormControl>
                <Input
                  type="date"
                  min={today}
                  value={field.value ?? ""}
                  onChange={(e) =>
                    field.onChange(e.target.value || null)
                  }
                />
              </FormControl>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Update Task" : "Create Task"}
        </Button>
      </form>
    </Form>
  );
}


