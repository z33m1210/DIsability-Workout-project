const { z } = require('zod');

const nutritionQuerySchema = z.object({
  disability_type: z.enum([
    'LOWER_LIMB', 'UPPER_LIMB', 'SPINAL', 'VISUAL',
    'CHRONIC_PAIN', 'NEURO', 'HEARING', 'OTHER'
  ]).optional(),
});

module.exports = { nutritionQuerySchema };
