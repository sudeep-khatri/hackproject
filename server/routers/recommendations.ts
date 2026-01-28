import { z } from 'zod';
import { publicProcedure, router } from '../_core/trpc';
import { getDb } from '../db';
import { smartRecommendations } from '../../drizzle/schema';
import { eq, and } from 'drizzle-orm';

/**
 * Recommendations Router
 * Handles smart recommendations and personal exposure tracking
 */
export const recommendationsRouter = router({
  /**
   * Get smart recommendations for a city
   */
  smart: publicProcedure
    .input(z.object({
      city: z.string(),
    }))
    .query(async ({ input }) => {
      const { city } = input;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const db = await getDb();
      if (!db) {
        throw new Error('Database connection failed');
      }

      // Try to get cached recommendations
      const cached = await db
        .select()
        .from(smartRecommendations)
        .where(
          and(
            eq(smartRecommendations.city, city),
            eq(smartRecommendations.date, today)
          )
        )
        .limit(1);

      if (cached.length > 0) {
        return cached[0];
      }

      // Generate new recommendations (in production, this would use ML model)
      const currentHour = new Date().getHours();
      const baseAQI = city === 'Kathmandu' ? 126 : city === 'Pokhara' ? 65 : 100;
      
      // Morning is typically best (6-8 AM)
      const bestTime = '6:00 AM - 8:00 AM';
      // Afternoon is typically worst (2-6 PM)
      const worstTime = '2:00 PM - 6:00 PM';

      const recommendations = {
        city,
        date: today,
        bestTimeForExercise: bestTime,
        worstTimeForExercise: worstTime,
        outdoorActivitySafe: baseAQI < 150 ? 1 : 0,
        maskRecommended: baseAQI > 150 ? 1 : 0,
        windowsOpenSafe: baseAQI < 100 ? 1 : 0,
        currentAQI: baseAQI,
        recommendations: {
          morning: 'Best time for outdoor activities',
          afternoon: 'Avoid strenuous activities',
          evening: 'Moderate outdoor activities acceptable',
        },
        createdAt: new Date(),
      };

      // Cache for future requests
      try {
        await db.insert(smartRecommendations).values(recommendations);
      } catch (error) {
        console.error('Failed to cache recommendations:', error);
      }

      return {
        ...recommendations,
        outdoorActivitySafe: !!recommendations.outdoorActivitySafe,
        maskRecommended: !!recommendations.maskRecommended,
        windowsOpenSafe: !!recommendations.windowsOpenSafe,
      };
    }),
});
