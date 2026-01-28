import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  getReportsByLocation,
  createReport,
  getReportById,
  upvoteReport,
} from "../db";

export const reportsRouter = router({
  /**
   * GET /api/reports
   * Fetch community pollution reports by location
   */
  list: publicProcedure
    .input(
      z.object({
        latitude: z.number().optional().default(27.7172),
        longitude: z.number().optional().default(85.324),
        radiusKm: z.number().optional().default(10),
      })
    )
    .query(async ({ input }) => {
      const { latitude, longitude, radiusKm } = input;
      const reports = await getReportsByLocation(latitude, longitude, radiusKm);
      return reports;
    }),

  /**
   * GET /api/reports/:id
   * Fetch single report details
   */
  get: publicProcedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .query(async ({ input }) => {
      const { id } = input;
      const report = await getReportById(id);

      if (!report) {
        throw new Error(`Report ${id} not found`);
      }

      return report;
    }),

  /**
   * POST /api/reports
   * Submit new pollution report
   */
  create: protectedProcedure
    .input(
      z.object({
        city: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        description: z.string().min(10).max(500),
        pollutionType: z.enum([
          "smoke",
          "dust",
          "industrial",
          "vehicle",
          "construction",
          "burning",
          "other",
        ]),
        severity: z.number().min(1).max(5),
        imageUrl: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const {
        city,
        latitude,
        longitude,
        description,
        pollutionType,
        severity,
        imageUrl,
      } = input;

      const report = await createReport({
        userId: ctx.user.id,
        city,
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        description,
        pollutionType,
        severity,
        imageUrl: imageUrl || null,
        upvotes: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      return {
        success: true,
        message: "Report submitted successfully",
        report,
      };
    }),

  /**
   * POST /api/reports/:id/upvote
   * Upvote a report
   */
  upvote: protectedProcedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id } = input;

      const report = await getReportById(id);
      if (!report) {
        throw new Error(`Report ${id} not found`);
      }

      await upvoteReport(id);

      return {
        success: true,
        message: "Report upvoted",
      };
    }),

  /**
   * GET /api/reports/by-city/:city
   * Get reports for specific city
   */
  byCity: publicProcedure
    .input(
      z.object({
        city: z.string(),
      })
    )
    .query(async ({ input }) => {
      const { city } = input;

      // Get reports by city (simple filter)
      // In production, use proper database query
      const reports = await getReportsByLocation(27.7172, 85.324, 100);
      const filtered = reports.filter((r) => r.city === city);

      return filtered;
    }),

  /**
   * GET /api/reports/trending
   * Get trending reports (most upvoted)
   */
  trending: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(50).default(10),
      })
    )
    .query(async ({ input }) => {
      const { limit } = input;

      // Get all reports and sort by upvotes
      const reports = await getReportsByLocation(27.7172, 85.324, 100);
      const sorted = reports.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));

      return sorted.slice(0, limit);
    }),

  /**
   * GET /api/reports/recent
   * Get recent reports
   */
  recent: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(50).default(10),
      })
    )
    .query(async ({ input }) => {
      const { limit } = input;

      // Get all reports and sort by creation date
      const reports = await getReportsByLocation(27.7172, 85.324, 100);
      const sorted = reports.sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
      );

      return sorted.slice(0, limit);
    }),

  /**
   * GET /api/reports/statistics
   * Get statistics about community reports
   */
  statistics: publicProcedure.query(async () => {
    const reports = await getReportsByLocation(27.7172, 85.324, 100);

    const stats = {
      totalReports: reports.length,
      totalUpvotes: reports.reduce((sum, r) => sum + (r.upvotes || 0), 0),
      pollutionTypes: {} as Record<string, number>,
      severityDistribution: {
        low: 0,
        medium: 0,
        high: 0,
      },
      recentReports: reports.slice(0, 5),
    };

    // Count by pollution type
    reports.forEach((r) => {
      stats.pollutionTypes[r.pollutionType] =
        (stats.pollutionTypes[r.pollutionType] || 0) + 1;

      // Count by severity
      if (r.severity <= 2) stats.severityDistribution.low++;
      else if (r.severity <= 3) stats.severityDistribution.medium++;
      else stats.severityDistribution.high++;
    });

    return stats;
  }),
});
