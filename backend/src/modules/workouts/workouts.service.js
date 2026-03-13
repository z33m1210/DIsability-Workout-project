const { prisma } = require('../../database/prisma');
const { cache } = require('../../utils/cache');
const { AppError } = require('../../middleware/errorHandler');

const formatExercise = (ex) => ({
  ...ex,
  instructions: ex.instructions ? JSON.parse(ex.instructions) : [],
  muscleGroups: ex.muscleGroups ? JSON.parse(ex.muscleGroups) : [],
  disabilityTypes: ex.disabilityTypes ? JSON.parse(ex.disabilityTypes) : []
});

const formatPlan = (plan) => {
  if (!plan) return plan;
  return {
    ...plan,
    workoutDays: plan.workoutDays.map(day => ({
      ...day,
      exercises: day.exercises.map(wde => ({
        ...wde,
        exercise: formatExercise(wde.exercise)
      }))
    }))
  };
};

class WorkoutsService {
  
  async getActivePlan(userId) {
    const cacheKey = `workout_plan:${userId}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const plan = await prisma.workoutPlan.findFirst({
      where: { userId, isActive: true },
      include: {
        workoutDays: {
          include: {
            exercises: {
              include: { exercise: true },
              orderBy: { orderIndex: 'asc' },
            }
          },
          orderBy: { dayNumber: 'asc' },
        }
      }
    });

    if (!plan) throw new AppError('No active workout plan found.', 404);

    const formattedPlan = formatPlan(plan);
    await cache.set(cacheKey, formattedPlan, 24 * 3600); // 24 hour cache
    return formattedPlan;
  }

  async generatePlan(userId, profileId) {
    const profile = await prisma.disabilityProfile.findUnique({
      where: { id: profileId },
      include: { user: { select: { fitnessLevel: true } } }
    });

    if (!profile || profile.userId !== userId) {
      throw new AppError('Profile not found.', 404);
    }

    // 1. Fetch available exercises for this disability
    // Note: In real DB, we use JSON filtering. Simplified here by fetching all and filtering in-memory
    // for cross-DB compatibility unless specifically using Postgres path queries.
    const allExercises = await prisma.exercise.findMany();
    const compatible = allExercises.filter(ex => ex.disabilityTypes.includes(profile.disabilityType));

    if (compatible.length < 5) {
      throw new AppError('Not enough exercises in database to generate a plan for this disability type.', 400);
    }

    // 2. Filter by fitness level
    const userLevel = profile.user.fitnessLevel;
    let pool = compatible;
    if (userLevel === 'BEGINNER') {
      pool = compatible.filter(ex => ex.difficulty === 'EASY');
    } else if (userLevel === 'INTERMEDIATE') {
      pool = compatible.filter(ex => ex.difficulty === 'EASY' || ex.difficulty === 'MODERATE');
    }

    if (pool.length < 5) pool = compatible; // Fallback if too strict

    // 3. Determine sets/reps/rest based on severity
    let sets = 3, reps = 10, rest = 60;
    if (profile.severity === 'MILD') { sets = 3; reps = 12; rest = 60; }
    else if (profile.severity === 'MODERATE') { sets = 2; reps = 10; rest = 90; }
    else if (profile.severity === 'SEVERE') { sets = 2; reps = 8; rest = 120; }

    // 4. Deactivate old plans
    await prisma.workoutPlan.updateMany({
      where: { userId },
      data: { isActive: false }
    });

    // 5. Create new plan
    const plan = await prisma.workoutPlan.create({
      data: {
        userId,
        disabilityProfileId: profileId,
        planName: `${profile.disabilityType} Plan (${userLevel})`,
        weeksDuration: 4,
        isActive: true,
      }
    });

    // 6. Generate 7 days (5 active, 2 rest)
    const daysData = [];
    for (let i = 1; i <= 5; i++) {
      // Pick 3 random exercises from pool
      const shuffled = [...pool].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 3);

      daysData.push({
        planId: plan.id,
        dayNumber: i,
        dayLabel: `Day ${i} Workout`,
        isRestDay: false,
        exercises: selected.map((ex, idx) => ({
          exerciseId: ex.id,
          sets, reps, restBetweenSetSeconds: rest,
          orderIndex: idx,
          modifications: `Modifications for ${profile.disabilityType} (Severity: ${profile.severity})`
        }))
      });
    }

    // Rest days
    daysData.push({ planId: plan.id, dayNumber: 6, dayLabel: 'Active Rest', isRestDay: true, exercises: [] });
    daysData.push({ planId: plan.id, dayNumber: 7, dayLabel: 'Active Rest', isRestDay: true, exercises: [] });

    // Save days and exercises
    for (const d of daysData) {
      const day = await prisma.workoutDay.create({
        data: { planId: d.planId, dayNumber: d.dayNumber, dayLabel: d.dayLabel, isRestDay: d.isRestDay }
      });
      if (d.exercises.length > 0) {
        await prisma.workoutDayExercise.createMany({
          data: d.exercises.map(ex => ({ ...ex, dayId: day.id }))
        });
      }
    }

    await cache.del(`workout_plan:${userId}`);
    return this.getActivePlan(userId);
  }

  async getPlanById(userId, planId) {
    const plan = await prisma.workoutPlan.findUnique({
      where: { id: planId },
      include: {
        workoutDays: {
          include: { exercises: { include: { exercise: true }, orderBy: { orderIndex: 'asc' } } },
          orderBy: { dayNumber: 'asc' }
        }
      }
    });
    if (!plan || plan.userId !== userId) throw new AppError('Plan not found.', 404);
    return formatPlan(plan);
  }

  async getDayExercises(userId, planId, dayNumber) {
    const plan = await prisma.workoutPlan.findUnique({ where: { id: planId } });
    if (!plan || plan.userId !== userId) throw new AppError('Plan not found.', 404);

    const day = await prisma.workoutDay.findFirst({
      where: { planId, dayNumber: parseInt(dayNumber) },
      include: { exercises: { include: { exercise: true }, orderBy: { orderIndex: 'asc' } } }
    });

    if (!day) throw new AppError('Day not found.', 404);
    return {
      ...day,
      exercises: day.exercises.map(wde => ({ ...wde, exercise: formatExercise(wde.exercise) }))
    };
  }
}

module.exports = new WorkoutsService();
