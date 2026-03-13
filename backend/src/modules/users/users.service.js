const { prisma } = require('../../database/prisma');

class UsersService {
  async getProfile(userId) {
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true, email: true, name: true, age: true, weight: true, height: true,
        fitnessLevel: true, role: true, createdAt: true, updatedAt: true,
        disabilityProfiles: { select: { id: true, disabilityType: true, severity: true, affectedSide: true } },
      },
    });
  }

  async updateProfile(userId, data) {
    return prisma.user.update({
      where: { id: userId },
      data,
      select: { id: true, email: true, name: true, age: true, weight: true, height: true, fitnessLevel: true, role: true, updatedAt: true },
    });
  }

  async deleteAccount(userId) {
    return prisma.user.update({
      where: { id: userId },
      data: { isDeleted: true },
    });
  }
}

module.exports = new UsersService();
