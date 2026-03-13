const nutritionService = require('./nutrition.service');

const getNutritionPlan = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const type = req.query.disability_type;
    const data = await nutritionService.getNutritionPlan(userId, type);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

const getMealPlan = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const type = req.query.disability_type;
    const data = await nutritionService.getMealPlan(userId, type);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

const getSupplements = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const type = req.query.disability_type;
    const data = await nutritionService.getSupplements(userId, type);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

module.exports = { getNutritionPlan, getMealPlan, getSupplements };
