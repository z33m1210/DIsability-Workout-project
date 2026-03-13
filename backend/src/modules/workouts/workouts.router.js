const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { generatePlanSchema } = require('./workouts.schema');
const ctrl = require('./workouts.controller');
const { z } = require('zod');

const router = Router();
router.use(authGuard);

const planIdParamSchema = z.object({ planId: z.string().uuid() });
const dayParamSchema = planIdParamSchema.extend({ dayNumber: z.string().regex(/^[1-7]$/) });

/**
 * @swagger
 * /workouts/generate:
 *   post:
 *     tags: [Workouts]
 *     summary: Generate a new personalized workout plan
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [disabilityProfileId]
 *             properties:
 *               disabilityProfileId: { type: string, format: uuid }
 *     responses:
 *       201: { description: Plan generated }
 */
router.post('/generate', validate(generatePlanSchema), ctrl.generatePlan);

/**
 * @swagger
 * /workouts/active:
 *   get:
 *     tags: [Workouts]
 *     summary: Get user's active workout plan
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Active plan with all days and exercises }
 */
router.get('/active', ctrl.getActivePlan);

/**
 * @swagger
 * /workouts/{planId}:
 *   get:
 *     tags: [Workouts]
 *     summary: Get specific workout plan by ID
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: planId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Plan details }
 */
router.get('/:planId', validate(planIdParamSchema, 'params'), ctrl.getPlanById);

/**
 * @swagger
 * /workouts/{planId}/day/{dayNumber}:
 *   get:
 *     tags: [Workouts]
 *     summary: Get exercises for a specific day in a plan
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: planId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: dayNumber
 *         required: true
 *         schema: { type: integer, minimum: 1, maximum: 7 }
 *     responses:
 *       200: { description: Day details with exercises }
 */
router.get('/:planId/day/:dayNumber', validate(dayParamSchema, 'params'), ctrl.getDayExercises);

module.exports = router;
