const exercisesService = require('./exercises.service');

const getExercises = async (req, res, next) => {
  try {
    const result = await exercisesService.getExercises(req.query);
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
};

const getExerciseById = async (req, res, next) => {
  try {
    const exercise = await exercisesService.getExerciseById(req.params.id);
    res.json({ success: true, data: exercise });
  } catch (err) { next(err); }
};

const createExercise = async (req, res, next) => {
  try {
    const exercise = await exercisesService.createExercise(req.body);
    res.status(201).json({ success: true, data: exercise });
  } catch (err) { next(err); }
};

const updateExercise = async (req, res, next) => {
  try {
    const exercise = await exercisesService.updateExercise(req.params.id, req.body);
    res.json({ success: true, data: exercise });
  } catch (err) { next(err); }
};

const deleteExercise = async (req, res, next) => {
  try {
    await exercisesService.deleteExercise(req.params.id);
    res.json({ success: true, message: 'Exercise deleted.' });
  } catch (err) { next(err); }
};

module.exports = { getExercises, getExerciseById, createExercise, updateExercise, deleteExercise };
