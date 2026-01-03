import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTaskSchema, type InsertTask, type Task } from "@shared/schema";
import { useCreateTask, useUpdateTask } from "@/hooks/use-tasks";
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

interface CreateTaskFormProps {
  onSuccess?: () => void;
  initialData?: Task;
}

export function CreateTaskForm({ onSuccess, initialData }: CreateTaskFormProps) {
  const { mutate: createTask, isPending: isCreating } = useCreateTask();
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  
  const isEditing = !!initialData;
  const isPending = isCreating || isUpdating;

  const form = useForm<InsertTask>({
    resolver: zodResolver(insertTaskSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      isCompleted: initialData?.isCompleted || false,
      userId: initialData?.userId || "", // Managed by backend/schema but needed for types
    },
  });

  function onSubmit(data: InsertTask) {
    if (isEditing && initialData) {
      updateTask(
        { id: initialData.id, ...data },
        { onSuccess }
      );
    } else {
      createTask(data, {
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
              <FormLabel className="font-semibold text-foreground">Task Title</FormLabel>
              <FormControl>
                <Input 
                  placeholder="What needs to be done?" 
                  className="bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all duration-200"
                  {...field} 
                />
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
              <FormLabel className="font-semibold text-foreground">Description (Optional)</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Add some details..." 
                  className="min-h-[100px] resize-none bg-muted/50 border-transparent focus:bg-background focus:border-primary transition-all duration-200"
                  {...field} 
                  value={field.value || ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-end gap-3 pt-2">
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto font-bold px-8">
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEditing ? "Update Task" : "Create Task"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
