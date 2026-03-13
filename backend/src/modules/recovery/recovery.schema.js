const { z } = require('zod');

const recoveryQuerySchema = z.object({
  disability_type: z.enum([
    'LOWER_LIMB', 'UPPER_LIMB', 'SPINAL', 'VISUAL',
    'CHRONIC_PAIN', 'NEURO', 'HEARING', 'OTHER'
  ]).optional(),
});

const categoryParamSchema = z.object({
  category: z.enum(['PHYSICAL_CARE', 'THERAPY', 'MINDSET', 'WARNING_SIGNS']),
});

module.exports = { recoveryQuerySchema, categoryParamSchema };
