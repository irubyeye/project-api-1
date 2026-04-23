import { z } from 'zod';

/**
 * Zod schema for environment variables validation
 */
export const configSchema = z.object({
  // Server
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().default(3000),

  // Database (Prisma uses DATABASE_URL from process.env directly)
  DATABASE_URL: z.string(),
});

export type Config = z.infer<typeof configSchema>;
