const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { roleGuard } = require('../../middleware/roleGuard');
const { validate } = require('../../middleware/validate');
const { exerciseSchema, exerciseQuerySchema } = require('./exercises.schema');
const ctrl = require('./exercises.controller');
const { z } = require('zod');

const router = Router();

const idParamSchema = z.object({
  id: z.string().uuid('Invalid exercise ID format'),
});

/**
 * @swagger
 * /exercises:
 *   get:
 *     tags: [Exercises]
 *     summary: List all exercises
 *     parameters:
 *       - in: query
 *         name: disability_type
 *         schema: { type: string }
 *       - in: query
 *         name: muscle_group
 *         schema: { type: string }
 *       - in: query
 *         name: difficulty
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200: { description: List of exercises }
 */
router.get('/', validate(exerciseQuerySchema, 'query'), ctrl.getExercises);

/**
 * @swagger
 * /exercises/{id}:
 *   get:
 *     tags: [Exercises]
 *     summary: Get exercise details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Exercise details }
 */
router.get('/:id', validate(idParamSchema, 'params'), ctrl.getExerciseById);

// Admin only routes below
router.use(authGuard);
router.use(roleGuard('ADMIN'));

/**
 * @swagger
 * /exercises:
 *   post:
 *     tags: [Exercises]
 *     summary: Create new exercise (Admin only)
 *     security: [{ bearerAuth: [] }]
 */
router.post('/', validate(exerciseSchema), ctrl.createExercise);

/**
 * @swagger
 * /exercises/{id}:
 *   put:
 *     tags: [Exercises]
 *     summary: Update exercise (Admin only)
 *     security: [{ bearerAuth: [] }]
 */
router.put('/:id', validate(idParamSchema, 'params'), validate(exerciseSchema.partial()), ctrl.updateExercise);

/**
 * @swagger
 * /exercises/{id}:
 *   delete:
 *     tags: [Exercises]
 *     summary: Delete exercise (Admin only)
 *     security: [{ bearerAuth: [] }]
 */
router.delete('/:id', validate(idParamSchema, 'params'), ctrl.deleteExercise);

module.exports = router;
