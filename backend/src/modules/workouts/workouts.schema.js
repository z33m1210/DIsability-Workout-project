const { z } = require('zod');

const generatePlanSchema = z.object({
  disabilityProfileId: z.string().uuid('Invalid profile ID format'),
});

module.exports = { generatePlanSchema };
