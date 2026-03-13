const { prisma } = require('../../database/prisma');
const { AppError } = require('../../middleware/errorHandler');

class DisabilitiesService {
  async createProfile(userId, data) {
    // Check if user already has a profile of this type
    const existing = await prisma.disabilityProfile.findFirst({
      where: { userId, disabilityType: data.disabilityType },
    });
    
    if (existing) {
      throw new AppError('Profile for this disability type already exists.', 409);
    }

    const profile = await prisma.disabilityProfile.create({
      data: { ...data, userId },
    });

    // We will trigger workout plan generation here later by calling WorkoutService
    // For now, return the profile
    return profile;
  }

  async getMyProfiles(userId) {
    return prisma.disabilityProfile.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateProfile(userId, id, data) {
    const profile = await prisma.disabilityProfile.findUnique({
      where: { id },
    });

    if (!profile || profile.userId !== userId) {
      throw new AppError('Profile not found.', 404);
    }

    const updated = await prisma.disabilityProfile.update({
      where: { id },
      data,
    });

    // Re-generate workout plan if type or severity changed (to be implemented)
    
    return updated;
  }

  async deleteProfile(userId, id) {
    const profile = await prisma.disabilityProfile.findUnique({
      where: { id },
    });

    if (!profile || profile.userId !== userId) {
      throw new AppError('Profile not found.', 404);
    }

    await prisma.disabilityProfile.delete({
      where: { id },
    });

    // Associated workout plans will be cascade deleted by DB
    return true;
  }
}

module.exports = new DisabilitiesService();
