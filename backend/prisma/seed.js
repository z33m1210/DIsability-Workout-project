const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // 1. Clear existing generic data (Careful in prod, but safe here due to constraints)
  await prisma.progressLog.deleteMany();
  await prisma.workoutDayExercise.deleteMany();
  await prisma.workoutDay.deleteMany();
  await prisma.workoutPlan.deleteMany();
  await prisma.disabilityProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.nutritionPlan.deleteMany();
  await prisma.recoveryGuide.deleteMany();

  // 2. Users (1 Admin, 2 Regular)
  const passwordHash = await bcrypt.hash('password123', 10);
  
  await prisma.user.createMany({
    data: [
      { email: 'admin@abilityfit.com', passwordHash, name: 'Admin User', role: 'ADMIN' },
      { email: 'user1@abilityfit.com', passwordHash, name: 'Test User 1', fitnessLevel: 'BEGINNER' },
      { email: 'user2@abilityfit.com', passwordHash, name: 'Test User 2', fitnessLevel: 'INTERMEDIATE' },
    ]
  });

  // 3. Exercises (5 per disability type minimum)
  const disabilities = ['LOWER_LIMB', 'UPPER_LIMB', 'SPINAL', 'VISUAL', 'CHRONIC_PAIN', 'NEURO', 'HEARING', 'OTHER'];
  const difficulties = ['EASY', 'MODERATE', 'CHALLENGING'];
  
  const exercisesData = [];
  let exId = 1;

  for (const type of disabilities) {
    for (let i = 1; i <= 5; i++) {
        exercisesData.push({
            name: `${type} Specific Exercise ${i}`,
            description: `A targeted exercise for ${type} condition.`,
            instructions: JSON.stringify(['Step 1: Prep', 'Step 2: Execute', 'Step 3: Recover']),
            muscleGroups: JSON.stringify(['Core', 'Shoulders']),
            difficulty: difficulties[i % 3], // Mix of difficulties
            durationSeconds: 60,
            disabilityTypes: JSON.stringify([type]), // Specific to this type
        });
    }
  }

  // A few universal exercises
  exercisesData.push({
    name: 'Universal Breathing Core',
    description: 'Seated or lying down breathing exercise.',
    instructions: JSON.stringify(['Inhale 4s', 'Hold 4s', 'Exhale 4s']),
    muscleGroups: JSON.stringify(['Core', 'Diaphragm']),
    difficulty: 'EASY',
    disabilityTypes: JSON.stringify(disabilities)
  });

  await prisma.exercise.createMany({ data: exercisesData });

  // 4. Nutrition Plans
  const mealTypes = ['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK'];
  const nutritionData = [];
  
  for (const type of disabilities) {
    for (const meal of mealTypes) {
        nutritionData.push({
            disabilityType: type,
            mealType: meal,
            foodName: `${type} Friendly ${meal}`,
            description: `Nutrient-dense ${meal.toLowerCase()} optimized for ${type}`,
            benefits: 'Reduces inflammation',
            foodsToAvoid: JSON.stringify(['Processed Sugar', 'Refined Carbs']),
            supplements: JSON.stringify(['Omega-3', 'Vitamin D3'])
        });
    }
  }
  await prisma.nutritionPlan.createMany({ data: nutritionData });

  // 5. Recovery Guides
  const categories = ['PHYSICAL_CARE', 'THERAPY', 'MINDSET', 'WARNING_SIGNS'];
  const recoveryData = [];
  
  for (const type of disabilities) {
    for (let i = 0; i < categories.length; i++) {
        recoveryData.push({
            disabilityType: type,
            category: categories[i],
            title: `${categories[i]} Guide for ${type}`,
            content: `Detailed guide outlining best practices for ${categories[i].toLowerCase()} tailored for ${type} conditions. Always consult your physician.`,
            priorityOrder: i
        });
    }
  }
  await prisma.recoveryGuide.createMany({ data: recoveryData });

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
