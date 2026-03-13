const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { disabilityProfileSchema } = require('./disabilities.schema');
const ctrl = require('./disabilities.controller');
const { z } = require('zod');

const router = Router();
router.use(authGuard);

const idParamSchema = z.object({
  id: z.string().uuid('Invalid profile ID format'),
});

/**
 * @swagger
 * /disability-profiles:
 *   post:
 *     tags: [Disability Profiles]
 *     summary: Create a new disability profile
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [disabilityType]
 *             properties:
 *               disabilityType: { type: string, enum: [LOWER_LIMB, UPPER_LIMB, SPINAL, VISUAL, CHRONIC_PAIN, NEURO, HEARING, OTHER] }
 *               affectedSide: { type: string, enum: [LEFT, RIGHT, BOTH, NA] }
 *               severity: { type: string, enum: [MILD, MODERATE, SEVERE] }
 *               additionalNotes: { type: string }
 *     responses:
 *       201: { description: Profile created }
 *   
 *   get:
 *     tags: [Disability Profiles]
 *     summary: Get user's disability profiles
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: List of profiles }
 */
router.post('/', validate(disabilityProfileSchema), ctrl.createProfile);
router.get('/', ctrl.getMyProfiles);

/**
 * @swagger
 * /disability-profiles/{id}:
 *   put:
 *     tags: [Disability Profiles]
 *     summary: Update profile
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               disabilityType: { type: string }
 *               affectedSide: { type: string }
 *               severity: { type: string }
 *               additionalNotes: { type: string }
 *     responses:
 *       200: { description: Profile updated }
 * 
 *   delete:
 *     tags: [Disability Profiles]
 *     summary: Delete profile
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Profile deleted }
 */
router.put('/:id', validate(idParamSchema, 'params'), validate(disabilityProfileSchema.partial()), ctrl.updateProfile);
router.delete('/:id', validate(idParamSchema, 'params'), ctrl.deleteProfile);

module.exports = router;
