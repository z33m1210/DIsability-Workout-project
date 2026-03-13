const { z } = require('zod');

const disabilityProfileSchema = z.object({
  disabilityType: z.enum([
    'LOWER_LIMB', 'UPPER_LIMB', 'SPINAL', 'VISUAL',
    'CHRONIC_PAIN', 'NEURO', 'HEARING', 'OTHER'
  ]),
  affectedSide: z.enum(['LEFT', 'RIGHT', 'BOTH', 'NA']).optional(),
  severity: z.enum(['MILD', 'MODERATE', 'SEVERE']).optional(),
  additionalNotes: z.string().max(500).optional(),
});

module.exports = { disabilityProfileSchema };
