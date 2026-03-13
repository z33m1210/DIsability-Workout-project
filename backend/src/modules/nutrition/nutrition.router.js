const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { nutritionQuerySchema } = require('./nutrition.schema');
const ctrl = require('./nutrition.controller');

const router = Router();
router.use(authGuard); // Requires login to fallback to user profile

/**
 * @swagger
 * /nutrition:
 *   get:
 *     tags: [Nutrition]
 *     summary: Get full nutrition plan for a disability type
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: disability_type
 *         schema: { type: string, enum: [LOWER_LIMB, UPPER_LIMB, SPINAL, VISUAL, CHRONIC_PAIN, NEURO, HEARING, OTHER] }
 *     responses:
 *       200: { description: Nutrition plan data }
 */
router.get('/', validate(nutritionQuerySchema, 'query'), ctrl.getNutritionPlan);

/**
 * @swagger
 * /nutrition/meal-plan:
 *   get:
 *     tags: [Nutrition]
 *     summary: Get daily meal plan (Breakfast, Lunch, Dinner, Snack)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: disability_type
 *         schema: { type: string }
 *     responses:
 *       200: { description: Daily meal plan }
 */
router.get('/meal-plan', validate(nutritionQuerySchema, 'query'), ctrl.getMealPlan);

/**
 * @swagger
 * /nutrition/supplements:
 *   get:
 *     tags: [Nutrition]
 *     summary: Get supplement recommendations
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: disability_type
 *         schema: { type: string }
 *     responses:
 *       200: { description: List of supplements }
 */
router.get('/supplements', validate(nutritionQuerySchema, 'query'), ctrl.getSupplements);

module.exports = router;
