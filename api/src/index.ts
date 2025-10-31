import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { logger } from "hono/logger";
import todos from "./routes/todos.js";

const app = new Hono()
app.use(logger())

app.route('/todos', todos)

serve({
  fetch: app.fetch,
  port: 3000,
}, () => {
  console.log(`serveur lance sur le port post http://localhost:3000`)
});
