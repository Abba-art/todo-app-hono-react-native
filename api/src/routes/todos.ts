import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { authMiddleware } from "../middleware/auth.js";
import {
  createTodo,
  deleteElement,
  getAllTodos,
  updateTodoStatus,
  updateTodoTitle,
} from "../services/todoService.js";
import {
  CreateTodoSchema,
  DeleteTodoShema,
  UpdateTodoStatusSchema,
  UpdateTodoTitleSchema,
} from "../schemas/todoSchema.js";


type User = { id: number; email: string };

type AppEnv = {
  Variables: {
    user: User;
  };
};

const todos = new Hono<AppEnv>();

todos.use("*", authMiddleware);

todos.get("/", async (c) => {
  const user = c.get("user");
  const list = await getAllTodos(user.id);
  return c.json(list);
});

todos.post("/", zValidator("json", CreateTodoSchema), async (c) => {
  // ⚡ Cast pour indiquer à TypeScript que c.get("user") est de type User
  const user = c.get("user") as { id: number; email: string };
  const { title, completed } = c.req.valid("json");
  const todo = await createTodo({ title, completed, userId: user.id });
  return c.json(todo, 201);
});

// ✅ Modifier le statut d’un todo
todos.put("/:id/status", zValidator("json", UpdateTodoStatusSchema), async (c) => {
  const { completed } = c.req.valid("json");
  const id = Number(c.req.param("id"));
  const updated = await updateTodoStatus({ id, completed });
  return c.json(updated, 200);
});

// ✅ Modifier le titre d’un todo
todos.put("/:id/title", zValidator("json", UpdateTodoTitleSchema), async (c) => {
  const { title } = c.req.valid("json");
  const id = Number(c.req.param("id"));
  const updated = await updateTodoTitle({ id, title });
  return c.json(updated, 200);
});

// ✅ Supprimer un todo
todos.delete("/:id", async (c) => {
  try {
    const id = Number(c.req.param("id"));
    const deleted = await deleteElement({ id });
    return c.json(deleted, 200);
  } catch {
    return c.json({ message: "Erreur lors de la suppression" }, 400);
  }
});
export default todos