import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, aqiReadings, aqiPredictions, communityReports, healthProfiles, alertHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * AQI Data Functions
 */

export async function getCurrentAQI(city: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(aqiReadings)
    .where(eq(aqiReadings.city, city))
    .orderBy(desc(aqiReadings.timestamp))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getAQIHistory(city: string, days: number = 7) {
  const db = await getDb();
  if (!db) return [];

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const result = await db
    .select()
    .from(aqiReadings)
    .where(
      and(
        eq(aqiReadings.city, city),
        gte(aqiReadings.timestamp, startDate)
      )
    )
    .orderBy(desc(aqiReadings.timestamp));

  return result;
}

export async function storeAQIReading(data: typeof aqiReadings.$inferInsert) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(aqiReadings).values(data);
  return result;
}

/**
 * AQI Prediction Functions
 */

export async function getAQIPredictions(city: string) {
  const db = await getDb();
  if (!db) return [];

  const result = await db
    .select()
    .from(aqiPredictions)
    .where(eq(aqiPredictions.city, city))
    .orderBy(aqiPredictions.predictionTime);

  return result;
}

export async function storePrediction(data: typeof aqiPredictions.$inferInsert) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(aqiPredictions).values(data);
  return result;
}

/**
 * Community Report Functions
 */

export async function getReportsByLocation(
  latitude: number,
  longitude: number,
  radiusKm: number = 10
) {
  const db = await getDb();
  if (!db) return [];

  // Simple distance calculation (not perfect but good for demo)
  // In production, use PostGIS or similar
  const result = await db
    .select()
    .from(communityReports)
    .orderBy(desc(communityReports.createdAt));

  // Filter by approximate distance
  return result.filter((report) => {
    const lat1 = Number(latitude);
    const lon1 = Number(longitude);
    const lat2 = Number(report.latitude);
    const lon2 = Number(report.longitude);

    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance <= radiusKm;
  });
}

export async function createReport(data: typeof communityReports.$inferInsert) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(communityReports).values(data);
  return result;
}

export async function getReportById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(communityReports)
    .where(eq(communityReports.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function upvoteReport(id: number) {
  const db = await getDb();
  if (!db) return null;

  const report = await getReportById(id);
  if (!report) return null;

  const result = await db
    .update(communityReports)
    .set({ upvotes: (report.upvotes || 0) + 1 })
    .where(eq(communityReports.id, id));

  return result;
}

/**
 * Health Profile Functions
 */

export async function getHealthProfile(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(healthProfiles)
    .where(eq(healthProfiles.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createOrUpdateHealthProfile(
  userId: number,
  data: Partial<typeof healthProfiles.$inferInsert>
) {
  const db = await getDb();
  if (!db) return null;

  const existing = await getHealthProfile(userId);

  if (existing) {
    const result = await db
      .update(healthProfiles)
      .set(data)
      .where(eq(healthProfiles.userId, userId));
    return result;
  } else {
    const result = await db.insert(healthProfiles).values({
      userId,
      ...data,
    });
    return result;
  }
}

/**
 * Alert History Functions
 */

export async function getAlertHistory(userId: number, limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  const result = await db
    .select()
    .from(alertHistory)
    .where(eq(alertHistory.userId, userId))
    .orderBy(desc(alertHistory.createdAt))
    .limit(limit)
    .offset(offset);

  return result;
}

export async function createAlert(data: typeof alertHistory.$inferInsert) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(alertHistory).values(data);
  return result;
}

export async function markAlertAsRead(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .update(alertHistory)
    .set({ read: 1 })
    .where(eq(alertHistory.id, id));

  return result;
}

/**
 * User Profile Update Functions
 */

export async function updateUserProfile(
  userId: number,
  data: Partial<typeof users.$inferInsert>
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .update(users)
    .set(data)
    .where(eq(users.id, userId));

  return result;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}
