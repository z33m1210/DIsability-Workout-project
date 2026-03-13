const { prisma } = require('../../database/prisma');
const { cache } = require('../../utils/cache');

const formatPlan = (plan) => ({
  ...plan,
  foodsToAvoid: plan.foodsToAvoid ? JSON.parse(plan.foodsToAvoid) : [],
  supplements: plan.supplements ? JSON.parse(plan.supplements) : []
});

class NutritionService {
  async getNutritionPlan(userId, requestedType) {
    const disabilityType = await this.resolveDisabilityType(userId, requestedType);
    if (!disabilityType) return [];

    const cacheKey = `nutrition:${disabilityType}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const data = await prisma.nutritionPlan.findMany({
      where: { disabilityType },
      orderBy: { mealType: 'asc' },
    });

    const formatted = data.map(formatPlan);

    await cache.set(cacheKey, formatted, 7 * 24 * 3600); // 7 day cache
    return formatted;
  }

  async getMealPlan(userId, requestedType) {
    const plans = await this.getNutritionPlan(userId, requestedType);
    return plans.filter(p => p.mealType !== null).reduce((acc, curr) => {
      acc[curr.mealType.toLowerCase()] = {
        foodName: curr.foodName,
        description: curr.description,
      };
      return acc;
    }, {});
  }

  async getSupplements(userId, requestedType) {
    const plans = await this.getNutritionPlan(userId, requestedType);
    // Return unique supplements from the plans
    const allSupplements = plans.flatMap(p => p.supplements || []);
    return [...new Set(allSupplements)];
  }

  // Helper to fallback to user's active profile if no type passed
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

module.exports = new NutritionService();
