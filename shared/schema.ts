import {
  pgTable,
  text,
  serial,
  boolean,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

/* =======================
   TABLE
======================= */

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),

  title: text("title").notNull(),
  description: text("description"),

  isCompleted: boolean("is_completed")
    .default(false)
    .notNull(),

  user_id: varchar("user_id").notNull(),

  priority: text("priority")
    .$type<"low" | "medium" | "high">()
    .notNull()
    .default("medium"),

  due_date: timestamp("due_date"),

  createdAt: timestamp("created_at").defaultNow(),
});

/* =======================
   ZOD SCHEMA
======================= */

export const insertTaskSchema = createInsertSchema(tasks, {
  due_date: z.preprocess(
    (val) => {
      if (!val) return null;
      if (typeof val === "string") return new Date(val);
      return val;
    },
    z
      .date()
      .nullable()
      .refine((date) => {
        if (!date) return true;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
      }, {
        message: "Due date cannot be in the past",
      })
  ),
}).omit({
  id: true,
  createdAt: true,
});

/* =======================
   TYPES
======================= */

export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type CreateTaskRequest = InsertTask;
export type UpdateTaskRequest = Partial<InsertTask>;
