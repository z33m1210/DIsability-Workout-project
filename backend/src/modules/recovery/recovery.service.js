const { prisma } = require('../../database/prisma');
const { cache } = require('../../utils/cache');

class RecoveryService {
  async getGuides(userId, requestedType, categoryStr) {
    const disabilityType = await this.resolveDisabilityType(userId, requestedType);
    if (!disabilityType) return [];

    let cacheKey = `recovery:${disabilityType}`;
    if (categoryStr) {
      cacheKey += `:${categoryStr}`;
    }

    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const where = { disabilityType };
    if (categoryStr) {
      where.category = categoryStr;
    }

    const data = await prisma.recoveryGuide.findMany({
      where,
      orderBy: { priorityOrder: 'asc' },
    });

    await cache.set(cacheKey, data, 7 * 24 * 3600);
    return data;
  }

  async resolveDisabilityType(userId, requestedType) {
    if (requestedType) return requestedType;
    if (!userId) return null;

    const profile = await prisma.disabilityProfile.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return profile ? profile.disabilityType : null;
  }
}

module.exports = new RecoveryService();
