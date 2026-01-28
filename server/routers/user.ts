import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  getUserById,
  updateUserProfile,
  getHealthProfile,
  createOrUpdateHealthProfile,
  getCurrentAQI,
} from "../db";

/**
 * Health advice based on AQI level and user profile
 */
function generateHealthAdvice(aqi: number, age?: number, healthConditions?: any) {
  const conditions = healthConditions || [];
  const hasRespiratory = conditions.includes("asthma") || conditions.includes("respiratory");
  const hasHeart = conditions.includes("heart_disease");
  const isElderly = age && age > 65;
  const isChild = age && age < 12;

  let advice = [];
  let riskLevel = "normal";

  if (aqi <= 50) {
    advice.push("Air quality is good. You can enjoy outdoor activities freely.");
    riskLevel = "normal";
  } else if (aqi <= 100) {
    advice.push("Air quality is moderate. Outdoor activities are generally safe.");
    if (hasRespiratory || hasHeart) {
      advice.push("Consider limiting prolonged outdoor exertion if you have respiratory or heart conditions.");
    }
    riskLevel = "normal";
  } else if (aqi <= 150) {
    advice.push("Air quality is unhealthy for sensitive groups.");
    advice.push("Children, elderly, and people with respiratory/heart conditions should limit outdoor activities.");
    if (isChild || isElderly || hasRespiratory || hasHeart) {
      advice.push("You are in a sensitive group. Reduce outdoor activities and consider wearing an N95 mask if you must go outside.");
      riskLevel = "sensitive";
    }
  } else if (aqi <= 200) {
    advice.push("Air quality is unhealthy. Everyone should limit outdoor activities.");
    advice.push("Avoid strenuous outdoor exercise.");
    if (isChild || isElderly || hasRespiratory || hasHeart) {
      advice.push("You are at higher risk. Stay indoors if possible and use air purifiers.");
      riskLevel = "high_risk";
    } else {
      riskLevel = "sensitive";
    }
  } else if (aqi <= 300) {
    advice.push("Air quality is very unhealthy. Everyone should avoid outdoor activities.");
    advice.push("Stay indoors and keep windows closed.");
    advice.push("Use air purifiers and wear N95 masks if you must go outside.");
    riskLevel = "high_risk";
  } else {
    advice.push("Air quality is hazardous. This is a health emergency.");
    advice.push("Stay indoors, avoid all outdoor activities.");
    advice.push("Use air purifiers, wear N95 masks, and consider seeking medical attention if experiencing symptoms.");
    riskLevel = "high_risk";
  }

  return {
    advice: advice.join(" "),
    riskLevel,
    recommendations: {
      outdoorActivities: aqi <= 100,
      exercise: aqi <= 100,
      maskRecommended: aqi > 100,
      airPurifierRecommended: aqi > 150,
      stayIndoors: aqi > 200,
    },
  };
}

