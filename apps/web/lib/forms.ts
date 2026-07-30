import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';

export const createZodResolver = <TSchema extends z.ZodTypeAny>(schema: TSchema) => zodResolver(schema);
