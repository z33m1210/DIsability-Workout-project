const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { recoveryQuerySchema, categoryParamSchema } = require('./recovery.schema');
const ctrl = require('./recovery.controller');

const router = Router();
router.use(authGuard);

/**
 * @swagger
 * /recovery:
 *   get:
 *     tags: [Recovery]
 *     summary: Get all recovery guides for a disability type
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: disability_type
 *         schema: { type: string }
 *     responses:
 *       200: { description: List of recovery guides }
 */
router.get('/', validate(recoveryQuerySchema, 'query'), ctrl.getGuides);

/**
 * @swagger
 * /recovery/category/{category}:
 *   get:
 *     tags: [Recovery]
 *     summary: Get recovery guides filtered by category
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema: { type: string, enum: [PHYSICAL_CARE, THERAPY, MINDSET, WARNING_SIGNS] }
 *       - in: query
 *         name: disability_type
 *         schema: { type: string }
 *     responses:
 *       200: { description: List of filtered recovery guides }
 */
router.get('/category/:category', validate(categoryParamSchema, 'params'), validate(recoveryQuerySchema, 'query'), ctrl.getGuidesByCategory);

module.exports = router;
