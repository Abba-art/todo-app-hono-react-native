import { HTTPException } from "hono/http-exception";
import { prisma } from "../lib/prisma.js";
import type z from "zod";
import type {
  CreateTodoSchema,
  DeleteTodoShema
} from "../schemas/todoSchema.js";

// ✅ Création d’un todo lié à un utilisateur
export async function createTodo({
  title,
  completed,
  userId
}: { title: string; completed?: boolean; userId: number }) {
  try {
    return await prisma.todo.create({
      data: { title, completed, userId },
    });
  } catch (error) {
    throw new HTTPException(400, {
      message: "Impossible de créer un todo actuellement. Réessayez plus tard.",
    });
  }
}

// ✅ Récupération des todos pour un utilisateur
export async function getAllTodos(userId: number) {
  try {
    return await prisma.todo.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    throw new HTTPException(400, {
      message: "Impossible de récupérer les todos actuellement.",
    });
  }
}

// ✅ Mise à jour du statut
export async function updateTodoStatus({
  id,
  completed,
}: {
  id: number;
  completed: boolean;
}) {
  try {
    return await prisma.todo.update({
      where: { id },
      data: { completed },
    });
  } catch (error) {
    throw new HTTPException(400, {
      message:
        "Impossible de changer le statut actuellement, veuillez réessayer plus tard !",
    });
  }
}

// ✅ Mise à jour du titre
export async function updateTodoTitle({
  id,
  title,
}: {
  id: number;
  title: string;
}) {
  try {
    return await prisma.todo.update({
      where: { id },
      data: { title },
    });
  } catch (error) {
    throw new HTTPException(400, {
      message: "Impossible de modifier le titre pour le moment !",
    });
  }
}

// ✅ Suppression d’un todo
export async function deleteElement(id: z.infer<typeof DeleteTodoShema>) {
  try {
    return await prisma.todo.delete({ where: id });
  } catch (error) {
    throw new HTTPException(400, {
      message:
        "Impossible de supprimer l'élément actuellement, veuillez réessayer plus tard !",
    });
  }
}
