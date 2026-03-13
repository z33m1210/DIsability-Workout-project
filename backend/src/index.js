const config = require('./config');
const { createApp } = require('./app');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = createApp();

async function main() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    app.listen(config.port, () => {
      console.log(`🚀 AbilityFit API running on port ${config.port}`);
      console.log(`📚 Swagger docs at http://localhost:${config.port}/api/docs`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('Shutting down...');
  await prisma.$disconnect();
  process.exit(0);
});

main();
