import { HTTPException } from "hono/http-exception";
import { verifyAccessToken } from "../services/authService.js";
import type { Context, Next } from "hono";

export async function authMiddleware(c:Context, next:Next) {
  const authHeader = c.req.header("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    throw new HTTPException(401, { message: "Token manquant" });
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    throw new HTTPException(401, { message: "Token invalide ou expiré" });
  }
  c.set("user", { id: (payload as any).sub, email: (payload as any).email });

  await next();
}
