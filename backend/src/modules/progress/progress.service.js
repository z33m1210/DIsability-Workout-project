const { prisma } = require('../../database/prisma');

class ProgressService {
  async logWorkout(userId, data) {
    return prisma.progressLog.create({
      data: { ...data, userId },
      include: { exercise: { select: { name: true } } }
    });
  }

  async getHistory(userId, query) {
    const { from, to, page, limit } = query;
    const where = { userId };

    if (from || to) {
      where.loggedAt = {};
      if (from) where.loggedAt.gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        toDate.setUTCDate(toDate.getUTCDate() + 1); // up to end of 'to' day
        where.loggedAt.lt = toDate;
      }
    }

    const skip = (page - 1) * limit;

    const [total, logs] = await prisma.$transaction([
      prisma.progressLog.count({ where }),
      prisma.progressLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { loggedAt: 'desc' },
        include: { exercise: { select: { name: true } } }
      }),
    ]);

    return {
      data: logs,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
    };
  }

  async getSummary(userId) {
    // Basic summary: total workouts, avg pain level
    const agg = await prisma.progressLog.aggregate({
      where: { userId },
      _count: { id: true },
      _avg: { painLevel: true },
      _sum: { durationSeconds: true }
    });

    return {
      totalExercisesLogged: agg._count.id,
      averagePainLevel: agg._avg.painLevel ? parseFloat(agg._avg.painLevel.toFixed(1)) : null,
      totalDurationMinutes: agg._sum.durationSeconds ? Math.round(agg._sum.durationSeconds / 60) : 0,
    };
  }

  async getStreak(userId) {
    // Calculates consecutive days with a log
    // In PostgreSQL, this requires a complex recursive CTE or window function.
    // For universal Prisma support across DBs, we fetch recent distinct dates and calculate in memory.

    // Fetch up to last 100 log dates
    const logs = await prisma.progressLog.findMany({
      where: { userId },
      orderBy: { loggedAt: 'desc' },
      select: { loggedAt: true },
      take: 100
    });

    if (!logs.length) return { streak: 0 };

    const dates = [...new Set(logs.map(log => log.loggedAt.toISOString().split('T')[0]))];
    
    let currentStreak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().split('T')[0];

    // Check if streak is active (logged today or yesterday)
    if (dates[0] !== today && dates[0] !== yesterday) {
      return { streak: 0 };
    }

    let checkDate = new Date(dates[0]);
    for (const logDateStr of dates) {
      if (logDateStr === checkDate.toISOString().split('T')[0]) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1); // Move backward one day
      } else {
        break; // Streak broken
      }
    }

    return { streak: currentStreak };
  }
}

module.exports = new ProgressService();
