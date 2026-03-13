const usersService = require('./users.service');

const getMe = async (req, res, next) => {
  try {
    const user = await usersService.getProfile(req.user.id);
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
};

const updateMe = async (req, res, next) => {
  try {
    const user = await usersService.updateProfile(req.user.id, req.body);
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
};

const deleteMe = async (req, res, next) => {
  try {
    await usersService.deleteAccount(req.user.id);
    res.json({ success: true, message: 'Account deactivated.' });
  } catch (err) { next(err); }
};

module.exports = { getMe, updateMe, deleteMe };
