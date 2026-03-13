const { z } = require('zod');

const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  age: z.number().int().min(10).max(120).optional(),
  weight: z.number().positive().optional(),
  height: z.number().positive().optional(),
  fitnessLevel: z.enum(['BEGINNER', 'INTERMEDIATE', 'ACTIVE']).optional(),
});

module.exports = { updateUserSchema };
