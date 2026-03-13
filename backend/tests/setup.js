const { PrismaClient } = require('@prisma/client');
const { cache, redis } = require('../src/utils/cache');

const prisma = new PrismaClient();

beforeAll(async () => {
  // Clear the redis cache before tests if redis is running
  if (redis) {
    await redis.flushdb('SYNC');
  }
});

afterAll(async () => {
  // Clean up DB manually since Jest runs sequentially per file but parallel across files
  const deleteProgress = prisma.progressLog.deleteMany();
  const deleteWDE = prisma.workoutDayExercise.deleteMany();
  const deleteWD = prisma.workoutDay.deleteMany();
  const deleteWP = prisma.workoutPlan.deleteMany();
  const deleteDP = prisma.disabilityProfile.deleteMany();
  const deleteUsers = prisma.user.deleteMany();
  const deleteExercises = prisma.exercise.deleteMany();

  await prisma.$transaction([
    deleteProgress, deleteWDE, deleteWD, deleteWP, deleteDP, deleteUsers, deleteExercises
  ]);

  await prisma.$disconnect();
  if (redis) {
    await redis.quit();
  }
});

// Jest configuration to handle open handles usually caused by Prisma or Redis
jest.setTimeout(30000); // 30s timeout for DB heavy tests
