const request = require('supertest');
const { createApp } = require('../../src/app');
const { prisma } = require('../../src/database/prisma');
const jwt = require('jsonwebtoken');
const config = require('../../src/config');

const app = createApp();

describe('Workouts Integration', () => {
  let user, profile, token;

  beforeAll(async () => {
    user = await prisma.user.create({
      data: { email: 'workout_int@test.com', passwordHash: 'hash', name: 'Test' }
    });
    token = jwt.sign({ userId: user.id }, config.jwt.secret, { expiresIn: '15m' });

    profile = await prisma.disabilityProfile.create({
      data: { userId: user.id, disabilityType: 'SPINAL', severity: 'MODERATE' }
    });

    // Create 5 SPINAL exercises
    const exData = Array(5).fill(0).map((_, i) => ({
      name: `Spinal Ex ${i}`,
      instructions: ['Step 1'],
      muscleGroups: ['Shoulders'],
      difficulty: 'MODERATE',
      disabilityTypes: ['SPINAL']
    }));
    await prisma.exercise.createMany({ data: exData });
  });

  afterAll(async () => {
    await prisma.exercise.deleteMany();
    await prisma.disabilityProfile.deleteMany({ where: { userId: user.id } });
    await prisma.user.delete({ where: { id: user.id } });
  });

  it('should deny unauthorized access', async () => {
    const res = await request(app).post('/api/workouts/generate').send({ disabilityProfileId: profile.id });
    expect(res.statusCode).toBe(401);
  });

  it('should generate a plan', async () => {
    const res = await request(app)
      .post('/api/workouts/generate')
      .set('Authorization', `Bearer ${token}`)
      .send({ disabilityProfileId: profile.id });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.userId).toBe(user.id);
    expect(res.body.data.workoutDays.length).toBe(7);
  });

  it('should fetch the active plan', async () => {
    const res = await request(app)
      .get('/api/workouts/active')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.userId).toBe(user.id);
  });
});
