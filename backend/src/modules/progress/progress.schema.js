const { z } = require('zod');

const logProgressSchema = z.object({
  exerciseId: z.string().uuid(),
  setsCompleted: z.number().int().min(0),
  repsCompleted: z.number().int().min(0).optional(),
  durationSeconds: z.number().int().min(0).optional(),
  painLevel: z.number().int().min(1).max(10).optional(),
  notes: z.string().max(500).optional(),
});

const progressQuerySchema = z.object({
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be YYYY-MM-DD').optional(),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be YYYY-MM-DD').optional(),
  page: z.string().regex(/^\d+$/).transform(Number).default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).default('20'),
});

module.exports = { logProgressSchema, progressQuerySchema };
