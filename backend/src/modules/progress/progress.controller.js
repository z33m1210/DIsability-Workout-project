const progressService = require('./progress.service');

const logWorkout = async (req, res, next) => {
  try {
    const log = await progressService.logWorkout(req.user.id, req.body);
    res.status(201).json({ success: true, data: log });
  } catch (err) { next(err); }
};

const getHistory = async (req, res, next) => {
  try {
    const history = await progressService.getHistory(req.user.id, req.query);
    res.json({ success: true, ...history });
  } catch (err) { next(err); }
};

const getSummary = async (req, res, next) => {
  try {
    const summary = await progressService.getSummary(req.user.id);
    res.json({ success: true, data: summary });
  } catch (err) { next(err); }
};

const getStreak = async (req, res, next) => {
  try {
    const streak = await progressService.getStreak(req.user.id);
    res.json({ success: true, data: streak });
  } catch (err) { next(err); }
};

module.exports = { logWorkout, getHistory, getSummary, getStreak };
