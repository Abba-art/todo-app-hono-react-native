import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import todos from "./routes/todos.js";
import auth from "./routes/auth.js";

const app = new Hono();

app.use("*", logger());

app.use("*", cors({
  origin: "http://localhost:5173",
  allowHeaders: ["Content-Type", "Authorization"],
  credentials: true, 
}));


app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return c.json({ error: err.message }, err.status);
  }
  console.error(err);
  return c.json({ error: "Erreur serveur interne" }, 500);
});

// Routes
app.route("/auth", auth);
app.route("/todos", todos);

// Lancer le serveur
serve({
  fetch: app.fetch,
  port: Number(process.env.PORT) || 3000,
}, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:3000`);
});
