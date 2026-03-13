const request = require('supertest');
const { createApp } = require('../../src/app');
const { prisma } = require('../../src/database/prisma');

const app = createApp();

describe('Auth Integration', () => {
  let user;

  afterAll(async () => {
    if (user) await prisma.user.delete({ where: { id: user.id } }).catch(() => {});
  });

  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test_auth@example.com',
        password: 'password123',
        name: 'Test Auth'
      });
      
    expect(res.statusCode).toEqual(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('accessToken');
    
    user = res.body.data.user;
  });

  it('should not register duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test_auth@example.com',
        password: 'password123',
        name: 'Test Auth Dup'
      });
      
    expect(res.statusCode).toEqual(409);
    expect(res.body.success).toBe(false);
  });

  it('should login and return tokens', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test_auth@example.com',
        password: 'password123',
      });
      
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('accessToken');
    expect(res.body.data).toHaveProperty('refreshToken');
  });
});
