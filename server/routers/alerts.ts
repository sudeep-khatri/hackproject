import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  getAlertHistory,
  createAlert,
  markAlertAsRead,
  updateUserProfile,
} from "../db";

export const alertsRouter = router({
  /**
   * GET /api/alerts
   * Fetch user's alert history
   */
  history: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(20),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ ctx, input }) => {
      const { limit, offset } = input;
      const alerts = await getAlertHistory(ctx.user.id, limit, offset);
      return alerts;
    }),

  /**
   * POST /api/alerts/subscribe
   * Subscribe to AQI alerts for specific city
   */
  subscribe: protectedProcedure
    .input(
      z.object({
        city: z.string(),
        threshold: z.number().min(0).max(500),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { city, threshold } = input;

      // Update user's alert threshold and preferred cities
      const user = ctx.user;
      const preferredCities = (user.preferredCities as string[]) || [];

      if (!preferredCities.includes(city)) {
        preferredCities.push(city);
      }

      await updateUserProfile(ctx.user.id, {
        alertThreshold: threshold,
        preferredCities: preferredCities,
      });

      return {
        success: true,
        message: `Subscribed to alerts for ${city} with threshold ${threshold}`,
      };
    }),

  /**
   * POST /api/alerts/unsubscribe
   * Unsubscribe from alerts for specific city
   */
  unsubscribe: protectedProcedure
    .input(
      z.object({
        city: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { city } = input;

      // Remove city from preferred cities
      const user = ctx.user;
      const preferredCities = (user.preferredCities as string[]) || [];
      const updated = preferredCities.filter((c) => c !== city);

      await updateUserProfile(ctx.user.id, {
        preferredCities: updated,
      });

      return {
        success: true,
        message: `Unsubscribed from alerts for ${city}`,
      };
    }),

  /**
   * POST /api/alerts/mark-read
   * Mark alert as read
   */
  markRead: protectedProcedure
    .input(
      z.object({
        alertId: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { alertId } = input;
      await markAlertAsRead(alertId);

      return {
        success: true,
        message: "Alert marked as read",
      };
    }),

  /**
   * POST /api/alerts/create
   * Create a new alert (internal use, triggered by backend)
   */
  create: protectedProcedure
    .input(
      z.object({
        city: z.string(),
        aqiLevel: z.number(),
        message: z.string(),
        notificationType: z.enum(["browser", "email", "sms"]).default("browser"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { city, aqiLevel, message, notificationType } = input;

      const alert = await createAlert({
        userId: ctx.user.id,
        city,
        aqiLevel,
        message,
        notificationType,
        read: 0,
        createdAt: new Date(),
      });

      return {
        success: true,
        alert,
      };
    }),

  /**
   * GET /api/alerts/unread-count
   * Get count of unread alerts
   */
  unreadCount: protectedProcedure.query(async ({ ctx }) => {
    const alerts = await getAlertHistory(ctx.user.id, 1000, 0);
    const unreadCount = alerts.filter((a) => !a.read).length;

    return {
      unreadCount,
    };
  }),

  /**
   * GET /api/alerts/preferences
   * Get user's alert preferences
   */
  preferences: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;

    return {
      alertThreshold: user.alertThreshold || 150,
      preferredCities: (user.preferredCities as string[]) || ["Kathmandu"],
      notificationEnabled: true,
    };
  }),

  /**
   * POST /api/alerts/update-preferences
   * Update alert preferences
   */
  updatePreferences: protectedProcedure
    .input(
      z.object({
        alertThreshold: z.number().optional(),
        preferredCities: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { alertThreshold, preferredCities } = input;

      await updateUserProfile(ctx.user.id, {
        alertThreshold: alertThreshold,
        preferredCities: preferredCities,
      });

      return {
        success: true,
        message: "Alert preferences updated",
      };
    }),

  /**
   * GET /api/alerts/list
   * Get all user alert configurations
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;
    const preferredCities = (user.preferredCities as string[]) || [];
    
    // Return mock alert configurations for each city
    return preferredCities.map((city) => ({
      id: Math.random(),
      userId: ctx.user.id,
      city,
      threshold: user.alertThreshold || 150,
      enabled: true,
      notifyEmail: false,
      notifyPush: true,
    }));
  }),

  /**
   * DELETE /api/alerts/delete
   * Delete an alert configuration
   */
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      // In production, delete from database
      return { success: true };
    }),

  /**
   * POST /api/alerts/toggle
   * Toggle an alert on/off
   */
  toggle: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      // In production, update in database
      return { success: true };
    }),
});
