import { decimal, int, json, mysqlEnum, mysqlTable, text, timestamp, varchar, float } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  age: int("age"),
  healthConditions: json("healthConditions"),
  alertThreshold: int("alertThreshold").default(150),
  preferredCities: json("preferredCities"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * AQI Readings Table - Stores real-time and historical AQI data
 */
export const aqiReadings = mysqlTable("aqi_readings", {
  id: int("id").autoincrement().primaryKey(),
  city: varchar("city", { length: 100 }).notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  aqi: int("aqi").notNull(),
  pm25: float("pm25"),
  pm10: float("pm10"),
  no2: float("no2"),
  o3: float("o3"),
  so2: float("so2"),
  co: float("co"),
  temperature: float("temperature"),
  humidity: float("humidity"),
  windSpeed: float("windSpeed"),
  windDirection: float("windDirection"),
  pressure: float("pressure"),
  visibility: float("visibility"),
  riskLevel: varchar("riskLevel", { length: 50 }).notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  source: varchar("source", { length: 50 }).notNull(),
});

export type AQIReading = typeof aqiReadings.$inferSelect;
export type InsertAQIReading = typeof aqiReadings.$inferInsert;

/**
 * AQI Predictions Table - Stores 24-hour AQI predictions from ML model
 */
export const aqiPredictions = mysqlTable("aqi_predictions", {
  id: int("id").autoincrement().primaryKey(),
  city: varchar("city", { length: 100 }).notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  predictionTime: timestamp("predictionTime").notNull(),
  predictedAQI: int("predictedAQI").notNull(),
  confidence: float("confidence").notNull(),
  modelVersion: varchar("modelVersion", { length: 50 }).notNull(),
  trainingDataPoints: int("trainingDataPoints"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AQIPrediction = typeof aqiPredictions.$inferSelect;
export type InsertAQIPrediction = typeof aqiPredictions.$inferInsert;

/**
 * Community Reports Table - Stores user-submitted pollution reports
 */
export const communityReports = mysqlTable("community_reports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  description: text("description").notNull(),
  pollutionType: varchar("pollutionType", { length: 50 }).notNull(),
  severity: int("severity").notNull(),
  imageUrl: text("imageUrl"),
  upvotes: int("upvotes").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CommunityReport = typeof communityReports.$inferSelect;
export type InsertCommunityReport = typeof communityReports.$inferInsert;

/**
 * Health Profiles Table - Stores personalized health advice and risk assessments
 */
export const healthProfiles = mysqlTable("health_profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  age: int("age"),
  healthConditions: json("healthConditions"),
  sensitivityLevel: mysqlEnum("sensitivityLevel", ["normal", "sensitive", "high_risk"]).default("normal"),
  lastAssessmentDate: timestamp("lastAssessmentDate"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type HealthProfile = typeof healthProfiles.$inferSelect;
export type InsertHealthProfile = typeof healthProfiles.$inferInsert;

/**
 * Alert History Table - Tracks sent notifications and user engagement
 */
export const alertHistory = mysqlTable("alert_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  aqiLevel: int("aqiLevel").notNull(),
  message: text("message").notNull(),
  notificationType: varchar("notificationType", { length: 50 }).notNull(),
  read: int("read").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AlertHistoryRecord = typeof alertHistory.$inferSelect;
export type InsertAlertHistory = typeof alertHistory.$inferInsert;

/**
 * User Exposure Tracking - Track daily air quality exposure
 */
export const userExposure = mysqlTable("user_exposure", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: timestamp("date").notNull(),
  totalMinutesExposed: int("totalMinutesExposed").default(0).notNull(),
  avgAQI: float("avgAQI").default(0).notNull(),
  healthScore: int("healthScore").default(100).notNull(),
  citiesVisited: json("citiesVisited"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserExposure = typeof userExposure.$inferSelect;
export type InsertUserExposure = typeof userExposure.$inferInsert;

/**
 * Historical AQI Data - Store long-term trends
 */
export const historicalAQI = mysqlTable("historical_aqi", {
  id: int("id").autoincrement().primaryKey(),
  city: varchar("city", { length: 100 }).notNull(),
  date: timestamp("date").notNull(),
  avgAQI: float("avgAQI").notNull(),
  minAQI: int("minAQI").notNull(),
  maxAQI: int("maxAQI").notNull(),
  avgTemperature: float("avgTemperature"),
  avgHumidity: float("avgHumidity"),
  avgWindSpeed: float("avgWindSpeed"),
  dataPoints: int("dataPoints").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type HistoricalAQI = typeof historicalAQI.$inferSelect;
export type InsertHistoricalAQI = typeof historicalAQI.$inferInsert;

/**
 * User Alerts Configuration
 */
export const userAlerts = mysqlTable("user_alerts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  threshold: int("threshold").default(150).notNull(),
  enabled: int("enabled").default(1).notNull(),
  notifyEmail: int("notifyEmail").default(0).notNull(),
  notifyPush: int("notifyPush").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserAlert = typeof userAlerts.$inferSelect;
export type InsertUserAlert = typeof userAlerts.$inferInsert;

/**
 * Smart Recommendations Cache
 */
export const smartRecommendations = mysqlTable("smart_recommendations", {
  id: int("id").autoincrement().primaryKey(),
  city: varchar("city", { length: 100 }).notNull(),
  date: timestamp("date").notNull(),
  bestTimeForExercise: varchar("bestTimeForExercise", { length: 50 }),
  worstTimeForExercise: varchar("worstTimeForExercise", { length: 50 }),
  outdoorActivitySafe: int("outdoorActivitySafe").default(1).notNull(),
  maskRecommended: int("maskRecommended").default(0).notNull(),
  windowsOpenSafe: int("windowsOpenSafe").default(1).notNull(),
  recommendations: json("recommendations"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SmartRecommendation = typeof smartRecommendations.$inferSelect;
export type InsertSmartRecommendation = typeof smartRecommendations.$inferInsert;

/**
 * Saved Comparisons
 */
export const savedComparisons = mysqlTable("saved_comparisons", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  cities: json("cities").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SavedComparison = typeof savedComparisons.$inferSelect;
export type InsertSavedComparison = typeof savedComparisons.$inferInsert;