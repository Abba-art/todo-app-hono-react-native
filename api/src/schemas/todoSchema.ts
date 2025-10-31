import z, { boolean, number, string } from "zod";

export const CreateTodoSchema = z.object({
    title:z.string().min(2,"Le titre doit contenir minimum 2 caractere !"),
    completed: z.boolean().optional().default(false)
})

export const UpdateTodoStatusSchema = z.object({
  completed: z.boolean(),
})

export const UpdateTodoTitleSchema = z.object({
  title: z.string()
    .min(2, "Le titre est trop court.")
    .nonempty("Le titre ne peut pas être vide."),
});

export const DeleteTodoShema = z.object({
  id: z.number().positive("Veuillser entrer une valeur positive ! ")
})
