const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { logProgressSchema, progressQuerySchema } = require('./progress.schema');
const ctrl = require('./progress.controller');

const router = Router();
router.use(authGuard);

/**
 * @swagger
 * /progress/log:
 *   post:
 *     tags: [Progress]
 *     summary: Log a completed exercise
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [exerciseId, setsCompleted]
 *             properties:
 *               exerciseId: { type: string, format: uuid }
 *               setsCompleted: { type: integer, minimum: 0 }
 *               repsCompleted: { type: integer, minimum: 0 }
 *               durationSeconds: { type: integer, minimum: 0 }
 *               painLevel: { type: integer, minimum: 1, maximum: 10 }
 *               notes: { type: string }
 *     responses:
 *       201: { description: Progress logged }
 */
router.post('/log', validate(logProgressSchema), ctrl.logWorkout);

/**
 * @swagger
 * /progress:
 *   get:
 *     tags: [Progress]
 *     summary: Get paginated progress history
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string, format: date }
 *         description: YYYY-MM-DD
 *       - in: query
 *         name: to
 *         schema: { type: string, format: date }
 *         description: YYYY-MM-DD
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200: { description: Progress history }
 */
router.get('/', validate(progressQuerySchema, 'query'), ctrl.getHistory);

/**
 * @swagger
 * /progress/summary:
 *   get:
 *     tags: [Progress]
 *     summary: Get high-level progress stats (total workouts, avg pain)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: User summary stats }
 */
router.get('/summary', ctrl.getSummary);

/**
 * @swagger
 * /progress/streak:
 *   get:
 *     tags: [Progress]
 *     summary: Get consecutive days worked out
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: User streak }
 */
router.get('/streak', ctrl.getStreak);

module.exports = router;
