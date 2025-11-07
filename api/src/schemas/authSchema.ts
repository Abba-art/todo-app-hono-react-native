import { z } from "zod";

export const RegisterSchema = z.object({
    email:
        z.email("Email invalide"),
    password: z.string().min(6, "Mot de passe trop court (min 6)"),
});

export const LoginSchema = z.object({
    email: z
        .email("Email invalide"),
    password:
        z.string()
         .min(6, "Mot de passe trop court (min 6)"),
});
