const { Router } = require('express');
const { authGuard } = require('../../middleware/authGuard');
const { validate } = require('../../middleware/validate');
const { updateUserSchema } = require('./users.schema');
const ctrl = require('./users.controller');

const router = Router();
router.use(authGuard);

/**
 * @swagger
 * /users/me:
 *   get:
 *     tags: [Users]
 *     summary: Get authenticated user's profile
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: User profile }
 *   put:
 *     tags: [Users]
 *     summary: Update profile
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Updated profile }
 *   delete:
 *     tags: [Users]
 *     summary: Soft delete account
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Account deactivated }
 */
router.get('/me', ctrl.getMe);
router.put('/me', validate(updateUserSchema), ctrl.updateMe);
router.delete('/me', ctrl.deleteMe);

module.exports = router;
