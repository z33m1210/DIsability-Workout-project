const { z } = require('zod');

const exerciseSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  instructions: z.array(z.string()).min(1),
  muscleGroups: z.array(z.string()).min(1),
  difficulty: z.enum(['EASY', 'MODERATE', 'CHALLENGING']),
  durationSeconds: z.number().int().positive().optional(),
  equipmentNeeded: z.string().optional(),
  disabilityTypes: z.array(z.enum([
    'LOWER_LIMB', 'UPPER_LIMB', 'SPINAL', 'VISUAL',
    'CHRONIC_PAIN', 'NEURO', 'HEARING', 'OTHER'
  ])).min(1),
  mediaUrl: z.string().url().optional(),
});

const exerciseQuerySchema = z.object({
  disability_type: z.string().optional(),
  muscle_group: z.string().optional(),
  difficulty: z.string().optional(),
  page: z.string().regex(/^\d+$/).transform(Number).default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).default('20'),
});

module.exports = { exerciseSchema, exerciseQuerySchema };
