const workoutsService = require('./workouts.service');

const getActivePlan = async (req, res, next) => {
  try {
    const plan = await workoutsService.getActivePlan(req.user.id);
    res.json({ success: true, data: plan });
  } catch (err) { next(err); }
};

const generatePlan = async (req, res, next) => {
  try {
    const plan = await workoutsService.generatePlan(req.user.id, req.body.disabilityProfileId);
    res.status(201).json({ success: true, data: plan, message: 'Workout plan generated successfully.' });
  } catch (err) { next(err); }
};

const getPlanById = async (req, res, next) => {
  try {
    const plan = await workoutsService.getPlanById(req.user.id, req.params.planId);
    res.json({ success: true, data: plan });
  } catch (err) { next(err); }
};

const getDayExercises = async (req, res, next) => {
  try {
    const day = await workoutsService.getDayExercises(req.user.id, req.params.planId, req.params.dayNumber);
    res.json({ success: true, data: day });
  } catch (err) { next(err); }
};

module.exports = { getActivePlan, generatePlan, getPlanById, getDayExercises };
