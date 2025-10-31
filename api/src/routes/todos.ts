import { Hono } from "hono";
import { createTodo, deleteElement, getAllTodos, updateTodoStatus, updateTodoTitle } from "../services/todoService.js";
import { zValidator } from "@hono/zod-validator";
import { CreateTodoSchema, DeleteTodoShema, UpdateTodoStatusSchema, UpdateTodoTitleSchema } from "../schemas/todoSchema.js";

const todos = new Hono()

todos.get('/', async (c) => {
    const list = await getAllTodos()
    return c.json(list)
})

todos.post('/', zValidator('json', CreateTodoSchema), async (c) => {
    const { title, completed } = c.req.valid('json');
    const todo = await createTodo({ title, completed });
    return c.json(todo, 201)
})

todos.put('/:id/status' ,zValidator('json' , UpdateTodoStatusSchema ) , async (c)=>{
    const { completed } = c.req.valid('json')
    const id = Number(c.req.param("id"))
    const changeStatus = await updateTodoStatus({id , completed})
    return c.json(changeStatus ,200)
})

todos.put('/:id/title', zValidator('json', UpdateTodoTitleSchema), async (c) => {
   const {title} = c.req.valid('json')
  const id = Number(c.req.param("id"))     
  const changeStatus = await updateTodoTitle({ id, title })
  return c.json(changeStatus, 200)
})

todos.delete('/:id', async (c) => {
  try {
    const id = Number(c.req.param('id'))
    const deleted = await deleteElement({id})
    return c.json(deleted, 200)
  } catch (err) {
    return c.json({ message: 'Erreur lors de la suppression' }, 400)
  }
})

export default todos
