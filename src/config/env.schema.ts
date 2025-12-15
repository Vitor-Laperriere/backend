import { z } from "zod";

export const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  OPENAI_API_KEY: z
    .preprocess((val) => (typeof val === "string" && val.trim() === "" ? undefined : val), z.string().min(10).optional()),
  JWT_SECRET: z.string().min(8),
  UPLOAD_DIR: z.string().default("uploads"),
  PORT: z.coerce.number().default(3001),
  FRONTEND_URL: z.string().url().optional(),
  NODE_ENV: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;
