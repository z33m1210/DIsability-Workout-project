const workoutsService = require('../../src/modules/workouts/workouts.service');
const { prisma } = require('../../src/database/prisma');

describe('PlanGeneratorService', () => {
  let user, profile;

  beforeAll(async () => {
    user = await prisma.user.create({
      data: {
        email: 'generator@test.com',
        passwordHash: 'hash',
        name: 'Gen Test',
        fitnessLevel: 'BEGINNER'
      }
    });

    profile = await prisma.disabilityProfile.create({
      data: {
        userId: user.id,
        disabilityType: 'LOWER_LIMB',
        severity: 'MILD'
      }
    });

    // Create 5 easy lower limb exercises
    const exData = Array(5).fill(0).map((_, i) => ({
      name: `Ex ${i}`,
      instructions: ['Step 1'],
      muscleGroups: ['Legs'],
      difficulty: 'EASY',
      disabilityTypes: ['LOWER_LIMB']
    }));
    await prisma.exercise.createMany({ data: exData });
  });

  afterAll(async () => {
    await prisma.exercise.deleteMany();
    await prisma.user.delete({ where: { id: user.id } });
  });

  it('should generate a 7-day plan with 5 workout days and 2 rest days', async () => {
    const plan = await workoutsService.generatePlan(user.id, profile.id);

    expect(plan.userId).toBe(user.id);
    expect(plan.workoutDays.length).toBe(7);
    
    const activeDays = plan.workoutDays.filter(d => !d.isRestDay);
    const restDays = plan.workoutDays.filter(d => d.isRestDay);
    
    expect(activeDays.length).toBe(5);
    expect(restDays.length).toBe(2);
    
    // Each active day should have exercises
    expect(activeDays[0].exercises.length).toBeGreaterThan(0);
    expect(restDays[0].exercises.length).toBe(0);
  });
});
