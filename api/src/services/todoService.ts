import { HTTPException } from "hono/http-exception";
import { prisma } from "../lib/prisma.js";
import type z from "zod";
import type { CreateTodoSchema, UpdateTodoStatusSchema, UpdateTodoTitleSchema, DeleteTodoShema } from "../schemas/todoSchema.js";

export async function createTodo({ title , completed }: z.infer<typeof CreateTodoSchema>) {
    try {
        const createTodo = await prisma.todo.create({
            data: {
                title: title,
                completed:completed
            }
        })
        return createTodo
    } catch (error) {
        throw new HTTPException(400, {
            message: `Impossible de cree un element actuellement veuillez reesayer plus tard !`
        })
    }
}

export async function getAllTodos() {
    try {
        const TodoElement = await prisma.todo.findMany()

        return TodoElement;
    } catch (error) {
        throw new HTTPException(400, {
            message: `Impossible de fetch les donnees pour le moment !`
        })
    }
}

export async function updateTodoStatus({ id, completed }: { id: number, completed: boolean }) {
  try {
    const changeStatus = await prisma.todo.update({
      where: { id },
      data: { completed }
    })
    return changeStatus
  } catch (error) {
    throw new HTTPException(400, {
      message: `Impossible de changer le statut actuellement veuillez reesayer plus tard !`
    })
  }
}

export async function updateTodoTitle({ id, title }: { id: number, title: string }) {
    try {
        const updateTitle = await prisma.todo.update({
            where: { id: id },
            data: {
                title: title
            }
        })
        return updateTitle
    } catch (error) {
        throw new HTTPException(400, {
            message: `Impossible de modifier le titre pour le moment ! `
        })
    }
}

export async function deleteElement(id: z.infer<typeof DeleteTodoShema>) {
    try {
        const deleteTodo = await prisma.todo.delete({
            where: id,
        })
        return deleteTodo;
    } catch (error) {
        throw new HTTPException(400, {
            message: `Impossible de supprimer l'élément actuellement veuillez réessayer plus tard !`
        })
    }
}
