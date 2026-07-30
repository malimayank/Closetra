import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development')
});

export const parseEnv = <T extends z.ZodRawShape>(schema: z.ZodObject<T>, values: unknown) => {
  return schema.parse(values);
};
