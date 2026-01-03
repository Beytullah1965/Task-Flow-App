import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  const { isAuthenticated } = await import("./replit_integrations/auth/replitAuth");

  app.get(api.tasks.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user!.claims.sub;
    let tasks = await storage.getTasks(userId);
    
    // Seed if empty
    if (tasks.length === 0) {
      await storage.createTask(userId, { title: "Welcome to Task Manager", user_id: userId, description: "This is your first task. You can edit or delete it.", isCompleted: false });
      await storage.createTask(userId, { title: "Explore Features", user_id: userId, description: "Try adding a new task or marking this one as complete.", isCompleted: false });
      await storage.createTask(userId, { title: "Review Settings", user_id: userId, description: "Check out your profile page.", isCompleted: true });
      tasks = await storage.getTasks(userId);
    }

    res.json(tasks);
  });

  app.get(api.tasks.get.path, isAuthenticated, async (req, res) => {
    const task = await storage.getTask(Number(req.params.id));
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  });

  app.post(api.tasks.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.tasks.create.input.parse(req.body);
      const task = await storage.createTask(req.user!.claims.sub, input);
      res.status(201).json(task);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.tasks.update.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.tasks.update.input.parse(req.body);
      const task = await storage.updateTask(Number(req.params.id), input);
      res.json(task);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.tasks.delete.path, isAuthenticated, async (req, res) => {
    await storage.deleteTask(Number(req.params.id));
    res.status(204).send();
  });

  return httpServer;
}