export const userRouter = router({
  /**
   * GET /api/user/profile
   * Fetch authenticated user's profile
   */
  profile: protectedProcedure.query(async ({ ctx }) => {
    const user = await getUserById(ctx.user.id);
    return user;
  }),

  /**
   * POST /api/user/profile
   * Update user profile
   */
  updateProfile: protectedProcedure
    .input(
      z.object({
        age: z.number().optional(),
        healthConditions: z.array(z.string()).optional(),
        alertThreshold: z.number().optional(),
        preferredCities: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updated = await updateUserProfile(ctx.user.id, {
        age: input.age,
        healthConditions: input.healthConditions,
        alertThreshold: input.alertThreshold,
        preferredCities: input.preferredCities,
      });

      // Also update or create health profile
      await createOrUpdateHealthProfile(ctx.user.id, {
        age: input.age,
        healthConditions: input.healthConditions,
        sensitivityLevel:
          input.age && input.age > 65
            ? "sensitive"
            : input.healthConditions && input.healthConditions.length > 0
              ? "sensitive"
              : "normal",
      });

      return { success: true };
    }),

  /**
   * GET /api/user/health-advice
   * Get personalized health advice based on current AQI
   */
  healthAdvice: protectedProcedure
    .input(
      z.object({
        city: z.string().optional().default("Kathmandu"),
      })
    )
    .query(async ({ ctx, input }) => {
      const { city } = input;

      // Get current user profile
      const user = await getUserById(ctx.user.id);
      if (!user) {
        throw new Error("User not found");
      }

      // Get current AQI
      const aqiData = await getCurrentAQI(city);
      if (!aqiData) {
        throw new Error(`No AQI data available for ${city}`);
      }

      // Generate personalized advice
      const advice = generateHealthAdvice(
        aqiData.aqi,
        user.age || undefined,
        user.healthConditions || undefined
      );

      return {
        city,
        currentAQI: aqiData.aqi,
        aqlRiskLevel: aqiData.riskLevel,
        advice: advice.advice,
        userRiskLevel: advice.riskLevel,
        recommendations: advice.recommendations,
        timestamp: aqiData.timestamp,
      };
    }),

  /**
   * GET /api/user/health-profile
   * Get user's health profile
   */
  healthProfile: protectedProcedure.query(async ({ ctx }) => {
    const profile = await getHealthProfile(ctx.user.id);
    return profile;
  }),

  /**
   * POST /api/user/health-profile
   * Update user's health profile
   */
  updateHealthProfile: protectedProcedure
    .input(
      z.object({
        age: z.number().optional(),
        healthConditions: z.array(z.string()).optional(),
        sensitivityLevel: z.enum(["normal", "sensitive", "high_risk"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updated = await createOrUpdateHealthProfile(ctx.user.id, {
        age: input.age,
        healthConditions: input.healthConditions,
        sensitivityLevel: input.sensitivityLevel,
        lastAssessmentDate: new Date(),
      });

      return { success: true };
    }),

  /**
   * GET /api/user/recommendations
   * Get comprehensive recommendations based on user profile and AQI
   */
  recommendations: protectedProcedure
    .input(
      z.object({
        city: z.string().optional().default("Kathmandu"),
      })
    )
    .query(async ({ ctx, input }) => {
      const { city } = input;

      const user = await getUserById(ctx.user.id);
      if (!user) {
        throw new Error("User not found");
      }

      const aqiData = await getCurrentAQI(city);
      if (!aqiData) {
        throw new Error(`No AQI data available for ${city}`);
      }

      const advice = generateHealthAdvice(
        aqiData.aqi,
        user.age || undefined,
        user.healthConditions || undefined
      );

      return {
        city,
        currentAQI: aqiData.aqi,
        aqlRiskLevel: aqiData.riskLevel,
        pollutants: {
          pm25: aqiData.pm25,
          pm10: aqiData.pm10,
          no2: aqiData.no2,
          o3: aqiData.o3,
          so2: aqiData.so2,
          co: aqiData.co,
        },
        weather: {
          temperature: aqiData.temperature,
          humidity: aqiData.humidity,
          windSpeed: aqiData.windSpeed,
          pressure: aqiData.pressure,
        },
        advice: advice.advice,
        userRiskLevel: advice.riskLevel,
        recommendations: advice.recommendations,
      };
    }),

  /**
   * GET /api/user/exposure
   * Get personal air quality exposure tracking
   */
  exposure: protectedProcedure
    .input(
      z.object({
        timeRange: z.enum(['week', 'month']).default('week'),
      })
    )
    .query(async ({ ctx, input }) => {
      const { timeRange } = input;
      const days = timeRange === 'week' ? 7 : 30;

      // Generate mock exposure data (in production, track real user location/exposure)
      const history = [];
      let totalScore = 0;
      let healthyDays = 0;
      let bestDay = { date: '', score: 0 };

      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        const baseScore = 80 + Math.random() * 20;
        const score = Math.round(baseScore);
        totalScore += score;

        if (score > 85) healthyDays++;
        if (score > bestDay.score) {
          bestDay = { date: date.toISOString(), score };
        }

        history.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          score,
          avgAQI: Math.round(100 - (score - 50) * 2),
          minutesOutdoors: Math.round(120 + Math.random() * 180),
        });
      }

      const weeklyAvg = Math.round(totalScore / days);
      const todayScore = history[history.length - 1]?.score || 85;
      const lastWeekAvg = Math.round(totalScore / Math.min(days, 7));
      const trend = ((todayScore - lastWeekAvg) / lastWeekAvg) * 100;

      return {
        todayScore,
        weeklyAvg,
        trend: Math.round(trend),
        healthyDays,
        totalHours: Math.round((120 + Math.random() * 180) * days / 60),
        avgExposureAQI: 100 - (weeklyAvg - 50) * 2,
        bestDay,
        history,
      };
    }),
});
