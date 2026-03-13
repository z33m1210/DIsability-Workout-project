const { prisma } = require('../../database/prisma');
const { cache } = require('../../utils/cache');
const { AppError } = require('../../middleware/errorHandler');

class ExercisesService {
  async getExercises({ disability_type, muscle_group, difficulty, page, limit }) {
    const cacheKey = `exercises:${disability_type || 'all'}:${muscle_group || 'all'}:${difficulty || 'all'}:${page}:${limit}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const where = {};
    if (disability_type) {
      // For SQLite string types:
      where.disabilityTypes = { contains: disability_type };
    }
    if (muscle_group) {
      where.muscleGroups = { contains: muscle_group };
    }
    if (difficulty) {
      where.difficulty = difficulty;
    }

    const skip = (page - 1) * limit;

    const [total, exercises] = await prisma.$transaction([
      prisma.exercise.count({ where }),
      prisma.exercise.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
    ]);

    const result = {
      data: exercises.map(ex => ({
        ...ex,
        instructions: JSON.parse(ex.instructions),
        muscleGroups: JSON.parse(ex.muscleGroups),
        disabilityTypes: JSON.parse(ex.disabilityTypes)
      })),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
    };

    await cache.set(cacheKey, result, 3600); // 1 hour cache
    return result;
  }

  async getExerciseById(id) {
    const cached = await cache.get(`exercise:${id}`);
    if (cached) return cached;

    const exercise = await prisma.exercise.findUnique({ where: { id } });
    if (!exercise) throw new AppError('Exercise not found', 404);
    const parsed = {
      ...exercise,
      instructions: JSON.parse(exercise.instructions),
      muscleGroups: JSON.parse(exercise.muscleGroups),
      disabilityTypes: JSON.parse(exercise.disabilityTypes)
    };

    await cache.set(`exercise:${id}`, parsed, 3600);
    return parsed;
  }

  async createExercise(data) {
    const exercise = await prisma.exercise.create({ 
      data: {
        ...data,
        instructions: JSON.stringify(data.instructions),
        muscleGroups: JSON.stringify(data.muscleGroups),
        disabilityTypes: JSON.stringify(data.disabilityTypes)
      } 
    });
    await cache.delPattern('exercises:*');
    return { ...exercise, instructions: data.instructions, muscleGroups: data.muscleGroups, disabilityTypes: data.disabilityTypes };
  }

  async updateExercise(id, data) {
    const updateData = { ...data };
    if (data.instructions) updateData.instructions = JSON.stringify(data.instructions);
    if (data.muscleGroups) updateData.muscleGroups = JSON.stringify(data.muscleGroups);
    if (data.disabilityTypes) updateData.disabilityTypes = JSON.stringify(data.disabilityTypes);

    const exercise = await prisma.exercise.update({
      where: { id },
      data: updateData,
    });
    await cache.delPattern('exercises:*');
    await cache.del(`exercise:${id}`);
    
    return {
      ...exercise,
      instructions: JSON.parse(exercise.instructions),
      muscleGroups: JSON.parse(exercise.muscleGroups),
      disabilityTypes: JSON.parse(exercise.disabilityTypes)
    };
  }

  async deleteExercise(id) {
    await prisma.exercise.delete({ where: { id } });
    await cache.delPattern('exercises:*');
    await cache.del(`exercise:${id}`);
    return true;
  }
}

module.exports = new ExercisesService();
