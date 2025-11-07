import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { RegisterSchema, LoginSchema } from "../schemas/authSchema.js";
import { createUser, verifyUser, signAccessToken  , signRefreshToken, verifyAccessToken} from "../services/authService.js";
import { authMiddleware } from "../middleware/auth.js";

type User = {
  id: string;
  email: string;
};

type AppEnv = {
  Variables: {
    user: User;
  };
};
console.log('jemarchw')
const auth = new Hono<AppEnv>();

auth.post("/register", zValidator("json", RegisterSchema), async (c) => {
  const data = c.req.valid("json");
  try {
    const user = await createUser(data);
    return c.json({ success: true, user }, 201);
  } catch (err) {
    return c.json({ success: false, message: (err as Error).message }, 400);
  }
});


auth.post("/login", zValidator("json", LoginSchema), async (c) => {
  const { email, password } = c.req.valid("json");
  const user = await verifyUser(email, password);
  if (!user) return c.json({ success: false, message: "Email ou mot de passe incorrect" }, 401);

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  // ✅ Envoie le refresh token dans un cookie HTTPOnly (plus sûr)
  c.header("Set-Cookie", `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=604800`);

  return c.json({ success: true, accessToken, user });
});

auth.get("/me", authMiddleware, async (c) => {
  const user = c.get("user");
  return c.json({ success: true, user });
});

auth.post("/refresh", async (c) => {
  const cookie = c.req.header("Cookie") || "";
  const match = cookie.match(/refreshToken=([^;]+)/);

  if (!match)
    return c.json({ success: false, message: "Pas de refresh token" }, 401);

  const refreshToken = match[1];
  const payload = verifyAccessToken(refreshToken);

  if (!payload)
    return c.json({ success: false, message: "Refresh token invalide" }, 401);

  const newAccessToken = signAccessToken({
    id: Number(payload.sub), 
    email: payload.email as string,
  });

  return c.json({ success: true, accessToken: newAccessToken });
});

export default auth;
