const recoveryService = require('./recovery.service');

const getGuides = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const type = req.query.disability_type;
    const data = await recoveryService.getGuides(userId, type, null);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

const getGuidesByCategory = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const type = req.query.disability_type;
    const cat = req.params.category;
    const data = await recoveryService.getGuides(userId, type, cat);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

module.exports = { getGuides, getGuidesByCategory };
