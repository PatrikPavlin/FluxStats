import { z } from 'zod';
import { CardOptionsSchema } from '@/domain/StatsSchema';

// Require decimal text before conversion: Number(' ') is 0, and Number('0x10') is 16.
const percentage = z
  .string()
  .trim()
  .regex(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/, 'Must be a number')
  .transform(Number)
  .pipe(z.number().finite().min(0).max(100));

const points = z
  .string()
  .transform((value) => value.split(','))
  .pipe(z.array(percentage).min(2).max(30));

export const MicrocardQuerySchema = CardOptionsSchema.extend({
  label: z.string().min(1).max(24),
  value: z.string().max(20).default(''),
  kind: z.enum(['bar', 'sparkline', 'progress']).default('bar'),
  points: points.optional(),
  percent: percentage.optional(),
})
  .refine((q) => q.kind !== 'progress' || q.percent !== undefined, {
    path: ['percent'],
    message: 'Provide percent for this chart',
  })
  .refine((q) => q.kind === 'progress' || q.points !== undefined, {
    path: ['points'],
    message: 'Provide points for this chart',
  });
