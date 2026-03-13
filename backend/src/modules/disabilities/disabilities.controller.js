const disabilitiesService = require('./disabilities.service');

const createProfile = async (req, res, next) => {
  try {
    const profile = await disabilitiesService.createProfile(req.user.id, req.body);
    res.status(201).json({ success: true, data: profile });
  } catch (err) { next(err); }
};

const getMyProfiles = async (req, res, next) => {
  try {
    const profiles = await disabilitiesService.getMyProfiles(req.user.id);
    res.json({ success: true, data: profiles });
  } catch (err) { next(err); }
};

const updateProfile = async (req, res, next) => {
  try {
    const profile = await disabilitiesService.updateProfile(req.user.id, req.params.id, req.body);
    res.json({ success: true, data: profile });
  } catch (err) { next(err); }
};

const deleteProfile = async (req, res, next) => {
  try {
    await disabilitiesService.deleteProfile(req.user.id, req.params.id);
    res.json({ success: true, message: 'Profile deleted.' });
  } catch (err) { next(err); }
};

module.exports = { createProfile, getMyProfiles, updateProfile, deleteProfile };
