import bcrypt from "bcryptjs";
import jwt, { type SignOptions, type JwtPayload } from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import type { z } from "zod";
import { RegisterSchema } from "../schemas/authSchema.js";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "dev_secret";
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? "15m") as SignOptions["expiresIn"];

export async function createUser(data: z.infer<typeof RegisterSchema>) {
  const { email, password } = data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error("User already exists");

  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);

  const user = await prisma.user.create({
    data: { email, password: hashed },
  });

  return { id: user.id, email: user.email };
}

export async function verifyUser(email: string, plainPassword: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;
  const ok = await bcrypt.compare(plainPassword, user.password);
  if (!ok) return null;
  return { id: user.id, email: user.email };
}

export function signAccessToken(user: { id: number; email: string }): string {
  const payload = { sub: user.id, email: user.email };

  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN,
  };

  const token = jwt.sign(payload, JWT_SECRET as jwt.Secret, options);
  return token;
}

export function verifyAccessToken(token: string): (JwtPayload & { sub: string; email: string }) | null {
  try {
    return jwt.verify(token, JWT_SECRET as jwt.Secret) as JwtPayload & {
      sub: string;
      email: string;
    };
  } catch {
    return null;
  }
}

export function signRefreshToken(user: { id: number; email: string }): string {
  const payload = { sub: user.id, email: user.email };
  return jwt.sign(payload, JWT_SECRET as jwt.Secret, { expiresIn: "7d" });
}
